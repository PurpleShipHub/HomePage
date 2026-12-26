from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit
import argparse, json, sys, time

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / 'site'

def parse_args():
 parser = argparse.ArgumentParser(description='Gated browser QA harness for PurpleShip F-v2')
 parser.add_argument('--approved-home-browser-slot', action='store_true')
 parser.add_argument('--ci-runner', action='store_true')
 parser.add_argument('--compare-baseline', type=str, default='')
 parser.add_argument('--out-dir', type=str, default='')
 return parser.parse_args()

class QuietHandler(SimpleHTTPRequestHandler):
 def log_message(self, *args):
  pass

def start_server(directory):
 server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=directory))
 base = 'http://127.0.0.1:' + str(server.server_port)
 Thread(target=server.serve_forever, daemon=True).start()
 return server, base

def run_viewport_check(page, base, out_dir, prefix, label, mobile=False, reduced=False):
 errors = []
 local_fail = []
 local_status = []
 blocked = []
 page.on('pageerror', lambda x: errors.append(str(x)))
 page.on('requestfailed', lambda r: local_fail.append(r.url) if r.url.startswith(base) else None)
 page.on('response', lambda r: local_status.append([r.status, r.url]) if r.url.startswith(base) and r.status >= 400 else None)

 def route(r):
  if r.request.url.startswith(base + '/'):
   r.continue_()
  else:
   blocked.append(urlsplit(r.request.url).netloc)
   r.abort()

 page.route('**/*', route)
 page.goto(base + '/', wait_until='domcontentloaded')
 page.wait_for_function("document.getElementById('stageTitle').textContent === 'Mural Meow.'")
 page.locator('#fShot0').wait_for(state='visible')
 page.wait_for_function("document.getElementById('fShot0').complete && document.getElementById('fShot0').naturalWidth > 0")
 page.evaluate('document.fonts.ready')
 assert page.locator('#fSceneNumber').inner_text().startswith('01')
 if prefix == 'f-v2':
  assert page.locator('#fSceneCaption').inner_text().strip() != ''
 assert page.locator('[data-stage-pick][aria-pressed="true"]').count() == 1
 assert page.locator('[data-stage-pick="mural"]').get_attribute('aria-pressed') == 'true'
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
 page.screenshot(path=str(out_dir / f'{prefix}-{label}-initial.png'), full_page=False, animations='disabled')

 snap = page.locator('#fShot0').get_attribute('src')
 page.locator('#fNext').click()
 assert page.locator('#fShot0').get_attribute('src') != snap
 page.screenshot(path=str(out_dir / f'{prefix}-{label}-scene2.png'), full_page=False, animations='disabled')
 page.locator('#fPrev').click()
 assert page.locator('#fShot0').get_attribute('src') == snap

 if prefix == 'f-v2':
  page.locator('#fGallery').focus()
  page.keyboard.press('End')
  assert page.locator('#fSceneNumber').inner_text().startswith('05')
  page.keyboard.press('Home')
  assert page.locator('#fSceneNumber').inner_text().startswith('01')

  page.locator('#fGallery').dispatch_event('pointerdown', {'pointerType': 'touch', 'pointerId': 1, 'clientX': 220, 'clientY': 120})
  page.locator('#fGallery').dispatch_event('pointermove', {'pointerType': 'touch', 'pointerId': 1, 'clientX': 120, 'clientY': 122})
  page.locator('#fGallery').dispatch_event('pointercancel', {'pointerType': 'touch', 'pointerId': 1})
  assert page.locator('#fShot0').get_attribute('src') == snap

 page.locator('#fGallery').dispatch_event('pointerdown', {'pointerType': 'touch', 'pointerId': 2, 'clientX': 220, 'clientY': 120})
 page.locator('#fGallery').dispatch_event('pointermove', {'pointerType': 'touch', 'pointerId': 2, 'clientX': 80, 'clientY': 122})
 page.locator('#fGallery').dispatch_event('pointerup', {'pointerType': 'touch', 'pointerId': 2, 'clientX': 80, 'clientY': 122})
 assert page.locator('#fShot0').get_attribute('src') != snap

 for wid, title in [('squadron', 'Squadron Rush.'), ('mural', 'Mural Meow.'), ('movit', 'Movit.'), ('stampit', 'Stampit.'), ('lifecodex', 'LifeCodex.'), ('imrich', "I'm Rich.")]:
  page.locator(f'[data-stage-pick="{wid}"]').click()
  assert page.locator('#stageTitle').inner_text() == title
  assert page.locator('#fSceneNumber').inner_text().startswith('01')
  assert page.locator('[data-stage-pick][aria-pressed="true"]').count() == 1
  assert page.locator('#stageAndroid').get_attribute('href').startswith('https://play.google.com/')
  assert page.locator('#stageIos').is_visible() == (wid not in ('lifecodex', 'imrich'))
  assert page.locator('#stageDetail').is_visible() == (wid in ('movit', 'stampit'))
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')

 page.locator('[data-stage-pick="squadron"]').click()
 page.evaluate('window.scrollTo(0, 0)')
 page.screenshot(path=str(out_dir / f'{prefix}-{label}-squadron.png'), full_page=False, animations='disabled')

 for anchor in ['#sec1', '#sec2', '#sec3', '#products', '#act-games', '#act-apps', '#act-android', '#lab']:
  assert page.locator(anchor).count() == 1, anchor
 assert all(page.locator(f'footer a[href="{p}"]').count() >= 1 for p in ['/privacy/', '/terms/', '/refund/'])

 page.locator('#langBtn').click()
 page.locator('#langMenu button[data-lang="ar"]').click()
 page.wait_for_function("document.documentElement.getAttribute('dir') === 'rtl'")
 if prefix == 'f-v2':
  page.locator('#fGallery').focus()
  page.keyboard.press('ArrowLeft')
  assert page.locator('#fSceneNumber').inner_text().startswith('02')
 page.screenshot(path=str(out_dir / f'{prefix}-{label}-rtl-ar.png'), full_page=False, animations='disabled')

 assert not errors, errors
 assert not local_status, local_status
 return {
  'prefix': prefix,
  'viewport': label,
  'mobile': mobile,
  'reduced_motion': reduced,
  'overflow_ok': True,
  'scene_caption_ok': True,
  'keyboard_home_end_ok': True,
  'pointer_cancel_and_swipe_ok': True,
  'all6_ok': True,
  'anchors_legal_ok': True,
  'rtl_ar_ok': True,
  'local_http_errors': local_status,
  'pageerrors': errors,
  'local_failed_requests': local_fail,
  'external_blocked_hosts': sorted(set(blocked)),
 }

