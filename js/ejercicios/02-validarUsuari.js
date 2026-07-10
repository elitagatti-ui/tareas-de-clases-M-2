// crear un simulador simple de loging . El algoritmo debe pedir usuario y contraseña
//si el usuario es "admin" y la contraseña es "1234", debe  mostrar acceso concedido
// de lo contrario debe mstrar usuario o contraseña incorrectos
const usuario = prompt('ingresa el usuario: ')
const password= prompt('ingresa el password: ')
//&& significa AND que seria Y   
if (usuario === 'admin' && password=== '1234'){
     alert( 'Acceso concedido, Bienvenido al Sistema ')
}else{
    alert('usuario o password incorrecto ')
}