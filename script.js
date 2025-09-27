function gerarTabuada() {
  const numero = document.getElementById('numero').value;
  const resultado = document.getElementById('resultado');

  if (numero === '') {
    resultado.innerHTML = '<p>Por favor, digite um número.</p>';
    return;
  }

  let n = parseInt(numero);
  let tabuada = `<h3>Tabuada do ${n}</h3>`;
  
  for (let i = 1; i <= 10; i++) {
    tabuada += `<p>${n} x ${i} = ${n * i}</p>`;
  }

  resultado.innerHTML = tabuada;
}
