let imcArea = document.getElementById('imcArea');
let condicaoArea = document.getElementById('condicaoArea');
let grau;

function calcularIMC(event){
  event.preventDefault();

  let pesoInput = document.getElementById('peso').value;
  let alturaInput = document.getElementById('altura').value;

  let peso = parseFloat(pesoInput);
  let altura = parseFloat(alturaInput);

  if(!peso || !altura || peso <= 0 || altura <= 0){
    alert("Por favor, preencha todos os campos com valores válidos!");
    return; 
  }

  let imc = peso / (altura * altura);

  if(imc < 18.5){
    grau = "Magreza";
  }
  else if(imc >= 18.5 && imc < 24.9){
    grau = "Peso normal";
  }
  else if(imc >= 25 && imc <= 29.9){
    grau = "Sobrepeso";
  }
  else if(imc >= 30 && imc < 34.9){
    grau = "Obesidade grau I"
  }
  else if(imc >= 35 && imc < 39.9){
    grau = "Obesidade grau II"
  }
  else if(imc > 40){
    grau = "Obesidade grau III"
  }
  
  imcArea.innerHTML = `Seu IMC é: ${imc.toFixed(2)}`
  condicaoArea.innerHTML = `${grau}`

  document.getElementById('peso').value = "";
  document.getElementById('altura').value = "";
}