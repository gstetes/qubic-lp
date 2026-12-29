import { ACTION_COSTS, PLANS, TRIAL_CREDITS, type Plan, type PlanKey } from './pricing';

/** Perfis oficiais da marca. Só entram links de perfis que existem. */
const SAME_AS = ['https://github.com/qubic-app', 'https://www.linkedin.com/company/qubic-qa'];
export const BRAND = 'Qubic';
const ALTERNATE_NAME = 'Qubic QA';

export interface StructuredDataMessages {
    faq: { items: Record<string, { question: string; answer: string }> };
    plans: { trial: string };
    pricing: { names: Record<PlanKey, string>; taglines: Record<PlanKey, string> };
}

/** Preço em reais com duas casas, como o schema.org espera (ex.: "149.00"). */
const formatPrice = (cents: number) => (cents / 100).toFixed(2);

const planOffer = (plan: Plan, messages: StructuredDataMessages) => {
    const price = formatPrice(plan.monthlyCents);

    return {
        '@type': 'Offer',
        name: messages.pricing.names[plan.key],
        description: messages.pricing.taglines[plan.key],
        price,
        priceCurrency: 'BRL',
        priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price,
            priceCurrency: 'BRL',
            referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
        },
    };
};

/**
 * JSON-LD da landing (@graph): Organization, WebSite, SoftwareApplication e FAQPage.
 * Preços e perguntas vêm das mesmas fontes da página. Sem aggregateRating: não há avaliações reais.
 * `siteUrl` é a origem pública (VITE_SITE_URL); sem ela, as URLs absolutas são omitidas.
 */
export function buildStructuredData(messages: StructuredDataMessages, siteUrl: string | undefined): string {
    const urlProps = siteUrl ? { url: siteUrl } : {};

    const graph = [
        {
            '@type': 'Organization',
            name: BRAND,
            alternateName: ALTERNATE_NAME,
            ...urlProps,
            ...(siteUrl ? { logo: `${siteUrl}/icon-512.png` } : {}),
            sameAs: SAME_AS,
        },
        {
            '@type': 'WebSite',
            name: BRAND,
            inLanguage: 'pt-BR',
            ...urlProps,
        },
        {
            '@type': 'SoftwareApplication',
            name: BRAND,
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'Web',
            ...urlProps,
            offers: [
                ...PLANS.map((plan) => planOffer(plan, messages)),
                {
                    '@type': 'Offer',
                    description: messages.plans.trial.replace('{credits}', String(TRIAL_CREDITS)),
                    price: '0.00',
                    priceCurrency: 'BRL',
                },
            ],
        },
        {
            '@type': 'FAQPage',
            mainEntity: Object.values(messages.faq.items).map(({ question, answer }) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: answer.replaceAll('{credits}', String(ACTION_COSTS.pull_request_review)),
                },
            })),
        },
    ];

    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}
