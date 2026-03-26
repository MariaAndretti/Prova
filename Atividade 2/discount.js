function calculateDiscount(valorTotal) {
    if (typeof valorTotal !== 'number' || isNaN(valorTotal)) {
        throw new Error("O valor deve ser um número válido");
    }
    if (valorTotal < 0) {
        throw new Error("O valor não pode ser negativo");
    }

    let percentual = 0;

    if (valorTotal > 500) {
        percentual = 20; 
    } else if (valorTotal > 100) {
        percentual = 10; 
    }

    const valorDesconto = (valorTotal * percentual) / 100;
    const valorFinal = valorTotal - valorDesconto;

    return {
        precoOriginal: valorTotal,
        percentualDesconto: percentual,
        valorDesconto: valorDesconto,
        precoFinal: valorFinal
    };
}

function processarClique() {
    const inputPreco = document.getElementById('precoInput');
    const display = document.getElementById('resultadoArea');

    const preco = parseFloat(inputPreco.value);

    try {
        if (isNaN(preco)) {
            alert("Por favor, insira um valor de compra válido.");
            return;
        }

        const res = calculateDiscount(preco);

        const fmt = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        display.style.display = 'block';
        document.getElementById('outPreco').innerText = fmt(res.precoOriginal);
        document.getElementById('outPerc').innerText = res.percentualDesconto + "%";
        document.getElementById('outEconomia').innerText = fmt(res.valorDesconto);
        document.getElementById('outFinal').innerText = fmt(res.precoFinal);

    } catch (error) {
        alert(error.message);
    }
}

document.getElementById('btnCalcular').addEventListener('click', processarClique);

 {
    module.exports = { calculateDiscount };
}