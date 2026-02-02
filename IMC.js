function calcularIMC () {
    // Entrada
    let peso = document.getElementById("quilogramas").value
    let altura = document.getElementById("altura").value
    // Processamento
    let IMC = peso / (altura * altura);
    
    // Saída
    document.getElementById("resultado").textContent = "O valor final é: " + IMC;
    if (IMC < 18,5){
        document.getElementById("classificação").textContent = "Seu IMC está baixo, procure um nutricionista.";
    }
    else if (IMC <= 24,9) {
        document.getElementById("classificação").textContent = "Seu IMC está normal.";
    }
    else if (IMC > 24,9) {
        document.getElementById("classificação").textContent = "Seu IMC está alto, indicando sobrepeso. Procure um nutricionista ou médico.";
    }
    else {textContent = "Seu IMC está muito alto, indicando algum tipo de obesidade. Procure um nutricionista ou médico imediatamente!"}
}
 
        
        