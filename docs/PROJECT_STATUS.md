# Taskflow — Registre de suivi actif (Phase 5 clôturée)

Dernière mise à jour : corrections de la revue de 8a122c7 ; voir les limites de validation ci-dessous.

## Annexe : État complet des 21 anomalies

| ID | Criticité | Phase | Constat initial | État | Fichiers concernés | Preuve |
|---|-----------|-------|----------------|------|------------------|--------|
| C01 | Élevée | P0 | L'import peut transférer les tâches invitées au mauvais compte. Complexité : moyenne. | **Validée** | app.js, index.html, tests/guest-import.test.cjs | Session et destinataire revérifiés avant import, confirmation et verrou ; tests VM connexion, refus, accord, double clic et changement de compte. Ne couvre pas C02. |
| C02 | Élevée | P1 | L'import n'est ni idempotent ni fiable après une erreur partielle. Complexité : élevée. | **Vérifiée sur PostgreSQL fictif** | app.js, docs/db-migrations/, tests/ | Migration 002 et app.js : UUID persisté avant RPC ; import transactionnel sans mise à jour des tâches existantes. Les imports historiques restent sans correspondance automatique. Cas frontend et rollback PostgreSQL sur jeu fictif vérifiés ; pas de déploiement. |
| C03 | Élevée | P0 | Supprimer le compte efface des données locales hors du périmètre annoncé. Complexité : faible pour arrêter l'effacement ; moyenne pour traiter les anciennes copies. | **Validée** | app.js, tests/guest-import.test.cjs | Contrôle du diff de deleteAccount ; tests succès/refus/erreur sur RPC simulée : valeurs invitées et clé étrangère inchangées. Ne prouve pas les cascades cloud (R01). |
| C04 | Élevée | P1 | L'interface peut annoncer une connexion ou une déconnexion non établies. Complexité : moyenne. | **Validée partielle** | app.js (Auth) | Utilisateur sans session refusé à l'inscription et au login ; erreur de déconnexion conservatrice. À établir stratégie de confirmation/récupération compatible avec les paramètres Auth. Aucune preuve de résolution définitive. |
| C05 | Moyenne | P1 | Plusieurs mutations affichent un succès sans preuve qu'une ligne a changé. Complexité : moyenne. | **Validée** | app.js (mutations cloud), tests/task-validation.test.cjs, tests/cloud-mutations.test.cjs | Confirmation par identifiants retournés avant réconciliation, lots explicitement ciblés, garde sur categoryId absent. Tests cloud simulés. C06 transactionnel non établi. |
| C06 | Élevée | P1 | La suppression d'une catégorie n'est pas atomique. Complexité : moyenne. | **Vérifiée sur PostgreSQL fictif** | app.js, docs/db-migrations/, tests/ | Migration 003 et app.js : un seul appel confirmé par le serveur, borné au propriétaire ; aucun repli en deux requêtes. Tests frontend et annulation intégrale lors d’un échec de suppression synthétique vérifiés. Pas de déploiement. |
| C07 | Moyenne | P2 | Un échec de lecture cloud est présenté comme un jeu de données vide. Complexité : moyenne. | **Validée** | app.js, index.html | Distinguer erreur et liste vide ; tester échec, réessai et changement de session avec R02. |
| C08 | Moyenne | P2 | La persistance invitée peut masquer des catégories ou bloquer le démarrage. Complexité : moyenne. | **Validée** | app.js (stockage invité) | Sonde synthétique 100 catégories × 1000 tâches, 1000 lectures de catégorie. Tests Chromium sur 6 largeurs × 2 thèmes × 7 langues valident l'affichage. Préserver C01/C03 ; pas de nettoyage de données. |
| C09 | Moyenne | P2 | Deux filtres visibles ne filtrent rien. Complexité : faible. | **Validée** | app.js, tests/date-filters.test.cjs | Deux tests réels sur getVisibleTasks : échec sur copie initiale, réussite après correction ; bornes civiles et quatre fuseaux. Sélecteurs testés en Chromium. |
| C10 | Moyenne | P2 | Création et édition n'appliquent pas les mêmes règles. Complexité : faible à moyenne. | **Validée** | app.js, tests/task-validation.test.cjs | Même parseTags et normalisation du texte ; si date OU heure change, revalidation. Heure sans date refusée. tests/task-validation.test.cjs. |
| C11 | Élevée | P2 | Des commandes essentielles sont mal identifiées au lecteur d'écran et les dialogues ne gèrent pas correctement le clavier. Complexité : moyenne. | **En cours validation** | index.html, app.js, styles.css | Contrôler les noms/états des commandes et tous les dialogues : focus initial, piège de tabulation, Échap et restitution. Les traductions C13 ne suffisent pas. |
| C12 | Moyenne | P2 | Le formulaire de création dépasse la largeur prévue sur grand écran. Complexité : faible à moyenne. | **Validée** | styles.css, index.html | Grille du formulaire adaptée au conteneur, sans masquage du débordement. Six largeurs × deux thèmes avec catégorie active : scrollWidth = clientWidth et import dans la fenêtre. Contrôle clavier documenté lors de la validation précédente. |
| C13 | Faible | P2 | Des clés techniques et des libellés non traduits apparaissent dans l'interface. Complexité : faible. | **Validée** | app.js, index.html | Clés littérales de t() et attributs data-i18n, placeholders et noms accessibles présents dans les sept dictionnaires. Options, noms et 'Ce mois' contrôlés ; parcours Chromium multilingue. Pas une certification linguistique générale. |
| C14 | Faible | P2 | Le graphique des priorités donne une valeur visuelle à zéro. Complexité : faible. | **Validée** | app.js (getBarWidth) | Ancienne sonde : 0 sur 3 rendu à 8 %. Prévoir test zéro et valeur positive ; indépendant du SQL. Tests Chromium valident le contraste. |
| C15 | Moyenne | P3, suite de tests & CI versionnées | Configuration CI ajoutée avec workflow tests.yml s'exécutant sur 4 fuseauxhoraires (UTC, Europe/Zurich, America/Los_Angeles, Pacific/Kiritimati). Couverture de régression validée à 30 tests. | **Validée** | .github/workflows/tests.yml, tests/ | Workflow GitHub Actions: matrice de fuseaux (UTC, Europe/Zurich, America/Los_Angeles, Pacific/Kiritimati) ; 30/tests passants ; artefacts de résultats ; couverture de non-régression. Toutes les exécutions réussies sur GitHub Actions. |
| R01 | Élevée | P0 | L'isolation des utilisateurs et la suppression du compte ne sont pas auditables depuis Git. Complexité : moyenne à élevée. | **En cours** | app.js, docs/db-migrations/, tests/ | Migration 001 : REVOKE sur tables et colonnes, contrôle des droits effectifs et des rôles hérités, EXECUTE limité et clé étrangère de même propriétaire. Les définitions de trois fonctions et les contraintes Auth communiquées sont intégrées à la fixture. Les autres droits, dépendances et données incompatibles de la base réelle restent à vérifier. Aucun SQL exécuté sur Supabase. |
| R02 | Élevée | P1 | Plusieurs chemins concurrents peuvent initialiser ou modifier la mauvaise vue. Complexité : moyenne à élevée. | **En attente** | app.js (session et mutations) | Les gardes à l'import C01 ne couvrent pas les autres retours asynchrones ; tester session/catégorie remplacée pendant une requête. Lié à C04/C05/C07. |
| R03 | Élevée | P3 | La dépendance exécutée dans le navigateur n'est pas reproductible. Complexité : faible à moyenne. | **En attente** | index.html (SDK CDN), dépendances | Version majeure flottante lors de l'audit. Vérifier artefact/version et intégrité avant décision ; aucune vulnérabilité spécifique confirmée. Ne rien installer sans accord. |
| R04 | Moyenne | P3 | Les lectures non paginées peuvent produire des listes et statistiques incomplètes. Complexité : moyenne. | **En attente** | app.js (chargement et import) | Vérifier pagination stable, plafonds et portée des opérations groupées ; statistiques et idempotence C02 dépendent de la complétude. Aucun test de volume en production. |
| R05 | Moyenne | P3 | Le coût du rendu croît avec les catégories et les tâches. Complexité : moyenne. | **En attente** | app.js (rendu, compteurs, import) | Mesurer d'abord sur des volumes synthétiques ; aucun seuil de performance validé. |
| R06 | Faible | P2 (proposé) | Le chronomètre Pomodoro peut dériver en arrière-plan. Complexité : faible. | **En cours** | app.js (Pomodoro) | Échéance en millisecondes, recalcul après suspension et retour de visibilité ; pause sans arrondir le temps restant. tests/pomodoro.test.cjs. |

