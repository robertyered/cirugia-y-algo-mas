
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
// VERSION 0.4
// Ranson, SIRS y Marshall modificado

function criterioBinario(texto) {
  return [texto, [["No", 0], ["Si", 1]]];
}

function crearRanson(biliar) {

  const ingreso = [
    `Edad > ${biliar ? 70 : 55} años`,
    `Leucocitos > ${biliar ? 18000 : 16000}/mm³`,
    `Glucosa > ${biliar ? 220 : 200} mg/dL`,
    `DHL > ${biliar ? 400 : 350} UI/L`,
    "AST (TGO) > 250 UI/L"
  ];

  const evolucion = [
    "Descenso del hematocrito > 10 puntos porcentuales",
    `Aumento de BUN > ${biliar ? 2 : 5} mg/dL pese a hidratacion`,
    "Calcio serico < 8 mg/dL",
    `Deficit de bases > ${biliar ? 5 : 4} mEq/L`,
    `Secuestro hidrico > ${biliar ? 4 : 6} litros`
  ];

  if (!biliar) {
    evolucion.push("PaO2 < 60 mmHg");
  }

  return {
    descripcion: biliar
      ? "Ranson para pancreatitis aguda biliar."
      : "Ranson para pancreatitis aguda no biliar.",

    maximo: biliar ? 10 : 11,

    criterios: [
      ...ingreso.map(c =>
        criterioBinario("INGRESO: " + c)
      ),
      ...evolucion.map(c =>
        criterioBinario("48 HORAS: " + c)
      )
    ],

    
interpretar: p => {
    if (p <= 2)
        return "Riesgo bajo de complicaciones y mortalidad.";

    if (p <= 4)
        return "Riesgo aumentado. Requiere vigilancia clinica estrecha.";

    if (p <= 6)
        return "Riesgo alto de complicaciones y mortalidad. Valorar cuidados intensivos segun evolucion clinica.";

    return "Riesgo muy alto de complicaciones y mortalidad. Evaluar disfuncion organica y necesidad de cuidados intensivos.";
},


    advertencia: "Completar la escala al finalizar las primeras 48 horas. No registrar datos desconocidos como negativos. Ranson no sustituye la clasificacion de Atlanta revisada.",

    referencia: "Ranson et al. 1974 y modificaciones para etiologia biliar. OHSU Acute Pancreatitis Guideline, apendice B.",

    enlace: "https://www.ohsu.edu/sites/default/files/2019-04/Acute%20Pancreatitis%20Guideline_4.1.19.pdf"
  };
}

escalasAvanzadas["Ranson no biliar"] =
  crearRanson(false);

escalasAvanzadas["Ranson biliar"] =
  crearRanson(true);


// SIRS

escalasAvanzadas["SIRS"] = {

  descripcion: "Sindrome de respuesta inflamatoria sistemica.",

  maximo: 4,

  criterios: [
    criterioBinario(
      "Temperatura > 38 °C o < 36 °C"
    ),

    criterioBinario(
      "Frecuencia cardiaca > 90 lpm"
    ),

    criterioBinario(
      "Frecuencia respiratoria > 20/min o PaCO2 < 32 mmHg"
    ),

    criterioBinario(
      "Leucocitos > 12000 o < 4000/mm³, o bandas > 10%"
    )
  ],

  interpretar: p => {
    if (p >= 2)
      return "Cumple criterios de SIRS.";
    return "No cumple criterios de SIRS.";
  },

  advertencia: "SIRS no equivale a sepsis. Puede presentarse en procesos inflamatorios no infecciosos.",

  referencia: "Bone RC et al. Chest. 1992;101:1644-1655.",

  enlace: "https://doi.org/10.1378/chest.101.6.1644"
};


// MARSHALL MODIFICADO

