// scripts/j1_crud.js — J1-02
// 3 ruches aux caractéristiques différentes + cycle CRUD sur une inspection

db.hives.insertMany([
  { code: "RU-9001", site: "Kolda-03", espece: "Apis mellifera", actif: true,  tags: ["colline"], position: { type: "Point", coordinates: [-14.95, 12.88] } },
  { code: "RU-9002", site: "Kolda-04", espece: "Apis mellifera", actif: false, tags: ["ombre","frelon"], position: { type: "Point", coordinates: [-14.96, 12.90] } },
  { code: "RU-9003", site: "Kolda-05", espece: "Apis cerana",   actif: true,  tags: [], position: { type: "Point", coordinates: [-14.97, 12.91] } }
]);

db.inspections.insertOne({ ruche_id: "RU-9001", etat: "bon", date: new Date(), observations: [{ type: "note", texte: "Test J1-02" }] });
db.inspections.find({ ruche_id: "RU-9001" });
db.inspections.updateOne({ ruche_id: "RU-9001" }, { $set: { etat: "faible" } });
db.inspections.deleteOne({ ruche_id: "RU-9001" });
