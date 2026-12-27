"use strict";

const CATEGORIES = ["Deseos y fantasías", "Ritmo y frecuencia", "Comunicación y límites", "Roles y dinámicas", "Experiencias compartidas", "Expectativas a futuro", "Fetiches", "BDSM", "Swinger y no monogamia"];

// De 3 a 5 opciones por escala, ordenadas de un extremo al otro.
const SCALES = {
  interes: ["Nada", "Poco", "Me da curiosidad", "Bastante", "Me encanta"],
  acuerdo: ["Muy en desacuerdo", "En desacuerdo", "Neutral", "De acuerdo", "Muy de acuerdo"],
  frecuencia: ["Nunca", "Rara vez", "A veces", "A menudo", "Siempre"],
  ritmo: ["Menos de una vez al mes", "1 a 3 veces al mes", "1 o 2 veces por semana", "3 o 4 veces por semana", "Casi a diario"],
  rol: ["Siempre yo", "Casi siempre yo", "Nos alternamos", "Casi siempre mi pareja", "Siempre mi pareja"],
  practica: ["Es un límite para mí", "Prefiero que no", "Tengo curiosidad", "Me gustaría", "Me encanta"]
};

// [categoría, peso 1-3, escala, pregunta]. Las de escala "rol" puntúan por complemento.
const QUESTIONS = [
  [0, 2, "interes", "Contarnos nuestras fantasías"],
  [0, 2, "interes", "Representar una fantasía con personajes"],
  [0, 1, "interes", "Intercambiar mensajes sugerentes durante el día"],
  [0, 2, "interes", "Tener intimidad en un lugar distinto de la casa, sin que nadie nos vea"],
  [0, 1, "interes", "Leer o escuchar relatos eróticos juntos"],
  [0, 3, "interes", "Fantasear en voz alta con incluir a otra persona (solo como fantasía)"],
  [1, 3, "ritmo", "¿Con qué frecuencia te gustaría tener relaciones?"],
  [1, 2, "acuerdo", "Prefiero encuentros largos y sin prisa"],
  [1, 1, "frecuencia", "Me apetecen los encuentros rápidos y espontáneos"],
  [1, 1, "acuerdo", "Me gusta más la intimidad por la mañana que por la noche"],
  [1, 2, "acuerdo", "Los juegos previos son imprescindibles para mí"],
  [1, 1, "acuerdo", "Planificar un momento íntimo me parece atractivo"],
  [2, 3, "acuerdo", "Quiero que hablemos abiertamente de lo que nos gusta"],
  [2, 3, "acuerdo", "Antes de probar algo nuevo debemos acordarlo"],
  [2, 2, "interes", "Usar una palabra de seguridad para parar al instante"],
  [2, 2, "frecuencia", "Me gusta recibir indicaciones durante la intimidad"],
  [2, 2, "acuerdo", "Me siento cómodo o cómoda diciendo que no"],
  [2, 3, "acuerdo", "Es importante hablar de protección y salud sexual"],
  [3, 2, "rol", "¿Quién prefieres que tome la iniciativa?"],
  [3, 3, "rol", "¿Quién prefieres que lleve el control durante el encuentro?"],
  [3, 1, "rol", "¿Quién prefieres que proponga cosas nuevas?"],
  [3, 2, "rol", "En un juego de poder, ¿quién daría las órdenes?"],
  [3, 1, "rol", "¿Quién prefieres que prepare el ambiente?"],
  [3, 1, "rol", "¿Quién prefieres que dé el masaje?"],
  [4, 1, "interes", "Darnos masajes sensuales"],
  [4, 1, "interes", "Ducharnos o bañarnos juntos"],
  [4, 2, "interes", "Usar juguetes eróticos en pareja"],
  [4, 2, "interes", "Ver contenido erótico juntos"],
  [4, 1, "interes", "Jugar a juegos eróticos de dados o cartas"],
  [4, 1, "interes", "Hacer una escapada romántica centrada en nosotros"],
  [5, 3, "acuerdo", "Quiero que sigamos explorando cosas nuevas con el tiempo"],
  [5, 3, "acuerdo", "La exclusividad sexual es esencial para mí"],
  [5, 2, "acuerdo", "La intimidad es una prioridad en la relación"],
  [5, 2, "interes", "Reservar citas íntimas de forma regular"],
  [5, 2, "interes", "Revisar de vez en cuando cómo va nuestra vida sexual"],
  [6, 2, "interes", "Vendar los ojos"],
  [6, 2, "interes", "Ataduras suaves y consensuadas"],
  [6, 1, "interes", "Lencería, disfraces o prendas especiales"],
  [6, 1, "interes", "Atención especial a los pies"],
  [6, 2, "interes", "Azotes suaves y consensuados"],
    [7, 3, "practica", "Atar a mi pareja o que me ate"],
  [7, 3, "practica", "Juegos de dominación y sumisión"],
  [7, 2, "practica", "Dar o recibir nalgadas, fusta o látigo"],
  [7, 2, "practica", "Usar esposas, mordaza o collar"],
  [7, 2, "practica", "Jugar con cera o hielo"],
  [7, 2, "practica", "Control o negación del orgasmo"],
  [8, 3, "practica", "Tener un trío con otra persona"],
  [8, 3, "practica", "Intercambiar parejas con otra pareja"],
  [8, 2, "practica", "Visitar un club swinger"],
  [8, 2, "practica", "Tener sexo mientras otras personas adultas miran con consentimiento"],
  [8, 2, "practica", "Ver a mi pareja con otra persona, con acuerdo de todos"],
  [6, 2, "practica", "Sexo oral"],
  [6, 2, "practica", "Sexo anal"],
  [6, 2, "practica", "Usar un arnés o invertir los papeles en la penetración"],
  [6, 2, "practica", "Grabarnos o tomarnos fotos íntimas, solo para nosotros"],
  [6, 1, "practica", "Lenguaje sucio o humillación verbal acordada"],
  [6, 1, "practica", "Juegos de rol tabú entre personajes adultos (jefe y empleado, médico y paciente)"],
  [6, 1, "practica", "Prendas de látex o cuero"]
];

