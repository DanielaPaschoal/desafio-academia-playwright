export class BancoPage {
    constructor (page) {
        this.page = page;
        this.botaoEntrar = page.locator('.module-card', { hasText: 'Banco QA' }).getByRole('button', { name: 'Acessar' });
    }

    async acessarBanco() {
        await this.botaoEntrar.click();
    }
}
