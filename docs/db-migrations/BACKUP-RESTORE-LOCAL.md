# Taskflow — sauvegarde manuelle et restauration locale (Linux Mint)

À exécuter par l’administrateur, exclusivement pour Taskflow. Cette procédure ne modifie ni le projet source ni ses permissions ; elle n’autorise aucune migration. N’envoyer ni archive, ni journal, ni mot de passe, ni résultat détaillé à Hermes, à un modèle ou à GitHub.

## 1. Poste et connexion

- Vérifier `command -v psql pg_dump pg_restore pg_dumpall initdb pg_ctl` et `pg_dump --version`. Employer un client PostgreSQL au moins aussi récent que la version majeure du serveur (premier tableau du précontrôle), idéalement de même version majeure. Sur Mint, les binaires serveur peuvent être sous `/usr/lib/postgresql/<majeure>/bin`. Les paquets PostgreSQL sont gratuits, mais s’ils manquent, ne les installer qu’après accord explicite ; aucun achat ni service cloud n’est nécessaire pour cette procédure.
- Dans le Dashboard du projet Taskflow, ouvrir **Connect**. Prendre **Direct connection** si IPv6 fonctionne, sinon **Session pooler** (port 5432), jamais Transaction pooler. Dans ce dernier cas le nom d’utilisateur contient la référence du projet ; vérifier qu’elle correspond exactement à Taskflow. Ne pas utiliser de lien contenant un mot de passe. Utiliser les identifiants existants : ne pas réinitialiser de mot de passe pour cette étape sans accord.
- Récupérer le certificat CA selon la documentation Supabase et vérifier sa provenance. Les commandes ci-dessous utilisent TLS avec vérification du certificat et du nom d’hôte. Si la connexion échoue, ne pas réduire les exigences TLS pour contourner l’erreur. Saisir le mot de passe seulement à l’invite du terminal. Ne pas utiliser `PGPASSWORD`, ni placer le secret dans une URL ou dans l’historique du shell.
- Utiliser un emplacement local chiffré et non synchronisé, **hors de tout dépôt Git**, y compris pour les journaux, fichiers temporaires et la restauration. Le mode `0700` ne remplace pas le chiffrement. Le dossier créé sur ce volume doit être vide. Ne pas afficher les contenus ou répertoires de données à un outil d’assistance.

## 2. Export complet de la base, avec Auth

Dans un shell Bash personnel, remplacer les valeurs de chemin, hôte et utilisateur. `PGHOST` est un nom d’hôte, pas une URI. Le dump PostgreSQL natif est préféré ici : un seul `pg_dump` global de la base donne un instantané cohérent des schémas et données de cette base, sans exclure les schémas gérés par défaut. Ne pas ajouter `--schema=public`, ni employer un simple export Supabase sans options en pensant qu’il inclut Auth.

```sh
set -eu
umask 077
backup_root=/chemin/volume-chiffre/taskflow-prive
mkdir -p -- "$backup_root"
backup=$(mktemp -d "$backup_root/taskflow-$(date -u +%Y%m%dT%H%M%SZ).XXXXXXXX")
unset PGPASSWORD PGSERVICE PGSERVICEFILE PGHOSTADDR PGOPTIONS
export PGHOST='HOTE_DU_DASHBOARD_TASKFLOW' PGPORT=5432
export PGUSER='UTILISATEUR_DU_DASHBOARD' PGDATABASE=postgres
export PGSSLMODE=verify-full PGSSLROOTCERT='/chemin/du/certificat-ca'
export PGPASSFILE="$backup/absent.pgpass"
pg_dump -W --format=custom --file="$backup/taskflow.dump" 2>"$backup/dump.log"
pg_restore --list "$backup/taskflow.dump" >"$backup/toc.txt"
for entry in 'TABLE DATA auth users ' 'TABLE DATA auth identities ' \
  'TABLE DATA public profiles ' 'TABLE DATA public categories ' 'TABLE DATA public tasks '; do
  grep -Fq "$entry" "$backup/toc.txt" || { printf 'Entrée manquante : %s\n' "$entry" >&2; exit 1; }
done
pg_dumpall -W --roles-only --no-role-passwords --database="$PGDATABASE" \
  --file="$backup/roles.sql" 2>"$backup/roles.log"
(cd "$backup" && sha256sum taskflow.dump roles.sql > SHA256SUMS)
printf 'Archives privées dans : %s\n' "$backup"
```

Un refus de permission, un objet manquant ou un échec du relevé des rôles signifie **sauvegarde non qualifiée**. Ne pas exclure silencieusement les objets refusés et ne pas accorder de droits supplémentaires. Conserver l’archive déjà produite dans le volume protégé. En cas d’impossibilité d’obtenir les rôles avec l’accès existant, il faut une autre voie documentée, par exemple l’export des rôles pris en charge par la CLI Supabase, puis une preuve de restauration des rôles, adhésions et ACL nécessaires. Ne pas considérer un export de rôles filtré comme une copie exhaustive sans comparaison. Le fichier de rôles natif n’inclut pas leurs mots de passe ; les hash de comptes applicatifs et d’autres éléments Auth peuvent néanmoins être présents dans la sauvegarde de la base. Tout fichier du lot est confidentiel.

