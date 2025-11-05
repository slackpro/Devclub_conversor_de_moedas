const btn = document.getElementById('converter-btn');

btn.addEventListener('click', () => {
  const converterDe = document.getElementById('converterDe').value;
  const converterPara = document.getElementById('converterPara').value;
  const conversao = converterDe.concat(`_${converterPara}`);
  let inputValor = document.getElementById('valor').value;
  console.log(conversao);
  if (isNaN(inputValor)) {
    alert('Digite um número!');
    return;
  }
  const valor = (valor) => {
    if (conversao === 'BRL_USD') {
      const valorEmUSD = valor * 0.192307;
      return `US$ ${valorEmUSD.toFixed(2)}`;
    } else if (conversao === 'BRL_EURO') {
      const valorEmEURO = valor * 0.16;
      return `€ ${valorEmEURO.toFixed(2)}`;
    }
  };
  function exibirConversao() {
    const formarResultado = document.getElementById('container_resultado');

    let exibirValorFormatado1, logo1, moeda1;
    let exibirValorFormatado2, logo2, moeda2;

    if (conversao === 'BRL_USD') {
      const real = Number(inputValor);
      exibirValorFormatado1 = `R$ ${real.toFixed(2)}`;
      logo1 = `src="./assets/brasil 2.png" alt="Real"`;
      moeda1 = `Real`;
      exibirValorFormatado2 = valor(inputValor);
      logo2 = `src='./assets/dolar.png' alt='Dolar'`;
      moeda2 = 'Dólar Americano';
    } else if (conversao === 'BRL_EURO') {
      const real = Number(inputValor);
      exibirValorFormatado1 = `R$ ${real.toFixed(2)}`;
      logo1 = `src="./assets/brasil 2.png" alt="Real"`;
      moeda1 = `Real`;
      exibirValorFormatado2 = valor(inputValor);
      logo2 = `src='./assets/euro.png' alt='EURO'`;
      moeda2 = 'EURO';
    }

    // const valorMoeda1 = document.getElementById('valor-moeda1');
    // valorMoeda1.innerHTML = inputValor;

    formarResultado.innerHTML = `<div class='resultado' id='resultado'>
    <img id='img_1' ${logo1} />
    <p class='moeda' id='moeda1'>${moeda1}</p>
    <p class='valor-moeda' id='valor-moeda1'>${exibirValorFormatado1}</p>
    </div>
    <img class='seta' src='./assets/seta.png' alt='Seta' />
    <div class='resultado'>
    <img id='img_2' ${logo2} />
    <p class='moeda' id='moeda2'>${moeda2}</p>
    <p class='valor-moeda' id='valor-moeda2'>${exibirValorFormatado2}</p></div>`;
  }
  exibirConversao();
});
