function detectCardNetwork(cardNumber) {
  const number = String(cardNumber).replace(/\D/g, '');
  if (!number) {
    return 'Unknown';
  }

  const prefix1 = number.slice(0, 1);
  const prefix2 = number.slice(0, 2);
  const prefix3 = number.slice(0, 3);
  const prefix4 = number.slice(0, 4);
  const prefix6 = number.slice(0, 6);
  const prefixNumeric4 = Number(prefix4);

  // More-specific patterns first so longer prefixes win over shorter ones.
  if (/^(4011|4312|4389|6504|6505|5090)/.test(number)) {
    return 'Elo';
  }

  if (/^3(0[0-5]|[68])/.test(number)) {
    return 'Diners Club International';
  }

  if (/^34|^37/.test(number)) {
    return 'American Express';
  }

  if (/^6062|^3841/.test(number)) {
    return 'Hipercard';
  }

  if (/^65/.test(number) || /^6011/.test(number) || /^64[4-9]/.test(number)) {
    return 'Discover';
  }

  if (/^5[1-5]/.test(number) || (prefixNumeric4 >= 2221 && prefixNumeric4 <= 2720)) {
    return 'Mastercard';
  }

  if (/^5899|^6042|^6304/.test(number)) {
    return 'Cabal';
  }

  if (/^6278|^6363/.test(number)) {
    return 'Sorocred';
  }

  if (/^6370/.test(number)) {
    return 'Credz';
  }

  if (/^6361/.test(number)) {
    return 'Banescard';
  }

  if (/^4/.test(number)) {
    return 'Visa';
  }

  return 'Unknown';
}

module.exports = {
  detectCardNetwork,
};

// Testando a função e pedindo para mostrar o resultado no terminal (console.log)
console.log("Teste 1:", detectCardNetwork('4539993451917775')); // Esperado: Visa
console.log("Teste 2:", detectCardNetwork('5407316512910272')); // Esperado: Mastercard
console.log("Teste 3:", detectCardNetwork('376537574748940'));  // Esperado: American Express
console.log("Teste 4:", detectCardNetwork('6062821556553171')); // Esperado: Hipercard
console.log("Teste 5:", detectCardNetwork('6363681775356111')); // Esperado: Elo
console.log("Teste 6:", detectCardNetwork('6363681775356111')); // Esperado: Discover
console.log("Teste 7:", detectCardNetwork('30060372868842')); // Esperado: Dinners Club
console.log("Teste 8:", detectCardNetwork('1234567890123456')); // Esperado: Unknown