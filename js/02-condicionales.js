//pedir la edad y decir si es mayor de edad : crear un algoritmo que pida la edad del usuario y determinar si es mayor de edad (18 años o mas)
const edad = parseInt(prompt("ingrese su edad : "));
console.log(edad);
// if es el condicional de si ,la palabra entonces en un juego de {} else significa sino
if (edad >= 18) {
  alert("sos mayor de edad");
} else {
  alert("sos menor de edad");
}
