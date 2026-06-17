let jugador = "";
let vidas = 5;
let puntos = 0;
let fragmentos = 0;
let decisionesBuenas = 0;

let inventario = [];

const texto = document.getElementById("texto");
const opciones = document.getElementById("opciones");
const imagen = document.getElementById("imagen");

function actualizarPanel(){

    document.getElementById("vidas").textContent = vidas;
    document.getElementById("puntos").textContent = puntos;
    document.getElementById("fragmentos").textContent = fragmentos;

    document.getElementById("inventario").textContent =
    inventario.length > 0
    ? inventario.join(", ")
    : "Vacío";

    if(vidas <= 0){
        derrota();
    }
}

function iniciarJuego(){

    jugador = document.getElementById("nombre").value;

    if(jugador === ""){
        alert("Ingresa tu nombre");
        return;
    }

    document.getElementById("inicio").style.display = "none";
    document.getElementById("panel").classList.remove("oculto");

    document.getElementById("jugador").textContent = jugador;

    nivel1();
}

function nivel1(){

    imagen.src =
    "https://picsum.photos/700/400?random=1";

    texto.innerHTML = `
    <h2>Nivel 1: Bosque Encantado</h2>

    <p>
    Encuentras un cofre abandonado.
    </p>
    `;

    opciones.innerHTML = `
    <button onclick="abrirCofre()">
    Abrir cofre
    </button>

    <button onclick="ignorarCofre()">
    Ignorarlo
    </button>
    `;
}

function abrirCofre(){

    inventario.push("Espada");

    puntos += 20;

    actualizarPanel();

    nivel2();
}

function ignorarCofre(){

    vidas--;

    actualizarPanel();

    nivel2();
}

function nivel2(){

    imagen.src =
    "https://picsum.photos/700/400?random=2";

    texto.innerHTML = `
    <h2>Nivel 2: Puente Roto</h2>

    <p>
    Debes cruzar un puente peligroso.
    </p>
    `;

    opciones.innerHTML = `
    <button onclick="cruzarPuente()">
    Cruzar
    </button>

    <button onclick="buscarRuta()">
    Buscar otra ruta
    </button>
    `;
}

function cruzarPuente(){

    puntos += 10;

    actualizarPanel();

    nivel3();
}

function buscarRuta(){

    decisionesBuenas++;

    puntos += 15;

    actualizarPanel();

    nivel3();
}

function nivel3(){

    imagen.src =
    "https://picsum.photos/700/400?random=3";

    texto.innerHTML = `
    <h2>Nivel 3: Cueva del Dragón</h2>

    <p>
    Un dragón protege un fragmento.
    </p>
    `;

    opciones.innerHTML = `
    <button onclick="atacarDragon()">
    Atacar
    </button>

    <button onclick="hablarDragon()">
    Hablar
    </button>
    `;
}

function atacarDragon(){

    if(inventario.includes("Espada")){

        puntos += 50;
        fragmentos++;

    }else{

        vidas -= 2;
    }

    actualizarPanel();

    nivel4();
}

function hablarDragon(){

    decisionesBuenas++;

    puntos += 40;
    fragmentos++;

    actualizarPanel();

    nivel4();
}

function nivel4(){

    imagen.src =
    "https://picsum.photos/700/400?random=4";

    texto.innerHTML = `
    <h2>Nivel 4: Ciudad Perdida</h2>

    <p>
    Encuentras una poción mágica.
    </p>
    `;

    opciones.innerHTML = `
    <button onclick="tomarPocion()">
    Tomar poción
    </button>

    <button onclick="seguirSinPocion()">
    Continuar
    </button>
    `;
}

function tomarPocion(){

    inventario.push("Poción");

    vidas++;

    actualizarPanel();

    nivel5();
}

function seguirSinPocion(){

    nivel5();
}

function nivel5(){

    imagen.src =
    "https://picsum.photos/700/400?random=5";

    texto.innerHTML = `
    <h2>Nivel 5: Torre Oscura</h2>

    <p>
    Hay dos puertas misteriosas.
    </p>
    `;

    opciones.innerHTML = `
    <button onclick="puertaRoja()">
    Puerta Roja
    </button>

    <button onclick="puertaAzul()">
    Puerta Azul
    </button>
    `;
}

function puertaRoja(){

    vidas--;

    fragmentos++;

    actualizarPanel();

    nivel6();
}

