/* Missionen des EF-Kurses mit ihrem Ort in der Stadt. stand: 0 = neu, 1–3 = Sterne, -1 = gesperrt (Beispielstand) */
window.MISSIONEN = {
  basis: "https://phhirsch.github.io/efspa0/",
  liste: [
    { u: 3, n: "El Duende de las Erratas", t: "Encontrar errores · repaso", f: "erratas.html", ort: "Quiosco", p: [7.9, 5], stand: 0, i: "Im Zeitungskiosk hat ein Kobold die Artikel verdreht. Finde alle Fehler, bevor gedruckt wird." },
    { u: 3, n: "¿Dónde está Pelusa?", t: "estar · ¿dónde?", f: "donde-esta-pelusa.html", ort: "Doña Carmen am Brunnen", p: [-3.6, 6.6], stand: 0, i: "Die Katze ist verschwunden. Such sie mit encima de, debajo de und Co." },
    { u: 3, n: "Agencia Ciervo", t: "ser · estar · hay", f: "agencia-ciervo.html", ort: "Agencia Ciervo, Calle de Olavide", p: [-12, -35.6], stand: 0, i: "Du arbeitest im Maklerbüro und vermietest vier Wohnungen." },
    { u: 3, n: "¡Reformas Locas!", t: "Los adjetivos", f: "reformas-locas.html", ort: "Haus „¡Reformas Locas!“, Calle de Olavide", p: [12, -35.2], stand: 2, i: "Renoviere eine Wohnung in neun Kapiteln, nur mit richtigen Adjektiven." },
    { u: 3, n: "SimBarrio", t: "mucho / poco · la ciudad", f: "simbarrio.html", ort: "Ayuntamiento", p: [29.5, -17.4], stand: 3, i: "Im Rathaus planst du ein neues Viertel." },
    { u: 3, n: "Misión Barrio", t: "hay · está / están", f: "mision-barrio.html", ort: "Oficina de turismo", p: [16.4, 3], stand: 3, i: "Entdecke Chamberí und finde das Café Azul." },
    { u: 3, n: "Café Robot", t: "Verbos en presente", f: "cafe-robot.html", ort: "Cafetería Sol", p: [-16, -17.4], stand: 2, i: "Repariere den Kellner-Roboter mit den richtigen Verbformen." },
    { u: 3, n: "El tren nocturno a Granada", t: "Bonus · ser · estar", f: "tren-nocturno.html", ort: "Metro", p: [-19.5, 5.9], stand: 1, i: "Steig ein und finde heraus, wann man ser und wann man estar nimmt." },
    { u: 3, n: "Jefes de vocabulario", t: "Vokabel-Bosse", f: "boss.html?id=boss-u3-primer", pre: "boss-u3", ort: "Biblioteca", p: [-29.5, -17.4], stand: 2, i: "In der Bibliothek warten die Vokabel-Bosse der Unidad. Es geht immer mit dem nächsten weiter, den du noch nicht besiegt hast." },
    { u: 3, n: "Gymkhana por Madrid", t: "Bloque B · ir · el camino", f: "gymkhana-madrid.html", ort: "Haltestelle an der Calle Mayor", p: [10, 15.8], stand: 0, i: "Folge Pablos Wegbeschreibungen durch das Zentrum von Madrid. Der Preis: Schokolade mit Churros." },
    { u: 3, n: "El Gigante del Barrio", t: "Jefe final", f: "jefe-final.html?u=3", ort: "Aussichtspunkt, Calle de Olavide", p: [-25, -39.5], stand: 0, boss: 1, i: "Der Endgegner der Unidad. Er lauert weit draußen hinter den Hügeln. Vom Aussichtspunkt aus forderst du ihn heraus." },
    { u: 2, n: "Doblaje: ¡Zombis en Madrid!", t: "yo, tú … · ser · verbos en -ar", f: "zombis-madrid.html", ort: "Bosque de la Familia", stand: 3 }, { u: 2, n: "Los López", t: "mi · tu · su", f: "los-lopez.html", ort: "Bosque de la Familia", stand: 2 }, { u: 2, n: "El robo del móvil", t: "tener · no · preguntas", f: "robo-movil.html", ort: "Bosque de la Familia", stand: 2 }, { u: 2, n: "SOS desde una isla", t: "y · pero · también · con", f: "sos-isla.html", ort: "Bosque de la Familia", stand: 3 },
    { u: 2, n: "El Pulpo Gramático", t: "Jefe final", f: "jefe-final.html?u=2", ort: "Bosque de la Familia", stand: 0, boss: 1 },
    { u: 1, n: "Misión Marte", t: "Los números 0–100", f: "mision-marte.html", ort: "Islas del ¡Hola!", stand: 3 }, { u: 1, n: "El Dragón Mudo", t: "Jefe final", f: "jefe-final.html?u=1", ort: "Islas del ¡Hola!", stand: 2, boss: 1 }]
};