Une archive réussie couvre les objets stockés dans la base et lisibles au rôle de sauvegarde, notamment les tables Auth, les déclencheurs, les fonctions et les ACL. La liste d’archive ne démontre pas à elle seule une restauration fiable. Les fichiers Storage (pas leurs métadonnées), les clés et réglages du Dashboard, la configuration SMTP/OAuth, certaines configurations externes et les fonctions Edge ne sont pas restaurées par ce dump. Relever uniquement les dépendances applicables ; si des fichiers Storage sont utilisés ou si un service externe est requis pour redémarrer, leur plan de récupération séparé est obligatoire. Ne pas copier les secrets de production sur la cible locale. Tout point de restauration final doit être pris après gel effectif des écritures ; sans cela des changements ultérieurs devront être réconciliés.

## 3. Répétition de la restauration — en local uniquement

1. Préparer un hôte local isolé (idéalement VM hors réseau pendant la restauration), avec un PostgreSQL de même version majeure et les extensions nécessaires déjà présentes. Le cluster et ses journaux résident sur le volume chiffré. Utiliser un cluster neuf, sur socket Unix privé, sans serveur TCP, sans Supabase Auth, PostgREST, workers ni e-mails sortants. Examiner les extensions et tâches externes avant la restauration ; un dump contient du code SQL exécutable. Ne pas restaurer une archive provenant d’une source non fiable.
2. Depuis le shell de restauration, démarrer ce cluster avec `initdb -D "$sandbox/db" --username=taskflow_restore_admin --auth=trust` puis `pg_ctl -D "$sandbox/db" -l "$sandbox/postgres.log" -o "-c listen_addresses='' -k '$sandbox/socket'" -w start`. `$sandbox` est un nouveau dossier mode `0700`, et `$sandbox/socket` doit être précréé en `0700`. Employer les binaires de la version choisie, dans un shell sans variables `PG*` héritées de la production. Ne fournir ni URL ni hôte distant. `trust` ici n’est acceptable que sur ce socket privé d’un cluster isolé et éphémère.
3. Vérifier `sha256sum -c SHA256SUMS` dans le dossier d’archive. Sur la cible, installer/reconstituer uniquement les rôles nécessaires d’après l’inventaire privé et les extensions selon leur documentation. Ne pas rejouer aveuglément `roles.sql` (rôles gérés, privilèges et collisions possibles). Préparer un fichier `roles-local-reviewed.sql` local et revu : conserver les noms et l’adhésion utiles aux ACL de Taskflow, sans secrets de production ni accès réseau. Si un rôle ou une extension manque, ne pas masquer l’échec via `--no-owner` ou `--no-acl` puis déclarer les droits restaurés.
4. Charger les rôles, créer une base vide et restaurer sur **ce socket seulement**. Adopter `--exit-on-error` et une transaction unique pour le dump. En cas d’échec, conserver les preuves localement et reprendre sur une nouvelle cible de répétition. Exemple :

```sh
# Shell local isolé ; $sandbox et $backup désignent les dossiers privés ci-dessus.
psql -X -h "$sandbox/socket" -U taskflow_restore_admin -d postgres \
  -v ON_ERROR_STOP=1 -f "$backup/roles-local-reviewed.sql" >"$sandbox/roles.log" 2>&1
createdb -h "$sandbox/socket" -U taskflow_restore_admin -T template0 taskflow_restore
pg_restore -h "$sandbox/socket" -U taskflow_restore_admin -d taskflow_restore \
  --exit-on-error --single-transaction "$backup/taskflow.dump" >"$sandbox/restore.log" 2>&1
```

5. Vérifier en privé l’absence d’erreur, la présence et la complétude des tables Auth et métier (comparer des totaux administratifs sans afficher de lignes), les propriétaires, droits/RLS, déclencheurs et FK ; rejouer les deux précontrôles sur la copie. Une copie PostgreSQL seule ne valide pas le service Auth Supabase. Tester l’authentification et la suppression uniquement sur une pile Supabase **locale séparée**, de versions compatibles et avec comptes fictifs, sans connecter cette pile à l’archive réelle ou à la production. Si les objets gérés empêchent une restauration fidèle par PostgreSQL natif, ne pas les ignorer : étudier la procédure Supabase avec une cible locale compatible et documenter les objets/étapes à reproduire. Ne rien purger sur la source. Arrêter ensuite le cluster local ; conserver ou retirer ses fichiers selon la politique locale de conservation, jamais via une commande générique sur un répertoire non vérifié.

Ne communiquer que : export OK/échec, inventaire Auth présent oui/non, restauration locale OK/échec, et éventuel écart technique expurgé. Aucune sauvegarde de production n’a été créée ni restaurée lors de la rédaction.

Sources : [connexion PostgreSQL Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres), [sauvegarde/restauration Supabase](https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore), [pg_dump](https://www.postgresql.org/docs/current/app-pgdump.html), [pg_dumpall](https://www.postgresql.org/docs/current/app-pg-dumpall.html), [pg_restore](https://www.postgresql.org/docs/current/app-pgrestore.html).
