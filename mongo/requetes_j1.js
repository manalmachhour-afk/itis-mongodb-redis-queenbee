// mongo/requetes_j1.js — J1-03
// Au moins 5 requêtes commentées

// 1. Comparaison : mesures dont le poids est entre 30 et 60 kg
db.measures.find({ poids_kg: { $gte: 30, $lt: 60 } }).limit(5);

// 2. $in : ruches des sites Kolda-03 ou Kolda-04
db.hives.find({ site: { $in: ["Kolda-03", "Kolda-04"] } });

// 3. $or : inspections en état faible OU avec un varroa de niveau > 3
db.inspections.find({ $or: [ { etat: "faible" }, { "observations.niveau": { $gt: 3 } } ] });

// 4. $elemMatch : inspections contenant une observation varroa de niveau >= 5
db.inspections.find({ observations: { $elemMatch: { type: "varroa", niveau: { $gte: 5 } } } });

// 5. Projection + tri + limite : 2 inspections varroa les plus récentes, sans _id
db.inspections.find(
  { "observations.type": "varroa" },
  { ruche_id: 1, date: 1, observations: 1, _id: 0 }
).sort({ date: -1 }).limit(2);

// 6. Différence { x: null } vs $exists
db.hives.find({ reine: null });
db.hives.find({ reine: { $exists: false } });
