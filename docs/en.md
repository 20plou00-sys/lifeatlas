# LifeAtlas · User guide

[Türkçe](../README.md) · **English** · [Русский](ru.md)

An offline ledger for receivables and payables. Version 0.1.0 has a Russian interface. It runs in one HTML file without a build step, account, analytics or network service.

[Download the ZIP](https://github.com/20plou00-sys/lifeatlas/archive/refs/heads/main.zip) · [Contributing](../CONTRIBUTING.md) · [MIT license](../LICENSE)

![Demo ledger with fictional entries and balances in KZT](demo.jpg)

## Try a partial payment

1. Extract the ZIP and open **index.html** in a modern browser. Select **Демо** for sample data. Leave with **Выйти из демо** before entering your own records. Demo edits are discarded.
2. Select **TRY** and **Мне должны** (receivables) or **Я должен** (payables).
3. Select **Новая запись**, enter an alias, amount and due date, then **Сохранить**. Enter amounts without thousands separators.
4. Open a row. The payment field defaults to the entire balance. For a partial payment of 1,000 on 3,500, enter `1000` and choose **Записать платёж**. The balance becomes 2,500.
5. **Отменить последний платёж** reverses the most recently entered payment. To correct the currency, direction or original amount, undo all payments first.
6. **Печать / PDF** prints the selected record. Choose Save as PDF if supported by your browser.

**Скоро** includes today and the next seven local calendar days. **Просрочено** means overdue. **Закрыто** means fully paid. The app sends no reminders. Search and status filters only affect rows. Totals cover the selected currency and direction without currency conversion.

## Keep your data

Use one tab and the same browser profile and file location. For a consistent origin, run `python -m http.server 8080 --bind 127.0.0.1` in the application directory and visit http://127.0.0.1:8080/. Never place backups in that directory. Local files and different addresses may have separate storage.

**Скачать копию** exports all records as unencrypted JSON. Save a copy before clearing site data, moving the file, switching browsers or upgrading. **Импорт** replaces the entire ledger after confirmation. Back up the destination first. Import only your own trusted files.

The limits are 5,000 records, 1,000 payments per record and 4.5 MB per book, subject to browser storage quotas. Records are editable by the local user. The app does not verify payment, sign contracts, transfer funds or synchronize with counterparties.

See [security notes](../SECURITY.md) before using any personal data.
