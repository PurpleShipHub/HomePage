import base64
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from html.parser import HTMLParser
from io import BytesIO
import json
import os
from pathlib import Path
import re
import sys
from urllib.error import HTTPError
from urllib.parse import unquote, urldefrag, urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener, urlopen
from zipfile import ZIP_DEFLATED, ZipFile

from qa_browser_f_v2 import start_server

PUBLIC = 'https://purpleship.io'
REPO = 'PurpleShipHub/HomePage'
BASELINE = 'f3f7f31dd34aa1d981bc63af75dc8b60952154b5'
CANDIDATE = '6129bf3a38af9cfecfa780c4c6a291ebae7bbde9'
PAGES = ['/', '/movit/', '/stampit/', '/privacy/', '/privacy/roboescape/', '/support/', '/terms/', '/refund/']
VIEWS = [('desktop-1440x900', 1440, 900, False), ('mobile-390x844', 390, 844, True),
         ('mobile-320x568', 320, 568, True)]
POLICY = ('/privacy/', '/support/', '/terms/', '/refund/', '/locales/', '/scripts/common.js', '/pulse.js')
CONSENT_CODE = re.compile(r'\b(?:consent(?:State|Given|Required|Granted|Manager|Banner)?|canRequestAds|adsbygoogle|__tcfapi|gtag|cookieStore|document\.cookie|CMP|UMP)\b', re.I)


class Markup(HTMLParser):
    def __init__(self, body):
        super().__init__()
        self.ids = set()
        self.links = set()
        self.refresh = []
        self.controls = []
        self.scripts = []
        self.script = None
        self.feed(body.decode('utf-8-sig', errors='replace'))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        for key in ('id', 'name') if tag == 'a' else ('id',):
            if attrs.get(key):
                self.ids.add(attrs[key])
        if tag == 'a' and attrs.get('href'):
            self.links.add(attrs['href'])
        if tag == 'meta' and attrs.get('http-equiv', '').lower() == 'refresh':
            self.refresh.append(attrs.get('content'))
        if tag in ('input', 'button', 'form', 'dialog') and CONSENT_CODE.search(str(attrs)):
            self.controls.append({'element': tag, **attrs})
        if tag == 'script':
            self.script = []

    def handle_data(self, value):
        if self.script is not None:
            self.script.append(value)

    def handle_endtag(self, tag):
        if tag == 'script' and self.script is not None:
            self.scripts.extend(consent_lines(''.join(self.script)))
            self.script = None


class Redirects(HTTPRedirectHandler):
    def __init__(self):
        self.hops = []

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        self.hops.append({'url': req.full_url, 'status': code, 'location': headers.get('Location'), 'next': newurl})
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def digest(body):
    return sha256(body).hexdigest() if body is not None else None


def lf(body):
    return body.replace(b'\r\n', b'\n') if body is not None else None


def consent_lines(text):
    return [line for line in text.splitlines() if CONSENT_CODE.search(line)]


def read(path):
    return path.read_bytes() if path.is_file() else None


def request(url):
    network_url, fragment = urldefrag(url)
    redirects = Redirects()
    row = {'url': url, 'hops': redirects.hops}
    try:
        opener = build_opener(redirects)
        req = Request(network_url, headers={'User-Agent': 'Mozilla/5.0 (compatible; PurpleShip QA)'})
        try:
            response = opener.open(req, timeout=12)
        except HTTPError as error:
            response = error
        with response:
            body = response.read()
            html = Markup(body) if response.headers.get_content_type() == 'text/html' else None
            fragment = urlsplit(response.url).fragment or fragment
            row.update(status=response.status, final=response.url, sha256=digest(body),
                       normalizedSha256=digest(lf(body)), metaRefresh=html.refresh if html else [],
                       fragment=fragment, fragmentFound=(html is not None and unquote(fragment) in html.ids) if fragment else None)
    except (OSError, ValueError) as error:
        row['error'] = str(error)
    return row


def baseline_files():
    route = f'https://codeload.github.com/{REPO}/zip/{BASELINE}'
    with urlopen(route, timeout=25) as response, ZipFile(BytesIO(response.read())) as archive:
        return {item.filename.split('/', 1)[1]: archive.read(item) for item in archive.infolist()
                if not item.is_dir()}


def compare_sources(base, site):
    protected = [path for path in base if ('/' + path).startswith(POLICY)]
    policy = []
    for path in sorted(protected):
        original, candidate = base[path], read(site / path)
        policy.append({'path': path, 'baselineSha256': digest(original), 'candidateSha256': digest(candidate),
                       'exactBytes': original == candidate, 'exactWithoutCRLF': lf(original) == lf(candidate)})
    consent = []
    all_paths = set(base) | {path.relative_to(site).as_posix() for path in site.rglob('*') if path.is_file()}
    for path in sorted(all_paths):
        if not path.endswith(('.html', '.js')):
            continue
        pair = []
        for body in (base.get(path), read(site / path)):
            if path.endswith('.html'):
                html = Markup(body or b'')
                pair.append({'controls': html.controls, 'code': html.scripts})
            else:
                pair.append({'controls': [], 'code': consent_lines((body or b'').decode('utf-8-sig'))})
        consent.append({'path': path, 'exactMatches': pair[0] == pair[1], 'baseline': pair[0], 'candidate': pair[1]})
    return policy, consent


