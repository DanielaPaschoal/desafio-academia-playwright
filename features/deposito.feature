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
  
  @desafio2
  Cenário: Deposito pela API
    Dado que fiz o login com o usuário do arquivo .env pela API
    Quando deposito 100 pela API
    Então a API responde com o status 201 
    E a resposta traz a mensagem "Saldo adicionado com sucesso."

