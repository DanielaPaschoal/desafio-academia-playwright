# language: pt

@desafio
Funcionalidade: Deposito de 100 no Banco QA
  Como aluno da academia
  Quero abrir o banco QA
  Para depositar 100

  Cenário: Deposito pela Tela
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env
    Quando acesso o Banco QA
    E deposito 100
    Então vejo a mensagem "Saldo adicionado com sucesso."
