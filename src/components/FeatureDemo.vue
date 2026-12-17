<script setup lang="ts">
import { CircleCheck, CircleX, FileCode2, GitPullRequest, ScanSearch, Sparkles, Stethoscope, type LucideIcon } from 'lucide-vue-next';
import { ref } from 'vue';
import Mascot from '@/components/Mascot.vue';
import Badge from '@/components/Badge.vue';
import { vReveal } from '@/directives/reveal';
import { useTranslation } from '@/i18n';

/** Card de exemplo com o resultado de cada etapa do Qubic. Os dados são ilustrativos e fixos. */
type DemoTab = 'analysis' | 'review' | 'triage';

const { t } = useTranslation();

const tabs: { key: DemoTab; icon: LucideIcon }[] = [
    { key: 'analysis', icon: ScanSearch },
    { key: 'review', icon: GitPullRequest },
    { key: 'triage', icon: Stethoscope },
];
const active = ref<DemoTab>('analysis');

/**
 * Os três painéis ficam sempre no HTML (o texto chega ao buscador sem JavaScript) e se sobrepõem na mesma célula
 * do grid. Só o ativo aparece; a troca de aba é um cross-fade.
 */
const panelClass = (key: DemoTab) => [
    'col-start-1 row-start-1 self-start rounded-[20px] border border-border bg-surface shadow-card transition-[opacity,visibility] duration-300 motion-reduce:transition-none',
    active.value === key ? 'visible opacity-100' : 'invisible opacity-0',
];

const scenarios = [
    { key: 'signup', critical: true },
    { key: 'login', critical: true },
    { key: 'reset', critical: false },
    { key: 'export', critical: false },
] as const;

const reviewTests = [
    { key: 'limit', passed: true },
    { key: 'below', passed: true },
    { key: 'counter', passed: false },
] as const;

const triageRows = ['cause', 'where', 'evidence', 'suggestion'] as const;

/** Setas mudam de aba, como pede o padrão de abas da WAI-ARIA. */
const move = (event: KeyboardEvent, index: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;

    if (!step) {
        return;
    }

    const next = tabs[(index + step + tabs.length) % tabs.length];
    active.value = next.key;
    document.getElementById(`demo-tab-${next.key}`)?.focus();
};
</script>

