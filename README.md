# Simulador de autômatos finitos
Universidade SENAI CIMATEC | Engenharia da Computação | Teoria da Computação

## Execução
1. Extraia o ZIP em uma pasta.
2. Abra `index.html` no Chrome, Edge ou Firefox. Não é necessário instalar bibliotecas ou acessar a internet.

## Arquivos
- `index.html`: código-fonte completo (HTML, CSS e JavaScript).
- `AFD.json` e `AFN.json`: modelos do experimento.
- `testes.js`: testes automatizados da lógica de simulação

## Representação
Cada modelo contém tipo, alfabeto, lista de estados, estado inicial, lista de estados finais e matriz de transições. Cada célula contém uma lista de destinos. No AFD essa lista tem exatamente um elemento; no AFN pode estar vazia ou conter múltiplos estados. A função `advance` reúne os destinos de todos os estados ativos, eliminando duplicações. A função `decision` retorna a interseção entre estados ativos e finais. Não existem transições epsilon, conforme o escopo da atividade.

## Experimento
| Entrada | AFD | AFN |
|---|---|---|
| 101 | Aceita | Aceita |
| 010 | Rejeitada | Rejeitada |
| vazia | Rejeitada | Rejeitada |
| 102 | Erro de alfabeto | Erro de alfabeto |

No AFN, depois de ler `10`, ficam ativos q0 e q1. Depois do último `1`, ficam q0 e q2. Como q2 é final, a palavra é aceita. Altere no AFD a transição de q1 com símbolo 1, de q2 para q0; a palavra 101 passa a ser rejeitada.

