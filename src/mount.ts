import { createSSRApp, type Component } from 'vue';
import { i18n } from './i18n';
import './style.css';

/** Cada HTML monta a sua página com o mesmo setup. */
export function createPage(page: Component) {
    return createSSRApp(page).use(i18n);
}

/** Com o HTML pré-renderizado no build, o cliente hidrata o conteúdo que já está na tela. */
export function mount(page: Component) {
    createPage(page).mount('#app');
}
