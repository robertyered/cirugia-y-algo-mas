
const calculadoras = {
  "Alvarado": {
    descripcion: "Evaluación de sospecha de apendicitis aguda.",
    criterios: [
      ["Migración del dolor a fosa iliaca derecha", 1],
      ["Anorexia", 1],
      ["Náuseas o vómitos", 1],
      ["Dolor a la palpación en fosa iliaca derecha", 2],
      ["Dolor a la descompresión", 1],
      ["Temperatura ≥ 37.3 °C", 1],
      ["Leucocitos > 10,000/mm³", 2],
      ["Neutrofilia > 75%", 1]
    ],
    maximo: 10,
    interpretar: p => {
      if (p <= 4) return "Probabilidad clínica baja.";
      if (p <= 6) return "Probabilidad intermedia. Requiere evaluación adicional.";
      return "Sospecha clínica elevada. Correlacionar con exploración e imagen.";
    },
    referencia: "Alvarado A. Ann Emerg Med. 1986;15:557-564.",
    doi: "https://doi.org/10.1016/S0196-0644(86)80993-3",
    advertencia: "No confirma ni excluye por sí sola la apendicitis."
  },

  "BISAP": {
    descripcion: "Estratificación pronóstica de pancreatitis aguda durante las primeras 24 horas.",
    criterios: [
      ["BUN > 25 mg/dL", 1],
      ["Glasgow < 15", 1],
      ["SIRS: dos o más criterios", 1],
      ["Edad > 60 años", 1],
      ["Derrame pleural", 1]
    ],
    maximo: 5,
    interpretar: p => {
      if (p >= 3) return "Mayor riesgo de evolución desfavorable y mortalidad.";
      return "Riesgo relativamente menor. No excluye pancreatitis grave.";
    },
    referencia: "Wu BU et al. Gut. 2008;57:1698-1703.",
    doi: "https://doi.org/10.1136/gut.2008.152702",
    advertencia: "BISAP no sustituye la evaluación de falla orgánica ni la clasificación de Atlanta."
  },

  "qSOFA": {
    descripcion: "Evaluación pronóstica en adultos con sospecha de infección.",
    criterios: [
      ["Frecuencia respiratoria ≥ 22/min", 1],
      ["Presión arterial sistólica ≤ 100 mmHg", 1],
      ["Alteración del estado mental", 1]
    ],
    maximo: 3,
    interpretar: p => {
      if (p >= 2) return "Mayor riesgo de evolución desfavorable. Evaluar disfunción orgánica.";
      return "Puntuación baja. No descarta sepsis.";
    },
    referencia: "Singer M et al. JAMA. 2016;315:801-810.",
    doi: "https://doi.org/10.1001/jama.2016.0287",
    advertencia: "No utilizar qSOFA como herramienta única de detección o diagnóstico de sepsis."
  }
};

function mostrarCalculadora(nombre) {
  const c = calculadoras[nombre];
  const area = document.getElementById("contenido");

  area.innerHTML = `
    <button class="action" onclick="abrir(0)">
      ← Regresar
    </button>

    <h2>${nombre}</h2>
    <p>${c.descripcion}</p>

    <p>Responde todos los criterios.</p>

    <form id="formCalculadora">

      ${c.criterios.map((criterio, i) => `
        <div style="
          background:white;
          padding:15px;
          margin:12px 0;
          border-radius:12px;
          border:1px solid #dbe5ed;
        ">
          <label for="criterio${i}">
            <strong>${criterio[0]}</strong>
          </label>

          <p style="color:#008ca8">
            ${criterio[1]} punto(s)
          </p>

          <select id="criterio${i}"
            required
            style="
              width:100%;
              padding:12px;
              border-radius:8px;
              border:1px solid #bbcbd5;
              font-size:16px;
            ">
            <option value="">Seleccionar</option>
            <option value="0">No</option>
            <option value="${criterio[1]}">Sí</option>
          </select>
        </div>
      `).join("")}

      <button class="action" type="submit">
        Calcular puntuación
      </button>

      <button class="action" type="reset"
        style="background:#647789">
        Reiniciar
      </button>

    </form>

    <div id="resultadoClinico"
      aria-live="polite"></div>

    <hr style="margin-top:25px">

    <h3>Consideraciones clínicas</h3>
    <p>${c.advertencia}</p>

    <h3>Referencia científica</h3>
    <p>${c.referencia}</p>

    <a href="${c.doi}"
       target="_blank"
       rel="noopener noreferrer">
       Consultar artículo original
    </a>

    <p style="font-size:12px;color:#647789">
      Versión educativa.
      Pendiente de validación clínica.
      No sustituye el juicio médico.
    </p>
  `;

  const formulario =
    document.getElementById("formCalculadora");

  const resultado =
    document.getElementById("resultadoClinico");

  formulario.addEventListener("change", () => {
    resultado.innerHTML = "";
  });

  formulario.addEventListener("reset", () => {
    resultado.innerHTML = "";
  });

  formulario.addEventListener("submit", e => {
    e.preventDefault();

    let puntos = 0;

    for (let i = 0; i < c.criterios.length; i++) {
      const valor =
        document.getElementById("criterio" + i).value;

      if (valor === "") {
        resultado.textContent =
          "Completa todos los criterios.";
        return;
      }

      puntos += Number(valor);
    }

    resultado.innerHTML = `
      <div style="
        background:#103452;
        color:white;
        padding:22px;
        border-radius:15px;
        margin-top:20px;
      ">
        <div style="color:#71d8e6">
          RESULTADO
        </div>

        <h1>${puntos} / ${c.maximo}</h1>

        <p>${c.interpretar(puntos)}</p>
      </div>
    `;
  });
}

