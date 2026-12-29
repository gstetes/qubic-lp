import coderabbitBody from '@/content/comparisons/coderabbit.md';
import exemploBody from '@/content/comparisons/exemplo.md';
import qaWolfBody from '@/content/comparisons/qa-wolf.md';
import qubicQaVsBody from '@/content/comparisons/qubic-qa-vs-mabl-momentic-greptile.md';

/** Página de comparação ("alternativas a" ou "comparar"). Os textos vêm do Growth e só entram com aprovação humana. */
export interface ComparisonPage {
    slug: string;
    /** Rota pública da página (ex.: /alternativas/coderabbit). */
    path: string;
    /** Nome curto para os links do rodapé. */
    label: string;
    /** Página de exemplo: vai com noindex, fora do sitemap, fora do rodapé e sem FAQPage. */
    example?: boolean;
    title: string;
    description: string;
    /** Data de leitura dos preços e dos dados, no formato DD/MM/AAAA. */
    dataLeitura: string;
    /** Corpo em HTML, gerado no build a partir do Markdown em `src/content/comparisons`. */
    body: string;
    faq: { question: string; answer: string }[];
    sources: { label: string; url: string }[];
}

export const COMPARISON_PAGES: ComparisonPage[] = [
    {
        slug: 'exemplo',
        path: '/comparar/exemplo',
        label: 'Exemplo',
        example: true,
        title: 'EXEMPLO · Página de comparação',
        description: 'Texto fictício para validar o modelo de página de comparação. Não é uma afirmação sobre nenhum produto.',
        dataLeitura: 'DD/MM/AAAA',
        body: exemploBody,
        faq: [
            {
                question: 'Esta página é real?',
                answer: 'Não. É um exemplo fictício, sem afirmações sobre produtos reais.',
            },
        ],
        sources: [],
    },
    {
        slug: 'coderabbit',
        path: '/alternativas/coderabbit',
        label: 'Alternativas ao CodeRabbit',
        title: 'Alternativas ao CodeRabbit: 6 opções de revisão de PR com IA',
        description:
            'Compare Greptile, Qodo, Cursor Bugbot, GitHub Copilot, Graphite e Qubic QA: como cada um cobra, para quem serve e quais os limites. Preços lidos em dez/2026.',
        dataLeitura: '29/12/2026',
        body: coderabbitBody,
        faq: [
            {
                question: 'Qual a melhor alternativa ao CodeRabbit?',
                answer: 'Depende do que falta no seu fluxo. Para outro revisor de código, Greptile, Qodo e Cursor Bugbot são as opções mais próximas. Para rodar o fluxo no seu CI e ver evidência, o Qubic QA (o CodeRabbit também oferece testes pelo Verify, em sandbox). Não há benchmark independente conclusivo entre essas ferramentas nas fontes que lemos.',
            },
            {
                question: 'O CodeRabbit é muito caro?',
                answer: 'Depende do número de PRs do seu time. A cobrança por uso passou a valer para novos clientes em 7 de dezembro de 2026, segundo o blog do CodeRabbit. Veja a página de preços oficial antes de decidir. O Verify (testes) é cobrado por uso: estimativa de 4 a 6 Agent credits (US$ 1 cada) por teste de PR, segundo a documentação, sem preço fixo (lido em 29/12/2026).',
            },
            {
                question: 'Posso usar o Qubic QA junto com o CodeRabbit?',
                answer: 'Tecnicamente são checks e comentários diferentes na mesma PR. Não testamos a combinação de forma sistemática; teste no seu repositório com o trial de 150 créditos.',
            },
            {
                question: 'Dá para testar o Qubic QA sem cartão?',
                answer: 'Sim. São 150 créditos grátis, sem cartão, válidos por 12 meses e concedidos ao primeiro workspace de cada conta.',
            },
        ],
        sources: [
            { label: 'CodeRabbit, preços (lida em 29/12/2026)', url: 'https://www.coderabbit.ai/pricing' },
            { label: 'CodeRabbit, cobrança e uso (documentação, 29/12/2026)', url: 'https://docs.coderabbit.ai/code/access-and-billing.md' },
            { label: 'CodeRabbit, blog sobre cobrança por uso (lido em 15/12/2026)', url: 'https://www.coderabbit.ai/blog/v2-review-harness-usage-based-pricing-model' },
            { label: 'CodeRabbit Verify (documentação, 29/12/2026)', url: 'https://docs.coderabbit.ai/verify/index.md' },
            { label: 'Greptile, preços (29/12/2026)', url: 'https://www.greptile.com/pricing' },
            { label: 'Qodo, preços (29/12/2026)', url: 'https://www.qodo.ai/pricing/' },
            { label: 'Cursor, blog sobre o Bugbot (11/05/2026, lido em 15/12/2026)', url: 'https://cursor.com/blog/may-2026-bugbot-changes' },
            { label: 'GitHub Copilot, planos (29/12/2026)', url: 'https://docs.github.com/en/copilot/get-started/plans' },
            { label: 'Graphite, preços (29/12/2026)', url: 'https://graphite.com/pricing' },
        ],
    },
    {
        slug: 'qa-wolf',
        path: '/alternativas/qa-wolf',
        label: 'Alternativas ao QA Wolf',
        title: 'Alternativas ao QA Wolf: 8 opções de testes E2E com IA',
        description:
            'Compare mabl, Momentic, Autify, Bug0, Testim, Reflect, testRigor e Qubic QA: modelo de cobrança, limites e para quem serve cada um. Preços lidos em dez/2026.',
        dataLeitura: '29/12/2026',
        body: qaWolfBody,
        faq: [
            {
                question: 'Qual alternativa ao QA Wolf é a mais barata?',
                answer: 'Não dá para afirmar em abstrato: as unidades de cobrança são diferentes (minutos, passos, créditos, valor fixo) e várias ferramentas não publicam preço. Entre as que publicam, o Autify Core (US$ 99/mês no anual) e o Momentic Free (US$ 50 de uso por mês) têm a entrada mais baixa em dólar; o Qubic QA começa em R$ 149 por mês. Compare com o volume real de PRs do seu time.',
            },
            {
                question: 'Existe alternativa ao QA Wolf com preço em reais?',
                answer: 'O Qubic QA cobra em reais, com planos de R$ 149, R$ 399 e R$ 999 por mês. Não levantamos outros fornecedores com preço em reais.',
            },
            {
                question: 'QA com IA substitui uma pessoa de QA?',
                answer: 'Não é o que afirmamos. Ele reduz o trabalho repetitivo; julgamento e exploração continuam sendo humanos.',
            },
            {
                question: 'Quanto tempo leva para começar a usar o Qubic QA?',
                answer: 'A instalação é guiada: conecta o GitHub, revisa e aprova uma PR com o workflow. Há trial de 150 créditos sem cartão.',
            },
        ],
        sources: [
            { label: 'QA Wolf, preços (29/12/2026)', url: 'https://www.qawolf.com/pricing' },
            { label: 'mabl, preços (29/12/2026)', url: 'https://www.mabl.com/pricing' },
            { label: 'Momentic, preços (atualizada em 21/12/2026, lida em 29/12/2026)', url: 'https://momentic.ai/pricing' },
            { label: 'Autify, preços (29/12/2026)', url: 'https://autify.com/pricing' },
            { label: 'Bug0, preços (29/12/2026)', url: 'https://www.bug0.com/pricing' },
            { label: 'Testim, preços (29/12/2026)', url: 'https://www.testim.io/pricing/' },
            { label: 'Reflect, preços (29/12/2026)', url: 'https://smartbear.com/product/reflect/pricing/' },
            { label: 'testRigor, cadastro (29/12/2026)', url: 'https://testrigor.com/sign-up/' },
            { label: 'Applitools, preços (lida em 15/12/2026)', url: 'https://applitools.com/platform-pricing/' },
            { label: 'Octomind, repositório arquivado (lido em 15/12/2026)', url: 'https://github.com/OctoMind-dev/cli' },
            { label: 'JobRise, salário de QA (blog, 2026; fonte secundária)', url: 'https://jobrise.io/pt/blog/salario-qa-tester-brasil-2026/' },
        ],
    },
    {
        slug: 'qubic-qa-vs-mabl-momentic-greptile',
        path: '/comparar/qubic-qa-vs-mabl-momentic-greptile',
        label: 'Qubic QA vs mabl, Momentic e Greptile',
        title: 'Qubic QA vs mabl, Momentic e Greptile: qual escolher?',
        description:
            'Comparação honesta do Qubic QA com mabl, Momentic e Greptile: o que cada um faz, como cobra, limites e para quem serve. Dados lidos em dez/2026.',
        dataLeitura: '29/12/2026',
        body: qubicQaVsBody,
        faq: [
            {
                question: 'Qual é melhor: Qubic QA, mabl, Momentic ou Greptile?',
                answer: 'Não há "melhor" em geral. A pergunta certa é qual problema você quer resolver: revisão de código (Greptile), plataforma de teste operada por QA (mabl, Momentic) ou testes automáticos em PRs com mudança visível (Qubic QA).',
            },
            {
                question: 'Posso usar o Qubic QA com o Greptile?',
                answer: 'São ferramentas de natureza diferente e podem coexistir na mesma PR. Não testamos a combinação de forma sistemática.',
            },
            {
                question: 'Quanto custa o Qubic QA?',
                answer: 'Starter R$ 149 por mês (1.000 créditos, 1 projeto), Pro R$ 399 (3.500 créditos, 3 projetos) e Scale R$ 999 (10.000 créditos, projetos ilimitados). Cada revisão de PR consome 20 créditos. Trial de 150 créditos sem cartão.',
            },
        ],
        sources: [
            { label: 'mabl, preços (29/12/2026)', url: 'https://www.mabl.com/pricing' },
            { label: 'mabl, blog sobre código gerado por IA (8/12/2026)', url: 'https://www.mabl.com/blog/qa-automation-testing-ai-generated-code' },
            { label: 'Momentic, preços (atualizada em 21/12/2026, lida em 29/12/2026)', url: 'https://momentic.ai/pricing' },
            { label: 'Greptile, preços (29/12/2026)', url: 'https://www.greptile.com/pricing' },
        ],
    },
];

/** Perguntas frequentes em JSON-LD (FAQPage). Os textos são os da própria página, sem `<` cru no JSON. */
export function comparisonFaqSchema(page: ComparisonPage): string {
    return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: page.faq.map(({ question, answer }) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
    }).replaceAll('<', '\\u003c');
}
