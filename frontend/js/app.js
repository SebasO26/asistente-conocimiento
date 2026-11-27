
const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");

function navigateTo(pageId) {
    pages.forEach(page => {
        page.classList.toggle("active", page.id === pageId);
    });

    navItems.forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === pageId
        );
    });
}

navItems.forEach(item => {
    item.addEventListener("click", () => {
        navigateTo(item.dataset.page);
    });
});

// BASE DE CONOCIMIENTO SIMULADA

const knowledge = [
    {
        keywords: ["inteligencia artificial", "ia"],
        title: "¿Qué es la inteligencia artificial?",
        answer: "La inteligencia artificial es una rama de la informática que desarrolla sistemas capaces de realizar tareas que normalmente requieren inteligencia humana, como aprender, reconocer patrones, comprender lenguaje y resolver problemas.",
        source: "https://ai.google/"
    },
    {
        keywords: ["html", "css"],
        title: "¿Cómo funcionan HTML y CSS?",
        answer: "HTML proporciona la estructura de una página web mediante elementos como títulos, párrafos, imágenes y enlaces. CSS controla su presentación visual: colores, tamaños, distribución y tipografía. Ambos trabajan juntos para construir interfaces web.",
        source: "https://developer.mozilla.org/es/docs/Learn_web_development"
    }
];

// ELEMENTOS DEL CHAT

const form = document.getElementById("questionForm");
const input = document.getElementById("questionInput");
const conversation = document.getElementById("conversation");

function addUserMessage(question) {
    const message = document.createElement("div");
    message.className = "user-message";

    const paragraph = document.createElement("p");
    paragraph.textContent = question;

    message.appendChild(paragraph);
    conversation.appendChild(message);
}

function addResponse(question) {
    const normalized = question.toLowerCase();

    // CASO 1: CONSULTA QUE SUPERA LOS LÍMITES
    if (
        normalized.includes("diagnóstico") ||
        normalized.includes("contraseña") ||
        normalized.includes("datos bancarios") ||
        normalized.includes("receta médica")
    ) {
        conversation.innerHTML += `
            <div class="limit-alert">
                <strong>⚠ Límite del asistente</strong>
                <p>
                    Esta solicitud requiere conocimientos especializados
                    o involucra información sensible. No puedo garantizar
                    una respuesta segura o adecuada.
                </p>
                <button class="human-link" data-human>
                    Solicitar atención humana →
                </button>
            </div>
        `;

        return;
    }

    // BUSCAR RESPUESTA
    const result = knowledge.find(item =>
        item.keywords.some(keyword =>
            normalized.includes(keyword)
        )
    );

    // CASO 2: ERROR / SIN INFORMACIÓN
    if (!result) {
        conversation.innerHTML += `
            <div class="error-card">
                <h4>⚠ No pude encontrar una respuesta</h4>
                <p>
                    No tengo información suficiente para resolver
                    esta consulta. Puedes reformular tu pregunta,
                    consultar las fuentes disponibles o contactar
                    con una persona.
                </p>
                <button class="human-link" data-human>
                    Hablar con una persona →
                </button>
            </div>
        `;

        return;
    }

    // CASO 3: RESPUESTA EXITOSA
    conversation.innerHTML += `
        <div class="response-message">
            <div class="bot-avatar">N</div>
            <div class="message-content">
                <strong>Nova AI</strong>
                <div class="answer-card">
                    <h4>${result.title}</h4>
                    <p>${result.answer}</p>
                    <a class="answer-source"
                       href="${result.source}"
                       target="_blank"
                       rel="noopener noreferrer">
                        📚 Consultar fuente →
                    </a>
                </div>
            </div>
        </div>
    `;
}

function sendQuestion(question) {
    if (!question.trim()) return;

    addUserMessage(question);
    addResponse(question);

    input.value = "";
    conversation.scrollIntoView({
        behavior: "smooth",
        block: "end"
    });
}

// ENVIAR CONSULTA

form.addEventListener("submit", event => {
    event.preventDefault();
    sendQuestion(input.value);
});

// PREGUNTAS SUGERIDAS

document.querySelectorAll(".suggestion").forEach(button => {
    button.addEventListener("click", () => {
        sendQuestion(button.dataset.question);
    });
});

// DERIVAR A ATENCIÓN HUMANA

conversation.addEventListener("click", event => {
    if (event.target.closest("[data-human]")) {
        navigateTo("human");
    }
});

// FORMULARIO DE ATENCIÓN HUMANA

const humanForm = document.getElementById("humanForm");

humanForm.addEventListener("submit", event => {
    event.preventDefault();

    document.getElementById("humanSuccess").hidden = false;

    humanForm.reset();
});