<script setup lang="ts">
import { Check, Sparkles } from 'lucide-vue-next';
import { ref } from 'vue';
import Badge from '@/components/Badge.vue';
import { useTranslation } from '@/i18n';
import { APP_LINKS, formatCents as price, formatNumber as number } from '@/data/links';
import { ACTION_COSTS as costs, CREDIT_PACK as pack, PLANS as plans, POPULAR_PLAN as POPULAR, yearlyCents, type BillingCycle, type PlanKey } from '@/data/pricing';

/** Os planos lado a lado, levando ao cadastro no app. */
const { t } = useTranslation();
const cycles: BillingCycle[] = ['monthly', 'yearly'];
const cycle = ref<BillingCycle>('monthly');

const planName = (key: PlanKey) => t(`pricing.names.${key}`);
</script>

<template>
    <div class="flex flex-col items-center gap-8">
        <div role="radiogroup" :aria-label="t('pricing.cycles.label')" class="inline-flex gap-1 rounded-xl bg-muted p-1">
            <button
                v-for="option in cycles"
                :key="option"
                type="button"
                role="radio"
                :aria-checked="cycle === option"
                :class="cycle === option ? 'bg-surface text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'"
                class="inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                @click="cycle = option"
            >
                {{ t(`pricing.cycles.${option}`) }}
                <Badge v-if="option === 'yearly'" variant="success">{{ t('pricing.yearlyDiscount') }}</Badge>
            </button>
        </div>

        <ul class="grid w-full gap-4 lg:grid-cols-3">
            <li
                v-for="plan in plans"
                :key="plan.key"
                :class="plan.key === POPULAR ? 'border-primary-400 shadow-card ring-1 ring-primary-400' : 'border-border shadow-soft'"
                class="flex flex-col gap-5 rounded-[20px] border bg-surface p-6 text-left sm:p-8"
            >
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h3 class="text-xl font-extrabold tracking-tight">{{ planName(plan.key) }}</h3>
                    <Badge v-if="plan.key === POPULAR" variant="success">
                        <Sparkles aria-hidden="true" />
                        {{ t('pricing.popular') }}
                    </Badge>
                </div>

                <p class="min-h-10 text-sm text-muted-foreground">{{ t(`pricing.taglines.${plan.key}`) }}</p>

                <div class="flex flex-col gap-1">
                    <p class="flex items-baseline gap-2">
                        <span class="text-4xl font-extrabold tabular-nums tracking-tight">{{ price(cycle === 'yearly' ? yearlyCents(plan) : plan.monthlyCents) }}</span>
                        <span class="text-sm text-muted-foreground">{{ cycle === 'yearly' ? t('pricing.perYear') : t('pricing.perMonth') }}</span>
                    </p>
                    <p v-if="cycle === 'yearly'" class="text-sm text-success-700">
                        {{ t('pricing.yearlyEquivalent', { price: price(Math.round(yearlyCents(plan) / 12)) }) }}
                    </p>
                </div>

                <ul class="flex flex-col gap-2.5 text-sm">
                    <li class="flex gap-2">
                        <Check class="mt-0.5 size-4 shrink-0 text-primary-600" aria-hidden="true" />
                        <span>
                            <strong class="font-semibold">{{ t('pricing.features.credits', { count: number(plan.credits) }) }}</strong>
                            <span class="block text-muted-foreground">
                                {{ t('pricing.features.equivalent', { reviews: number(Math.floor(plan.credits / costs.pull_request_review)), analyses: number(Math.floor(plan.credits / costs.project_analysis)) }) }}
                            </span>
                        </span>
                    </li>
                    <li class="flex gap-2">
                        <Check class="mt-0.5 size-4 shrink-0 text-primary-600" aria-hidden="true" />
                        <span>
                            {{ plan.projects === null ? t('pricing.features.unlimitedProjects') : t(plan.projects === 1 ? 'pricing.features.project' : 'pricing.features.projects', { count: plan.projects }) }}
                        </span>
                    </li>
                    <li class="flex gap-2">
                        <Check class="mt-0.5 size-4 shrink-0 text-primary-600" aria-hidden="true" />
                        <span>{{ t('pricing.features.included') }}</span>
                    </li>
                    <li v-if="plan.projects === null" class="flex gap-2">
                        <Check class="mt-0.5 size-4 shrink-0 text-primary-600" aria-hidden="true" />
                        <span>{{ t('pricing.features.support') }}</span>
                    </li>
                </ul>

                <a
                    :href="APP_LINKS.register"
                    :class="plan.key === POPULAR ? 'bg-primary-600 text-white shadow-soft hover:bg-primary-700' : 'border border-input bg-surface hover:bg-muted'"
                    class="mt-auto inline-flex h-12 items-center justify-center rounded-xl px-5 text-base font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                    {{ t('plans.choose', { plan: planName(plan.key) }) }}
                </a>
            </li>
        </ul>

        <div class="flex w-full flex-col gap-4 rounded-[20px] border border-border bg-surface p-6 text-left shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div class="flex flex-col gap-1">
                <h3 class="text-xl font-extrabold tracking-tight">{{ t('pricing.pack.title') }}</h3>
                <p class="text-sm text-muted-foreground">{{ t('pricing.pack.description') }}</p>
                <p class="text-sm text-muted-foreground">{{ t('pricing.pack.validity') }}</p>
            </div>
            <p class="text-2xl font-extrabold tabular-nums tracking-tight">
                {{ t('pricing.pack.price', { credits: number(pack.credits), price: price(pack.priceCents) }) }}
            </p>
        </div>

        <p class="text-sm text-muted-foreground">{{ t('pricing.payment') }}</p>
    </div>
</template>
