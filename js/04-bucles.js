// los bucles son tres :
//for ,wile, do-wile

/*
wile
wile(condicion logica) {
todas las lineas de codigo que quiero repetir varias veces agregamos una linea que la tienda a que la condicion logica no se cumpla}

*/

//let bateria = 100
//while( bateria> 0 ){
//  console.log('el telefono sigue encendido....' + bateria)
// bateria -= 5 // bateria= bateria - 5
//}

//bucle do-while :
/* do{
todas las lineas que quieramos repertir varias veces 
alguna linea que haga que la condicion logica se deje de cumplir 
  
}while (condicion logica )
*/

//let saldo = 10000;
/*
do{
const opcion = prompt(
  "ingresa la opcion : 1- consultas el saldo , 2- ingresar dinero  3- extraer dindero",
);

switch (opcion) {
  case "1":
    console.log(`saldo disponible: $${saldo} `);
    break;
  case "2":
    const deposito = parseFloat(
      prompt("Agrega el dinero que quieres ingresar en tu cuenta"),
    );
    //incrementa el saldo
    saldo += deposito; //saldo = saldo+ deposito
    console.log(`saldo actual: $${saldo}`);
    break;
  case "3":
    const montoExtraer = parseFloat(
      prompt("ingersa el monto que quieres extraer"),
    );
    if (montoExtraer <= saldo) {
      saldo -= montoExtraer; //saldo = saldo - montoExtraer
      console.log(`retirarse $${montoExtraer}, tu saldo actual es: $${saldo}`);
    } else {
      console.log("fondos insuficientes");
    }
    break;

  default:
    console.log("ingresaste una opcion invalidad");
}
}while(confirm("¿quieres realizar otra operacion?"))
*/

//bucle for

/*
for (variable con la que se inicia ejemplo let i ;condicion logica ; incrementar o decrimentar la variable de la condicion  )

*/

const cadena =prompt("ingresa una frase");
const cadenaminuscula = cadena.toLowerCase();

for (let caracter = 0; caracter < cadena.length; caracter++){
  if (
    cadenaminuscula.charAt(caracter) === "a" ||
    cadenaminuscula.charAt(caracter) === "e" ||
    cadenaminuscula.charAt(caracter) === "i" ||
    cadenaminuscula.charAt(caracter) === "o" ||
    cadenaminuscula.charAt(caracter) === "u"
  ) {
    document.write(cadenaminuscula.charAt(caracter));
  }
}
