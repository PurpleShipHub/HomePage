from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

from playwright.sync_api import Error, sync_playwright

from f_remote_release import VIEWS, request, save, start_server


def exercises(inventory, local, out, recheck=False):
    by_locale = {item['locale']: item['anchors'] for item in inventory}
    destinations = sorted({item['href'] for group in by_locale.values() for item in group
                           if item['href'].startswith(('http://', 'https://'))})
    with ThreadPoolExecutor(max_workers=12) as pool:
        http = list(pool.map(request, destinations))
    save(out / 'policy-get.json', http)
    http_finals = {row['url']: row.get('final', row['url']) for row in http}
    covered = [(item['entry'], item['literalHref'], item['href']) for item in by_locale['ko']
               if item['href'].startswith(('http://', 'https://'))]
    rows = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=['--disable-gpu', '--mute-audio'])
        for label, width, height, mobile in VIEWS:
            context = browser.new_context(viewport={'width': width, 'height': height}, locale='ko-KR',
                                          is_mobile=mobile, has_touch=mobile)
            context.set_default_timeout(4500)
            context.route(re.compile(r'https?://[^/]*(?:workers\.dev|google-analytics\.com|googletagmanager\.com)/'),
                          lambda route: route.abort() if route.request.resource_type != 'document' else route.continue_())
            for entry, href, url in sorted(set(covered)):
                if recheck and not (url == 'https://ecrm.police.go.kr/' or
                                    (not mobile and url == 'https://www.kopico.go.kr/') or
                                    (mobile and urlsplit(url).hostname == 'purpleship.io')):
                    continue
                page = context.new_page()
                row = {'view': label, 'entry': entry, 'href': href, 'expected': url}
                destination = page
                expected = urlsplit(url)
                allowed_hosts = {expected.hostname, urlsplit(http_finals[url]).hostname}

                def reached(address):
                    final = urlsplit(address)
                    if final.hostname not in allowed_hosts:
                        return False
                    if expected.hostname == 'purpleship.io':
                        return final.path == expected.path and final.fragment == expected.fragment
                    return True

                try:
                    page.goto(local + entry, wait_until='domcontentloaded', timeout=9000)
                    element = page.locator('a[href=' + json.dumps(href) + ']:visible').first
                    element.wait_for()
                    row['visible'] = True
                    activate = element.tap if mobile else element.click
                    if element.get_attribute('target') == '_blank':
                        with page.expect_popup(timeout=8000) as opened:
                            activate()
                        destination = opened.value
                    else:
                        activate()
                    destination.wait_for_url(reached, wait_until='commit', timeout=8500)
                    row.update(final=destination.url, arrived=reached(destination.url), arrivalCondition='commit')
                except Error as error:
                    row.update(error=str(error), final=destination.url)
                finally:
                    if destination != page:
                        destination.close()
                    page.close()
                rows.append(row)
            save(out / 'policy-journeys.json', rows)
            context.close()
        browser.close()
    print(f'Recorded {len(http)} policy GETs across all translated inventories and {len(rows)} Korean journeys.')


if __name__ == '__main__':
    output = Path('evidence')
    output.mkdir(exist_ok=True)
    inventory = json.loads(Path('qa-input/linkified.json').read_text(encoding='utf-8'))
    server, local = start_server(Path('site'))
    try:
        exercises(inventory, local, output, recheck='--recheck' in sys.argv)
    finally:
        server.shutdown()
