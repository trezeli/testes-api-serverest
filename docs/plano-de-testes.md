# Plano de testes

**Alvo:** API ServeRest (API pública de treino), executada localmente.
**Escopo:** cadastro de usuário, login e cadastro de produto.
**Fora do escopo:** interface, desempenho, segurança aprofundada, edição e exclusão.

## Riscos priorizados
1. Usuário sem permissão criar produto.
2. Login aceitar credencial errada.
3. Preço ou quantidade inválidos entrarem no sistema.

## Casos de teste
| ID | Cenário | Técnica | Esperado |
|----|---------|---------|----------|
| CT01 | Cadastro válido | fluxo principal | 201 |
| CT02 | E-mail repetido | exceção | 400 |
| CT03 | Senha errada | exceção | 401 |
| CT04 | Produto sem token | permissão | 401 |
| CT05 | Produto por usuário comum | permissão | 403 |
| CT06 | Preço -1 | partição inválida | 400 |
| CT07 | Preço 0 | valor-limite | 400 |
| CT08 | Preço 1 | valor-limite | 201 |
| CT09 | Preço 1.5 | partição inválida | 400 |
| CT10 | Quantidade -1 | valor-limite | 400 |
| CT11 | Quantidade 0 | valor-limite | 201 |
