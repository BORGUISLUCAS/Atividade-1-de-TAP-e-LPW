let preco = Number(prompt("Preço do produto R$:"));


let avista = preco * 0.90;


let parcela = preco / 3;


alert("Preço R$: " + preco.toFixed(2) +
      "\nÀ Vista R$: " + avista.toFixed(2) +
      "\nOu 3x de R$: " + parcela.toFixed(2));