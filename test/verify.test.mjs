import test from 'node:test';
import assert from 'node:assert/strict';
import { reconcileTradeDocument, dispatchMission16Request } from '../src/dispatcher.mjs';

test('3-way exact match returns RECONCILED_MATCH with zero floating-point drift', () => {
  const out = reconcileTradeDocument({
    po: { qty: 100, unit_price: 19.99, tax_rate_pct: 8 },
    invoice: { qty: 100, unit_price: 19.99, tax_rate_pct: 8, total: 2158.92 },
    ledger: { posted_amount: 2158.92 },
  });
  assert.equal(out.verdict, 'RECONCILED_MATCH');
  assert.equal(out.discrepancy_count, 0);
  assert.equal(out.approved_net_payable, '$2158.92');
});

test('Detects quantity over-billing, unit-price drift, and ledger mismatch simultaneously', () => {
  const out = reconcileTradeDocument({
    po: { qty: 50, unit_price: 40.0, tax_rate_pct: 10 },
    invoice: { qty: 55, unit_price: 42.0, tax_rate_pct: 10, total: 2541.0 },
    ledger: { posted_amount: 2500.0 },
  });
  assert.equal(out.verdict, 'DISCREPANCY_HOLD');
  const codes = out.discrepancies.map((d) => d.code);
  assert.ok(codes.includes('QTY_VARIANCE'));
  assert.ok(codes.includes('UNIT_PRICE_VARIANCE'));
  assert.ok(codes.includes('LEDGER_POSTING_MISMATCH'));
  assert.equal(out.approved_net_payable, '$2200.00');
});

test('Applies capped SLA late-delivery liquidated damages on PO subtotal', () => {
  const out = reconcileTradeDocument({
    po: { qty: 200, unit_price: 50.0, tax_rate_pct: 0 },
    invoice: { qty: 200, unit_price: 50.0, tax_rate_pct: 0, total: 10000.0 },
    ledger: { posted_amount: 10000.0 },
    sla: { late_days: 30, daily_penalty_pct: 0.5, cap_pct: 10 },
  });
  assert.equal(out.verdict, 'DISCREPANCY_HOLD');
  assert.equal(out.sla_penalty_credit, '$1000.00');
  assert.equal(out.approved_net_payable, '$9000.00');
});

test('Dispatcher returns 400 on missing company-registry query', async () => {
  const res = await dispatchMission16Request('GET', '/company-registry', {}, null);
  assert.equal(res.status, 400);
});

test('Dispatcher handles GET /trade-audit query parameters deterministically', async () => {
  const res = await dispatchMission16Request('GET', '/trade-audit', {
    po_qty: '10',
    po_unit_price: '25',
    po_tax_pct: '10',
    inv_qty: '10',
    inv_unit_price: '25',
    inv_tax_pct: '10',
    inv_total: '275',
    ledger_total: '275',
  }, null);
  assert.equal(res.status, 200);
  assert.equal(res.body.verdict, 'RECONCILED_MATCH');
});