<template>
    <div class="flex flex-col gap-6">
        <div role="tablist" :aria-label="t('landing.demo.tabsLabel')" class="mx-auto flex w-full max-w-xl gap-1 overflow-x-auto rounded-xl bg-muted p-1">
            <button
                v-for="(tab, index) in tabs"
                :id="`demo-tab-${tab.key}`"
                :key="tab.key"
                type="button"
                role="tab"
                :aria-selected="active === tab.key"
                :aria-controls="`demo-panel-${tab.key}`"
                :tabindex="active === tab.key ? 0 : -1"
                :class="active === tab.key ? 'bg-surface text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'"
                class="inline-flex min-h-10 flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                @click="active = tab.key"
                @keydown="move($event, index)"
            >
                <component :is="tab.icon" class="size-4" aria-hidden="true" />
                {{ t(`landing.demo.tabs.${tab.key}`) }}
            </button>
        </div>

        <div class="mx-auto grid w-full max-w-3xl">
            <div id="demo-panel-analysis" role="tabpanel" aria-labelledby="demo-tab-analysis" :class="panelClass('analysis')">
                <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5 sm:px-6">
                    <div class="flex items-center gap-3">
                        <Mascot state="happy" size="sm" />
                        <div>
                            <p class="font-bold">{{ t('landing.demo.analysis.title') }}</p>
                            <p class="text-sm text-muted-foreground">{{ t('landing.demo.analysis.summary') }}</p>
                        </div>
                    </div>
                    <Badge variant="success"><CircleCheck aria-hidden="true" />{{ t('landing.demo.analysis.status') }}</Badge>
                </div>
                <ul class="divide-y divide-border">
                    <li v-for="(scenario, index) in scenarios" :key="scenario.key" v-reveal="index * 80" class="flex items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
                        <span class="flex min-w-0 items-center gap-3 text-sm font-medium">
                            <FileCode2 class="size-4 shrink-0 text-primary-600" aria-hidden="true" />
                            <span class="truncate">{{ t(`landing.demo.analysis.scenarios.${scenario.key}`) }}</span>
                        </span>
                        <span class="flex shrink-0 gap-1.5">
                            <Badge v-if="scenario.critical" variant="warning">{{ t('landing.demo.analysis.critical') }}</Badge>
                            <Badge variant="info">{{ t('landing.demo.analysis.covered') }}</Badge>
                        </span>
                    </li>
                </ul>
                <p class="rounded-b-[20px] border-t border-border bg-muted/50 px-5 py-4 text-sm text-muted-foreground sm:px-6">
                    {{ t('landing.demo.analysis.footer') }}
                </p>
            </div>

            <div id="demo-panel-review" role="tabpanel" aria-labelledby="demo-tab-review" :class="panelClass('review')">
                <div class="flex flex-col gap-1 border-b border-border p-5 sm:px-6">
                    <p class="flex items-center gap-2 font-bold">
                        <GitPullRequest class="size-4 text-primary-600" aria-hidden="true" />
                        {{ t('landing.demo.review.title') }}
                    </p>
                    <p class="text-sm text-muted-foreground">{{ t('landing.demo.review.pr') }}</p>
                </div>
                <div class="flex flex-col gap-4 p-5 sm:px-6">
                    <div class="rounded-xl border border-border">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
                            <span class="text-sm font-bold">{{ t('landing.demo.review.check') }}</span>
                            <span class="text-xs text-muted-foreground">{{ t('landing.demo.review.checkStatus') }}</span>
                        </div>
                        <ul class="flex flex-col gap-2.5 px-4 py-3 text-sm">
                            <li v-for="(test, index) in reviewTests" :key="test.key" v-reveal="index * 120" class="flex items-center gap-2.5">
                                <CircleCheck v-if="test.passed" class="size-4 shrink-0 text-success-700" aria-hidden="true" />
                                <CircleX v-else class="size-4 shrink-0 text-danger-700" aria-hidden="true" />
                                {{ t(`landing.demo.review.tests.${test.key}`) }}
                            </li>
                        </ul>
                    </div>
                    <div class="flex gap-3">
                        <Mascot state="alert" size="sm" />
                        <div class="flex flex-col items-start gap-2 rounded-xl rounded-tl-sm bg-muted px-4 py-3 text-sm">
                            <Badge variant="danger">{{ t('landing.demo.review.verdict') }}</Badge>
                            <p>{{ t('landing.demo.review.comment') }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div id="demo-panel-triage" role="tabpanel" aria-labelledby="demo-tab-triage" :class="panelClass('triage')">
                <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5 sm:px-6">
                    <p class="flex items-center gap-2 font-bold">
                        <CircleX class="size-4 text-danger-700" aria-hidden="true" />
                        {{ t('landing.demo.triage.title') }}
                    </p>
                    <Badge variant="danger"><Sparkles aria-hidden="true" />{{ t('landing.demo.triage.kind') }}</Badge>
                </div>
                <dl class="grid gap-2 p-5 sm:grid-cols-[9rem_1fr] sm:gap-4 sm:px-6">
                    <template v-for="row in triageRows" :key="row">
                        <dt class="pt-2 text-sm font-bold text-muted-foreground sm:pt-0">{{ t(`landing.demo.triage.${row}`) }}</dt>
                        <dd :class="row === 'where' || row === 'evidence' ? 'break-all rounded-lg bg-muted px-3 py-1.5 font-mono text-xs' : 'text-sm'">
                            {{ t(`landing.demo.triage.${row}Text`) }}
                        </dd>
                    </template>
                </dl>
            </div>
        </div>
    </div>
</template>
