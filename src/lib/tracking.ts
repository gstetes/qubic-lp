import { APP_URL } from '@/data/links';
import { readUtm } from '@/lib/utm';

/** Ações da landing que levam ao app. */
export type LandingCta = 'comecar_gratis' | 'criar_conta' | 'ver_planos' | 'entrar';

const VISIT_FLAG = 'qubic-landing-visit';
const REFERRER_HOST = /^[a-z0-9.-]{1,100}$/;

/** Com Do Not Track ou Global Privacy Control ligados, ou sem URL do app, nada é enviado. */
function trackingAllowed(): boolean {
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

    return Boolean(APP_URL) && navigator.doNotTrack !== '1' && !gpc;
}

/** Só o host de quem enviou o visitante, e só quando é outro site. */
function referrerHost(): string {
    if (!document.referrer) {
        return '';
    }

    try {
        const { hostname } = new URL(document.referrer);

        return hostname !== location.hostname && REFERRER_HOST.test(hostname) ? hostname : '';
    } catch {
        return '';
    }
}

/** Origem da visita: utm_source, utm_medium, utm_campaign e ref, só os preenchidos. */
function eventContext(): Record<string, string> {
    const utm = readUtm(location.search);
    const context = {
        utm_source: utm.utm_source ?? '',
        utm_medium: utm.utm_medium ?? '',
        utm_campaign: utm.utm_campaign ?? '',
        ref: referrerHost(),
    };
    const fields: Record<string, string> = {};

    for (const [key, value] of Object.entries(context)) {
        if (value) {
            fields[key] = value;
        }
    }

    return fields;
}

/** Envia sem cookie e sem credenciais; keepalive deixa o envio sobreviver à navegação. */
function send(body: Record<string, string>) {
    if (!trackingAllowed()) {
        return;
    }

    fetch(`${APP_URL}/api/landing/events`, {
        method: 'POST',
        credentials: 'omit',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...body, ...eventContext() }),
    }).catch(() => {
        // Falha de rede não pode afetar a página.
    });
}

/** Uma visita por aba: a flag fica no sessionStorage e não sai do navegador. */
function firstVisitInTab(): boolean {
    try {
        if (sessionStorage.getItem(VISIT_FLAG)) {
            return false;
        }

        sessionStorage.setItem(VISIT_FLAG, '1');
    } catch {
        // Sem sessionStorage (armazenamento bloqueado), a visita é contada.
    }

    return true;
}

export function trackVisit() {
    if (trackingAllowed() && firstVisitInTab()) {
        send({ type: 'visit' });
    }
}

export function trackCta(cta: LandingCta) {
    send({ type: 'cta_click', cta });
}