escalasAvanzadas["Marshall modificado"] = {

  descripcion: "Evaluacion de disfuncion organica en pancreatitis aguda.",

  maximo: 12,

  criterios: [

    ["Sistema respiratorio: PaO2/FiO2", [
      ["Mayor de 400", 0],
      ["301 a 400", 1],
      ["201 a 300", 2],
      ["101 a 200", 3],
      ["100 o menor", 4]
    ]],

    ["Sistema renal: creatinina mg/dL", [
      ["Menor de 1.4", 0],
      ["1.4 a 1.8", 1],
      ["1.9 a 3.6", 2],
      ["3.7 a 4.9", 3],
      ["Mayor de 4.9", 4]
    ]],

    ["Sistema cardiovascular", [
      ["PAS > 90 mmHg", 0],
      ["PAS < 90, responde a liquidos", 1],
      ["PAS < 90, no responde a liquidos", 2],
      ["PAS < 90, pH < 7.3", 3],
      ["PAS < 90, pH < 7.2", 4]
    ]]
  ],

  interpretar: p =>
    "Consultar puntuacion individual por sistema.",

  advertencia: "La falla organica se define por 2 o mas puntos en cualquier sistema. La suma total no define la gravedad. Evaluar duracion de la falla organica y enfermedad renal previa.",

  referencia: "Banks PA et al. Classification of acute pancreatitis 2012. Gut. 2013;62:102-111.",

  enlace: "https://doi.org/10.1136/gutjnl-2012-302779"
};


// RESULTADOS ESPECIALES

const mostrarVersion03 =
  mostrarEscalaAvanzada;

mostrarEscalaAvanzada = function(nombre) {

  mostrarVersion03(nombre);

  const formulario =
    document.getElementById("formAvanzado");

  const resultado =
    document.getElementById("resultadoAvanzado");

  if (nombre.startsWith("Ranson")) {

    const boton = document.createElement("button");

    boton.type = "button";
    boton.className = "action";
    boton.textContent = "Calcular solo ingreso";

    formulario.appendChild(boton);

    boton.addEventListener("click", () => {

      const valores = Array.from(
        formulario.querySelectorAll("select")
      ).slice(0, 5).map(s => s.value);

      if (valores.some(v => v === "")) {
        resultado.textContent =
          "Completa los cinco criterios de ingreso.";
        return;
      }

      const puntos = valores.reduce(
        (s, v) => s + Number(v), 0
      );

      resultado.innerHTML = `
        <h2>Ingreso: ${puntos} / 5</h2>
        <p>Resultado parcial.</p>
        <p>Pendiente completar las primeras
        48 horas.</p>
      `;
    });
  }

  if (nombre === "Marshall modificado") {

    formulario.addEventListener("submit", e => {

      e.preventDefault();

      const valores = Array.from(
        formulario.querySelectorAll("select")
      ).map(s => s.value);

      if (valores.some(v => v === "")) return;

      const puntos = valores.map(Number);

      const sistemas = [
        "Respiratorio",
        "Renal",
        "Cardiovascular"
      ];

      const falla = puntos.some(p => p >= 2);

      resultado.innerHTML = `
        <div style="
          background:#103452;
          color:white;
          padding:22px;
          border-radius:15px;
          margin-top:20px;
        ">

          <h2>Marshall modificado</h2>

          ${sistemas.map((s, i) => `
            <p>${s}: ${puntos[i]} puntos
            ${puntos[i] >= 2
              ? "- Falla organica"
              : ""}</p>
          `).join("")}

          <h3>${falla
            ? "Falla organica presente"
            : "Sin falla organica por esta escala"
          }</h3>

          ${falla
  ? "<p>Si la falla organica persiste mas de 48 horas, corresponde a pancreatitis aguda grave segun Atlanta revisada.</p>"
  : "<p>Continuar vigilancia y reevaluacion clinica. Actualmente no presenta falla organica por esta escala.</p>"
}


        </div>
      `;
    });
  }
};


// AGREGAR AL MENU PRINCIPAL

[
  "Ranson no biliar",
  "Ranson biliar",
  "SIRS",
  "Marshall modificado"
].forEach(nombre => {

  if (!modulos[0].temas.includes(nombre)) {
    modulos[0].temas.push(nombre);
  }

});

// VERSION 0.5
// CLASIFICACION DE ATLANTA REVISADA

