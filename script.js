const STORAGE_KEY = "championsResultados";

/* =========================================================
   1. ESCUDOS (Tus rutas exactas)
========================================================= */
const escudos = {
    "Club Brujas": "escudos/brugge.png",
    "Aston Villa": "escudos/astonvilla.png",
    "AEK": "escudos/aek.png",
    "LASK": "escudos/lask.png",
    "Porto": "escudos/porto.png",
    "Manchester City": "escudos/man city.png",
    "Real Madrid": "escudos/real madrid.jpg",
    "Inter": "escudos/inter.png",
    "Dortmund": "escudos/dortmund.png",
    "Villarreal": "escudos/villareal.png",
    "LOSC": "escudos/lille.png",
    "Real Betis": "escudos/betis.jpg",
    "Barcelona": "escudos/barsa.png",
    "Feyenoord": "escudos/feyenord.png",
    "Stuttgart": "escudos/stutgart.png",
    "Viking": "escudos/viking.png",
    "Napoli": "escudos/napoli.jpg",
    "Arsenal": "escudos/arsenal.png",
    "Liverpool": "escudos/liverpool.png",
    "Atlético Madrid": "escudos/atletico.jpg",
    "PSG": "escudos/psg.png",
    "Slovan Bratislava": "escudos/bratislava.png",
    "Sporting Lisboa": "escudos/Sporting clube.png",
    "Galatasaray": "escudos/galatasaray.jpg",
    "Fenerbahçe": "escudos/fenerbache.jpg",
    "Roma": "escudos/roma.jpg",
    "PSV": "escudos/psv.jpg",
    "Shakhtar": "escudos/shaktar.png",
    "Bayern": "escudos/bayern.png",
    "Bodø/Glimt": "escudos/bodo.png",
    "Slavia Praga": "escudos/slava.png",
    "Lens": "escudos/lens.png",
    "Como": "escudos/como.png",
    "RB Leipzig": "escudos/lepzig.png",
    "Manchester United": "escudos/man united.png",
    "Sabah": "escudos/sabah.png"
};

/* =========================================================
   2. ESTADIOS (Tus enlaces exactos de Google Maps)
========================================================= */
const estadios = {
    "AEK": { nombre: "OPAP Arena", ubicacion: "https://goo.gl" },
    "Arsenal": { nombre: "Emirates Stadium", ubicacion: "https://goo.gl" },
    "Aston Villa": { nombre: "Villa Park", ubicacion: "https://goo.gl" },
    "Atlético Madrid": { nombre: "Estadio Metropolitano", ubicacion: "https://goo.gl" },
    "Barcelona": { nombre: "Spotify Camp Nou", ubicacion: "https://goo.gl" },
    "Bayern": { nombre: "Allianz Arena", ubicacion: "https://goo.gl" },
    "Bodø/Glimt": { nombre: "Aspmyra Stadion", ubicacion: "https://goo.gl" },
    "Dortmund": { nombre: "Signal Iduna Park", ubicacion: "https://goo.gl" },
    "Club Brujas": { nombre: "Jan Breydelstadion", ubicacion: "https://goo.gl" },
    "Como": { nombre: "Stadio Giuseppe Sinigaglia", ubicacion: "https://goo.gl" },
    "Fenerbahçe": { nombre: "Chobani Stadyumu Fenerbahçe Şükrü Saracoğlu", ubicacion: "https://goo.gl" },
    "Feyenoord": { nombre: "De Kuip / Stadion Feijenoord", ubicacion: "https://goo.gl" },
    "Galatasaray": { nombre: "RAMS Park", ubicacion: "https://goo.gl" },
    "Inter": { nombre: "Stadio Giuseppe Meazza (San Siro)", ubicacion: "https://goo.gl" },
    "LASK": { nombre: "Raiffeisen Arena", ubicacion: "https://goo.gl" },
    "RB Leipzig": { nombre: "Red Bull Arena", ubicacion: "https://goo.gl" },
    "Lens": { nombre: "Stade Bollaert-Delelis", ubicacion: "https://goo.gl" },
    "LOSC": { nombre: "Decathlon Arena – Stade Pierre-Mauroy", ubicacion: "https://goo.gl" },
    "Liverpool": { nombre: "Anfield", ubicacion: "https://goo.gl" },
    "Manchester City": { nombre: "Etihad Stadium", ubicacion: "https://goo.gl" },
    "Manchester United": { nombre: "Old Trafford", ubicacion: "https://goo.gl" },
    "Napoli": { nombre: "Stadio Diego Armando Maradona", ubicacion: "https://goo.gl" },
    "PSG": { nombre: "Parc des Princes", ubicacion: "https://goo.gl" },
    "Porto": { nombre: "Estádio do Dragão", ubicacion: "https://goo.gl" },
    "PSV": { nombre: "Philips Stadion", ubicacion: "https://goo.gl" },
    "Real Betis": { nombre: "Estadio La Cartuja de Sevilla", ubicacion: "https://goo.gl" },
    "Real Madrid": { nombre: "Santiago Bernabéu", ubicacion: "https://goo.gl" },
    "Roma": { nombre: "Stadio Olimpico", ubicacion: "https://goo.gl" },
    "Sabah": { nombre: "Bank Respublika Arena", ubicacion: "https://goo.gl" },
    "Shakhtar": { nombre: "Arena Lviv", ubicacion: "https://goo.gl" },
    "Slavia Praga": { nombre: "Fortuna Arena", ubicacion: "https://goo.gl" },
    "Slovan Bratislava": { nombre: "Štadión Tehelné pole", ubicacion: "https://goo.gl" },
    "Sporting Lisboa": { nombre: "Estádio José Alvalade", ubicacion: "https://goo.gl" },
    "Stuttgart": { nombre: "MHPArena", ubicacion: "https://goo.gl" },
    "Viking": { nombre: "Lyse Arena", ubicacion: "https://goo.gl" },
    "Villarreal": { nombre: "Estadio de la Cerámica", ubicacion: "https://goo.gl" }
};

