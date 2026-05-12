/* ==========================================================================
   MENÚ MÓVIL
   ========================================================================== */

const menuToggle = document.getElementById('menu-toggle');
const menuClose = document.getElementById('menu-close');
const menuOverlay = document.getElementById('menu-overlay');
const menuPanel = document.getElementById('menu-panel');

function openMenu() {
    menuOverlay.classList.remove('opacity-0', 'pointer-events-none');
    menuPanel.classList.remove('translate-x-full');
    document.body.classList.add('no-scroll');
    menuToggle?.setAttribute('aria-expanded', 'true');
}

function closeMenu() {
    menuOverlay.classList.add('opacity-0', 'pointer-events-none');
    menuPanel.classList.add('translate-x-full');
    document.body.classList.remove('no-scroll');
    menuToggle?.setAttribute('aria-expanded', 'false');
}

menuToggle?.addEventListener('click', openMenu);
menuClose?.addEventListener('click', closeMenu);
menuOverlay?.addEventListener('click', closeMenu);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
});

document.querySelectorAll('#menu-panel a[href^="#"]').forEach(link => {
    link.addEventListener('click', closeMenu);
});


/* ==========================================================================
   TERMINAL REFS
   ========================================================================== */

const terminalHistory = document.getElementById('terminal-history');
const terminalInput = document.getElementById('terminal-input');
const terminalBody = document.getElementById('terminal-body');


/* ==========================================================================
   FORM MESSAGE HELPER (TERMINAL OUTPUT)
   ========================================================================== */

function addTerminalMessage(msg, type = 'success') {
    const el = document.createElement('div');
    el.className = type === 'success' ? 'text-accentGreen' : 'text-red-400';
    el.innerHTML = msg;

    terminalHistory.appendChild(el);
    terminalBody.scrollTop = terminalBody.scrollHeight;
}


/* ==========================================================================
   FORMULARIO DE CONTACTO (FORMSPREE AJAX + TERMINAL FEEDBACK)
   ========================================================================== */

const form = document.getElementById('contact-form');
const formButton = form?.querySelector('button');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const data = new FormData(form);

        if (formButton) {
            formButton.disabled = true;
            formButton.innerText = 'Enviando...';
        }

        addTerminalMessage('> Enviando mensaje...', 'success');

        document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth', block: 'center' });

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                await new Promise(r => setTimeout(r, 700));
                addTerminalMessage('✔ Mensaje enviado correctamente', 'success');
                form.reset();

                await new Promise(r => setTimeout(r, 700));
                addTerminalMessage('> Mensaje recibido correctamente', 'success');
            } else {
                await new Promise(r => setTimeout(r, 500));
                addTerminalMessage('✖ Error al enviar el mensaje', 'error');
            }

        } catch (error) {
            await new Promise(r => setTimeout(r, 700));
            addTerminalMessage('✖ Error de conexión con el servidor', 'error');
        }

        if (formButton) {
            formButton.disabled = false;
            formButton.innerText = 'Enviar mensaje';
        }
    });
}


/* ==========================================================================
   TERMINAL COMMANDS
   ========================================================================== */

const commands = {
    help: () => [
        'Comandos disponibles:',
        '  <span class="text-white">about</span>       - Resumen de quién soy',
        '  <span class="text-white">skills</span>      - Mi stack tecnológico principal',
        '  <span class="text-white">projects</span>    - Mis proyectos en producción',
        '  <span class="text-white">experience</span>  - Mi trayectoria en XCALE Tech',
        '  <span class="text-white">contact</span>     - Información directa para hablar conmigo',
        '  <span class="text-white">clear</span>       - Limpiar la pantalla de la consola'
    ],

    about: () => [
        'Gerard. Backend Developer enfocado en Java y Spring Boot.',
        'Actualmente trabajo en XCALE Tech manteniendo APIs en producción dentro del sector travel.',
        'Participación en soporte, evolución de funcionalidades y resolución de incidencias en sistemas existentes.',
        'Enfoque en aprendizaje continuo y mejora de rendimiento en sistemas backend reales.'
    ],

    skills: () => [
        'Java         [██████████] 100% (Spring Boot / Core / Concurrency)',
        'SQL/NoSQL    [████████░░] 80%  (PostgreSQL, PL/SQL, MongoDB, Redis)',
        'Frontend/SPA [████████░░] 80%  (React 18, TypeScript, Vite, Tailwind)',
        'Arquitectura [████████░░] 80%  (REST, WebSockets, Clean Code, Hibernate)'
    ],

    projects: () => [
        'Se muestran proyectos desarrollados en entorno profesional (algunos bajo NDA):',
        '1. Enterprise Backend - Java + Spring Boot',
        '   API de reservas y pagos en entorno productivo con integración de Stripe y WebSockets.',
        '',
        '2. PWA Client - React + TypeScript',
        '   Aplicación web con autenticación, consumo de APIs REST y sincronización en tiempo real.',
        '',
        '3. Web Corporativa - HTML/CSS/JS',
        '   Landing optimizada para rendimiento y SEO.',
        '',
        'Escribe \'projects --detail\' para ver detalles técnicos.'
    ],

    'projects --detail': () => [
        'Ecosistema Ironpoint - Detalle técnico:',
        '- Backend en Spring Boot con gestión de transacciones en PostgreSQL.',
        '- Integración de APIs externas del sector travel.',
        '- Sincronización de datos entre frontend y backend mediante WebSockets.',
        '- Manejo de sesiones y autenticación con tokens JWT.',
        '- Trabajo en flujos offline/online con soporte de estado en cliente.'
    ],

    experience: () => [
        'Junior Backend Developer en XCALE Tech (Actualidad):',
        '- Desarrollo y mantenimiento de APIs en Java con Spring Boot en entorno productivo.',
        '- Resolución de incidencias y soporte en sistemas existentes dentro de la plataforma XTP.',
        '- Participación en testing (JUnit/Mockito) y validación de despliegues en entornos de QA.',
        '- Optimización de procesos existentes bajo supervisión técnica del equipo.'
    ],

    contact: () => [
        'Puedes rellenar el formulario de abajo o escribirme de forma directa a:',
        'Email: <span class="text-white">gerard.luque.oliver@gmail.com</span>',
        'GitHub: <span class="text-white">https://github.com/GerardluqueDev</span>',
        'LinkedIn: <span class="text-white">https://www.linkedin.com/in/gerardluque</span>'
    ]
};


/* ==========================================================================
   TERMINAL INPUT HANDLER
   ========================================================================== */

terminalInput?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;

    const query = terminalInput.value.trim().toLowerCase();

    const promptRow = document.createElement('div');
    promptRow.innerHTML = `<span class="text-accentGreen">gerard$</span> <span class="text-white">${terminalInput.value}</span>`;
    terminalHistory.appendChild(promptRow);

    if (query === 'clear') {
        terminalHistory.innerHTML = '';
    } else if (commands[query]) {
        const output = commands[query]();
        output.forEach(line => {
            const row = document.createElement('div');
            row.innerHTML = line;
            terminalHistory.appendChild(row);
        });
    } else if (query !== '') {
        addTerminalMessage(`Comando no reconocido: '${query}'`, 'error');
    }

    terminalInput.value = '';
    terminalBody.scrollTop = terminalBody.scrollHeight;
});