const RANGES = [
  [40, "Hay bastantes diferencias. No es un mal resultado: es un mapa de temas para conversar con calma y sin presión."],
  [70, "Comparten una buena base y también hay diferencias. Empiecen por lo que coincide y hablen del resto con curiosidad."],
  [100, "Mucha sintonía. Celébrenlo y sigan preguntándose: los gustos cambian con el tiempo."]
];

const app = document.getElementById("app");
const statusEl = document.getElementById("status");

// Huella del cuestionario: rechaza enlaces creados con otra versión.
const FINGERPRINT = [...JSON.stringify([QUESTIONS, SCALES])]
  .reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7).toString(36);

function encode(answers) {
  return btoa(FINGERPRINT + "." + answers.join("")).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decode(code) {
  try {
    const [print, digits] = atob(code.replace(/-/g, "+").replace(/_/g, "/")).split(".");
    if (print !== FINGERPRINT || digits.length !== QUESTIONS.length) return null;
    const answers = [...digits].map(Number);
    const valid = answers.every((v, i) => Number.isInteger(v) && v < SCALES[QUESTIONS[i][2]].length);
    return valid ? answers : null;
  } catch {
    return null;
  }
}

function el(tag, text, attrs = {}) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function button(text, onClick, secondary) {
  const node = el("button", text, { type: "button" });
  if (secondary) node.className = "secondary";
  node.addEventListener("click", onClick);
  return node;
}

// Reemplaza la vista y lleva el foco al título para los lectores de pantalla.
function show(...nodes) {
  app.replaceChildren(...nodes);
  const target = app.querySelector("h1, legend");
  target.tabIndex = -1;
  target.focus();
  window.scrollTo(0, 0);
}

function start(partner) {
  const intro = partner
    ? "Tu pareja ya respondió. Contesta las mismas preguntas y verán en qué coinciden."
    : "Responde por tu cuenta, envía el enlace a tu pareja y descubran en qué coinciden. El enlace contiene tus respuestas codificadas, no cifradas.";
  show(
    el("h1", partner ? "Ahora te toca a ti" : "Dos respuestas, una conversación"),
    el("p", intro),
    el("p", QUESTIONS.length + " preguntas, unos 8 minutos. Solo para mayores de 18 años. Nada de lo que aparece obliga a hacerlo.", { class: "hint" }),
    button("Empezar cuestionario", () => ask(0, [], partner))
  );
}

function ask(i, answers, partner) {
  const [cat, , scale, text] = QUESTIONS[i];
  const form = el("form", "", { novalidate: "" });
  const progress = el("progress", "", { max: QUESTIONS.length, value: i + 1, "aria-label": "Progreso del cuestionario" });
  const fieldset = el("fieldset");
  fieldset.append(el("legend", text));

  SCALES[scale].forEach((option, value) => {
    const label = el("label", "", { class: "option" });
    const input = el("input", "", { type: "radio", name: "answer", value });
    input.checked = answers[i] === value;
    input.addEventListener("change", () => {
      answers[i] = value;
      next.disabled = false;
    });
    label.append(input, el("span", option));
    fieldset.append(label);
  });

  const actions = el("div", "", { class: "actions" });
  const back = button("Anterior", () => ask(i - 1, answers, partner), true);
  back.disabled = i === 0;
  const next = el("button", i === QUESTIONS.length - 1 ? "Terminar" : "Siguiente", { type: "submit" });
  next.disabled = answers[i] === undefined;
  actions.append(back, next);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (answers[i] === undefined) return;
    if (i < QUESTIONS.length - 1) ask(i + 1, answers, partner);
    else if (partner) result(partner, answers);
    else share(answers);
  });

  form.append(el("p", `Pregunta ${i + 1} de ${QUESTIONS.length}. ${CATEGORIES[cat]}`, { class: "meta" }), progress, fieldset, actions);
  show(form);
}

