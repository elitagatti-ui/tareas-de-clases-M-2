// cree un programa al estilo de un cajero automatico  con las siguientes opciones :
//1- consultas el saldo , 2- ingresar dinero  3- extraer dindero

const opcion = prompt(
  "ingresa la opcion : 1- consultas el saldo , 2- ingresar dinero  3- extraer dindero",
);

//if(opcion=== '1'){
//  console.log('aqui debo mostrar el saldo ')

//}else{
//  if(opcion ==='2'){
//    console.log('aqui debe ingresar el dinero')
//}else{
//if(opcion==='3'){
//  console.log('aqui debe extraer el dinero')
//}else{
//  console.log('ingresaste una opcion invalidad')
//}
//}
//}
let saldo = 10000;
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
    break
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