def local_target(url, local):
    parsed = urlsplit(url)
    return local + parsed.path + (('?' + parsed.query) if parsed.query else '') + (('#' + parsed.fragment) if parsed.fragment else '')


def reference_urls(base):
    existing = json.loads(Path('qa-input/urls.json').read_text(encoding='utf-8'))
    urls = {PUBLIC + path for path in existing['paths']} | set(existing['aliases'])
    journeys = []
    new_stores = set()
    site = Path('site')
    for source in PAGES:
        key = source.lstrip('/') + 'index.html'
        baseline = Markup(base[key])
        candidate = Markup((site / key).read_bytes())
        for href in sorted(baseline.links):
            target = urljoin(PUBLIC + source, href)
            parsed = urlsplit(target)
            if parsed.scheme not in ('http', 'https') or not parsed.netloc:
                continue
            if parsed.hostname in ('purpleship.io', 'apps.apple.com', 'play.google.com'):
                urls.add(target)
                journeys.append((source, href, target))
        if source == '/':
            new_stores = {href for href in candidate.links if urlsplit(href).hostname in ('apps.apple.com', 'play.google.com')}
    return sorted(urls | new_stores), journeys, sorted(new_stores)


def browser_results(local, urls, journeys, stores, out, mobile_only=False):
    from playwright.sync_api import Error, sync_playwright

    rows = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=['--disable-gpu', '--mute-audio'])
        for label, width, height, mobile in VIEWS:
            if mobile_only and not mobile:
                continue
            context = browser.new_context(viewport={'width': width, 'height': height}, locale='ko-KR',
                                          is_mobile=mobile, has_touch=mobile, reduced_motion='reduce')
            context.set_default_timeout(3500)
            context.route(re.compile(r'https?://[^/]*(?:workers\.dev|google-analytics\.com|googletagmanager\.com)/'),
                          lambda route: route.abort() if route.request.resource_type != 'document' else route.continue_())
            page = context.new_page()

            def open_page(url, target_page=page):
                return target_page.goto(url, wait_until='domcontentloaded', timeout=12000)

            def activate(locator):
                if mobile:
                    locator.tap()
                else:
                    locator.click()

            def target_status(destination):
                fragment = unquote(urlsplit(destination.url).fragment)
                found = destination.evaluate('id => !!(document.getElementById(id) || document.getElementsByName(id)[0])', fragment) if fragment else None
                return {'final': destination.url, 'fragment': fragment, 'fragmentFound': found}

            for kind, root in [] if mobile_only else [('production', PUBLIC), ('candidate', local)]:
                try:
                    response = open_page(root + '/')
                    page.evaluate('document.fonts.ready')
                    page.screenshot(path=out / f'{kind}-{label}.jpg', type='jpeg', quality=88, timeout=10000)
                    rows.append({'view': label, 'case': 'screenshot', 'site': kind, 'status': response.status})
                except Error as error:
                    rows.append({'view': label, 'case': 'screenshot', 'site': kind, 'error': str(error)})

            for root in () if mobile_only else (PUBLIC, local):
                for url in urls:
                    parsed = urlsplit(url)
                    if parsed.hostname != 'purpleship.io' or not (parsed.fragment or parsed.path == '/privacy/roboescape/'):
                        continue
                    row = {'view': label, 'site': 'candidate' if root == local else 'production', 'case': 'direct', 'url': url}
                    try:
                        response = open_page(local_target(url, root))
                        if parsed.path.rstrip('/') == '/privacy/roboescape':
                            page.wait_for_url('**/privacy/#roboescape', wait_until='domcontentloaded')
                        row.update(status=response.status if response else None, **target_status(page))
                    except Error as error:
                        row.update(error=str(error), final=page.url)
                    rows.append(row)

            def click_journey(root, source, href, expected, kind):
                row = {'view': label, 'case': 'tap' if mobile else 'click', 'site': kind,
                       'source': source, 'href': href, 'expected': expected}
                entry = context.new_page()
                destination = entry
                requested = urlsplit(expected)

                def reached(url):
                    actual = urlsplit(url)
                    if requested.hostname == 'purpleship.io':
                        return (actual.netloc == urlsplit(root).netloc and
                                actual.path.rstrip('/') == requested.path.rstrip('/') and
                                actual.fragment == requested.fragment)
                    return actual.hostname == requested.hostname

                try:
                    open_page(root + source, entry)
                    selector = 'a[href=' + json.dumps(href) + ']:visible'
                    target = entry.locator(selector).first
                    if not target.count() and mobile and entry.locator('.nav-burger:visible').count():
                        activate(entry.locator('.nav-burger:visible').first)
                    if not target.count():
                        row.update(visible=False, present=entry.locator(selector.removesuffix(':visible')).count())
                        return row
                    row['visible'] = True
                    popup = target.get_attribute('target') == '_blank'
                    if popup:
                        with entry.expect_popup(timeout=8000) as opened:
                            activate(target)
                        destination = opened.value
                    else:
                        activate(target)
                    destination.wait_for_url(reached, wait_until='domcontentloaded', timeout=8500)
                    row.update(target_status(destination))
                    row['arrived'] = reached(row['final'])
                except Error as error:
                    row.update(error=str(error), final=destination.url)
                finally:
                    if destination != entry:
                        destination.close()
                    entry.close()
                return row

            for root, kind in [(PUBLIC, 'production'), (local, 'candidate')]:
                for source, href, expected in journeys:
                    if source != '/privacy/roboescape/':
                        rows.append(click_journey(root, source, href, expected, kind))
            for store in stores:
                rows.append(click_journey(local, '/', store, store, 'candidate-gallery'))

            save(out / 'journeys.json', rows)
            context.close()
        browser.close()
    return rows


