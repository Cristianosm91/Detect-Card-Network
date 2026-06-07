# 💳 Detect Card Network

Um utilitário em JavaScript (Node.js) desenvolvido para identificar automaticamente a bandeira de um cartão de crédito ou débito a partir do seu número (BIN/IIN). 

O script utiliza Expressões Regulares (Regex) para validar e rotear os prefixos, oferecendo suporte rápido às principais bandeiras do mercado global e brasileiro.

## 🚀 Funcionalidades

O sistema recebe o número do cartão (como *String* ou *Number*), higieniza a entrada removendo qualquer caractere não numérico e identifica as seguintes bandeiras:

*   **Visa**
*   **Mastercard**
*   **American Express**
*   **Elo**
*   **Hipercard**
*   **Discover**
*   **Diners Club International**
*   **Cabal**
*   **Sorocred (Afinz)**
*   **Credz**
*   **Banescard**

Retorna `'Unknown'` caso o número não corresponda a nenhum dos padrões mapeados.

## 📋 Pré-requisitos

Para executar este projeto, você precisará ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

## 🔧 Como Executar

1. Clone o repositório ou baixe os arquivos do projeto.
2. Abra o terminal na raiz do projeto.
3. Execute o script principal utilizando o Node.js:

```bash
    node .\src\index.js
    ```

## 💻 Uso e Estrutura do Código

A função principal `detectCardNetwork(cardNumber)` está preparada para ser exportada e utilizada em outros módulos (`module.exports`).

**Exemplo de uso:**

```javascript
const { detectCardNetwork } = require('./src/index.js');

const bandeira = detectCardNetwork('4539993451917775');
console.log(bandeira); // Retorno: 'Visa'

## Testes Manuais
O arquivo index.js já conta com uma suíte de testes simples no final do código via console.log. Ao executar o script, a saída esperada no terminal será semelhante a:

Plaintext
Teste 1: Visa
Teste 2: Mastercard
Teste 3: American Express
Teste 4: Hipercard
Teste 5: Sorocred
Teste 6: Discover
Teste 7: Diners Club International
Teste 8: Unknown