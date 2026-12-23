# Telegraph Mission 16: Business & Commerce V2 Suite (`devtino2605`)

Apache-2.0 Business & Commerce V2 Miners and zero-leakage evaluation pool material for Telegraph Season II Part 2 (`telegraphprotocol/bounties#266`).

## Live Deployed V2 Miners (`https://telegraph-v2-miners-trackb.hoaicoder0503.workers.dev`)

1. `devtino-company-registry` (`/company-registry` — `CORPORATE_REGISTRY_LOOKUP`, `VENDOR_VERIFY`): Live GLEIF LEI corporate registry lookup and trading-name vs registered legal-entity verification.
2. `devtino-sec-filings` (`/sec-filings` — `REGULATORY_FILING_MONITOR`, `B2B_IDENTITY_ENRICHMENT`): Live SEC EDGAR 10-K/10-Q/8-K filing monitor with CIK and direct accession URLs.
3. `devtino-fx-macro` (`/fx-macro` — `FX_NOW`, `MACRO_ECONOMIC_INDICATOR`): Live ECB reference FX rates (Frankfurter) with exact integer-cent invoice conversion and World Bank macro indicators.
4. `devtino-trade-audit` (`/trade-audit` — `INVOICE_LEDGER_RECONCILE`, `PURCHASE_ORDER_VERIFY`, `CONTRACT_OBLIGATION_AUDIT`): Exact integer-cent 3-way PO / Invoice / General Ledger reconciler and capped late-delivery SLA liquidated damages auditor.

## Verification

```bash
npm test
```
