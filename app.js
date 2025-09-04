// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigoSecreto = [];
//me permite agregar inforamcion
function agregarAmigo() {
   let amigoIngresado = document.getElementById('amigoSecreto').value; 
   // Capturar valor 
   if (amigoIngresado.trim() === "") {
    alert ("Por favor inserte un mombre válido");
   } else {
    amigoSecreto.push(amigoIngresado.trim());
    //guarda los nombres sin espacios en blanco
    limpiarCaja();
    mostrarAmigos();
   }
}
function limpiarCaja() {
  document.querySelector(`#amigoSecreto`).value = ``;
}
//para mostrar nombres ingresados en pantalla
function mostrarAmigos() {
  let listaAmigos = document.getElementById("listaAmigos");
  listaAmigos.innerHTML = "";
  //recorrer el array y crar lista
  for (let i = 0; i<amigoSecreto.length; i++) {
    let li = document.createElement("li");
    li.textContent = amigoSecreto [i];
    listaAmigos.appendChild(li)
  }
}
function sortearAmigo() {
  //para validar que existan amigos en el array
  if (amigoSecreto.length === 0) {
    alert ("No existe amigo ingresado");
    return;
  }
  //indice aleatorio
  let indiceAleatorio = Math.floor(Math.random() * amigoSecreto.length);
  //para obtener un nombre sortado 
  let amigoSorteado = amigoSecreto [indiceAleatorio];
  let resultado = document.getElementById("resultado");
  //limpiar contenido anterior
  resultado.innerHTML = "";

  let li = document.createElement("li");
  li.textContent = ` El amigo secreto es: ${amigoSorteado} `;
  resultado.appendChild(li);


}