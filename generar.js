const fs = require("fs");

const codigoScript = fs.readFileSync("script.js", "utf8");
const bloqueCalendario = codigoScript.match(/const calendario = (\[[\s\S]*?\n\]);/);

if (!bloqueCalendario) {
    throw new Error("No se encontró el bloque calendario en script.js");
}

const calendario = new Function("return " + bloqueCalendario[1])();

function slugify(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

fs.mkdirSync("partidos", { recursive: true });

for (const archivo of fs.readdirSync("partidos")) {
    if (archivo.includes("generar")) {
        fs.unlinkSync("partidos/" + archivo);
    }
}

let creados = 0;

for (const jObj of calendario) {
    for (const p of jObj.partidos) {
        const [fecha, hora, local, visitante, gl, gv] = p;
        const nombreArchivo = "j" + jObj.jornada + "-" + slugify(local) + "-" + slugify(visitante) + ".html";

        const datos = {
            archivo: "partidos/" + nombreArchivo,
            jornada: jObj.jornada,
            fase: "Fase de Liga",
            fecha: fecha,
            hora: hora,
            estado: (gl !== null && gv !== null) ? "Finalizado" : "Pendiente",
            local: local,
            visitante: visitante,
            golesLocal: gl,
            golesVisitante: gv,
            goleadores: [],
            estadisticas: {
                tiros:,
                tirosPuerta:,
                posesion: ["50%", "50%"],
                pases:,
                precisionPases: ["0%", "0%"],
                faltas:,
                amarillas:,
                rojas:,
                fuerasJuego:,
                corners: [0, 0]
            }
        };

        const html = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${local} vs ${visitante} - Jornada ${jObj.jornada} | Champions League</title>
    <link rel="stylesheet" href="../style.css">
</head>
<body>
<header class="cabecera">
    <div class="contenedor">
        <div class="logo"><div class="logo-balón">★</div><div><h1>Champions League</h1><p>Jornada ${jObj.jornada} · 2026/27</p></div></div>
        <nav><a href="../index.html">Clasificación</a><a href="../calendario.html">← Volver al Calendario</a><a href="../goleadores.html">Goleadores</a></nav>
    </div>
</header>
<main class="contenedor" style="margin-top: 25px;">
    <script type="application/json" id="datos-partido">${JSON.stringify(datos)}</script>
    <div id="vista-partido"></div>
</main>
<footer><div class="contenedor"><p>Champions League · Fase liga 2026/27</p></div></footer>
<script src="../script.js"></script>
</body>
</html>`;

        fs.writeFileSync("partidos/" + nombreArchivo, html);
        creados++;
    }
}

console.log("Total creados:", creados);
