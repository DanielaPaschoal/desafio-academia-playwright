export class DepositoPage {
    constructor(page) {
        this.page = page;
        this.valorDeposito = page.getByLabel('Valor do depósito');
        this.botaoAdicionarSaldo= page.getByRole('button', { name: 'Adicionar saldo' });
        this.mensagemSaldoAdicionado = page.getByText ('Saldo adicionado com sucesso.');
    }
    async preencher(valorDeposito){
        await this.valorDeposito.fill(String(valorDeposito));
    }

    async adicionarSaldo() {
        await this.botaoAdicionarSaldo.click();
    }

}