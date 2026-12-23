# Contributing to LifeAtlas

**Türkçe** · Hata bildiriminde tarayıcı sürümünü, tekrar adımlarını ve beklenen sonucu yazın. Gerçek müşteri verisi kullanmayın. Değişiklikleri ayrı bir dalda hazırlayın ve aşağıdaki iki testi çalıştırın.

**Русский** · Укажите браузер, шаги воспроизведения, ожидаемый и фактический результат. Используйте только вымышленные данные. Создайте ветку в своём форке, выполните обе проверки ниже и опишите результат в pull request.

## Local checks

The runtime is a single self-contained index.html. Keep the calculation and import functions in the core script independent of the DOM. Avoid remote resources and dependencies at runtime.

Run from the repository root with Node.js 22 or newer. The unit suite uses Node’s built-in test runner.

```sh
node --test tests/core.test.cjs
```

Run the browser scenario in a fresh Python 3.11+ virtual environment.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

Set CHROMIUM_BIN to use a locally installed Chromium. The test uses a temporary profile and simulated records.

## Pull requests

1. Fork the repository and create a focused branch.
2. Include a regression test for changed behavior. Preserve old backups and test migration if the schema changes.
3. For interface changes check keyboard access, narrow screens and print output.
4. Describe the change, test results and limitations. Check the diff for accidental exports.

Contributions are licensed under the [MIT license](LICENSE). Follow the [security reporting instructions](SECURITY.md) for sensitive issues.
