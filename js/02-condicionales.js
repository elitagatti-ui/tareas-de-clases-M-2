//pedir la edad y decir si es mayor de edad : crear un algoritmo que pida la edad del usuario y determinar si es mayor de edad (18 años o mas)
const edad = parseInt(prompt("ingrese su edad : "));
console.log(edad);
//isnan = true =texto y es false cuando le ponemos un numero 
console.log(isNaN(edad))
//yo quiero saber si el valor indicado es numero y si no lo es que salga un mensaje de erro
//!false=true
//!true=false


//if( isNaN(edad)===false ){
     //if es el condicional de si ,la palabra entonces en un juego de {} else significa sino
if(!isNaN(edad))
    if (edad >= 18) {
  alert("sos mayor de edad");
} else {
  alert("sos menor de edad");
}else{
    alert("ingresaste valor no numerico")
}

//operadores para preguntar una igualdad == y ===

// if('10'=== 10 ){
   // alert('es verdadero')
// }else{
   // alert('es verdadero')
//}
