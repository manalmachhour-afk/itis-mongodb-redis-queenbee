// scripts/generate_measures.js
// J1-06 : 400 ruches x 96 mesures/jour x 3 jours = 115 200 mesures
// Champs du dépôt : ruche_id, date, temperature, humidite, poids_kg

const NB_RUCHES = 400;
const MESURES_PAR_JOUR = 96;
const NB_JOURS = 3;
const DATE_DEBUT = new Date("2026-12-14T00:00:00Z");

function rand(min, max) {
  return Math.round((Math.random() * (max - min) + min) * 10) / 10;
}

const docs = [];
for (let r = 0; r < NB_RUCHES; r++) {
  const ruche_id = "RU-" + String(r + 1).padStart(4, "0");
  for (let j = 0; j < NB_JOURS; j++) {
    for (let m = 0; m < MESURES_PAR_JOUR; m++) {
      const date = new Date(DATE_DEBUT.getTime() + (j * MESURES_PAR_JOUR + m) * 15 * 60 * 1000);
      docs.push({
        ruche_id: ruche_id,
        date: date,
        temperature: rand(30, 36),
        humidite: rand(50, 70),
        poids_kg: rand(30, 50)
      });
    }
  }
}
print("Total a inserer : " + docs.length);
const LOT = 5000;
for (let i = 0; i < docs.length; i += LOT) {
  db.measures.insertMany(docs.slice(i, i + LOT));
  print("Insere " + Math.min(i + LOT, docs.length) + " / " + docs.length);
}
print("Termine.");
