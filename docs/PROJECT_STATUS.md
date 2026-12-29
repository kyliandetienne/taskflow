# Taskflow — registre du candidat frontend

Base : `main` (`a006541`). Source des corrections : `7e3d12b`, avant les nouvelles RPC, avec extraction sur une liste de fichiers. Le [registre de développement](https://github.com/kyliandetienne/taskflow/blob/work-taskflow-improvements/docs/PROJECT_STATUS.md) reste la référence des 21 anomalies ; le présent fichier ne clôt aucun autre point.

| État dans le candidat | Corrections |
| --- | --- |
| Reprises et testées | C03 (stockage invité préservé après suppression simulée du compte), C05 (confirmation des mutations de tâches couvertes), C07 (chargement cloud et réessai), C09–C10 (filtres et validation des échéances), C12–C14 (mise en page, traductions et compteur à zéro), C15 (suite JS et CI), R03 (SDK figé avec SRI), R04 (pagination par ID), R05 (compteurs de catégories), R06 (Pomodoro). |
| Reprises en partie, pas clôturées | C04 (session attestée, erreur de déconnexion traitée ; pas de validation de la politique Auth réelle), C11 (attributs accessibles existants ; pas de preuve complète du parcours clavier), R02 (gardes sur certaines lectures et écritures ; pas d’audit complet de concurrence). |
| En attente | C01 : aucun transfert automatique ; l’import est suspendu. C02 et C06 : import idempotent et suppression de catégorie cloud atomique réservés à la [PR nº 3](https://github.com/kyliandetienne/taskflow/pull/3). R01 reste ouvert : aucun changement d’ACL, politique ni contrainte Supabase. C08 n’est pas déclaré clos par ce lot. |

Preuves du candidat : 25 cas Node par fuseau (UTC, Europe/Zurich, America/Los_Angeles et Pacific/Kiritimati). Chromium à 390 et 1440 px en mode invité et cloud simulé : création locale, filtre, chargement cloud et absence d’écriture pour les deux parcours suspendus. SDK CDN contrôlé contre l’empreinte SRI déclarée. Aucun compte réel ni appel Supabase.
