# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
4. Rode os testes: `npm test`
5. Veja o relatório: `npm run report`

Para ver o navegador abrindo: `npm run test:headed`
Para rodar só uma tag: `npm test -- --grep "@login"`
Para abir o site: `npx playwright codegen *LINK*`


##  Repositorio Git Hub

Fazer uma única vez, num repositório novo (ainda não configurado):
1. Intale o git no projeto: `git init`
2. Verifique a situação dos arquivos que estão subindo: `git status`
3. Prepara os arquivos para o commit: `git add .`
4. Registre a alteração: `git commit -m "Projeto da academia: Desafio"`
5. Conecta o repositorio local a do Github: `git remote add origin https://github.com/USUARIO/Nome-do-Repositorio.git`
6. Renomeia a branch para main: `git branch -M main`
7. Envia o commit para o GitHub: `git push -u origin main`


Fazer a cada alteração nova para subir um commit novo:
1. Prepara os arquivos para o commit: `git add .`
2. Registre a alteração: `git commit -m "Projeto da academia: Desafio"`
3. Envia o commit para o GitHub:`git push`
