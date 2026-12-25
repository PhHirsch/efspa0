/* Skills der Profilkarte (card.html) und der Lehrkraft-Ansicht (lehrer.html). Neues Spiel? Hier seine id beim passenden Skill
   eintragen und Link + Name unter GAMES ergänzen. re = Muster für ids, die auch ohne Eintrag zählen. of = so viele Spiele geben den vollen Bonus. */
window.SKILLS = [
  {k:"VOC", s:"VOCAB.", n:"Vocabulario", de:"Vokabeln", ids:["daily", "arcade-pong"], re:/^(boss-|copy-|daily$|review$)/, of:8},
  {k:"VERBOS", s:"VERBOS", n:"Verbos", de:"Verben", ids:["pronombres", "verbos-cafe", "ir-camino", "conjugador", "arcade-snake", "arcade-tor"]},
  {k:"SER/ESTAR", s:"SER/ESTAR", n:"ser · estar · hay", de:"ser, estar, hay", ids:["hay-estar", "estar", "ser-estar-hay", "ser-estar"]},
  {k:"ADJETIVOS", s:"ADJETIVOS", n:"Adjetivos", de:"Adjektive", ids:["adjetivos", "mucho-poco"]},
  {k:"POSESIVOS", s:"POSESIVOS", n:"mi · tu · su", de:"Possessivbegleiter", ids:["posesivos"]},
  {k:"FRASES", s:"FRASES", n:"tener, no y conectores", de:"Fragen und Satzbau", ids:["tener-no", "conectores"]},
  {k:"NÚMEROS", s:"NÚMEROS", n:"Números", de:"Zahlen", ids:["numeros"]},
  {k:"ERRATAS", s:"ERRATAS", n:"Encontrar errores", de:"Fehler finden", ids:["erratas-u3"]},
  {k:"JEFES", s:"JEFES", n:"Jefes finales", de:"Endgegner", ids:["jefe-u1", "jefe-u2", "jefe-u3"]}
];
window.GAMES = {
  "arcade-snake": ["arcade.html?g=snake", "Verb-Snake"],
  "arcade-pong": ["arcade.html?g=pong", "Vocabu-Pong"],
  "arcade-tor": ["arcade.html?g=tor", "Penaltis"],
  "numeros": ["mision-marte.html", "Misión Marte"],
  "pronombres": ["zombis-madrid.html", "Doblaje: ¡Zombis en Madrid!"],
  "posesivos": ["los-lopez.html", "Los López – una familia de YouTube"],
  "tener-no": ["robo-movil.html", "El robo del móvil"],
  "conectores": ["sos-isla.html", "SOS desde una isla"],
  "hay-estar": ["mision-barrio.html", "Misión Barrio"],
  "mucho-poco": ["simbarrio.html", "SimBarrio"],
  "ir-camino": ["gymkhana-madrid.html", "Gymkhana por Madrid"],
  "adjetivos": ["reformas-locas.html", "¡Reformas Locas!"],
  "verbos-cafe": ["cafe-robot.html", "Café Robot"],
  "estar": ["donde-esta-pelusa.html", "¿Dónde está Pelusa?"],
  "ser-estar-hay": ["agencia-ciervo.html", "Agencia Ciervo"],
  "ser-estar": ["tren-nocturno.html", "El tren nocturno a Granada"],
  "daily": ["boss.html?id=daily", "Jefe del día"],
  "review": ["boss.html?id=review", "El Monstruo de los Errores"],
  "adviento": ["adviento.html", "Calendario de Adviento"],
  "conjugador": ["conjugador.html", "El Conjugador"],
  "telenovela": ["telenovela.html", "Amor y misterio en Chamberí"],
  "soon": ["", "Próximamente"],
  "jefe-u1": ["jefe-final.html?u=1", "El Dragón Mudo"],
  "jefe-u2": ["jefe-final.html?u=2", "El Pulpo Gramático"],
  "jefe-u3": ["jefe-final.html?u=3", "El Gigante del Barrio"],
  "erratas-u3": ["erratas.html", "El Duende de las Erratas"]
};
/* Werte: 40–99. Trefferquote (beste der letzten 3 Runden je Spiel) zählt am meisten, dazu ein Bonus für viele verschiedene Spiele.
   Gesamtwert: Durchschnitt aller Skills, noch nicht gespielte zählen 40. */
window.SKILL = (function () {
  const hit = (sk, g) => sk.ids.indexOf(g) >= 0 || (sk.re && sk.re.test(g));
  function calc(acc) {
    const list = SKILLS.map(sk => {
      const G = Object.keys(acc).filter(g => acc[g] !== null && hit(sk, g)), of = sk.of || sk.ids.length || 1;
      const o = { k: sk.k, s: sk.s, n: sk.n, de: sk.de, played: G.length, of: of, acc: null, v: null, train: null };
      const low = G.slice().sort((a, b) => acc[a] - acc[b])[0], open = sk.ids.find(g => G.indexOf(g) < 0 && GAMES[g]);
      const t = low && acc[low] < .85 && GAMES[low] ? low : open || (GAMES[low] ? low : null) || sk.ids.find(g => GAMES[g]);
      if (t) o.train = GAMES[t];
      if (G.length) { o.acc = G.reduce((a, g) => a + acc[g], 0) / G.length; const a = Math.max(0, Math.min(1, (o.acc - .4) / .6)); o.v = Math.round(40 + 40 * a + 19 * Math.min(1, G.length / of)); }
      return o;
    });
    const got = list.filter(x => x.v !== null);
    return { list: list, all: got.length ? Math.round(list.reduce((a, x) => a + (x.v === null ? 40 : x.v), 0) / list.length) : null };
  }
  /* Neue Code.gs liefert state.acc = {spiel: [jetzt, Stand Montag]}, sonst aus den Sternen schätzen */
  function fromState(s) {
    const now = {}, old = {};
    if (s.acc) Object.keys(s.acc).forEach(g => { now[g] = s.acc[g][0]; old[g] = s.acc[g][1]; });
    else Object.keys(s.stars || {}).forEach(g => { const b = g.replace(/-(hard|dificil)$/, ""); now[b] = Math.max(now[b] || 0, [0.4, 0.6, 0.8, 0.95][s.stars[g]] || .4); });
    return { now: now, old: old, dated: !!s.acc };
  }
  return { calc: calc, fromState: fromState, of: g => { const b = String(g).replace(/-(hard|dificil)$/, ""); return SKILLS.find(sk => hit(sk, b)); }, tier: v => v === null || v < 60 ? 0 : v < 80 ? 1 : 2 };
})();
