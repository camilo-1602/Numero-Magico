// ===============================
// MENSAJE DE BIENVENIDA
// ===============================

window.onload = function(){

    Swal.fire({
        title: "🔹Bienvenido al Juego del Número Mágico🔹",
        html: `
        Debes adivinar un número entre <b>1 y 100</b>.<br><br>
        Tienes un máximo de <b>10 intentos</b>.<br><br>
        Después de cada intento el juego te dirá si el número mágico es
        <b>mayor 🔝</b> o <b>menor ⬇️</b>.
        `,
        iconHtml: "🔮",
        confirmButtonText: "¡Empezar!"
    });
};

// ===============================
// GENERAR EL NÚMERO ALEATORIO
// ===============================

let numeroMagico = Math.floor(Math.random() * 100) + 1;


// ===============================
// VARIABLES DEL JUEGO
// ===============================

let intentos = 1;
let maxIntentos = 10;
let listaIntentos = [];


// ===============================
// OBTENER ELEMENTOS DEL HTML
// ===============================

let inputNumero = document.getElementById("numeroUsuario");
let botonIntentar = document.getElementById("botonIntentar");
let mensaje = document.getElementById("mensaje");
let contador = document.getElementById("contador");
let numerosIntentados = document.getElementById("numerosIntentados");
let botonReiniciar = document.getElementById("reiniciar");


// ===============================
// FUNCIÓN CUANDO EL USUARIO INTENTA
// ===============================

botonIntentar.addEventListener("click", function(){

    // verificar si el campo está vacío
    if(inputNumero.value === ""){

        Swal.fire({
            title: "⚠️ Campo vacío",
            text: "Por favor ingresa un número entre 1 y 100.",
            icon: "warning",
            confirmButtonColor: "#2575fc"
        });

        return; // detiene la ejecución
    }
    let numeroUsuario = Number(inputNumero.value);

    // Guardamos el número en la lista + una flecha para indicar mejor
    let indicador = "";

    // Verificamos si el número es menor o mayor al número mágico
    if(numeroUsuario < numeroMagico){
        indicador = "🔝"; 
    }
    else if(numeroUsuario > numeroMagico){
        indicador = "⬇️"; 
    }
    else{
        indicador = "🎖️"; 
    }

    // Guardamos el número junto con la flecha
    listaIntentos.push(numeroUsuario + " " + indicador);

    // Mostramos la lista
    numerosIntentados.textContent = listaIntentos.join("   ");

    // Mostramos los números usados
    numerosIntentados.textContent = listaIntentos.join(",");

    // ===============================
    // SI EL USUARIO ACIERTA
    // ===============================

    // FUNCIÓN DE CONFETI
    function lanzarConfeti(){

        confetti({
            particleCount: 150, // cantidad de confeti
            spread: 90, // qué tanto se dispersa
            origin: { y: 0.6 } // desde donde aparece
        });

    }
    if(numeroUsuario === numeroMagico){

        lanzarConfeti(); // dispara el confeti
        Swal.fire({
          title: "🎉 ¡Felicidades! 🎉",
          text: "Adivinaste el número mágico: " + numeroMagico,
          iconHtml: "🏆",
          confirmButtonText: "Jugar de nuevo"
        });

        terminarJuego();
    }

    // ===============================
    // SI FALLA
    // ===============================
    else{

        if(intentos === maxIntentos){

            Swal.fire({
                title: "🚨 Juego terminado 🚨",
                text: "Se acabaron tus intentos. El número mágico era: " + numeroMagico,
                iconHtml: "📢",
                confirmButtonText: "Intentar otra vez"
            });

            terminarJuego();

        }
        else{

            if(numeroUsuario < numeroMagico){
                mensaje.textContent = "El número mágico es MAYOR";
            }
            else{
                mensaje.textContent = "El número mágico es MENOR";
            }

            intentos++;
            contador.textContent = intentos;
        }

    }

    // limpiar el input
    inputNumero.value = "";
});


// ===============================
// FUNCIÓN PARA TERMINAR EL JUEGO
// ===============================

function terminarJuego(){
    
    inputNumero.disabled = true;
    
    botonIntentar.disabled = true;

    botonReiniciar.style.display = "inline";
}


// ===============================
// REINICIAR JUEGO
// ===============================

botonReiniciar.addEventListener("click", function(){

    // generar nuevo número
    numeroMagico = Math.floor(Math.random() * 100) + 1;

    // reiniciar variables
    intentos = 1;
    listaIntentos = [];

    // limpiar textos
    mensaje.textContent = "";
    numerosIntentados.textContent = "";
    contador.textContent = "1";

    // activar input y botón
    inputNumero.disabled = false;
    botonIntentar.disabled = false;

    // ocultar botón reiniciar
    botonReiniciar.style.display = "none";
});