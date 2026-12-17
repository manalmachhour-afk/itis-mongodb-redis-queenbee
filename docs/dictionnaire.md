# Dictionnaire de données — QueenBee (Jour 1)

## Collection hives
| Champ | Type | Description | Exemple | Sensibilité |
|---|---|---|---|---|
| _id | ObjectId | Identifiant | ... | Faible |
| code | String | Code ruche | "RU-0142" | Faible |
| site | String | Site | "Kolda-03" | Faible |
| espece | String | Espèce | "Apis mellifera" | Faible |
| actif | Boolean | Ruche active | true | Faible |
| tags | Array<String> | Tags | ["colline","ombre"] | Faible |
| position | GeoJSON Point | [longitude, latitude] | [-14.95, 12.88] | Moyenne (localisation) |

## Collection inspections
| Champ | Type | Description | Exemple | Sensibilité |
|---|---|---|---|---|
| _id | ObjectId | Identifiant | ... | Faible |
| ruche_id | String | Référence ruche | "RU-0142" | Faible |
| date | Date (BSON) | Date inspection | ISODate(...) | Faible |
| etat | String | État | "bon"/"faible"/"critique" | Faible |
| observations | Array<Object> | Observations imbriquées | [{type:"varroa",niveau:5,photos:[...]}] | Moyenne (photos) |

## Collection measures
| Champ | Type | Description | Exemple | Sensibilité |
|---|---|---|---|---|
| _id | ObjectId | Identifiant | ... | Faible |
| ruche_id | String | Référence ruche | "RU-0201" | Faible |
| date | Date (BSON) | Horodatage | ISODate(...) | Faible |
| temperature | Double | Température interne (°C) | 34.5 | Faible |
| humidite | Double | Humidité relative (%) | 65 | Faible |
| poids_kg | Double | Poids (kg) | 31.7 | Faible |

## Plages de valeurs (inspirées d'AmoHive)
- temperature : 30–36 °C (clip AmoHive [−25 ; 39] °C)
- humidite : 50–70 % (cap 99.9 %)
- poids_kg : 30–50 kg
