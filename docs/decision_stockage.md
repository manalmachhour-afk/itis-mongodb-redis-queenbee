# Tableau de décision — QueenBee (Jour 1)

| Concept | Volume | Fréquence lecture | Structure | Relations | Choix | Justification |
|---|---|---|---|---|---|---|
| Utilisateurs | Faible | Moyenne | Stable | Très relié | PostgreSQL | Intégrité, contraintes |
| Ruches | Moyen | Moyenne | Stable | PostGIS | PostgreSQL | Cœur du modèle, géospatial |
| Sites | Faible | Faible | Stable | Très relié | PostgreSQL | Référentiel |
| Mesures | Très élevé (38 400/j) | Élevée (séries) | Homogène | Référence ruche | MongoDB | Volume, écriture massive |
| Inspections | Moyen | Moyenne | Libre (photos, obs.) | Référence ruche | MongoDB | Forme variable, hors ligne |
| Récoltes | Faible | Faible | Agrégé | Lié ruches | PostgreSQL | Agrégations relationnelles |
| Alertes | Élevé (temps réel) | Élevée | Temporaire | Diffusion | Redis | Pub/sub, mémoire |

Références : AmoHive (DOI 10.5281/zenodo.18220572), Federal University of Ceará (34 881 enregistrements).
