import {DEFAULT_DECIMAL_PLACES, multiplyMoney, percentOfMoney, roundToCurrency, subtractMoney, sumMoney} from "../../core/helpers/money";
import type {DepositType} from "../constants";

/** What a quote's totals are made of: one line's price, count and discount. */
export type PlanLineAmounts = {quantity: number; unitPrice: number; discount?: number};
export type PlanTotals = {subtotal: number; discount: number; total: number; deposit: number};

/**
 * One line's total at the plan currency's `decimals` (GLB-08): price × quantity less its discount, never below zero.
 * Shared by the server and the quote form's running total, so both show the same amount.
 */
export function lineTotal(line: PlanLineAmounts, decimals = DEFAULT_DECIMAL_PLACES): number {
    return Math.max(0, subtractMoney(multiplyMoney(line.unitPrice, line.quantity, decimals), line.discount ?? 0, decimals));
}

/**
 * Subtotal before line discounts, the discounts, the total, and the deposit it asks for, at the plan currency's
 * `decimals`: a percent deposit in a currency without decimals is a whole amount (TD-B38).
 */
export function planTotals(lines: readonly PlanLineAmounts[], depositType: DepositType, depositValue = 0, decimals = DEFAULT_DECIMAL_PLACES): PlanTotals {
    const subtotal = sumMoney(lines.map((line) => multiplyMoney(line.unitPrice, line.quantity, decimals)), decimals);
    const total = sumMoney(lines.map((line) => lineTotal(line, decimals)), decimals);
    const deposit = depositType === "fixed"
        ? Math.min(roundToCurrency(depositValue, decimals), total)
        : depositType === "percent" ? percentOfMoney(total, Math.min(depositValue, 100), decimals) : 0;
    return {subtotal, discount: subtractMoney(subtotal, total, decimals), total, deposit};
}