/* =========================================================
   3. CALENDARIO OFICIAL (JORNADAS 1 A 4)
========================================================= */
const calendario = [
    {
        jornada: 1,
        partidos: [
            ["08/09/2026", "18:45", "Club Brujas", "Aston Villa", 2, 3],
            ["08/09/2026", "18:45", "AEK", "LASK", 1, 0],
            ["08/09/2026", "21:00", "Porto", "Manchester City", 0, 2],
            ["08/09/2026", "21:00", "Real Madrid", "Inter", 2, 1],
            ["08/09/2026", "21:00", "Dortmund", "Villarreal", 3, 2],
            ["08/09/2026", "21:00", "LOSC", "Real Betis", 2, 3],
            ["09/09/2026", "18:45", "Barcelona", "Feyenoord", 5, 1],
            ["09/09/2026", "18:45", "Stuttgart", "Viking", 3, 1],
            ["09/09/2026", "21:00", "Napoli", "Arsenal", 0, 1],
            ["09/09/2026", "21:00", "Liverpool", "Atlético Madrid", 2, 1],
            ["09/09/2026", "21:00", "PSG", "Slovan Bratislava", 6, 1],
            ["09/09/2026", "21:00", "Sporting Lisboa", "Galatasaray", 3, 1],
            ["10/09/2026", "18:45", "Fenerbahçe", "Roma", 1, 1],
            ["10/09/2026", "18:45", "PSV", "Shakhtar", 1, 1],
            ["10/09/2026", "21:00", "Bayern", "Bodø/Glimt", 5, 0],
            ["10/09/2026", "21:00", "Slavia Praga", "Lens", 2, 3],
            ["10/09/2026", "21:00", "Como", "RB Leipzig", 4, 1],
            ["10/09/2026", "21:00", "Manchester United", "Sabah", 4, 0]
        ]
    },
    {
        jornada: 2,
        partidos: [
            ["13/10/2026", "18:45", "Lens", "Sporting Lisboa", 0, 2],
            ["13/10/2026", "18:45", "Sabah", "Slavia Praga", 2, 0],
            ["13/10/2026", "21:00", "Galatasaray", "Barcelona", 1, 4],
            ["13/10/2026", "21:00", "RB Leipzig", "PSV", 1, 0],
            ["13/10/2026", "21:00", "Arsenal", "LOSC", 3, 0],
            ["13/10/2026", "21:00", "Atlético Madrid", "Manchester United", 2, 0],
            ["13/10/2026", "21:00", "Villarreal", "Napoli", 3, 1],
            ["13/10/2026", "21:00", "Viking", "Bayern", 3, 3],
            ["13/10/2026", "21:00", "Inter", "Club Brujas", 3, 4],
            ["14/10/2026", "18:45", "LASK", "Liverpool", 3, 6],
            ["14/10/2026", "18:45", "Feyenoord", "Como", 3, 2],
            ["14/10/2026", "21:00", "Shakhtar", "AEK", 3, 1],
            ["14/10/2026", "21:00", "Real Betis", "Porto", 3, 2],
            ["14/10/2026", "21:00", "Roma", "Real Madrid", 3, 4],
            ["14/10/2026", "21:00", "Slovan Bratislava", "Stuttgart", 0, 3],
            ["14/10/2026", "21:00", "Aston Villa", "Fenerbahçe", 6, 0],
            ["14/10/2026", "21:00", "Manchester City", "PSG", 2, 4],
            ["14/10/2026", "21:00", "Bodø/Glimt", "Dortmund", 1, 0]
        ]
    },
    {
        jornada: 3,
        partidos: [
            ["20/10/2026", "18:45", "Sabah", "Dortmund", 1, 2],
            ["20/10/2026", "18:45", "Fenerbahçe", "Slavia Praga", 2, 2],
            ["20/10/2026", "21:00", "PSG", "Barcelona", 4, 2],
            ["20/10/2026", "21:00", "Manchester City", "AEK", 5, 1],
            ["20/10/2026", "21:00", "Napoli", "Bodø/Glimt", 4, 3],
            ["20/10/2026", "21:00", "Porto", "PSV", 0, 1],
            ["20/10/2026", "21:00", "Roma", "Slovan Bratislava", 4, 0],
            ["20/10/2026", "21:00", "Liverpool", "Villarreal", 4, 3],
            ["20/10/2026", "21:00", "Stuttgart", "Atlético Madrid", 1, 1],
            ["21/10/2026", "18:45", "Como", "Manchester United", 4, 1],
            ["21/10/2026", "18:45", "LOSC", "Galatasaray", 2, 4],
            ["21/10/2026", "21:00", "Sporting Lisboa", "LASK", 2, 3],
            ["21/10/2026", "21:00", "Real Betis", "Feyenoord", 1, 0],
            ["21/10/2026", "21:00", "Inter", "Shakhtar", 1, 0],
            ["21/10/2026", "21:00", "Bayern", "Arsenal", 2, 2],
            ["21/10/2026", "21:00", "Aston Villa", "Viking", 3, 1],
            ["21/10/2026", "21:00", "Club Brujas", "Lens", 3, 0],
            ["21/10/2026", "21:00", "Real Madrid", "RB Leipzig", 4, 1]
        ]
    },
    {
        jornada: 4,
        partidos: [
            ["03/11/2026", "18:45", "Galatasaray", "Stuttgart", 2, 0],
            ["03/11/2026", "18:45", "Shakhtar", "Sporting Lisboa", 0, 1],
            ["03/11/2026", "21:00", "Feyenoord", "Inter", 0, 3],
            ["03/11/2026", "21:00", "Bodø/Glimt", "LOSC", 0, 0],
            ["03/11/2026", "21:00", "Atlético Madrid", "Bayern", 0, 2],
            ["03/11/2026", "21:00", "Villarreal", "PSG", 0, 6],
            ["03/11/2026", "21:00", "Barcelona", "Aston Villa", 3, 0],
            ["03/11/2026", "21:00", "Manchester United", "Roma", 3, 2],
            ["03/11/2026", "21:00", "LASK", "Slovan Bratislava", 4, 0],
            ["04/11/2026", "18:45", "Fenerbahçe", "Liverpool", 3, 2],
            ["04/11/2026", "18:45", "AEK", "Real Madrid", 2, 3],
            ["04/11/2026", "21:00", "Lens", "Como", 1, 9],
            ["04/11/2026", "21:00", "Dortmund", "Real Betis", 2, 1],
            ["04/11/2026", "21:00", "RB Leipzig", "Manchester City", 2, 3],
            ["04/11/2026", "21:00", "Porto", "Napoli", 4, 1],
            ["04/11/2026", "21:00", "PSV", "Club Brujas", 1, 2],
            ["04/11/2026", "21:00", "Slavia Praga", "Arsenal", 1, 2],
            ["04/11/2026", "21:00", "Viking", "Sabah", 4, 1]
          ]
      },
      {
        jornada: 5,
        partidos: [
            ["24/11/2026", "18:45", "Galatasaray", "Aston Villa", 1, 0],
            ["24/11/2026", "18:45", "Bodø/Glimt", "LASK", 1, 0],
            ["24/11/2026", "21:00", "Feyenoord", "Porto", 0, 1],
            ["24/11/2026", "21:00", "Arsenal", "Dortmund", 1, 1],
            ["24/11/2026", "21:00", "Slovan Bratislava", "Real Betis", 0, 2],
            ["24/11/2026", "21:00", "Real Madrid", "PSV", 5, 1],
            ["24/11/2026", "21:00", "RB Leipzig", "Lens", 3, 1],
            ["24/11/2026", "21:00", "Como", "AEK", 1, 0],
            ["24/11/2026", "21:00", "Manchester City", "Napoli", 2, 2],
            ["25/11/2026", "18:45", "Slavia Praga", "Villarreal", 0, 1],
            ["25/11/2026", "18:45", "Sabah", "Barcelona", 1, 4],
            ["25/11/2026", "21:00", "PSG", "Roma", 2, 2],
            ["25/11/2026", "21:00", "Shakhtar", "Fenerbahçe", 0, 1],
            ["25/11/2026", "21:00", "Inter", "Stuttgart", 2, 0],
            ["25/11/2026", "21:00", "Sporting Lisboa", "Manchester United", 2, 2],
            ["25/11/2026", "21:00", "Atlético Madrid", "Viking", 2, 0],
            ["25/11/2026", "21:00", "LOSC", "Bayern", 2, 1],
            ["25/11/2026", "21:00", "Club Brujas", "Liverpool", 0, 3]
        ]
    },
    {
        jornada: 6,
        partidos: [
            ["08/12/2026", "18:45", "Villarreal", "Sabah", 4, 2],
            ["08/12/2026", "18:45", "Viking", "Feyenoord", 3, 2],
            ["08/12/2026", "21:00", "Bayern", "Slavia Praga", 3, 5],
            ["08/12/2026", "21:00", "Aston Villa", "PSG", 1, 1],
            ["08/12/2026", "21:00", "Roma", "Sporting Lisboa", 0, 0],
            ["08/12/2026", "21:00", "Manchester United", "RB Leipzig", 1, 1],
            ["08/12/2026", "21:00", "Barcelona", "Manchester City", 2, 1],
            ["08/12/2026", "21:00", "AEK", "Galatasaray", 3, 3],
            ["08/12/2026", "21:00", "Napoli", "Club Brujas", 2, 1],
            ["09/12/2026", "18:45", "Real Betis", "Como", 0, 0],
            ["09/12/2026", "18:45", "Slovan Bratislava", "Shakhtar", 0, 3],
            ["09/12/2026", "21:00", "Arsenal", "Real Madrid", 2, 4],
            ["09/12/2026", "21:00", "LASK", "Fenerbahçe", 2, 2],
            ["09/12/2026", "21:00", "Stuttgart", "LOSC", 0, 1],
            ["09/12/2026", "21:00", "PSV", "Atlético Madrid", 1, 1],
            ["09/12/2026", "21:00", "Lens", "Bodø/Glimt", 4, 0],
            ["09/12/2026", "21:00", "Liverpool", "Porto", 1, 2],
            ["09/12/2026", "21:00", "Dortmund", "Inter", 2, 1]
        ]
    },
    {
        jornada: 7,
        partidos: [
            ["19/01/2027", "18:45", "Galatasaray", "Feyenoord", null, null],
            ["19/01/2027", "18:45", "Bodø/Glimt", "Atlético Madrid", null, null],
            ["19/01/2027", "21:00", "Aston Villa", "Dortmund", null, null],
            ["19/01/2027", "21:00", "Porto", "Slavia Praga", null, null],
            ["19/01/2027", "21:00", "Inter", "Liverpool", null, null],
            ["19/01/2027", "21:00", "Stuttgart", "Club Brujas", null, null],
            ["19/01/2027", "21:00", "Real Madrid", "LASK", null, null],
            ["19/01/2027", "21:00", "LOSC", "Slovan Bratislava", null, null],
            ["19/01/2027", "21:00", "AEK", "Roma", null, null],
            ["20/01/2027", "18:45", "Sabah", "Napoli", null, null],
            ["20/01/2027", "18:45", "Fenerbahçe", "Villarreal", null, null],
            ["20/01/2027", "21:00", "Viking", "PSV", null, null],
            ["20/01/2027", "21:00", "RB Leipzig", "Shakhtar", null, null],
            ["20/01/2027", "21:00", "Real Betis", "Arsenal", null, null],
            ["20/01/2027", "21:00", "Como", "PSG", null, null],
            ["20/01/2027", "21:00", "Manchester United", "Bayern", null, null],
            ["20/01/2027", "21:00", "Lens", "Manchester City", null, null],
            ["20/01/2027", "21:00", "Sporting Lisboa", "Barcelona", null, null]
        ]
    },
    {
        jornada: 8,
        partidos: [
            ["27/01/2027", "21:00", "Napoli", "Viking", null, null],
            ["27/01/2027", "21:00", "Barcelona", "Como", null, null],
            ["27/01/2027", "21:00", "PSG", "Galatasaray", null, null],
            ["27/01/2027", "21:00", "Feyenoord", "RB Leipzig", null, null],
            ["27/01/2027", "21:00", "Dortmund", "AEK", null, null],
            ["27/01/2027", "21:00", "LASK", "Porto", null, null],
            ["27/01/2027", "21:00", "Shakhtar", "Real Madrid", null, null],
            ["27/01/2027", "21:00", "Atlético Madrid", "Fenerbahçe", null, null],
            ["27/01/2027", "21:00", "Club Brujas", "Bodø/Glimt", null, null],
            ["27/01/2027", "21:00", "Arsenal", "Sabah", null, null],
            ["27/01/2027", "21:00", "Villarreal", "Manchester United", null, null],
            ["27/01/2027", "21:00", "Slavia Praga", "Aston Villa", null, null],
            ["27/01/2027", "21:00", "Bayern", "Real Betis", null, null],
            ["27/01/2027", "21:00", "Roma", "LOSC", null, null],
            ["27/01/2027", "21:00", "Slovan Bratislava", "Inter", null, null],
            ["27/01/2027", "21:00", "PSV", "Stuttgart", null, null],
            ["27/01/2027", "21:00", "Liverpool", "Lens", null, null],
            ["27/01/2027", "21:00", "Manchester City", "Sporting Lisboa", null, null]
        ]
    }
];

