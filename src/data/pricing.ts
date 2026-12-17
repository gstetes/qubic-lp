/**
 * Planos e preço de cada ação. Espelham config/billing.php do Qubic: ao reajustar lá, atualize aqui.
 * Valores em centavos; projects null = ilimitado.
 *
 * Exceção: `failure_triage` (2 créditos em config/billing.php) fica de fora. O app não oferece essa ação sozinha: a
 * triagem só roda dentro da revisão de PR, que já está paga (BillableAction::offered() e a spec de cobrança por
 * créditos). Se o app passar a vender a triagem avulsa, inclua a ação aqui e na tabela de custos.
 */
export type PlanKey = 'starter' | 'pro' | 'scale';
export type BillingCycle = 'monthly' | 'yearly';
export type BillableAction = 'project_analysis' | 'pull_request_review' | 'scenario_test';

export interface Plan {
    key: PlanKey;
    credits: number;
    projects: number | null;
    monthlyCents: number;
}

/** Anual: paga estes meses e leva 12. */
const YEARLY_PAID_MONTHS = 10;

export const TRIAL_CREDITS = 150;

export const POPULAR_PLAN: PlanKey = 'pro';

export const PLANS: Plan[] = [
    { key: 'starter', credits: 1000, projects: 1, monthlyCents: 14900 },
    { key: 'pro', credits: 3500, projects: 3, monthlyCents: 39900 },
    { key: 'scale', credits: 10000, projects: null, monthlyCents: 99900 },
];

export const ACTION_COSTS: Record<BillableAction, number> = {
    project_analysis: 100,
    pull_request_review: 20,
    scenario_test: 5,
};

export interface CreditPack {
    credits: number;
    priceCents: number;
    minCredits: number;
    maxCredits: number;
    validDays: number;
}

/** Créditos avulsos (`pack` em billing.php): um bloco de créditos por preço fixo. */
export const CREDIT_PACK: CreditPack = {
    credits: 50,
    priceCents: 890,
    minCredits: 50,
    maxCredits: 10000,
    validDays: 365,
};

export const yearlyCents = (plan: Plan) => plan.monthlyCents * YEARLY_PAID_MONTHS;