def save(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def static_check(out):
    site = Path('site')
    prior = Markup(Path('qa-input/rc3-index.html').read_bytes())
    current = Markup((site / 'index.html').read_bytes())
    required = {'sec1', 'sec2', 'sec3', 'products', 'act-games', 'act-apps', 'act-android', 'lab'}
    manifest = json.loads(Path('baseline_manifest.json').read_text(encoding='utf-8-sig'))
    protected = [row for row in manifest if ('/' + row['path']).startswith(POLICY) and row['path'] != 'pulse.js' and row['path'] != 'scripts/common.js']
    protected_differences = [row['path'] for row in protected if digest(read(site / row['path'])) != row['sha']]
    report = {'rc3Hrefs': len(prior.links), 'missingHrefs': sorted(prior.links - current.links),
              'anchors': sorted(required & current.ids), 'missingAnchors': sorted(required - current.ids),
              'protectedFiles': len(protected), 'protectedDifferences': protected_differences}
    save(out / 'static.json', report)
    print(json.dumps(report))
    if report['missingHrefs'] or report['missingAnchors'] or protected_differences:
        raise SystemExit(1)


def capture(out):
    out.mkdir(parents=True, exist_ok=True)
    base = baseline_files()
    site = Path('site')
    server, local = start_server(site)
    try:
        policy, consent = compare_sources(base, site)
        urls, journeys, stores = reference_urls(base)
        evidence = {'repository': REPO, 'production': BASELINE, 'candidate': CANDIDATE,
                    'runnerCommit': os.environ.get('GITHUB_SHA'), 'policyExactDiff': policy, 'consentSourceScan': consent}
        save(out / 'source.json', evidence)
        with ThreadPoolExecutor(max_workers=12) as pool:
            remote = list(pool.map(request, urls))
            relative = [local_target(url, local) for url in urls if urlsplit(url).hostname == 'purpleship.io' and urlsplit(url).scheme == 'https']
            candidate = list(pool.map(request, relative))
        for row in remote:
            parts = urlsplit(row['url'])
            path = parts.path.lstrip('/')
            key = path + 'index.html' if not path or path.endswith('/') else path
            if parts.netloc == 'purpleship.io' and row.get('status') == 200 and not row['hops'] and key in base:
                row['productionShaMatchesPin'] = row['sha256'] == digest(base[key])
        save(out / 'get.json', {'productionAndExternal': remote, 'candidate': candidate})
        rows = browser_results(local, urls, journeys, stores, out)
        save(out / 'journeys.json', rows)
        print(f'Compared {len(policy)} protected sources, recorded {len(remote) + len(candidate)} GETs and {len(rows)} browser observations.')
    finally:
        server.shutdown()


def capture_mobile(out):
    out.mkdir(parents=True, exist_ok=True)
    urls, journeys, stores = reference_urls(baseline_files())
    server, local = start_server(Path('site'))
    try:
        rows = browser_results(local, urls, journeys, stores, out, mobile_only=True)
        print(f'Recorded {len(rows)} mobile touch journeys with target URL waits.')
    finally:
        server.shutdown()


def export_evidence(out):
    bundle = BytesIO()
    with ZipFile(bundle, 'w', ZIP_DEFLATED, compresslevel=3) as archive:
        for path in sorted(out.rglob('*')):
            if path.is_file():
                archive.write(path, path.relative_to(out).as_posix())
    data = bundle.getvalue()
    encoded = base64.b64encode(data).decode('ascii')
    print('FQA_SHA256', digest(data), len(data))
    for start in range(0, len(encoded), 12000):
        print('FQA_CHUNK', start // 12000, encoded[start:start + 12000], flush=True)


if __name__ == '__main__':
    output = Path(sys.argv[-1])
    if sys.argv[1] == '--export':
        export_evidence(output)
    elif sys.argv[1] == '--static':
        static_check(output)
    elif sys.argv[1] == '--mobile':
        capture_mobile(output)
    else:
        capture(output)
