# Rapport d'index — QueenBee (Jour 1)

## Index composé sur measures (jeu volumineux 115 210 docs)
- Index : { ruche_id: 1, date: -1 }
- Avant : COLLSCAN, totalDocsExamined = 115210, totalKeysExamined = 0
- Après : IXSCAN, totalDocsExamined = 291, totalKeysExamined = 291, nReturned = 291
- Interprétation : l'index réduit les documents examinés de 115 210 à 291 (facteur ~396).

## Index géospatial sur hives.position
- Index : { position: "2dsphere" }
- Sans index : erreur NoQueryExecutionPlans (index obligatoire pour $near)
- Avec index : GEO_NEAR_2DSPHERE / IXSCAN

## Index texte sur inspections.observations.texte
- Index : { "observations.texte": "text" }
- Requête : $text: { $search: "frelon" }
- Stage : TEXT_MATCH -> IXSCAN, totalDocsExamined = 1, nReturned = 1
