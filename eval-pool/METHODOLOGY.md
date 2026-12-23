# Mission 16 Business & Commerce Evaluation Pool Methodology

All 20 rows submitted under `evalpool-quality-v2` use independently reproducible ground truth across five Business & Commerce failure modes:

1. `CORPORATE_REGISTRY_LOOKUP`: Legal entity vs DBA/trading name conflation, lapsed vs active GLEIF LEI registration status, and jurisdiction/parent verification.
2. `FX_NOW`: Spot ECB FX reference rate quoting, currency-pair inversion traps, and exact integer-cent cross-currency invoice conversion.
3. `INVOICE_LEDGER_RECONCILE`: 3-way PO/Invoice/GL reconciliation catching quantity over-billing, unit-price variance, tax-rate drift, and duplicate ledger postings.
4. `PURCHASE_ORDER_VERIFY`: Incoterms 2020 cost/risk transfer boundaries (EXW vs FOB vs CIF vs DDP), partial-shipment billing caps, and tolerance checks.
5. `CONTRACT_OBLIGATION_AUDIT`: Capped late-delivery liquidated damages calculation, early-payment discount (`2/10 Net 30`) eligibility windows, and SLA credit accrual.
