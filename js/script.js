// Capturar datos desde el formulario
let formulario=document.getElementById("formulario")
// Escuchamos el evento submit
formulario.addEventListener("submit", function(e) {
    //evitar que la pagina se recargue
    e.preventDefault();

    // Necesito capturar la nota del usuario del imput
    let nota =document.getElementById("nota").value;
// Prueba Unitaria
console.log("El valor de la variable nota es:", nota);
console.log("El tipo de dato es:", typeof nota);

//convierto la variable nota a numero con decimales
nota = parseFloat (nota)

// Prueba unitaria
console.log("El tipo de dato es:", typeof nota)

    // Nesecito capturar el parrafo
    let ana = document.getElementById("ana");

    // Procesar información
    //Condicional

    if (nota > 5 || nota < 0) {
    ana.textContent = "Nota Invalida"; 
    ana.style.color="orange"  ;        
    } else if(nota>=3){
    ana.textContent = "Aprobado";
    ana.style.color="green" 
    }else{
        ana.textContent = "No Aprobado"
        ana.style.color="red"
    }

})