function share(answers) {
  const url = location.href.split("#")[0].split("?")[0] + "#a=" + encode(answers);
  const box = el("textarea", "", { readonly: "", "aria-label": "Enlace para tu pareja" });
  box.value = url;
  const actions = el("div", "", { class: "actions" });

  actions.append(button("Copiar enlace", async () => {
    try {
      await navigator.clipboard.writeText(url);
      statusEl.textContent = "Enlace copiado";
    } catch {
      box.select();
      statusEl.textContent = "Enlace seleccionado. Cópialo manualmente.";
    }
    note.textContent = statusEl.textContent;
  }));
  if (navigator.share) {
    actions.append(button("Compartir", () => navigator.share({ title: "A dúo", url }).catch(() => {}), true));
  }
  const note = el("p", "", { class: "hint", "aria-hidden": "true" });
  show(el("h1", "Envía este enlace a tu pareja"), el("p", "El resultado aparecerá en su pantalla cuando termine."), box, actions, note);
}

// 1 = coincidencia total, 0 = extremos opuestos.
function similarity(a, b, i) {
  const scale = QUESTIONS[i][2];
  const max = SCALES[scale].length - 1;
  const gap = scale === "rol" ? Math.abs(a + b - max) : Math.abs(a - b);
  return 1 - gap / max;
}

function percent(items) {
  const weight = items.reduce((sum, item) => sum + item.weight, 0);
  return Math.round(100 * items.reduce((sum, item) => sum + item.score * item.weight, 0) / weight);
}

function result(first, second) {
  const items = QUESTIONS.map((q, i) => ({ i, cat: q[0], weight: q[1], score: similarity(first[i], second[i], i) }));
  const total = percent(items);
  const nodes = [
    el("h1", "Su compatibilidad"),
    el("p", total + " %", { class: "score" }),
    el("p", RANGES.find(([limit]) => total <= limit)[1]),
    el("h2", "Por categoría")
  ];

  CATEGORIES.forEach((name, c) => {
    const group = items.filter((item) => item.cat === c);
    if (!group.length) return;
    const value = percent(group);
    const block = el("div", "", { class: "category" });
    const line = el("p");
    line.append(el("span", name), el("strong", value + " %"));
    block.append(line, el("progress", "", { max: 100, value, "aria-label": name }));
    nodes.push(block);
  });

    const matches = items.filter((item) => item.score === 1);
  nodes.push(el("h2", `Coincidencias (${matches.length})`));
  if (!matches.length) nodes.push(el("p", "Esta vez no hubo coincidencias exactas."));

  matches.forEach(({ i }) => {
    const [, , scale, text] = QUESTIONS[i];
    const card = el("section", "", { class: "diff" });
    card.append(el("h3", text));
    if (scale === "rol") {
      card.append(el("p", `Se complementan. Tú: ${SCALES[scale][second[i]]}. Tu pareja: ${SCALES[scale][first[i]]}.`));
    } else {
      card.append(el("p", "Ambos: " + SCALES[scale][second[i]]));
    }
    nodes.push(card);
  });

  nodes.push(button("Hacer un cuestionario nuevo", () => {
    history.replaceState(null, "", location.pathname);
    start(null);
  }, true));
  show(...nodes);
}

const themeButton = document.getElementById("theme");
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
}
setTheme(matchMedia("(prefers-color-scheme: dark)").matches);
themeButton.addEventListener("click", () => setTheme(document.documentElement.dataset.theme !== "dark"));

document.getElementById("close").addEventListener("click", () => {
  document.querySelector(".privacy").hidden = true;
  document.getElementById("main").focus();
});

// Si se pega un enlace de pareja en la misma pestaña, se vuelve a cargar.
window.addEventListener("hashchange", () => {
  if (location.hash.startsWith("#a=")) location.reload();
});

if (location.hash.startsWith("#a=")) {
  const partner = decode(location.hash.slice(3));
  if (partner) start(partner);
  else {
    show(
      el("h1", "No se pudo leer el enlace"),
      el("p", "Está incompleto o es de otra versión del cuestionario. Pide a tu pareja que lo copie de nuevo.", { class: "error" }),
      button("Empezar uno nuevo", () => { history.replaceState(null, "", location.pathname); start(null); })
    );
  }
} else {
  start(null);
}
