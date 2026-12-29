import { createI18n, useI18n } from 'vue-i18n';
import ptBR from './pt-BR.json';

type MessageSchema = typeof ptBR;

type Paths<T> = {
    [K in keyof T & string]: T[K] extends Record<string, unknown> ? `${K}.${Paths<T[K]>}` : K;
}[keyof T & string];

/** Todas as chaves de tradução válidas, ex.: "landing.hero.heading". */
export type TranslationKey = Paths<MessageSchema>;

export const LOCALE = 'pt-BR';

/** Chaves das perguntas da FAQ, na ordem do arquivo. A página e o JSON-LD leem a mesma lista. */
export const faqItemKeys = Object.keys(ptBR.faq.items) as (keyof typeof ptBR.faq.items)[];

export const i18n = createI18n<[MessageSchema], typeof LOCALE, false>({
    legacy: false,
    locale: LOCALE,
    messages: { [LOCALE]: ptBR },
});

/** `t` tipado pelas chaves do arquivo de mensagens. */
export function useTranslation() {
    const { t } = useI18n<{ message: MessageSchema }>();

    return { t: (key: TranslationKey, named?: Record<string, unknown>) => t(key, named ?? {}) };
}
