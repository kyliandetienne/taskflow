# Taskflow — registre du candidat frontend

Base : `main` (`a006541`). Source des corrections : `7e3d12b`, avant les nouvelles RPC, avec extraction sur une liste de fichiers. Le [registre de développement](https://github.com/kyliandetienne/taskflow/blob/work-taskflow-improvements/docs/PROJECT_STATUS.md) reste la référence des 21 anomalies ; le présent fichier ne clôt aucun autre point.

| État dans le candidat | Corrections |
| --- | --- |
| Reprises et testées | C03 (stockage invité préservé après suppression simulée du compte), C05 (confirmation des mutations de tâches couvertes), C07 (chargement cloud et réessai), C09–C10 (filtres et validation des échéances), C12–C14 (mise en page, traductions et compteur à zéro), C15 (suite JS et CI), R03 (SDK figé avec SRI), R04 (pagination par ID), R05 (compteurs de catégories), R06 (Pomodoro). |
| Reprises en partie, pas clôturées | C04 (session attestée, erreur de déconnexion traitée ; pas de validation de la politique Auth réelle), C11 (attributs accessibles existants ; pas de preuve complète du parcours clavier), R02 (gardes sur certaines lectures et écritures ; pas d’audit complet de concurrence). |
| En attente | C06 : suppression de catégorie cloud atomique réservée à la [PR nº 3](https://github.com/kyliandetienne/taskflow/pull/3). R01 reste ouvert : aucun changement d’ACL, politique ni contrainte Supabase. C08 n’est pas déclaré clos par ce lot. |

Preuves du candidat : 25 cas Node par fuseau (UTC, Europe/Zurich, America/Los_Angeles et Pacific/Kiritimati). Chromium à 390 et 1440 px en mode invité et cloud simulé : création locale, filtre, chargement cloud et absence d’écriture pour les deux parcours suspendus. SDK CDN contrôlé contre l’empreinte SRI déclarée. Aucun compte réel ni appel Supabase.

## Retour d’essai manuel de la PR nº 4

- Deux tâches présentes dans `todo-tasks` mais invisibles : reproduit aussi sur `main` avec un filtre d’échéance hérité de la catégorie précédente. Le changement de catégorie et « Toutes · réinitialiser les filtres » remettent les champs et l’état interne au même défaut non restrictif.
- Le contraste en thème sombre échouait sur les champs natifs recherche, tag et filtre d’échéance. Le panneau des filtres est désormais nommé et séparé de la saisie ; il utilise les couleurs du thème. L’échéance facultative en création et édition est un champ date natif ; l’effacer réinitialise aussi l’heure.
- `todo-categories` et `todo-tasks` sont propres à ce navigateur : aucun effacement, transfert ou purge automatique. Les données invitées ne doivent apparaître qu’en mode invité. Une réponse tardive de création cloud ne doit pas polluer ce stockage. Vérifié sur données fictives ; aucune connexion réelle à Supabase.
- Nouveau contrôle frontend : 29 tests Node dans chacun des quatre fuseaux et rejeu Chromium à 390/1440 px, dans les deux thèmes. Les tests vérifient aussi qu’une réponse tardive après déconnexion ne modifie pas le stockage invité.

## Derniers retours manuels — données invitées et échéances

- L’inscription conserve les clés `todo-categories` et `todo-tasks`. Trois réponses Auth simulées (succès avec session, erreur et succès sans session en attente de confirmation) préservent la copie locale et ne déclenchent aucun import. Une inscription réussie affiche le compte cloud, pas l’espace invité ; la déconnexion suivie du retour en invité restaure les données. Un double chargement sur `SIGNED_IN` a été reproduit, ainsi qu’une édition cloud tardive qui pouvait remplacer une tâche dans la vue invitée puis être persistée. Les deux chemins sont protégés ; aucune suppression effective n’a été reproduite lors de l’inscription seule.
- Les indicateurs d’échéance, les filtres et les statistiques sont recalculés localement toutes les 30 secondes au premier plan et au retour sur l’onglet. Les parcours qui changent le contenu ou l’espace continuent de recalculer au rendu. Aucun nouvel appel Supabase, aucune modification HTML ou CSS.
- **À prévoir, hors lot : récupération du mot de passe.** Aucun parcours existant trouvé. Les comptes sont actuellement reliés à des adresses synthétiques `@taskflow.local` : définir d’abord un moyen de récupération vérifiable pour les comptes existants ; ne pas activer un envoi d’e-mail sans revue Auth et accord.

## Import sans migration — 2026-12-30

C01/C02 : proposition après inscription avec session active, confirmation du compte, UUID stable par tâche et destinataire, catégories vides incluses. En cas d’échec partiel, conserver les écritures acquises et reprendre sans remplacer les lignes cloud. Un marqueur d’import ancien positif bloque le transfert ; les copies historiques sans marqueur ne sont pas reconnues. Aucune modification du stockage invité.

Preuves : 38 tests par fuseau, et Chromium sur backend simulé (consentement, écriture suivie d’une réponse perdue, reprise, catégorie vide, édition cloud intacte et stockage invité inchangé). Les colonnes et clés attendues correspondent au précontrôle R01 fourni. Les ACL effectives et prédicats RLS restent à confirmer avant un test réel.
