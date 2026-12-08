# Indonesia Bank Statement CSV Cleaner (BCA / Mandiri)

Live tool (runs in your browser, nothing uploads): https://arthurdubois-dev.github.io/id-statement-cleaner/

Fixes common Indonesian bank export snags for Excel, Google Sheets, and bookkeeping:
- Dot thousands + comma decimals (`1.250.000,00` -> `1250000.00`)
- `CR` / `DB` suffixes into signed numbers
- Quoted descriptions containing commas
- Separate Debit / Kredit columns
- Header and noise rows skipped