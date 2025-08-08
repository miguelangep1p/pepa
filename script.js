const scenes = {
  inicio: {
    text: "Despiertas en una habitación oscura. El ambiente es pesado. ¿Qué haces?",
    choices: [
      { text: "Explorar la habitación", next: "explorar" },
      { text: "Gritar por ayuda", next: "gritar" },
    ]
  },
  explorar: {
    text: "Encuentras una puerta entreabierta. Algo te observa...",
    choices: [
      { text: "Abrir la puerta", next: "pasillo" },
      { text: "Esconderse", next: "screamer" }
    ]
  },
  gritar: {
    text: "Tu voz resuena sin respuesta... pero algo se acerca.",
    choices: [
      { text: "Correr", next: "screamer" },
      { text: "Buscar salida", next: "pasillo" }
    ]
  },
  pasillo: {
    text: "Llegas al pasillo. Ves una ventana al fondo.",
    choices: [
      { text: "Saltar por la ventana", next: "libertad" },
      { text: "Seguir explorando", next: "screamer" }
    ]
  },
  libertad: {
    text: "¡Has escapado! Pero no sabes si fue real... o solo un sueño.",
    choices: [
      { text: "Volver a jugar", next: "inicio" }
    ]
  },
  screamer: {
    text: "",
    choices: []
  }
};

const sceneText = document.getElementById("scene-text");
const choicesDiv = document.getElementById("choices");
const screamerImg = document.getElementById("screamer-image");
const screamerSound = document.getElementById("screamer-sound");
const overlay = document.getElementById("overlay");

function saveProgress(sceneKey) {
  localStorage.setItem("escena_actual", sceneKey);
}

function loadProgress() {
  return localStorage.getItem("escena_actual") || "inicio";
}

function showScene(key) {
  const scene = scenes[key];
  if (!scene) return;

  if (key === "screamer") {
    triggerScreamer();
    return;
  }

  sceneText.textContent = scene.text;
  choicesDiv.innerHTML = "";

  scene.choices.forEach(choice => {
    const btn = document.createElement("button");
    btn.textContent = choice.text;
    btn.onclick = () => choose(choice.next);
    choicesDiv.appendChild(btn);
  });

  screamerImg.style.display = "none";
  overlay.style.display = "none";
  saveProgress(key);
}

function triggerScreamer() {
  screamerImg.style.display = "block";
  overlay.style.display = "block";
  screamerSound.play();

  sceneText.textContent = "¡¡¡Te atrapó!!!";
  choicesDiv.innerHTML = "";

  setTimeout(() => {
    const btn = document.createElement("button");
    btn.textContent = "Volver al inicio";
    btn.onclick = () => choose("inicio");
    choicesDiv.appendChild(btn);
  }, 3000);
}

function choose(nextScene) {
  showScene(nextScene);
}

document.addEventListener("DOMContentLoaded", () => {
  const escenaGuardada = loadProgress();
  showScene(escenaGuardada);
});