/* =========================================================
   4. NORMALIZACIÓN Y CARGA DESDE HTML INDIVIDUALES + API
========================================================= */
const aliasUefa = {
    "Club Brugge": "Club Brujas",
    "AEK Athens": "AEK",
    "Lille": "LOSC",
    "Sporting CP": "Sporting Lisboa",
    "Shakhtar Donetsk": "Shakhtar",
    "Bayern München": "Bayern",
    "Slavia Praha": "Slavia Praga"
};

function normalizarEquipo(nombre) {
    return aliasUefa[nombre] || nombre;
}

function slugify(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

function getRutaPartido(jornada, local, visitante) {
    return `partidos/j${jornada}-${slugify(local)}-${slugify(visitante)}.html`;
}

let todosLosPartidos = [];

async function cargarPartidos() {
    let mapaUefa = {};
    try {
        const resApi = await fetch("/api/uefa");
        if (resApi.ok) {
            const listaUefa = await resApi.json();
            if (Array.isArray(listaUefa)) {
                listaUefa.forEach(m => {
                    const loc = normalizarEquipo(m.homeTeam?.internationalName || "");
                    const vis = normalizarEquipo(m.awayTeam?.internationalName || "");
                    const gl = m.score?.total?.home;
                    const gv = m.score?.total?.away;
                    if (loc && vis && gl !== undefined && gv !== undefined) {
                        mapaUefa[`${loc}__${vis}`] = { gl: Number(gl), gv: Number(gv) };
                    }
                });
            }
        }
    } catch (e) {}

    const promesas = [];
    calendario.forEach(jObj => {
        jObj.partidos.forEach(p => {
            const [fecha, hora, local, visitante, glBase, gvBase] = p;
            const ruta = getRutaPartido(jObj.jornada, local, visitante);

            promesas.push((async () => {
                let datos = {
                    archivo: ruta,
                    jornada: jObj.jornada,
                    fase: "Fase de Liga",
                    fecha: fecha,
                    hora: hora,
                    estado: glBase !== null && gvBase !== null ? "Finalizado" : "Pendiente",
                    local: local,
                    visitante: visitante,
                    golesLocal: glBase,
                    golesVisitante: gvBase,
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

                try {
                    const resp = await fetch(ruta);
                    if (resp.ok) {
                        const html = await resp.text();
                        const doc = new DOMParser().parseFromString(html, "text/html");
                        const bloque = doc.getElementById("datos-partido");
                        if (bloque) datos = JSON.parse(bloque.textContent);
                    }
                } catch (e) {}

                const live = mapaUefa[`${local}__${visitante}`];
                if (live && datos.golesLocal === null) {
                    datos.golesLocal = live.gl;
                    datos.golesVisitante = live.gv;
                    datos.estado = "Finalizado";
                }

                return datos;
            })());
        });
    });

    todosLosPartidos = await Promise.all(promesas);

    if (document.getElementById("tablaClasificacion")) renderizarClasificacion();
    if (document.getElementById("calendario")) renderizarCalendario();
    if (document.getElementById("tablaGoleadores")) renderizarGoleadores();
}
/* =========================================================
   5. CLASIFICACIÓN AUTOMÁTICA (index.html)
========================================================= */
function renderizarClasificacion() {
    const tabla = {};
    Object.keys(escudos).forEach(eq => {
        tabla[eq] = { equipo: eq, pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0, pts: 0 };
    });

    todosLosPartidos.forEach(p => {
        if (p.estado === "Finalizado" && p.golesLocal !== null && p.golesVisitante !== null) {
            const gl = Number(p.golesLocal);
            const gv = Number(p.golesVisitante);

            if (!tabla[p.local]) tabla[p.local] = { equipo: p.local, pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0, pts: 0 };
            if (!tabla[p.visitante]) tabla[p.visitante] = { equipo: p.visitante, pj: 0, g: 0, e: 0, p: 0, gf: 0, gc: 0, pts: 0 };

            tabla[p.local].pj++;
            tabla[p.local].gf += gl;
            tabla[p.local].gc += gv;

            tabla[p.visitante].pj++;
            tabla[p.visitante].gf += gv;
            tabla[p.visitante].gc += gl;

            if (gl > gv) {
                tabla[p.local].g++; tabla[p.local].pts += 3;
                tabla[p.visitante].p++;
            } else if (gl < gv) {
                tabla[p.visitante].g++; tabla[p.visitante].pts += 3;
                tabla[p.local].p++;
            } else {
                tabla[p.local].e++; tabla[p.local].pts += 1;
                tabla[p.visitante].e++; tabla[p.visitante].pts += 1;
            }
        }
    });

    const ordenados = Object.values(tabla).sort((a, b) =>
        b.pts - a.pts || (b.gf - b.gc) - (a.gf - a.gc) || b.gf - a.gf || a.equipo.localeCompare(b.equipo)
    );

    const tbody = document.getElementById("tablaClasificacion");
    tbody.innerHTML = ordenados.map((item, idx) => {
        const pos = idx + 1;
        const dg = item.gf - item.gc;
        const claseZona = pos <= 8 ? "verde" : pos <= 24 ? "amarilla" : "roja";
        const imgEscudo = escudos[item.equipo] ? `<img src="${escudos[item.equipo]}" alt="${item.equipo}" style="width:22px;height:22px;object-fit:contain;vertical-align:middle;margin-right:8px;">` : "";

        return `
            <tr class="${claseZona}">
                <td><strong>${pos}</strong></td>
                <td class="col-equipo">${imgEscudo}${item.equipo}</td>
                <td>${item.pj}</td>
                <td>${item.g}</td>
                <td>${item.e}</td>
                <td>${item.p}</td>
                <td>${item.gf}</td>
                <td>${item.gc}</td>
                <td>${dg > 0 ? "+" + dg : dg}</td>
                <td><strong>${item.pts}</strong></td>
            </tr>
        `;
    }).join("");
}

/* =========================================================
   6. CALENDARIO POR JORNADAS (calendario.html)
========================================================= */
function renderizarCalendario() {
    const contenedor = document.getElementById("calendario");
    let html = "";

    for (let j = 1; j <= 8; j++) {
        const partidosJornada = todosLosPartidos.filter(p => p.jornada === j);
        html += `
            <div class="jornada-bloque" style="margin-bottom: 30px;">
                <h3 style="margin-bottom: 12px;">Jornada ${j}</h3>
                <div class="partidos-grid" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 15px;">
        `;

        partidosJornada.forEach(p => {
            const est = estadios[p.local];
            const linkEstadio = est
                ? `<a href="${est.ubicacion}" target="_blank" rel="noopener" style="font-size:0.8rem; color:#64748b; text-decoration:none;">📍 ${est.nombre}</a>`
                : "";

            const escLoc = escudos[p.local] ? `<img src="${escudos[p.local]}" alt="${p.local}" style="width:20px;height:20px;object-fit:contain;vertical-align:middle;margin-right:6px;">` : "";
            const escVis = escudos[p.visitante] ? `<img src="${escudos[p.visitante]}" alt="${p.visitante}" style="width:20px;height:20px;object-fit:contain;vertical-align:middle;margin-right:6px;">` : "";

            html += `
                <div class="partido-card" style="background:#fff; border-radius:10px; padding:15px; box-shadow:0 2px 6px rgba(0,0,0,0.08); display:flex; flex-direction:column; gap:8px;">
                    <div style="display:flex; justify-content:space-between; font-size:0.8rem; color:#64748b;">
                        <span>${p.fecha} · ${p.hora}</span>
                        <span>${p.estado}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; font-weight:600;">
                        <span>${escLoc}${p.local}</span>
                        <span style="font-size:1.1rem;">${p.golesLocal !== null ? p.golesLocal : "-"}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; font-weight:600;">
                        <span>${escVis}${p.visitante}</span>
                        <span style="font-size:1.1rem;">${p.golesVisitante !== null ? p.golesVisitante : "-"}</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #eee; padding-top:8px; margin-top:4px;">
                        ${linkEstadio}
                        <a href="${p.archivo}" style="font-size:0.85rem; font-weight:bold; color:#0e1e5b; text-decoration:none;">Ver ficha →</a>
                    </div>
                </div>
            `;
        });

        html += `</div></div>`;
    }

    contenedor.innerHTML = html;
}

/* =========================================================
   7. TABLA DE GOLEADORES / PICHICHI (goleadores.html)
========================================================= */
function renderizarGoleadores() {
    const tbody = document.getElementById("tablaGoleadores");
    const ranking = {};

    todosLosPartidos.forEach(p => {
        (p.goleadores || []).forEach(g => {
            if (!ranking[g.jugador]) {
                ranking[g.jugador] = { jugador: g.jugador, equipo: g.equipo, goles: 0, pen: 0 };
            }
            ranking[g.jugador].goles++;
            if (g.tipo === "penalti") ranking[g.jugador].pen++;
        });
    });

    const lista = Object.values(ranking).sort((a, b) => b.goles - a.goles || a.pen - b.pen);

    if (!lista.length) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:20px;">Los goleadores se sumarán automáticamente desde cada ficha HTML en <strong>partidos/</strong>.</td></tr>`;
        return;
    }

    tbody.innerHTML = lista.map((item, idx) => {
        const imgEscudo = escudos[item.equipo] ? `<img src="${escudos[item.equipo]}" alt="${item.equipo}" style="width:20px;height:20px;object-fit:contain;vertical-align:middle;margin-right:6px;">` : "";
        return `
            <tr>
                <td><strong>${idx + 1}</strong></td>
                <td class="col-equipo"><strong>${item.jugador}</strong></td>
                <td class="col-equipo">${imgEscudo}${item.equipo}</td>
                <td>${item.pen}</td>
                <td><strong>${item.goles}</strong></td>
            </tr>
        `;
    }).join("");
}

/* =========================================================
   8. FICHA INDIVIDUAL DE PARTIDO (/partidos/*.html)
========================================================= */
function renderizarPaginaPartidoIndividual() {
    const bloque = document.getElementById("datos-partido");
    const vista = document.getElementById("vista-partido");
    if (!bloque || !vista) return;

    const p = JSON.parse(bloque.textContent);
    const est = estadios[p.local];

    const escLoc = escudos[p.local] ? `<img src="../${escudos[p.local]}" alt="${p.local}" style="width:48px;height:48px;object-fit:contain;display:block;margin:0 auto 8px;">` : "";
    const escVis = escudos[p.visitante] ? `<img src="../${escudos[p.visitante]}" alt="${p.visitante}" style="width:48px;height:48px;object-fit:contain;display:block;margin:0 auto 8px;">` : "";

    const golesLocal = (p.goleadores || [])
        .filter(g => g.equipo === p.local)
        .map(g => `${g.jugador} ${g.minuto} ${g.tipo === 'penalti' ? '(P)' : ''}`)
        .join("<br>");

    const golesVis = (p.goleadores || [])
        .filter(g => g.equipo === p.visitante)
        .map(g => `${g.jugador} ${g.minuto} ${g.tipo === 'penalti' ? '(P)' : ''}`)
        .join("<br>");

    const stats = p.estadisticas || {};
    const filasStats = [
        { label: "Tiros", vals: stats.tiros || [0, 0] },
        { label: "Tiros a puerta", vals: stats.tirosPuerta || [0, 0] },
        { label: "Posesión", vals: stats.posesion || ["50%", "50%"] },
        { label: "Pases", vals: stats.pases || [0, 0] },
        { label: "Precisión de pases", vals: stats.precisionPases || ["0%", "0%"] },
        { label: "Faltas", vals: stats.faltas || [0, 0] },
        { label: "Tarjetas amarillas", vals: stats.amarillas || [0, 0] },
        { label: "Tarjetas rojas", vals: stats.rojas || [0, 0] },
        { label: "Fueras de juego", vals: stats.fuerasJuego || [0, 0] },
        { label: "Saques de esquina", vals: stats.corners || [0, 0] }
    ].map(m => {
        const v0 = parseFloat(m.vals[0]);
        const v1 = parseFloat(m.vals[1]);
        return `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #f1f5f9;">
                <span style="padding:4px 12px; border-radius:12px; font-weight:bold; ${v0 > v1 ? 'background:#d93025;color:#fff;' : ''}">${m.vals[0]}</span>
                <span>${m.label}</span>
                <span style="padding:4px 12px; border-radius:12px; font-weight:bold; ${v1 > v0 ? 'background:#475569;color:#fff;' : ''}">${m.vals[1]}</span>
            <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #f1f5f9;">
                <span style="padding:4px 12px; border-radius:12px; font-weight:bold; ${v0 > v1 ? 'background:#d93025;color:#fff;' : ''}">${m.vals[0]}</span>
                <span>${m.label}</span>
                <span style="padding:4px 12px; border-radius:12px; font-weight:bold; ${v1 > v0 ? 'background:#475569;color:#fff;' : ''}">${m.vals[1]}</span>
            </div>
        `;
    }).join("");

    vista.innerHTML = `
        <div class="panel-clasificacion" style="margin-bottom:20px; text-align:center;">
            <p style="color:#64748b; font-size:0.9rem;">${p.fase} · Jornada ${p.jornada} · ${p.fecha} (${p.hora}) · ${p.estado}</p>
            ${est ? `<p style="font-size:0.85rem;"><a href="${est.ubicacion}" target="_blank" rel="noopener">📍 ${est.nombre}</a></p>` : ""}
            <div style="display:flex; justify-content:space-around; align-items:center; margin:25px 0;">
                <div style="width:35%; font-weight:bold; font-size:1.1rem;">${escLoc}${p.local}</div>
                <div style="font-size:2.4rem; font-weight:bold;">${p.golesLocal ?? "-"} - ${p.golesVisitante ?? "-"}</div>
                <div style="width:35%; font-weight:bold; font-size:1.1rem;">${escVis}${p.visitante}</div>
            </div>
            <div style="display:flex; justify-content:space-between; text-align:left; border-top:1px solid #eee; padding-top:12px; font-size:0.9rem; color:#475569;">
                <div>${golesLocal}</div>
                <div>⚽</div>
                <div style="text-align:right;">${golesVis}</div>
            </div>
        </div>

        <div class="panel-clasificacion">
            <h3 style="text-align:center; margin-bottom:15px;">Estadísticas de equipo</h3>
            ${filasStats}
        </div>
    `;
}

function borrarResultados() {
    if (confirm("¿Recargar los datos oficiales desde los archivos?")) {
        localStorage.removeItem(STORAGE_KEY);
        cargarPartidos();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("vista-partido")) {
        renderizarPaginaPartidoIndividual();
    } else {
        cargarPartidos();
    }
});
