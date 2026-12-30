# Changelog

## Unreleased — candidat frontend sans migration

- Corrige la sélection des échéances, la validation des tâches, les libellés et la mise en page du formulaire, les compteurs et le minuteur Pomodoro.
- Protège les données invitées lors de la suppression d’un compte ; améliore la gestion d’une session ou d’un chargement cloud en échec et vérifie les mutations de tâches couvertes.
- Fige le SDK Supabase avec contrôle d’intégrité et ajoute la suite frontend à quatre fuseaux.
- Rétablit l’import invité → cloud avec consentement et reprise sans écrasement, sans migration. La suppression de catégorie cloud reste suspendue ; sa RPC reste dans la PR nº 3.
- Réinitialise les filtres au changement de catégorie, distingue les filtres du formulaire et corrige leur contraste dans les deux thèmes.
- Clarifie l’échéance facultative en création et édition et isole l’espace invité des retours tardifs de création cloud, sans effacer ses données.
- Évite un double chargement lors de l’inscription et protège l’espace invité contre une édition cloud qui répond après déconnexion.
- Actualise les échéances, les filtres et les statistiques sans recharger les données cloud.
