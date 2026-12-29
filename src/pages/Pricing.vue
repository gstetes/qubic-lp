<script setup lang="ts">
import { Gift } from 'lucide-vue-next';
import PlanCards from '@/components/PlanCards.vue';
import { TRIAL_CREDITS } from '@/data/pricing';
import { useTranslation } from '@/i18n';
import MarketingLayout from '@/layouts/MarketingLayout.vue';

const { t } = useTranslation();
</script>

<template>
    <MarketingLayout home-href="/">
        <section class="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 text-center sm:px-6 sm:py-16">
            <div class="mx-auto flex max-w-2xl flex-col items-center gap-3">
                <h1 class="text-3xl font-extrabold tracking-tight sm:text-4xl">{{ t('landing.plans.heading') }}</h1>
                <p class="text-lg text-muted-foreground">{{ t('pricing.description') }}</p>
                <p class="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-primary-700 shadow-soft">
                    <Gift class="size-4" aria-hidden="true" />
                    {{ t('plans.trial', { credits: TRIAL_CREDITS }) }}
                </p>
            </div>
            <PlanCards />
        </section>
    </MarketingLayout>
</template>