function puertaAzul(){

    puntos += 30;

    fragmentos++;

    actualizarPanel();

    nivel6();
}

function nivel6(){

    imagen.src =
    "https://picsum.photos/700/400?random=6";

    texto.innerHTML = `
    <h2>Nivel Final</h2>

    <p>
    El hechicero Malgor te espera.
    </p>
    `;

    opciones.innerHTML = `
    <button onclick="lucharFinal()">
    Luchar
    </button>

    <button onclick="convencerFinal()">
    Convencer
    </button>
    `;
}

function lucharFinal(){

    if(inventario.includes("Espada")){
        puntos += 100;
    }

    finalJuego();
}

function convencerFinal(){

    decisionesBuenas += 2;

    puntos += 80;

    finalJuego();
}

function finalJuego(){

    opciones.innerHTML = "";

    if(
        fragmentos >= 2 &&
        decisionesBuenas >= 2 &&
        vidas > 0
    ){

        texto.innerHTML = `
        <h1>FINAL BUENO</h1>

        <p>
        Reconstruiste el cristal y
        devolviste la paz a Eldoria.
        </p>

        <h2>Puntuación: ${puntos}</h2>
        `;
    }

    else if(
        vidas > 0
    ){

        texto.innerHTML = `
        <h1>FINAL NORMAL</h1>

        <p>
        Derrotaste a Malgor pero
        el reino quedó dañado.
        </p>

        <h2>Puntuación: ${puntos}</h2>
        `;
    }

    else{

        derrota();
    }
}

function derrota(){

    imagen.style.display = "none";

    opciones.innerHTML = "";

    texto.innerHTML = `
    <h1>FINAL MALO</h1>

    <p>
    Te quedaste sin vidas.
    Eldoria cayó en la oscuridad.
    </p>
    `;
    document.getElementById("vidaActual").style.width =
(vidas / 5) * 100 + "%";
function usarPocion(){

    if(inventario.includes("Poción")){

        vidas += 2;

        if(vidas > 5){
            vidas = 5;
        }

        let posicion = inventario.indexOf("Poción");

        inventario.splice(posicion,1);

        alert("Has recuperado 2 vidas");

        actualizarPanel();

    }else{

        alert("No tienes una poción");

    }
}
function nivel4(){

    imagen.src =
    "https://picsum.photos/700/400?random=4";

    texto.innerHTML = `
    <h2>Nivel 4: Ciudad Perdida</h2>

    <p>
    Encuentras una poción mágica y un escudo antiguo.
    Solo puedes llevar uno.
    </p>
    `;

    opciones.innerHTML = `
    <button onclick="tomarPocion()">
    Tomar poción
    </button>

    <button onclick="tomarEscudo()">
    Tomar escudo
    </button>
    `;
}
function tomarEscudo(){

    inventario.push("Escudo");

    puntos += 20;

    actualizarPanel();

    nivel5();
}
function puertaRoja(){

    if(!inventario.includes("Escudo")){

        vidas--;

    }

    fragmentos++;

    actualizarPanel();

    nivel6();
}
function lucharFinal(){

    if(inventario.includes("Espada")){

        puntos += 100;

        finalJuego();

    }else{

        vidas = 0;

        derrota();

    }
}
function finalJuego(){

    opciones.innerHTML = "";

    if(
        fragmentos >= 2 &&
        decisionesBuenas >= 2 &&
        vidas >= 3 &&
        inventario.includes("Espada")
    ){

        texto.innerHTML = `
        <h1 class="final-bueno">FINAL BUENO</h1>

        <p>
        Reconstruiste el cristal y devolviste la paz a Eldoria.
        Te convertiste en el héroe más grande del reino.
        </p>

        <h2>Puntuación: ${puntos}</h2>
        `;
    }

    else if(
        vidas > 0 &&
        inventario.includes("Espada")
    ){

        texto.innerHTML = `
        <h1 class="final-normal">FINAL NORMAL</h1>

        <p>
        Derrotaste a Malgor pero gran parte del reino quedó destruida.
        </p>

        <h2>Puntuación: ${puntos}</h2>
        `;
    }

    else{

        texto.innerHTML = `
        <h1 class="final-malo">FINAL MALO</h1>

        <p>
        Malgor consiguió el control de los fragmentos del cristal.
        Eldoria cayó en la oscuridad.
        </p>

        <h2>Puntuación: ${puntos}</h2>
        `;
    }
}
}