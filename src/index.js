// Função para validar o número do cartão de crédito (Luhn Algorithm)
function validarCartao(numero) {
	const n = numero.replace(/\D/g, '');
	let soma = 0;
	let alternar = false;
	for (let i = n.length - 1; i >= 0; i--) {
		let digito = parseInt(n.charAt(i), 10);
		if (alternar) {
			digito *= 2;
			if (digito > 9) digito -= 9;
		}
		soma += digito;
		alternar = !alternar;
	}
	return soma % 10 === 0;
}

// Função principal: identifica a bandeira e depois valida
function validarEBandeira(numero) {
	const bandeira = identificarBandeira(numero);
	if (bandeira === 'Desconhecida') return 'invalid';
	if (!validarCartao(numero)) return 'invalid';
	return bandeira;
}

function identificarBandeira(numero) {
	const n = numero.replace(/\D/g, ''); // Remove caracteres não numéricos
	// Elo: inclui mais intervalos de BINs e deve vir antes de Visa
	if (/^(4011|4312|4389|4514|4576|5041|5067|5090|6277|6362|6504|6505|6509|6516|6550)/.test(n)) {
		return 'Elo';
	}
	if (/^4/.test(n)) {
		return 'Visa';
	}
	if (/^(5[1-5]|222[1-9]|22[3-9][0-9]|2[3-6][0-9]{2}|27[01][0-9]|2720)/.test(n)) {
		return 'MasterCard';
	}
	if (/^34|^37/.test(n)) {
		return 'American Express';
	}
	if (/^(6011|65|64[4-9])/.test(n)) {
		return 'Discover';
	}
	if (/^6062/.test(n)) {
		return 'Hipercard';
	}
	return 'Desconhecida';
}


console.log(validarEBandeira('4916 3133 1892 2780')); // Visa
console.log(validarEBandeira('5500000000000004')); // MasterCard
console.log(validarEBandeira('5067147081051276')); // Elo
console.log(validarEBandeira('371449635398431')); // American Express
console.log(validarEBandeira('6011111111111117')); // Discover
console.log(validarEBandeira('6062825624254001')); // Hipercard
console.log(validarEBandeira('1234567890123456')); // invalid
console.log(identificarBandeira('4011 7810 1000 0000')); // Elo
console.log(validarEBandeira('5457 4921 6137 1139')); // Elo
console.log(validarEBandeira('5457 4921 6137 1139')); // Elo
console.log(validarEBandeira('6011 5091 8285 4277')); // Elo
console.log(validarEBandeira('6062 8221 2769 9212')); // Elo