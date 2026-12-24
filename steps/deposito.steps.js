import { expect } from '@playwright/test';
import { When, Then } from '../support/bdd.js';
import { BancoPage } from '../pages/BancoPage.js';
import { DepositoPage } from '../pages/Deposito.Page.js';

When('acesso o Banco QA', async ({page}) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.acessarBanco()
});

When('deposito {int}', async ({page}, valorDeposito) => {
    const depositoPage = new DepositoPage(page);
    await depositoPage.preencher(valorDeposito);
    await depositoPage.adicionarSaldo();
});


Then('mensagem {string}', async ({page}, mensagemSaldoAdicionado) => {
    const depositoPage = new DepositoPage(page);
    await expect(depositoPage.mensagemSaldoAdicionado).toBeVisible(mensagemSaldoAdicionado);
});