escalasAvanzadas["Atlanta revisada"] = {

  descripcion: "Clasificacion de gravedad de la pancreatitis aguda segun Atlanta revisada 2012.",

  maximo: 3,

  criterios: [

    
    ["Falla orgánica según Marshall modificado", [
      ["Sin falla orgánica", 0],
      ["Transitoria: resuelta dentro de 48 horas", 1],
      ["Persistente: más de 48 horas", 2],
      ["Presente: duración indeterminada", 3]
    ]],


    
    criterioBinario(
      "Complicaciones locales: colecciones, necrosis, pseudoquiste u otras"
    ),

    criterioBinario(
      "Complicaciones sistémicas: exacerbación de enfermedades preexistentes secundaria a la pancreatitis aguda"
    )


  ],

  interpretar: p => "",

  
  advertencia: "La gravedad puede cambiar durante la evolución. Reevaluar la falla orgánica y su duración. Ante falla orgánica de duración indeterminada, considerar al paciente potencialmente grave, mantener vigilancia estrecha y valorar cuidados intensivos según su condición clínica. No registrar datos desconocidos como negativos.",


  referencia: "Banks PA et al. Classification of acute pancreatitis 2012. Gut. 2013;62:102-111.",

  enlace: "https://doi.org/10.1136/gutjnl-2012-302779"

};


// RESULTADO ESPECIAL DE ATLANTA

const mostrarVersion04 = mostrarEscalaAvanzada;

mostrarEscalaAvanzada = function(nombre) {

  mostrarVersion04(nombre);

  if (nombre !== "Atlanta revisada") return;

  const formulario =
    document.getElementById("formAvanzado");

  const resultado =
    document.getElementById("resultadoAvanzado");

  if (!formulario || !resultado) return;

// PERSONALIZAR INTERFAZ DE ATLANTA

const botonCalcular =
  formulario.querySelector('button[type="submit"]');

if (botonCalcular) {
  botonCalcular.textContent = "Determinar gravedad";
}

formulario.querySelectorAll("select option").forEach(opcion => {
  opcion.textContent = opcion.textContent
    .replace(/\s*\(\d+\s*pts?\)/gi, "")
    .trim();
});

  formulario.addEventListener("change", () => {
    resultado.innerHTML = "";
  });

  formulario.addEventListener("submit", function(e) {

    e.preventDefault();

    const valores = Array.from(
      formulario.querySelectorAll("select")
    ).map(s => s.value);

    if (valores.length !== 3) return;

    const falla = valores[0];
    const local = valores[1];
    const sistemica = valores[2];

    let clasificacion = "";
    let mensaje = "";

    if (falla === "2") {

      clasificacion = "PANCREATITIS AGUDA GRAVE";

      mensaje = "Falla organica persistente mayor de 48 horas. Valorar manejo en cuidados intensivos.";

    } else if (falla === "3") {

      clasificacion = "GRAVEDAD DEFINITIVA PENDIENTE";

      mensaje = "Falla organica presente. Requiere vigilancia estrecha y reevaluacion de su duracion.";

    } else if (valores.some(v => v === "")) {

      clasificacion = "DATOS INCOMPLETOS";

      mensaje = "Completar los criterios para establecer la clasificacion.";

    } else if (
      falla === "1" ||
      local === "1" ||
      sistemica === "1"
    ) {

      clasificacion = "PANCREATITIS AGUDA MODERADAMENTE GRAVE";

      mensaje = "Falla organica transitoria y/o complicaciones locales o sistemicas, sin falla organica persistente.";

    } else {

      clasificacion = "PANCREATITIS AGUDA LEVE";

      mensaje = "Sin falla organica ni complicaciones locales o sistemicas identificadas. Continuar reevaluacion clinica.";

    }

    resultado.innerHTML = `
      <div style="
        background:#103452;
        color:white;
        padding:22px;
        border-radius:15px;
        margin-top:20px;
      ">

        <p style="color:#75D5E5;">
          CLASIFICACION DE ATLANTA
        </p>

        <h2>${clasificacion}</h2>

        <p>${mensaje}</p>

      </div>
    `;

  });

};


// AGREGAR ATLANTA AL MENU PRINCIPAL

