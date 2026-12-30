# Publication frontend sans migration

1. Créer le candidat sur `release/frontend-stabilization` depuis le dernier `main` distant et en extraire les corrections déjà développées sans migrations, configuration de production ni audit brut.
2. Exécuter la suite frontend dans les quatre fuseaux et vérifier les parcours navigateur en invité et avec un cloud simulé. Vérifier que seuls des tests se déclenchent sur cette branche et sa PR.
3. Soumettre une PR brouillon vers `main`. Signaler les parcours indisponibles avant toute décision de publication. `main` est la source de GitHub Pages : ne pas fusionner ni déployer sans autorisation.
4. Conserver `work-taskflow-improvements` et la PR nº 3 en parallèle ; aucun SQL appliqué, aucune fusion implicite. Consulter le [registre du candidat](PROJECT_STATUS.md) pour le périmètre.
