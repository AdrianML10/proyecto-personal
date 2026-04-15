const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const iconoMenu = document.getElementById('iconoMenu');
const iconoCerrar = document.getElementById('iconoCerrar');

// Clases Tailwind para el estado ABIERTO del menú
const clasesAbiertas = ['opacity-100', 'translate-y-0', 'pointer-events-auto'];
// Clases Tailwind para el estado CERRADO del menú
const clasesCerradas = ['opacity-0', '-translate-y-2', 'pointer-events-none'];

function abrirMenu() {
    // Menú visible
    navMenu.classList.remove(...clasesCerradas);
    navMenu.classList.add(...clasesAbiertas);
    // Icono X
    iconoMenu.classList.replace('flex', 'hidden');
    iconoCerrar.classList.replace('hidden', 'flex');
    navToggle.setAttribute('aria-expanded', 'true');
}

function cerrarMenu() {
    // Menú oculto
    navMenu.classList.remove(...clasesAbiertas);
    navMenu.classList.add(...clasesCerradas);
    // Icono hamburguesa
    iconoCerrar.classList.replace('flex', 'hidden');
    iconoMenu.classList.replace('hidden', 'flex');
    navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
    const estaAbierto = navToggle.getAttribute('aria-expanded') === 'true';
    estaAbierto ? cerrarMenu() : abrirMenu();
});

// Cerrar al hacer clic en un enlace del menú móvil
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', cerrarMenu);
});

// ANIMACION EJECUTAR PROYECTO
const modal = document.getElementById('modal');

document.querySelectorAll('[data-action="open-modal"]').forEach(btn => {
    btn.addEventListener('click', () => {

        const titulo = modal.querySelector('h2');
        const texto = modal.querySelector('p');
        const caja = modal.querySelector('div > div'); // panel

        //  estilo terminal dinámico (TAILWIND)
        caja.classList.add(
            "font-mono",
            "text-green-400",
            "shadow-[0_0_25px_rgba(0,255,120,0.2)]",
            "border-green-400"
        );

        titulo.innerText = "> EJECUTANDO SUSANITA_URBAN.EXE...";
        texto.innerText = "Inicializando sistema... verificando módulos...";

        setTimeout(() => {
            modal.classList.remove('hidden');
            modal.classList.add('flex');

            ejecutarTerminal();
        }, 1000);

    });
});
//EJECUTAMOS TERMINAL
function ejecutarTerminal() {
    const titulo = modal.querySelector('h2');
    const texto = modal.querySelector('p');

    const mensajes = [
        "> cargando núcleo del sistema...",
        "> verificando integridad de archivos...",
        "> asignando recursos virtuales...",
        "> iniciando entorno seguro...",
        "> ejecutando susanita_urban.exe..."
    ];

    let i = 0;

    const intervalo = setInterval(() => {

        if (i < mensajes.length) {
            texto.classList.add("text-green-300");
            texto.innerText = mensajes[i];
            i++;
        } else {
            clearInterval(intervalo);

            titulo.innerText = "> EJECUCIÓN COMPLETADA ✔";
            texto.innerText = "Sistema estable. Proceso finalizado correctamente.";

            // efecto “final”
            modal.querySelector('div > div')
                .classList.add("shadow-[0_0_40px_rgba(0,255,120,0.4)]");
        }

    }, 800);
}
//CERRAMOS MODAL 
function cerrarModal() {
    const modal = document.getElementById('modal');

    modal.classList.add('hidden');
    modal.classList.remove('flex');

    const titulo = modal.querySelector('h2');
    const texto = modal.querySelector('p');
    const caja = modal.querySelector('div > div');

    // reset visual terminal
    titulo.innerText = "> EJECUTANDO PROYECTO...";
    texto.innerText = "Cargando interfaz, recursos y entorno visual...";

    caja.classList.remove(
        "font-mono",
        "text-green-400",
        "shadow-[0_0_25px_rgba(0,255,120,0.2)]",
        "border-green-400",
        "shadow-[0_0_40px_rgba(0,255,120,0.4)]"
    );
}
//SECCION CONTACTO
const input = document.getElementById('terminal-input');
const output = document.getElementById('terminal-output');

const comandos = {
    help: `
comandos disponibles:
- email → mostrar correo
- github → abrir github
- clear → limpiar terminal
- about → info usuario
    `,
    email: "📧 adrianmolpl998@gmail.com",
    about: "Desarrollador web // UI cyberpunk // USER_ZERO OS",
};

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {

        const comando = input.value.trim().toLowerCase();

        escribirLinea(`> ${comando}`);

        if (comando === 'clear') {
            output.innerHTML = "";
        }

        else if (comando === 'github') {
            escribirLinea("> abriendo repositorio...");
            window.open("https://github.com/AdrianML10", "_blank");
        }

        else if (comandos[comando]) {
            escribirLinea(comandos[comando]);
        }

        else {
            escribirLinea("> comando no reconocido");
        }

        input.value = "";
        output.scrollTop = output.scrollHeight;
    }
});

function escribirLinea(texto) {
    const p = document.createElement('p');
    p.textContent = texto;
    output.appendChild(p);
}