if (!modulos[0].temas.includes("Atlanta revisada")) {

  modulos[0].temas.push("Atlanta revisada");

}

// SOFA CLÁSICO - VERSIÓN 0.5

escalasAvanzadas["SOFA"] = {

  descripcion: "SOFA clásico (1996). Evaluación de disfunción orgánica en adultos.",

  criterios: [

    ["Respiratorio: PaO₂/FiO₂ (mmHg)", [
      ["Mayor o igual a 400", 0],
      ["300 a menos de 400", 1],
      ["Menor de 300, sin cumplir criterios de 3 o 4 puntos", 2],
      ["100 a menos de 200 con soporte respiratorio", 3],
      ["Menor de 100 con soporte respiratorio", 4]
    ]],

    ["Coagulación: plaquetas/mm³", [
      ["Mayor o igual a 150000", 0],
      ["100000 a 149999", 1],
      ["50000 a 99999", 2],
      ["20000 a 49999", 3],
      ["Menor de 20000", 4]
    ]],

    ["Hepático: bilirrubina total (mg/dL)", [
      ["Menor de 1.2", 0],
      ["1.2 a menos de 2", 1],
      ["2 a menos de 6", 2],
      ["6 a menos de 12", 3],
      ["Mayor o igual a 12", 4]
    ]],

    ["Cardiovascular: PAM (mmHg) y vasopresores (µg/kg/min)", [
  ["PAM mayor o igual a 70 sin vasoactivos", 0],
  ["PAM menor de 70 sin vasoactivos", 1],
  ["Dopamina hasta 5 µg/kg/min o dobutamina a cualquier dosis", 2],
  ["Dopamina mayor de 5 hasta 15 µg/kg/min, o adrenalina/noradrenalina hasta 0.1 µg/kg/min", 3],
  ["Dopamina mayor de 15 µg/kg/min, o adrenalina/noradrenalina mayor de 0.1 µg/kg/min", 4]
]],

    ["Neurológico: escala de Glasgow", [
      ["15", 0],
      ["13 a 14", 1],
      ["10 a 12", 2],
      ["6 a 9", 3],
      ["3 a 5", 4]
    ]],

    ["Renal: creatinina (mg/dL) o diuresis (mL/24 h). Seleccionar la mayor puntuación", [
      ["Creatinina menor de 1.2", 0],
      ["Creatinina 1.2 a menos de 2", 1],
      ["Creatinina 2 a menos de 3.5", 2],
      ["Creatinina 3.5 a menos de 5 o diuresis menor de 500 mL/24 h", 3],
      ["Creatinina mayor o igual a 5 o diuresis menor de 200 mL/24 h", 4]
    ]]

  ],

  maximo: 24,

  interpretar: p => {

    if (p === 0) {
      return "Sin disfunción orgánica identificada por esta escala. No excluye sepsis.";
    }

    if (p === 1) {
      return "Disfunción orgánica identificada. Correlacionar con el estado clínico y comparar con el SOFA basal.";
    }

    return "Disfunción orgánica identificada. Comparar con el SOFA basal. Un incremento agudo de 2 o más puntos atribuible a una infección sustenta el diagnóstico de sepsis según Sepsis-3. Una mayor puntuación se asocia con mayor riesgo de mortalidad.";
  },

  referencia: "Vincent JL et al. Intensive Care Med. 1996;22:707-710. Singer M et al. JAMA. 2016;315:801-810.",

  enlace: "https://doi.org/10.1007/BF01709751",

  advertencia: "SOFA clásico (1996), no SOFA-2. Seleccionar el criterio de mayor puntuación de cada sistema durante el periodo de evaluación. Las dosis de vasopresores se expresan en µg/kg/min y deben administrarse durante al menos una hora. En pacientes sedados, considerar el Glasgow previo a la sedación cuando esté disponible. En el componente renal, seleccionar la mayor puntuación entre creatinina y diuresis de 24 horas. No asumir valores normales ante datos faltantes. No utilizar como criterio único para diagnosticar o excluir sepsis."


};

if (!modulos[0].temas.includes("SOFA")) {

  modulos[0].temas.push("SOFA");

}
