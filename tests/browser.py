"""End-to-end checks in an isolated Chromium profile."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

url = (Path(__file__).resolve().parents[1] / 'index.html').as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_BIN'))
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(url)
    page.set_default_timeout(2500)
    click = page.click
    click('#demo')
    assert page.locator('button.entry').count() == 5
    page.click('[data-status=late]')
    assert page.locator('button.entry').count() == 1
    click('#demo')
    click('#add')
    page.fill('[name=name]', '<b>Test</b>')
    page.fill('[name=amount]', '120,50')
    page.select_option('[name=currency]', 'TRY')
    click('form button')
    assert page.locator('button.entry b').count() == 0
    click('button.entry')
    page.fill('[name=amount]', '121')
    click('form button')
    assert page.inner_text('#error')
    page.fill('[name=amount]', '20,50')
    click('form button')
    assert page.input_value('[name=amount]') == '100'
    page.evaluate('window.print = () => window.sample = document.querySelector("#paper").textContent')
    click('#print')
    assert '100,00' in page.evaluate('window.sample')
    click('button.entry')
    click('#close')
    page.reload()
    click('button.entry')
    click('form button')
    assert page.locator('#undo').is_visible()
    click('#undo')
    click('form button')
    with page.expect_download() as result:
        click('#backup')
    path = result.value.path()
    click('button.entry')
    click('#remove')
    click('form button')
    assert not page.locator('button.entry').count()
    page.set_input_files('#file', path)
    click('form button')
    click('#demo')
    page.set_viewport_size({'width':360,'height':780})
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    click('#demo')
    assert '<b>Test</b>' in page.inner_text('#list')
    assert not errors, errors
    browser.close()
    print('Browser checks passed')