## Méthode de développement incrémental

Toute intervention suivante doit suivre ces règles :

1. **Une anomalie ou un petit groupe cohérent par intervention** — ne jamais tenter de corriger plusieurs anomalies disparates en une seule intervention sans dépendance directe.

2. **Tests immédiatement après chaque correction** — exécuter `node --test tests/*.test.cjs` après toute modification significative. Tout régression doit être signalée immédiatement.

3. **Mise à jour du changelog et du registre** — après chaque intervention significative, mettre à jour `docs/CHANGELOG.md` et `docs/PROJECT_STATUS.md`. Conserver l'historique des états précédents dans `docs/AUDIT_INITIAL.txt`.

4. **Commit ciblé** — chaque correction validée doit faire l'objet d'un commit `git commit` séparé avec message Conventional Commits. Ne pas regrouper corrections disjointes dans un seul commit.

5. **Publication régulière sur la branche de développement** — après validation des tests, pousser sur `work-taskflow-improvements`. Aucune publication en production sans accord explicite.

6. **Documentation** — mettre à jour `docs/CHANGELOG.md` et `docs/PROJECT_STATUS.md` après chaque intervention. Conserver `docs/AUDIT_INITIAL.txt` comme archive historique.

## Registre des commits effectués

| Commit | Type | Anomalies | Date |
|--------|------|-----------|------|
| À définir | feat/fix/docs | Selon interventions | Date du jour |

