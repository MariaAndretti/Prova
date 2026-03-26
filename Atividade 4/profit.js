
        function calculateNetProfit(venda, custo, operacional) {
            if (venda < 0 || custo < 0 || operacional < 0 || 
                isNaN(venda) || isNaN(custo) || isNaN(operacional)) {
                throw new Error("Valores inválidos!");
            }
            
            let lucro = venda - custo - operacional;
            return parseFloat(lucro.toFixed(2));
        }

        function calc() {
            let v = Number(document.getElementById('venda').value);
            let c = Number(document.getElementById('custo').value);
            let o = Number(document.getElementById('operacional').value);
            
            try {
                let lucro = calculateNetProfit(v, c, o);
                document.getElementById('res').innerHTML = `Lucro: R$ ${lucro}`;
            } catch(e) {
                document.getElementById('res').innerHTML = `Erro: ${e.message}`;
            }
        }
 {
    module.exports = { calculateNetProfit };
}