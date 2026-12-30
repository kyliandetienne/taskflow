# Instructions de travail — Taskflow

Hermes est l’interlocuteur principal pour la supervision et le développement. À chaque reprise, lire [PROJECT_STATUS](docs/PROJECT_STATUS.md) et [RELEASE_PLAN](docs/RELEASE_PLAN.md), et vérifier la branche et le dernier SHA avant de choisir le prochain petit lot. Ne pas répéter une validation dont le périmètre et la preuve restent applicables.

Suivre `coding-local-first` : décisions courantes autonomes, OpenCode sur Ollama local pour les éditions de code et tests, secours NVIDIA uniquement sur panne technique et si la route et le transfert sont autorisés. Préserver les modifications existantes. Examiner le diff, exécuter les tests concernés, tenir à jour le registre et le changelog, puis publier un lot validé uniquement sur `work-taskflow-improvements`, ou sur `release/frontend-stabilization` pour ce candidat explicitement autorisé et vérifier le SHA distant et sa CI exacte. Un blocage n’empêche pas les lots indépendants.

Accord explicite obligatoire : mutation Supabase (y compris migrations et permissions), opération destructive, modification des accès, merge vers `main`, déploiement en production ou dépense additionnelle. Ne jamais consulter le deuxième projet Supabase, les secrets ou les données personnelles pour cette mission. Sur le MCP Taskflow, se limiter à `list_tables` ; aucune extension ou exécution de SQL via MCP. Les précontrôles SQL sont rédigés pour exécution manuelle. Ne pas publier de résultats d’audit bruts.

Rapport de lot : travail livré, preuves, anomalies restantes, prochaine étape et éventuelle intervention réellement nécessaire. Ne pas suspendre les actions déjà autorisées pour une validation intermédiaire.
