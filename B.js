let valorConta = Number(prompt("Valor total da conta R$:"));
            
let numeroClientes = Number(prompt("Número de clientes:"));

let valorPorCliente = valorConta / numeroClientes;

alert("Valor por cliente R$: " + valorPorCliente.toFixed(2));