# Documentação do sistema – Gerenciamento de Estoque

**Estudante:** Leonardo Alexandre  
**Turma:** Desenvolvimento de Sistemas 2/4  
**Unidade curricular:** Programação de Aplicativos  
**Projeto:** Sistema de Gerenciamento de Estoque

## 1. Objetivo
O objetivo do sistema é ajudar uma loja pequena a controlar os produtos que tem no estoque.
Com ele da pra cadastrar, consultar, editar e excluir produtos. Também tem um aviso que mostra quando a quantidade de algum produto está baixa.

## 2. Problema que o sistema resolve
Quando o controle é feito só no papel ou em planilhas, pode acabar sendo dificil saber a quantidade certa dos produtos. O sistema ajuda a deixar essas informações mais organizadas em um só lugar.

## 3. Requisitos funcionais
- RF01: cadastrar um produto.
- RF02: mostrar a lista dos produtos cadastrados.
- RF03: consultar um produto pelo código.
- RF04: alterar as informações de um produto.
- RF05: excluir um produto.
- RF06: avisar quando o produto tiver 5 unidades ou menos.

## 4. Requisitos não funcionais
- RNF01: a interface deve ser simples e facil de usar.
- RNF02: os dados devem ficar salvos no banco SQLite.
- RNF03: nome e categoria são obrigatorios.
- RNF04: quantidade e preço não podem ser negativos.
- RNF05: o sistema deve mostrar mensagens quando acontecer algum erro.

## 5. Tecnologias usadas
O React foi usado para criar as telas do sistema. O FastAPI recebe as solicitações e faz a ligação com o banco SQLite. Já o hook `useProdutos` ajuda a organizar as funções de carregar, salvar e excluir os produtos.

## 6. Modelagem do banco de dados

Tabela: `produtos`

| Campo | Tipo | Regra |
|---|---|---|
| id | INTEGER | Chave primária, criada automaticamente |
| nome | TEXT | Obrigatório |
| categoria | TEXT | Obrigatório |
| quantidade | INTEGER | Obrigatório, maior ou igual a zero |
| preco | REAL | Obrigatório, maior ou igual a zero |

### Relacionamentos
Nessa primeira versão o sistema usa apenas a tabela `produtos`, então não tem relacionamento com outras tabelas. O campo `id` serve para identificar cada produto.

### Comando SQL
```sql
CREATE TABLE produtos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    categoria TEXT NOT NULL,
    quantidade INTEGER NOT NULL CHECK (quantidade >= 0),
    preco REAL NOT NULL CHECK (preco >= 0)
);
```

## 7. Operações CRUD
- Create: cadastrar um produto pelo formulário.
- Read: mostrar e consultar os produtos.
- Update: editar os dados de um produto.
- Delete: excluir um produto.

## 8. Organização do projeto
O projeto foi dividido em duas partes. A pasta `backend` tem a API e a parte que acessa o banco de dados. Já a pasta `frontend` tem as telas, os estilos e o hook que faz a comunicação com a API.

## 9. Segurança e validações
A API confere os dados recebidos e não deixa cadastrar quantidade ou preço negativos. Também usa parâmetros nas consultas SQL e verifica se o produto existe antes de editar ou excluir.

## 10. Conclusão
O projeto é uma forma simples de ajudar uma loja a controlar seu estoque. Ele junta as principais funções de cadastro e organização dos produtos, deixando mais facil consultar as informações. No futuro, poderia ser melhorado com login de usuários, cadastro de fornecedores e um histórico de entrada e saída de produtos.