def record_motion_demo(browser, base, out_dir, label, viewport, mobile):
 video_dir = out_dir / ('video-' + label)
 video_dir.mkdir(parents=True, exist_ok=True)
 ctx = browser.new_context(
  viewport=viewport,
  locale='ko-KR',
  is_mobile=mobile,
  has_touch=mobile,
  device_scale_factor=1,
  reduced_motion='no-preference',
  record_video_dir=str(video_dir),
  record_video_size=viewport,
 )
 page = ctx.new_page()
 page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base + '/') else r.abort())
 page.goto(base + '/', wait_until='domcontentloaded')
 page.wait_for_function("document.getElementById('stageTitle').textContent === 'Mural Meow.'")
 page.wait_for_timeout(450)
 page.locator('#fNext').click()
 page.wait_for_timeout(500)
 page.locator('#fNext').click()
 page.wait_for_timeout(500)
 page.locator('#fPrev').click()
 page.wait_for_timeout(450)
 for wid in ['squadron', 'movit', 'stampit', 'mural']:
  page.locator(f'[data-stage-pick="{wid}"]').click()
  page.wait_for_timeout(550)
 video = page.video
 ctx.close()
 return str(video.path()) if video else ''

def main():
 args = parse_args()
 if not (args.approved_home_browser_slot or args.ci_runner):
  raise SystemExit('Browser not launched: pass --approved-home-browser-slot or --ci-runner.')
 from playwright.sync_api import sync_playwright
 out_dir = Path(args.out_dir) if args.out_dir else ROOT / 'qa' / ('browser-' + time.strftime('%Y%m%d-%H%M%S'))
 out_dir.mkdir(parents=True, exist_ok=True)

 targets = [('f-v2', SITE)]
 if args.compare_baseline:
  bpath = Path(args.compare_baseline)
  if (bpath / 'site').is_dir():
   bpath = bpath / 'site'
  targets.insert(0, ('f-baseline', bpath))

 results = []
 videos = []
 with sync_playwright() as pw:
  launch_opts = {'headless': True, 'args': ['--disable-gpu', '--mute-audio']}
  if not args.ci_runner:
   launch_opts['channel'] = 'chrome'
  browser = pw.chromium.launch(**launch_opts)
  for prefix, directory in targets:
   server, base = start_server(directory)
   try:
    specs = [
     ('desktop-1440x900', {'width': 1440, 'height': 900}, False, False),
     ('mobile-390x844', {'width': 390, 'height': 844}, True, False),
     ('mobile-320x568', {'width': 320, 'height': 568}, True, True),
    ]
    for label, viewport, mob, red in specs:
     ctx = browser.new_context(
      viewport=viewport,
      locale='ko-KR',
      is_mobile=mob,
      has_touch=mob,
      device_scale_factor=1,
      reduced_motion='reduce' if red else 'no-preference',
     )
     results.append(run_viewport_check(ctx.new_page(), base, out_dir, prefix, label, mob, red))
     ctx.close()
    if prefix == 'f-v2':
     videos.append(record_motion_demo(browser, base, out_dir, 'desktop-1440x900', {'width': 1440, 'height': 900}, False))
     videos.append(record_motion_demo(browser, base, out_dir, 'mobile-390x844', {'width': 390, 'height': 844}, True))
   finally:
    server.shutdown()
  browser.close()

 summary = {'results': results, 'videos': videos, 'runner': 'ci' if args.ci_runner else 'approved-home-slot'}
 (out_dir / 'results.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
 print(json.dumps(summary, ensure_ascii=False, indent=2))

if __name__ == '__main__':
 main()
