/** Página de comparação ("alternativas a" ou "comparar"). Os textos vêm do Growth e só entram com aprovação humana. */
export interface ComparisonPage {
    slug: string;
    /** Página de exemplo: vai com noindex, fora do sitemap e sem FAQPage. */
    example?: boolean;
    title: string;
    description: string;
    /** Data de leitura dos preços e dos dados, no formato DD/MM/AAAA. */
    dataLeitura: string;
    sections: { title: string; paragraphs: string[] }[];
    faq: { question: string; answer: string }[];
    sources: { label: string; url: string }[];
}

export const COMPARISON_PAGES: ComparisonPage[] = [
    {
        slug: 'exemplo',
        example: true,
        title: 'EXEMPLO · Página de comparação',
        description: 'Texto fictício para validar o modelo de página de comparação. Não é uma afirmação sobre nenhum produto.',
        dataLeitura: 'DD/MM/AAAA',
        sections: [
            {
                title: 'Como a página é organizada',
                paragraphs: [
                    'Cada página tem título, descrição, data de leitura dos dados, seções de comparação, perguntas frequentes e fontes.',
                    'Nenhum dado de terceiros aparece nesta página de exemplo.',
                ],
            },
        ],
        faq: [
            {
                question: 'Esta página é real?',
                answer: 'Não. É um exemplo fictício, sem afirmações sobre produtos reais.',
            },
        ],
        sources: [],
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