// Conectar con el menú principal existente.

const detalleOriginal = window.detalle;

window.detalle = function(i, j) {
  const tema = modulos[i].temas[j];

  if (
    i === 0 &&
    Object.prototype.hasOwnProperty.call(
      calculadoras, tema
    )
  ) {
    mostrarCalculadora(tema);
    return;
  }

  detalleOriginal(i, j);
};

// VERSION 0.3
// AIR Score y Child-Pugh

const escalasAvanzadas = {

  "AIR Score": {
    descripcion: "Evaluacion de sospecha de apendicitis aguda.",
    maximo: 12,

    criterios: [
      ["Vomitos", [
        ["No", 0],
        ["Si", 1]
      ]],

      ["Dolor en fosa iliaca derecha", [
        ["No", 0],
        ["Si", 1]
      ]],

      ["Defensa muscular o rebote", [
        ["Ausente", 0],
        ["Leve", 1],
        ["Moderado", 2],
        ["Intenso", 3]
      ]],

      ["Temperatura corporal", [
        ["Menor de 38.5 °C", 0],
        ["Igual o mayor de 38.5 °C", 1]
      ]],

      ["Leucocitos x 10^9/L", [
        ["Menor de 10", 0],
        ["10 a menos de 15", 1],
        ["15 o mayor", 2]
      ]],

      ["Porcentaje de neutrofilos", [
        ["Menor de 70%", 0],
        ["70 a menos de 85%", 1],
        ["85% o mayor", 2]
      ]],

      ["Proteina C reactiva (mg/L)", [
        ["Menor de 10", 0],
        ["10 a menos de 50", 1],
        ["50 o mayor", 2]
      ]]
    ],

    interpretar: p => {
      if (p <= 4)
        return "Riesgo bajo";
      if (p <= 8)
        return "Riesgo intermedio";
      return "Riesgo alto";
    },

    advertencia: "Estratificacion original del AIR Score. Correlacionar con exploracion clinica, evolucion e imagen. No constituye una indicacion quirurgica aislada.",

    referencia: "Andersson M, Andersson RE. The Appendicitis Inflammatory Response Score. World J Surg. 2008;32:1843-1849.",

    enlace: "https://doi.org/10.1007/s00268-008-9649-y"
  },

  "Child-Pugh": {
    descripcion: "Evaluacion de la gravedad de la cirrosis hepatica.",
    maximo: 15,

    criterios: [
      ["Bilirrubina total (mg/dL)", [
        ["Menor de 2", 1],
        ["2 a 3", 2],
        ["Mayor de 3", 3]
      ]],

      ["Albumina serica (g/dL)", [
        ["Mayor de 3.5", 1],
        ["2.8 a 3.5", 2],
        ["Menor de 2.8", 3]
      ]],

      ["INR", [
        ["Menor de 1.7", 1],
        ["1.7 a 2.3", 2],
        ["Mayor de 2.3", 3]
      ]],

      ["Ascitis", [
        ["Ausente", 1],
        ["Leve o controlada", 2],
        ["Moderada o grave, mal controlada", 3]
      ]],

      ["Encefalopatia hepatica", [
        ["Ausente", 1],
        ["Grado I-II", 2],
        ["Grado III-IV", 3]
      ]]
    ],

    interpretar: p => {
      if (p <= 6)
        return "Child-Pugh A";
      if (p <= 9)
        return "Child-Pugh B";
      return "Child-Pugh C";
    },

    advertencia: "Version habitual basada en INR. No utiliza los umbrales especiales de bilirrubina para enfermedades colestásicas. No estima por si sola el riesgo quirurgico individual.",

    referencia: "Pugh RNH et al. Transection of the oesophagus for bleeding oesophageal varices. Br J Surg. 1973;60:646-649. Adaptacion posterior basada en INR.",

    enlace: "https://doi.org/10.1002/bjs.1800600817"
  }
};

