//Realiza un script que pida número de filas y columnas y escriba una tabla. Dentro de cada una de las celdas deberá escribirse un número consecutivo en orden descendente. Si, por ejemplo, la tabla es de 7×5 los números irán del 35 al 1.

const pantalla = document.getElementById('pantalla')
const filas = parseInt(prompt('ingresa el numero de fila'))
const columnas =parseInt( prompt('ingresa el numero de columnas'))
let celdas = filas * columnas
//pantalla.textContent = "hola mundo";
let tabla = `<table class="table table-striped"><tbody></tbody>`

for(let indicefilas=1 ; indicefilas <= filas; indicefilas++ ){
         tabla +=`<tr>`
         for(let indicecolumnas =1 ;indicecolumnas <= columnas ; indicecolumnas++){
         tabla += `<td>${celdas--}</td>`
         }
         tabla += `</tr>`
}
tabla += `  </tbody></table>` 
pantalla.innerHTML = tabla
 