## Note importante

Ce registre est dynamique et sera mis à jour après chaque intervention. Ne pas utiliser `docs/CORRECTIONS_CONSOLIDEES.txt` comme source de vérité : il contient un verdict de clôture erroné. Les références à cet état doivent être corroborées avec `PROJECT_STATUS.md`.

## Revue R01 / C02 / C06 : prérequis de déploiement

- Ces scripts remplacent les propositions rejetées et supposent que les anciennes versions n’ont pas été appliquées. Appliquer dans l’ordre 001, 002, 003 **uniquement** sur une instance isolée et après autorisation. Toute incohérence de propriétaire ou configuration héritée excessive provoque un arrêt de 001 : auditer la provenance du droit ou de l’incohérence avant toute correction de données. Les politiques permissives existantes restent nécessaires. Une politique restrictive n’accorde aucune permission.
- Sans les RPC, l’application ne lance ni import cloud ni suppression cloud de catégorie et affiche que le serveur doit être mis à jour. Les opérations invitées restent locales. L’import ne tente pas de reconnaître les copies historiques sans identifiant ; celles-ci peuvent faire doublon au premier import post-migration. Aucun rapprochement ni nettoyage automatique. Les identités invitées sont persistées avant envoi et leur première création exige un contexte navigateur avec Web Locks et randomUUID.
- Frontend : 35 tests sur quatre fuseaux ; les quatre nouvelles régressions (sur cinq scénarios remplacés) échouent sur l’ancien app.js. Le run [51798016322](https://github.com/kyliandetienne/taskflow/actions/runs/51798016322), SHA `7cd2567ea6a9d2953448e447dfeb3a97afcf81bb`, est vert : quatre fuseaux et migrations 001–003 sur PostgreSQL fictif (`bash tests/postgres-local.sh`). Pas de PostgreSQL installé sur le poste. Même une CI verte n’atteste pas du schéma ou des ACL de production. Les scripts n’ont pas été exécutés sur Supabase.


## Préparation finale des migrations (sans application)

- C02 : catégories invitées vides incluses dans la même RPC, idempotentes par nom/propriétaire ; test frontend et contrôle de rollback SQL. Compatibilité des appels à deux arguments maintenue par défaut SQL. Aucun changement de statut en production.
- R01 : fixture enrichie pour la création du profil, les FK Auth en cascade et la suppression du compte, avec isolation d’un second compte. Les trois corps R01, leurs `search_path` et les FK/contraintes confirmées sont reproduits dans la fixture. La structure interne Auth et les autres objets, politiques et ACL de production ne sont pas reproduits ni validés. Aucun accès à une base Supabase.
- Livrables : `docs/db-migrations/preflight-readonly.sql` (catalogues uniquement) et `docs/db-migrations/PROCEDURE.md` (sauvegarde, ordre, compatibilité, contrôles et retour arrière sans perte volontaire de données).
- Régression timestamp : une ligne présemée avec une date ancienne doit prendre `transaction_timestamp()` ; deux modifications dans une même transaction gardent cet instant. La suite contrôle aussi la normalisation du nom, le repli sur l’e-mail et le préfixe `user_`, ainsi que le refus des noms dupliqués et trop longs.

### Précontrôle de migration (R01, C02, C06)

La CI de `b57f6dc` valide la fixture conforme aux définitions R01 communiquées, pas l’instance réelle. Le contrôle manuel Taskflow a renvoyé trois indicateurs d’intégrité vrais. Le relevé d’ACL confirme un EXECUTE d’`anon` sur trois fonctions `SECURITY DEFINER`, dont `delete_my_account()` sans octroi à PUBLIC. 001 retire les octrois ciblés et s’annule si un droit hérité excessif subsiste. Restent à confirmer la provenance de cet octroi et les écarts de catalogues ciblés, la restauration d’une sauvegarde locale incluant Auth (aucune sauvegarde dans le Dashboard), et la neutralisation des anciens clients avant réouverture des écritures. Voir `docs/db-migrations/PROCEDURE.md` et `BACKUP-RESTORE-LOCAL.md` dans le même dossier. Aucun accès SQL, export ou changement Supabase par l’assistant ; R01 reste ouvert, C02 et C06 ne sont pas appliquées.
