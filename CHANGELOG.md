# Changelog

## Unreleased

- R01 : qualifier les résultats du précontrôle, documenter la sauvegarde locale avec Auth et préciser les conditions de gel et de réouverture des écritures.

- R01 : documenter les critères de passage et ajouter un précontrôle d’intégrité en lecture seule qui ne retourne que des booléens.

- R01 : aligner la fixture PostgreSQL sur les fonctions et contraintes Auth relevées, et vérifier `now()` à l’échelle de la transaction.

- C02 : importer également les catégories invitées sans tâche, dans la transaction d’import.
- Ajouter un précontrôle de métadonnées, la procédure de migration et un scénario de suppression de compte sur le schéma Auth fictif.

- R01 : limiter les privilèges SQL et imposer un propriétaire commun à la tâche et à sa catégorie.
- C02 : persister les identifiants invités avant l’import transactionnel, sans écraser les copies cloud.
- C06 : supprimer la catégorie et ses tâches dans une seule RPC ; en l’absence des RPC, désactiver les opérations cloud concernées sans repli destructif.
- Remplacer cinq tests artificiels et ajouter un contrôle PostgreSQL sur données fictives en CI.

## v0.1.0 - 2024-12-24

### Added
- C01: Import explicite des tâches invitées avec confirmation du compte destinataire
- C03: Conservation des données invitées après suppression du compte
- C09: Filtres calendaires (semaine civile, mois civil)
- C12: Mise en page responsive du formulaire
- C13: Clés techniques et libellés traduits dans les 7 langues

### Fixed
- Corrections de bugs divers sur app.js, index.html, styles.css
- Amélioration de l'accessibilité clavier (C11 partielle)
- Corrections de gestion d'erreurs et de état cloud (C04, C05, C07)

### Changed
- Mise à jour des traductions dans les 7 langues
- Raffinage de la grille formulaire pour éviter le débordement horizontal
- Ajustements divers de l'interface utilisateur

### Notes
- 30 tests de non-régression validés (workflow GitHub Actions sur 4 fuseauxhoraires UTC, Europe/Zurich, America/Los_Angeles, Pacific/Kiritimati) ; configuration CI versionnée via .github/workflows/tests.yml
- Ancien workflow test.yml supprimé (redondant avec tests.yml)
- R01 status mis à jour : métadonnées Supabase auditées - RLS activée, 10 politiques auth.uid() control, ON DELETE SET NULL déjà implémenté pour C06, catégories: UNIQUE(user_id, name)
- Configurations MCP conservées (tools.resources: false, tools.include: [list_tables])
- Aucune modification Supabase appliquée sans accord explicite
- Projet Taskflow en phase de pré-production sur branche work-taskflow-improvements
