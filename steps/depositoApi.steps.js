import { expect } from '@playwright/test';
import { Given, When, Then } from '../support/bdd.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';


Given('que fiz o login com o usuário do arquivo .env pela API', async ({request, ctx}) => {
  const usuariosApi = new UsuariosApi (request)
  ctx.resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  ctx.corpo = await ctx.resposta.json();
  ctx.token = ctx.corpo.accessToken;
  expect(ctx.corpo.accessToken).toBeTruthy();
});

When('deposito {int} pela API', async ({request, ctx}, valorDeposito) => {
  const contaApi = new ContaApi(request)
  ctx.resposta = await contaApi.depositar(ctx.token, valorDeposito);
  ctx.corpo = await ctx.resposta.json();
});

