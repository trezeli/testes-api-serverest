# Achados exploratórios
Não há requisito escrito para estes pontos, por isso são sugestões de melhoria, e não bugs confirmados.

## 1. Senha com 1 caractere é aceita
- **Passos:** POST /usuarios com "password": "1" e e-mail novo.
- **Obtido:** 201, cadastro realizado.
- **Sugestão:** definir tamanho mínimo. **Severidade sugerida:** média.

## 2. Nome só com espaços é aceito
- **Passos:** POST /usuarios com "nome": "   " e e-mail novo.
- **Obtido:** 201, cadastro realizado.
- **Sugestão:** rejeitar nome em branco. **Severidade sugerida:** baixa.
