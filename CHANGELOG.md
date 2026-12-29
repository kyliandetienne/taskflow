# Changelog

## Unreleased — candidat frontend sans migration

- Corrige la sélection des échéances, la validation des tâches, les libellés et la mise en page du formulaire, les compteurs et le minuteur Pomodoro.
- Protège les données invitées lors de la suppression d’un compte ; améliore la gestion d’une session ou d’un chargement cloud en échec et vérifie les mutations de tâches couvertes.
- Fige le SDK Supabase avec contrôle d’intégrité et ajoute la suite frontend à quatre fuseaux.
- Suspend explicitement l’import invité → cloud et la suppression de catégorie cloud, sans toucher aux données. Les migrations et RPC correspondantes restent dans la PR nº 3.
