/** Textos usados no llms.txt, vindos do pt-BR.json (mesmas chaves da página). */
export interface LlmsMessages {
    llms: { summary: string; faq: string };
    nav: { plans: string };
    footer: { terms: string; privacy: string };
}

/**
 * llms.txt (https://llms.txt) em Markdown: título, resumo de uma frase e links para as páginas públicas.
 * As âncoras (#planos, #faq) são as ids das seções da landing. Sem versão completa (llms-full.txt).
 */
export function buildLlmsTxt(messages: LlmsMessages, siteUrl: string): string {
    return [
        '# Qubic QA',
        '',
        `> ${messages.llms.summary}`,
        '',
        '## Páginas',
        '',
        `- [${messages.nav.plans}](${siteUrl}/#planos)`,
        `- [${messages.llms.faq}](${siteUrl}/#faq)`,
        `- [${messages.footer.terms}](${siteUrl}/termos)`,
        `- [${messages.footer.privacy}](${siteUrl}/privacidade)`,
        '',
    ].join('\n');
}