function mostrarEscalaAvanzada(nombre) {

  const escala = escalasAvanzadas[nombre];

  const area =
    document.getElementById("contenido");

  area.innerHTML = `

    <button class="action"
      onclick="abrir(0)">
      ← Regresar
    </button>

    <h2>${nombre}</h2>

    <p>${escala.descripcion}</p>

    <p>Completa todos los criterios.</p>

    <form id="formAvanzado">

      ${escala.criterios.map((c, i) => `

        <div style="
          background:white;
          padding:16px;
          margin:12px 0;
          border-radius:12px;
          border:1px solid #dbe5ed;
        ">

          <label for="avanzado${i}">
            <strong>${c[0]}</strong>
          </label>

          <select
            id="avanzado${i}"
            required
            style="
              width:100%;
              padding:12px;
              margin-top:12px;
              border-radius:8px;
              border:1px solid #bbcbd5;
              font-size:16px;
            ">

            <option value="">
              Seleccionar
            </option>

            ${c[1].map(op => `
              <option value="${op[1]}">
                ${op[0]} (${op[1]} pt)
              </option>
            `).join("")}

          </select>

        </div>

      `).join("")}

      <button class="action" type="submit">
        Calcular puntuacion
      </button>

      <button class="action"
        type="reset"
        style="background:#647789">
        Reiniciar
      </button>

    </form>

    <div id="resultadoAvanzado"
      aria-live="polite"></div>

    <hr style="margin-top:25px">

    <h3>Consideraciones clinicas</h3>

    <p>${escala.advertencia}</p>

    <h3>Referencia cientifica</h3>

    <p>${escala.referencia}</p>

    <a href="${escala.enlace}"
      target="_blank"
      rel="noopener noreferrer">
      Consultar articulo original
    </a>

    <p style="font-size:12px;color:#647789">
      Version educativa.
      Pendiente de validacion clinica.
      No sustituye el juicio medico.
    </p>
  `;

  const formulario =
    document.getElementById("formAvanzado");

  const resultado =
    document.getElementById("resultadoAvanzado");

  formulario.addEventListener("change", () => {
    resultado.innerHTML = "";
  });

  formulario.addEventListener("reset", () => {
    resultado.innerHTML = "";
  });

  formulario.addEventListener("submit", e => {

    e.preventDefault();

    let puntos = 0;

    for (
      let i = 0;
      i < escala.criterios.length;
      i++
    ) {

      const valor =
        document.getElementById(
          "avanzado" + i
        ).value;

      if (valor === "") {
        resultado.textContent =
          "Completa todos los criterios.";
        return;
      }

      puntos += Number(valor);
    }

    resultado.innerHTML = `

      <div style="
        background:#103452;
        color:white;
        padding:22px;
        border-radius:15px;
        margin-top:20px;
      ">

        <div style="color:#71d8e6">
          RESULTADO
        </div>

        <h1>
          ${puntos} / ${escala.maximo}
        </h1>

        <h3>
          ${escala.interpretar(puntos)}
        </h3>

      </div>
    `;
  });
}

// Integracion con las calculadoras anteriores

const detalleVersion02 = window.detalle;

window.detalle = function(i, j) {

  const tema = modulos[i].temas[j];

  if (
    i === 0 &&
    Object.prototype.hasOwnProperty.call(
      escalasAvanzadas, tema
    )
  ) {
    mostrarEscalaAvanzada(tema);
    return;
  }

  detalleVersion02(i, j);
};
