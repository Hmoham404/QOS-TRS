# QOS · Atelier Injection

## Tri qualité et machines de Décoration

Un clic sur **Pièces bloquées** ouvre le traitement des lots du périmètre affiché. Choisir un relevé, saisir les quantités à ajouter aux conformes et aux rebuts de production, puis **Enregistrer la décision**. Le solde bloqué diminue et les quantités sont corrigées sur la date de production d’origine, sans augmenter la quantité totale produite. Le traitement peut être partiel. Chaque décision est conservée dans le commentaire du relevé, avec son horodatage, les quantités et le solde, et reste dans les sauvegardes et exports. Une version de relevé modifiée entre-temps est refusée. Les corrections sont conservées lors des synchronisations horaires suivantes, sans inventer une heure de production. Aucune migration SQL supplémentaire n’est nécessaire pour ce traitement.

Les pièces bloquées sont incluses dans la quantité totale de production utilisée pour la performance et la qualité : **conformes + rebuts démarrage + rebuts production + bloquées**. Elles restent distinctes des pièces rebutées. La case **Pièces bloquées** devient rouge dès que le total filtré est positif. Les exports et les détails de calcul appliquent cette règle ; les pertes OEE isolent le temps théorique des pièces bloquées. Pour la vue SQL partagée, appliquer **`supabase/23_blocked_production_total.sql` après 01 à 22**. Les anciens relevés sans quantité bloquée gardent les mêmes résultats.

Un clic sur **Heures de pointage** ouvre la liste des MOD du service et leurs heures validées sur la période choisie. Les noms sont chargés uniquement à l’ouverture de ce détail (`/api/rh-pointage?from=…&to=…&details=1`) ; les appels de synthèse ne renvoient pas de liste nominative. Les corrections RH s’appliquent aux totaux comme aux heures par personne. Les pointages à vérifier sont signalés dans la liste, sans remplacer les heures inconnues par zéro.

La case **Heures de pointage** de la comparaison charge également le pointage RH des MOD actifs de Production, pour les dates choisies. Les services RH INJ, MET, ASSEM (y compris ASSEM/TRI) et SERIG sont rattachés aux ateliers correspondants. Les regroupements des cadres additionnent leurs services ; un choix d’activité affiche son service. Les heures ne sont pas réparties artificiellement entre machines ou lignes Métallisation : ces filtres affichent une mention de non-ventilation. Le bouton **Actualiser le pointage RH** recharge la source. Les heures déclarées et le DLE QOS gardent leur calcul actuel. Les services non reconnus restent dans le total RH usine, sans affectation inventée à un atelier.

Le bloc **Tri** de la comparaison lit les opérations du tableau de bord qualité pour les dates et le département sélectionnés, via `/api/quality-sorting`. Il affiche les heures-personnes (durée × effectif), les jours-personnes (heures-personnes de tri ÷ 8), les quantités bonnes et les rebuts après tri. Les jours-personnes sont affichés avec deux décimales. La durée cumulée des opérations est indiquée séparément. Actualiser relit la source. Les anciens tris QOS restent dans leur historique et leurs exports, mais ne sont pas additionnés à cette source. Les données manquantes et les erreurs restent distinctes d’un total nul. Aucune écriture dans la base qualité n’est effectuée.

En **Décoration**, la saisie de production et la modification depuis **Historique des relevés → Modifier** proposent **Nombre de machines affectées**, de 1 à 4. Le cycle reste celui d’une seule machine. OEE et performance utilisent le temps requis multiplié par ce nombre ; les synthèses pondèrent les temps-machine cumulés. Le DLE conserve les heures MOD réelles et le standard historique. Les durées et arrêts sont communs ou moyens par machine : une machine affectée en panne reste dans le nombre ; pour des durées différentes, saisir des relevés par équipement. Les anciens relevés sans nombre conservent leur calcul jusqu’à modification explicite. Le nombre est conservé dans les brouillons, sauvegardes et exports CSV/Excel.

Pour une base partagée, appliquer **`supabase/22_decoration_machines.sql` après 01 à 21**, puis publier le dépôt complet pour disposer de la nouvelle route serveur. Le script `UPDATE_SQL_EDITOR.sql` inclut également cette mise à jour. La migration n’invente aucun nombre de machines dans l’historique.

## Comparaison par département

La comparaison affiche un seul histogramme qualité compact sous le bandeau usine, avec les totaux des cinq départements pour les dates sélectionnées, y compris en mode réunion. Un clic sur une barre ou sur un nom ouvre le Pareto complet du département avec tous les défauts, leurs quantités et pourcentages. Fermer ce détail conserve le mode réunion. Les départements sans saisie qualité sont indiqués par un tiret ; les défauts restent visibles même si aucun relevé de production QOS n’existe pour la période.

Le **Rapport de production** affiche aussi le Pareto des défauts du site `https://dashboard-qualite-production.vercel.app/`, pour les dates choisies (jour, semaine ou mois). La route en lecture seule `/api/quality-defects?from=AAAA-MM-JJ&to=AAAA-MM-JJ` lit les saisies de production qualité, les détaille par type et département et ne transmet ni noms d’opérateurs ni notes libres. Les filtres département, défaut, équipement et article s’appliquent uniquement à la partie qualité, y compris lors de l’impression/PDF. Actualiser recharge également les défauts. Les données absentes et les erreurs de connexion sont distinguées ; les incohérences entre rebut déclaré et défauts détaillés sont signalées. Les quantités manquantes sont regroupées sous « Défaut non renseigné » ; les quantités détaillées supérieures au rebut restent visibles avec un avertissement. Aucun défaut n’est ajouté aux rebuts QOS, et aucun OEE/DLE n’est modifié par cette lecture.

La route qualité fonctionne en développement, en preview et comme fonction Vercel. Les variables serveur facultatives `QUALITY_SUPABASE_URL` et `QUALITY_SUPABASE_PUBLISHABLE_KEY` remplacent la connexion publique publiée par le site qualité. Elles ne doivent pas être préfixées `VITE_`. Aucun changement SQL ni écriture dans la base qualité n’est nécessaire. Les données de Pareto ne sont pas conservées dans le cache hors connexion.

Le bandeau usine calcule l’OEE par pondération des quantités conformes : somme (OEE du département × quantité conforme du département) divisée par la somme des quantités conformes. Seuls les départements dont l’OEE est calculable participent à cette pondération ; sans quantité conforme éligible, le taux est non calculable. Le DLE utilise les heures gagnées divisées par les heures MOD travaillées. Les cycles et standards historiques de chaque opération sont conservés. Un clic sur OEE, DLE ou % Rebut ouvre les totaux, les contributions et les poids des cinq départements, puis les saisies de la période. Les filtres d’activité et d’équipement des cadres ne réduisent pas le périmètre usine ; les dates du bandeau s’appliquent à tous les départements. Le tri seul est exclu de l’OEE/DLE. Le rebut représente les opérations traitées, pas les produits finis uniques.

Les heures MOD proviennent de l’effectif réel multiplié par sa durée de travail ; les anciens relevés utilisent leurs heures enregistrées. Les heures d’une personne travaillant sur plusieurs activités doivent être réparties dans la saisie. Les relevés ne contiennent pas l’identité des opérateurs : le bandeau ne peut pas détecter automatiquement leurs heures répétées entre activités.

Le **Rapport de production** charge désormais le temps de pointage depuis le site RH `https://d-rh-hn7b.vercel.app/`. La route serveur `/api/rh-pointage?from=AAAA-MM-JJ&to=AAAA-MM-JJ` additionne les minutes validées des salariés actifs **MOD / PRODUCTION**, après application des corrections RH, sans retransmettre les noms ni les fiches salariés au navigateur. Le bouton Actualiser relit la source. Les jours non importés et pointages à vérifier sont signalés ; le DLE est calculé dès que les heures de pointage disponibles sont positives, avec la mention provisoire si la période RH est incomplète. Sans relevé de production, le temps délivré vaut 0 h et le DLE vaut 0 % lorsque le pointage est positif. Une saisie manuelle explicite remplace le total pour la période affichée ; « Reprendre le pointage RH » rétablit la valeur automatique.

La route fonctionne dans Vite (`dev` et `preview`) et comme fonction Vercel lors de la publication du dépôt complet. Un hébergement du seul dossier `dist` doit disposer d’une route serveur équivalente. Les variables serveur facultatives `RH_SUPABASE_URL` et `RH_SUPABASE_PUBLISHABLE_KEY` remplacent la connexion publique du site RH conservée dans `server/rh-source.js`. Ne pas utiliser de clé secrète. Aucun changement du site RH ni de sa base n’est effectué. Les valeurs calculées ne sont pas mises en cache hors connexion.

La comparaison affiche trois cadres : **Injection** (Injection machines et Soudure), **Métallisation** (ligne de métallisation, ligne de peinture et ligne de support Bosage) et **Assemblage** (Décoration et Assemblage). Un clic sur le titre ouvre le choix de l’activité ; « Total du département » regroupe ses relevés. Les taux sont recalculés depuis les temps et quantités cumulés. Le choix d’une activité réinitialise le filtre machine de ce cadre ; les dates restent communes et le bandeau usine conserve toutes les activités.

Décoration est le nouveau nom affiché pour Sérigraphie ; les identifiants et l’historique `screen-printing` sont conservés. En mode local, les lignes de Métallisation manquantes sont disponibles dans la saisie et les références sans créer de production. Les lignes personnalisées dont le nom contient « peinture » ou « Bosage » sont rattachées à l’activité correspondante ; les autres restent dans la ligne de métallisation. Les lignes initiales gardent leur activité même si leur nom est modifié.

Pour une base Supabase partagée, appliquer **`supabase/15_department_lines.sql` après 01 à 14** pour ajouter Peinture et Bosage aux équipements et renommer la ligne initiale Sérigraphie en Décoration. Le regroupement des cadres ne déplace aucun relevé entre les ateliers et ne nécessite aucune migration des historiques.

Application **React + Vite + Tailwind CSS 4**, disponible en cinq langues, construite à partir de `QOS - TRS atelier Injection.xlsx`. Le classeur original n’est pas modifié.

## Langues, départements et export Excel

Le sélecteur **Traduction** propose le français, l’arabe, l’anglais, l’italien et le chinois simplifié. Le choix est conservé sur cet appareil. Les écrans, champs, filtres, messages, libellés de graphiques et exports utilisent la langue choisie ; l’arabe s’affiche de droite à gauche. Les noms saisis, codes articles et commentaires restent dans leur forme originale. Les valeurs de postes enregistrées restent `Matin`, `Après-Midi` et `Nuit`, quelle que soit la langue d’affichage.

Le sélecteur **Jour / Nuit** de la barre supérieure adapte les sept écrans, formulaires, tableaux, graphiques et dialogues. Il suit le thème du système au premier démarrage, puis conserve le choix explicite sur cet appareil, y compris hors connexion. Les onglets ouverts sur la même adresse se synchronisent. Le changement de thème conserve la saisie en cours. Le bandeau « Votre atelier. Une nouvelle perspective. » a été retiré pour donner plus de place aux indicateurs.

Le sélecteur d’atelier ouvre Injection, Assemblage, Soudure, Métallisation et Sérigraphie. **Les quatre autres ateliers disposent des mêmes parcours qu’Injection**, avec leurs propres références, objectifs, effectifs standards et causes de pertes. Les relevés, brouillons et sauvegardes restent séparés ; aucun historique Injection n’est copié. Soudure utilise une identité rouge et la référence Base+insert soudés KIKO `2.4.30049` (cycle 5,94 s, standard 11,88 s, effectif 2, objectifs OEE/DLE 80 %). Le département sélectionné est mémorisé après rechargement. Voir [le guide des départements](docs/departements.md).

**Base Supabase existante :** appliquer `supabase/07_departments.sql` après les migrations 01 à 06 pour activer les nouveaux espaces partagés. En mode local, leurs catalogues sont disponibles directement. Les objectifs OEE/DLE sont de 70 % en Métallisation et de 80 % en Sérigraphie et Assemblage. Les équipements initiaux sont des lignes configurables ; aucun relevé de production n’est créé.

Pour Soudure en mode partagé, appliquer ensuite `supabase/08_welding.sql`. Les pertes comprennent « Rupture SFIN » et une seule catégorie « Problème qualité ». Le mode local est disponible directement.

**Exporter Excel** télécharge un véritable fichier `.xlsx`, comprenant une synthèse pondérée et les relevés détaillés. Dans le bilan journalier, l’export respecte ses filtres ; dans les vues d’ensemble et Courbes, il respecte le périmètre sélectionné ; dans l’historique, il respecte aussi la recherche. Configuration propose l’export de tous les relevés Injection. Les dates et nombres restent typés, les taux sont formatés en pourcentages et la synthèse contient des formules avec résultats sauvegardés. Le CSV et la sauvegarde JSON restent disponibles.

L’APK **1.1.0** (`versionCode` 2), signé avec la même clé, prend en charge les exports Excel binaires. Les utilisateurs de l’APK 1.0 doivent installer cette mise à jour pour exporter en Excel ; le navigateur prend en charge l’export directement. Le site et l’APK doivent être republiés pour que les appareils distants reçoivent ces changements.

## Pertes et courbes

Les neuf causes demandées sont disponibles dans la saisie, le journal, les bilans, le Pareto et les exports. « Pannes » devient « Panne machine ». Les durées de démarrage et de changement de moule sont conservées. Les points des courbes affichent leurs pourcentages, avec les nombres de la langue choisie. Le guide [Pertes et interface](docs/pertes-et-interface.md) explique les calculs et la migration `06_loss_categories.sql` à appliquer à Supabase.

## Quantité planifiée et PWA

La saisie comprend maintenant une quantité planifiée facultative par relevé. L’application s’ouvre directement sans compte. La PWA propose l’installation sur mobile, conserve les brouillons et annonce les mises à jour.

**Base existante :** exécuter les migrations manquantes dans l’ordre : `03`, `04`, `05_planning_public_access.sql`, puis `06_loss_categories.sql`. Le mode `05` ouvre la consultation, l’ajout et la modification aux personnes disposant du lien. Les nouvelles pertes valent zéro sur les anciens relevés, dont les résultats restent inchangés.

Consulter [le guide mobile et publication](docs/mobile-pwa.md) pour le SQL, Vercel, la synchronisation et les limites des essais.

## DLE, effectif MOD et numéro OF

La saisie demande l’effectif MOD réel et la durée de travail par opérateur (en heures). Les heures dépensées sont calculées : **effectif MOD × durée de travail**. Le DLE vaut **conformes × standard de main-d’œuvre en secondes ÷ (heures MOD × 3 600)**. Exemple : 700 pièces × 180 s ÷ (3 opérateurs × 8 h × 3 600) = **145,83 %**. Le standard doit être un temps de main-d’œuvre par pièce, à distinguer du cycle machine. Les taux au-delà de 100 % sont conservés.

Le numéro OF est facultatif, conservé dans les brouillons, sauvegardes, exports CSV/Excel et consultable/recherchable dans l’historique. Les anciens relevés conservent leurs heures MOD et leur DLE ; leur effectif n’est pas inventé. Renseigner l’effectif et la durée lors d’une modification active le calcul automatique pour ce relevé. Avec zéro heure MOD, le DLE est non calculable.

En mode Supabase, appliquer **`supabase/13_labor_and_work_order.sql` après les migrations 01 à 12**. Cette migration ajoute les trois champs et calcule les heures côté serveur sans réécrire l’historique. Le script `UPDATE_SQL_EDITOR.sql` s’arrête à la migration 12 ; exécuter ensuite la 13. En mode local, la modification est disponible directement.

## Heures de tri et blocs qualité

Dans **Tri uniquement** et dans **/operateur → Tri**, les saisies détaillent l’équipe par groupes : nombre d’opérateurs × durée par opérateur. Ajouter un groupe permet de saisir des durées différentes ; par exemple **3 × 5 h + 1 × 6 h = 21 h**, avec **4 MOD**. Les heures et l’effectif sont calculés automatiquement. Les groupes sont conservés dans les brouillons, les relevés et les sauvegardes JSON/SQL ; le cadre Tri affiche leurs totaux et un détail déroulant. Un ancien relevé de tri sans détail, mais avec MOD, est interprété comme un groupe unique : sa durée saisie est multipliée par son MOD, relevé par relevé. L’ouverture en modification reprend ce groupe et l’enregistrement conserve ensuite son détail. Les relevés déjà détaillés ne sont jamais multipliés une seconde fois ; sans MOD connu, les heures existantes sont conservées. L’historique et les exports CSV/Excel affichent les mêmes heures cumulées que le cadre Tri.

Pour Supabase, appliquer **`supabase/21_sorting_labor.sql` après les migrations 01 à 20** avant d’enregistrer des groupes. Cette migration ajoute le détail sans modifier l’historique et contrôle sa cohérence avec les totaux. Les exports CSV/Excel continuent d’afficher les totaux des heures et du MOD.

Le formulaire propose **Activité → Tri uniquement**. Ce mode enregistre la date,
le poste, l’équipement, la référence, les heures de tri cumulées de tous les
opérateurs et, éventuellement, le numéro OF et un commentaire. Il ne crée ni
pièces produites, ni temps machine, ni heures MOD de production. Les taux
OEE/DLE restent vides ; la journée de tri seule n’ajoute aucun point aux courbes
de production. Les heures restent visibles dans la comparaison et l’historique,
et les exports CSV/Excel indiquent l’activité. Une journée avec production et tri
peut toujours être saisie en **Production**, avec le champ Heures de tri existant.

Les sept références d’Assemblage (Compact KIKO et les six références de
Métallisation) sont proposées dans les deux modes, **Production** et **Tri
uniquement**. Le même produit peut avoir un relevé de production et un relevé de
tri distincts pour la même date, le même poste et le même équipement. Modifier
les heures de tri ne modifie pas les quantités ni les temps de production.
Les doublons restent interdits à l’intérieur d’une même activité.

En mode local, les références sont reprises sans écraser les paramètres,
archives, identifiants ou noms personnalisés existants. Le préfixe « Tri · »
généré auparavant est supprimé des références concernées. Les cycles et standards
initialement repris de Métallisation restent modifiables dans **Équipements &
articles**, indépendamment du catalogue de Métallisation ; l’historique conserve
ses paramètres enregistrés.
Pour Supabase, appliquer `supabase/16_assembly_sorting_references.sql` puis
`supabase/17_independent_production_sorting.sql` après 01 à 15. La migration 17
met à jour les noms générés et distingue l’activité dans la contrainte d’unicité,
sans copier ni réécrire les relevés. Les deux scripts sont rejouables.

Le tri seul utilise les colonnes existantes : ouverture entièrement hors du temps
requis (`planned_min = opening_min`), quantités et heures MOD de production à
zéro, aucune perte ni journal d’arrêts, heures de tri strictement positives.
Cette représentation maintient aussi les taux SQL non calculables sans nouvelle
colonne. L’application exclut ces relevés des arrêts planifiés, du Pareto, du
planning et du rapport de production ; elle conserve leurs heures de tri.
Les anciens relevés de production ne sont pas reclassés à partir du seul champ
Heures de tri : pour un ancien relevé de tri, ouvrir Modifier et choisir
explicitement **Tri uniquement**.

La saisie de production propose **Heures de tri**, un champ facultatif à côté du numéro OF. Il accepte les heures décimales, y compris zéro. Les brouillons, sauvegardes JSON et exports CSV/Excel conservent cette valeur. Elle reste indépendante du DLE et des heures MOD.

Dans la comparaison des départements, quatre blocs remplacent la petite ligne de synthèse : **% Rebut**, **Pièces conformes**, **Pièces rebutées** et **Heures de tri**. Ils suivent les dates sélectionnées. Le taux de rebut est le total des rebuts divisé par la quantité totale. Les heures de tri totalisent les valeurs renseignées ; « — » signifie qu’aucune valeur n’est renseignée sur cette période. Les anciens relevés ne reçoivent aucune heure inventée.

Pour Supabase, appliquer `supabase/14_sorting_hours.sql` après les migrations existantes (01 à 13). En mode local, le champ est disponible directement.

## Démarrage

Pour une nouvelle saisie, le poste est prérempli avec **8 heures**, une pause de **20 min**, une réunion de **5 min** et **5 min de 5S**. Le **temps d’ouverture net** est donc **480 − 20 − 5 − 5 = 450 min**. Ces quatre durées sont modifiables ; l’ouverture est calculée automatiquement.

Les **arrêts planifiés sont indépendants**, saisis manuellement (0 min par défaut). Le **temps requis = temps d’ouverture net − arrêts planifiés**. Exemple : 450 min d’ouverture et 15 min d’arrêts planifiés donnent 435 min de temps requis. Pause, réunion et 5S ne sont pas ajoutés aux arrêts planifiés.

Après l’enregistrement d’un nouveau relevé, sa durée de poste et ses pauses sont proposées aux nouvelles saisies du même atelier sur cet appareil et pour cette base. Les arrêts planifiés des nouvelles saisies repartent à zéro. Passer à **12 h donne 720 − 20 − 5 − 5 = 690 min d’ouverture**, puis les arrêts planifiés supplémentaires sont déduits pour calculer le temps requis. Les anciennes lignes et les brouillons conservent leurs durées enregistrées ; aucun historique n’est recalculé automatiquement.

Le journal horodaté décrit les arrêts supplémentaires dans le temps d’ouverture net : les pauses, réunions et 5S déjà déduits de l’ouverture ne doivent pas être saisis une deuxième fois. Les arrêts planifiés supplémentaires proviennent des événements du journal quand celui-ci est activé.

**Base Supabase existante :** appliquer `supabase/11_shift_time.sql` puis `supabase/12_net_opening_time.sql` après les migrations 01 à 10. La migration 12 corrige aussi une base ayant déjà reçu la migration 11, sans réécrire les anciens relevés. Les sauvegardes JSON et leur reprise SQL conservent la durée brute du poste, le détail pause/réunion/5S, l’ouverture nette et les arrêts planifiés.

Prérequis : Node.js 22.12 ou plus récent.

```powershell
npm install
npm run dev
```

Ouvrir **http://127.0.0.1:5173**. Le serveur doit rester lancé. Le port 5173 est fixe : si le site est déjà ouvert, réutiliser le serveur existant.

## Rapidité et lecture de la base

Le bilan journalier s’ouvre sans charger les bibliothèques des graphiques, de l’export Excel ou de Supabase en mode local. Les écrans complémentaires se chargent à la demande et restent disponibles hors connexion après préparation de la PWA. Les ressources versionnées de production sont conservées dans le cache du navigateur.

Les lectures Supabase simultanées d’un même département partagent une requête. Les vérifications de migrations réussies sont conservées pendant la session, les tables sont lues en parallèle et les pages suivantes utilisent le dernier identifiant reçu, sans décalage croissant. L’historique reste complet. Les actualisations automatiques peuvent réutiliser une lecture réussie de moins de 30 secondes ; le bouton Actualiser et le retour après enregistrement relisent la base. Une écriture invalide la copie en mémoire concernée.

Pour accélérer la lecture des historiques importants sur une base partagée, appliquer **`supabase/09_read_performance.sql` après les migrations 01 à 08**. Cette migration rejouable ajoute un index `(department, id)` sans modifier les données, les calculs ou les droits. Le site reste compatible avant son application. Les gains de chargement du build local ne constituent pas une mesure de latence d’une base distante.

Sans configuration Supabase, le site fonctionne en **mode local**, avec les 16 presses, 3 articles et 63 relevés du classeur. Les modifications sont enregistrées dans le stockage de ce navigateur, pour cette adresse. Un autre navigateur, un autre port ou un autre appareil ne partage pas cette sauvegarde. Exporter les données depuis Configuration avant de vider le navigateur.

## Ce qui est disponible

- Tableau de bord : OEE, disponibilité, performance, qualité, DLE, production, courbes par indicateur, répartition des arrêts, comparaison des presses et des postes.
- Page **Courbes** : OEE global, OEE par machine, DLE et respect du planning par jour, avec filtres de dates, presse et poste, mode réunion et valeurs quotidiennes consultables. Le planning compare les pièces conformes et les quantités planifiées sur les mêmes relevés ; une quantité absente est exclue, une somme planifiée nulle donne un taux non calculable. Le camembert des pertes OEE distingue pannes, démarrage/réglage, changement de moule, pertes de cadence et rebuts en minutes théoriques, hors pauses planifiées. Les gains de cadence supérieurs à la référence sont indiqués séparément pour conserver des parts positives. Les jours sans relevé restent sans valeur.
- Filtres par dates, presse et poste, objectif OEE configurable et mode réunion (Échap pour quitter).
- Saisie quotidienne avec date, poste, presse, moule/article, temps, quantités, rebuts, main-d’œuvre et commentaire.
- Champs blancs manuels ; champs gris automatiques recalculés à chaque modification. Il ne s’agit pas d’une connexion aux automates des presses.
- Historique consultable et modifiable, recherche, pagination et export CSV compatible Excel.
- Ajout, modification et archivage des presses et des moules/articles. L’archivage conserve l’historique.
- Sauvegarde complète JSON, fonctionnement responsive, polices embarquées sans dépendance à Google Fonts.
- En mode Supabase : atelier partagé en accès direct, sans écran de connexion, après la migration `05`.

## Les trois analyses

### Accueil J−1

L’accueil **Bilan J−1** sélectionne la veille réelle selon la date locale de votre ordinateur. La date est modifiable, avec des boutons jour précédent/suivant et un retour J−1. Une journée sans relevé reste vide : elle n’est jamais remplacée silencieusement par la dernière journée saisie.

Le bilan affiche chaque presse et ses postes, les heures de marche, les arrêts (pauses planifiées incluses), les pièces conformes et l’OEE. **A travaillé** signifie que du temps machine a été déclaré dans cette journée ; ce n’est pas un état machine en temps réel. **Non renseignée** signifie qu’aucun relevé n’existe, et non que la presse était arrêtée.

Chaque presse renseignée possède sa chronologie : en haut pendant la marche déclarée, en bas pendant les arrêts, avec durée et cause au survol ou au clic. Les journaux renseignés d’une même presse se placent à leurs heures réelles. Les plages sans journal sont hachurées, sans inventer leur état. La liste **Pauses & causes d’arrêt** distingue les événements horaires des simples totaux historiques par catégorie.

La **date de production est la date de début du poste**. Une nuit du 8 octobre à 22 h jusqu’au 9 octobre à 6 h appartient au bilan du 8 octobre. Le graphique et les champs du journal indiquent J+1 pour le lendemain. Les horaires proposés (06 h, 14 h, 22 h) restent modifiables. Le journal accepte les heures avec leur date, ou les minutes depuis le début. Deux relevés horodatés d’une même presse ne doivent pas se chevaucher, même avec des articles ou des dates différents.

La vue d’ensemble, le Pareto et les autres analyses restent accessibles via **Vue d’ensemble**. L’export CSV comprend désormais l’heure de début, l’état du journal et les événements JSON.

L’interface utilise une palette bleu–vert, des icônes Lucide et une presse illustrative en 3D CSS, orientable avec ses boutons. Cette illustration ne reçoit aucune télémétrie machine.

1. **Production & arrêts** : sans horaires, un anneau et une barre interactive présentent les durées réellement enregistrées. Le pourcentage représente le temps de marche divisé par l’ouverture, pas l’OEE. Aucun horaire n’est déduit des totaux. Avec un journal complet, cette vue devient une courbe marche/arrêt suivant les horaires saisis, y compris au passage de minuit.
2. **Pareto des arrêts machine** : causes classées par minutes perdues, pourcentage cumulé et repère à 80 %. Les anciens relevés sont regroupés par catégorie ; les journaux détaillés apportent les causes saisies. Les arrêts planifiés sont inclus seulement à la demande.
3. **Temps utile de production** : temps machine déclaré et arrêts par poste, ou par heure pour le relevé dont le journal est complet. Plusieurs presses cumulent des heures machine. Cette durée ne correspond pas au temps théorique des pièces conformes.

Dans la saisie, activer **Utiliser les arrêts horodatés**, renseigner le début du relevé et les débuts/fins d’arrêt en minutes depuis ce début. Les quatre totaux d’arrêt deviennent automatiques. Les plages ne peuvent pas se chevaucher ni dépasser l’ouverture ; les intervalles restants représentent la marche déclarée. Chaque graphique peut être agrandi pour la réunion.

## Installation Supabase

### Mise à jour de la base existante

Pour une base ayant déjà reçu les migrations 01 à 08, ouvrir **`supabase/UPDATE_SQL_EDITOR.sql`**, copier tout son contenu dans **Supabase → SQL Editor**, puis exécuter. Ce script unique applique l’index de lecture, la vue de calcul sur le temps requis et les champs de durée du poste avec leur contrainte finale. Il fonctionne avant ou après les migrations 09 à 12 et peut être rejoué sans réécrire les relevés, les références ou les droits. Son résultat final compte les relevés par département.

Utiliser ce script pour les mises à jour suivantes ; ne pas réappliquer isolément l’ancienne migration 11 après la 12, car sa contrainte correspondait à la première interprétation des pauses. Aucun exemple fictif n’est inséré dans la base. Les exemples de « Une méthode transparente » restent propres à l’interface. L’ordre des départements et la carte DLE demandent de publier le site actualisé ; ils ne nécessitent pas d’INSERT SQL.


### 1. Créer la base

Créer votre projet sur Supabase. Dans **SQL Editor**, exécuter, dans cet ordre :

1. `supabase/01_schema.sql` : tables, contraintes, calculs, instantanés historiques et politiques d’accès RLS.
2. `supabase/02_import_excel.sql` : données réelles du classeur, sans écraser les lignes existantes.
3. `supabase/03_stop_journal.sql` : horaires, journal des arrêts et validation de leur cohérence avec les totaux.
4. `supabase/04_daily_review.sql` : interdit le chevauchement des relevés horodatés d’une presse, y compris au passage de minuit. Le diagnostic final signale les éventuels conflits antérieurs sans modifier les données.
5. `supabase/05_planning_public_access.sql` : quantité planifiée et accès direct à l’atelier.
6. `supabase/06_loss_categories.sql` : nouvelles causes de pertes, validation du journal et mise à jour du temps machine.
7. `supabase/07_departments.sql` : espaces Assemblage, Métallisation et Sérigraphie, catalogues fournis, paramètres historiques et séparation des données.
8. `supabase/08_welding.sql` : activation Soudure, article et ligne fournis, contrôle des paramètres et des pertes.

**Base déjà installée :** exécuter les migrations manquantes `03`, `04`, `05_planning_public_access.sql`, puis `06_loss_categories.sql`. Si les migrations `03` à `05` sont déjà en place, exécuter seulement `06`. Aucun changement du `.env` n’est nécessaire si les deux variables Supabase sont déjà valides.

La migration `05_planning_public_access.sql` complète cette installation pour la version actuelle en accès direct. Ne pas réimporter le classeur pour mettre à jour une base existante : l’import initial peut échouer si des références ont été archivées. L’import reprend les dates du 1er au 8 octobre 2026, sans inventer de relevés pour le 4 octobre, absent du fichier.

### 2. Activer l’accès direct

Exécuter `supabase/05_planning_public_access.sql`. Aucun compte utilisateur n’est nécessaire. Les personnes disposant du lien peuvent consulter, ajouter et modifier les relevés et les références de l’atelier. La RLS et les contraintes métier restent actives. Les suppressions et la gestion de `workshop_members` ne sont pas ouvertes.

### 3. Renseigner `.env`

Le fichier existe déjà à la racine ; `.env.example` en fournit un modèle.

```dotenv
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_votre_cle_publique
```

L’ancienne clé publique `anon` est aussi compatible. **Ne jamais utiliser `service_role` ou une clé `sb_secret_`** : les variables `VITE_` sont incluses dans le code du navigateur. Les protections reposent sur Supabase Auth et les politiques RLS.

Relancer `npm run dev` après modification du fichier. Le site ouvre directement l’atelier partagé après application de la migration `05`. Un échec Supabase ne provoque jamais un basculement silencieux vers une sauvegarde locale.

Les données du classeur ne sont pas embarquées dans les builds où les variables Supabase sont renseignées. Elles proviennent alors de la base commune ; une copie de la dernière lecture réussie est disponible hors connexion.

### 4. Passer du local au partagé

Le fichier `02_import_excel.sql` importe le classeur d’origine. **Les saisies effectuées ensuite en mode local ne sont pas transférées automatiquement.**

Avant de basculer, exporter la sauvegarde JSON depuis Configuration. Pour générer un SQL de reprise de cette sauvegarde :

```powershell
node scripts/backup-to-sql.mjs "C:\chemin\QOS-sauvegarde.json" "supabase\05_reprise_locale.sql"
```

Lire puis exécuter le fichier généré dans SQL Editor, après `01_schema.sql`, `03_stop_journal.sql`, `04_daily_review.sql`, `05_planning_public_access.sql` et `06_loss_categories.sql`. Pour une reprise complète, préférer une base neuve et utiliser cette reprise à la place de `02_import_excel.sql`. Sur une base déjà remplie, les enregistrements existants sont conservés : les doublons ne sont pas remplacés. La sauvegarde JSON et sa reprise SQL conservent aussi les journaux horaires et toutes les catégories de pertes.

### 5. Mise en ligne

Supabase héberge la base et l’authentification ; le frontend Vite peut être hébergé sur un hébergeur de sites statiques.

```powershell
npm run build
```

Publier le dossier `dist` sur votre hébergement statique, ou configurer le build `npm run build` et le dossier de sortie `dist`. Fournir les deux variables `VITE_` **au moment du build**, puis reconstruire après tout changement de configuration.

Pour vérifier un build localement :

```powershell
npm run preview
```

Le serveur de développement n’est pas un hébergement de production. Les accès Vercel et les variables publiques Supabase doivent être configurés pour publier et partager les données. Le build local ne constitue pas une publication.

La migration `supabase/10_performance_required_time.sql` doit être appliquée après les migrations 01 à 09 sur une base Supabase existante pour aligner sa vue de calcul sur la nouvelle formule. Elle ne modifie pas les relevés.

## Analyse et règles du classeur

Le fichier contient quatre feuilles : `Données`, `Saisie_Donnees`, `Dashboard_TRS` et `Parametres_Moules`.

Les 16 presses référencées sont reprises. L’historique comporte 21 relevés pour chacune des presses D140.1, D230.1 et D230.3. Il couvre sept jours et trois postes : Matin, Après-Midi et Nuit.

Les trois articles possèdent huit empreintes : Cover KIKO (39 s/cycle moule, soit 4,875 s/pièce), Base KIKO (38 s, soit 4,75 s/pièce), Insert KIKO (30 s, soit 3,75 s/pièce).

### Saisie manuelle

Date, poste, presse, code moule/article, temps d’ouverture, arrêts planifiés, pannes, démarrage/arrêt, changement de moule, quantité conforme, rebuts démarrage/réglage, rebuts production et heures dépensées. Le commentaire est ajouté pour le suivi des incidents.

### Champs automatiques

La désignation et les temps proviennent de l’article. La performance utilise le temps requis, contrairement au classeur original :

```text
Cycle théorique par pièce = cycle du moule / nombre d’empreintes
Temps requis = ouverture − arrêts planifiés
Temps machine = temps requis − pannes − démarrage/arrêt − changement de moule
Quantité totale = conformes + rebuts démarrage + rebuts production + pièces bloquées
Disponibilité = temps machine / temps requis
Performance = quantité totale × cycle par pièce / (temps requis × 60)
Qualité = conformes / quantité totale
OEE = conformes × cycle par pièce / (temps requis × 60)
Recette (h) = conformes × temps standard / 3600
DLE = recette / heures dépensées
```

Les ratios n’ont pas de valeur quand leur dénominateur est nul. Un poste entièrement planifié à l’arrêt n’affiche pas artificiellement 0 % d’OEE. Un poste avec du temps requis mais aucune production affiche 0 % d’OEE.

La performance inclut les pertes de disponibilité ; le produit disponibilité × performance × qualité ne correspond donc plus à l’OEE. Une production sans temps machine est interdite. Les temps négatifs, les quantités fractionnaires et les arrêts dépassant l’ouverture sont également interdits.

Les cycles et standards sont conservés **dans chaque relevé**. Modifier les paramètres d’un article ne recalcule pas le passé. Modifier l’article d’un relevé recharge ses nouveaux paramètres. Le SQL applique la même règle côté serveur.

Une combinaison **date + poste + presse + article + activité** est unique : un relevé de Production et un relevé de Tri uniquement peuvent coexister pour le même produit. Si une presse fabrique plusieurs articles pendant un poste, répartir les temps et heures entre les relevés de production ; ne pas répéter la durée complète du poste pour chaque article.

### Corrections de la synthèse

Dans `Dashboard_TRS`, les formules initiales ne pointent que vers les lignes 4 à 6 (postes sans temps requis) et utilisent P-01/P-02/P-03, qui ne correspondent pas aux noms réels. Cela produit des erreurs `#DIV/0!` et des totaux inutilisables.

Le site utilise tous les relevés correspondant aux filtres et les vraies presses. Les taux de synthèse sont pondérés :

- OEE = somme des temps théoriques des pièces conformes / somme des temps requis.
- Disponibilité = somme des temps machine / somme des temps requis.
- Performance = somme des temps théoriques de toutes les pièces / somme des temps machine.
- Qualité = somme des conformes / somme des quantités totales.
- DLE = somme des recettes / somme des heures dépensées.

Avec plusieurs cycles différents, multiplier les trois taux agrégés ne donne pas nécessairement l’OEE agrégé. L’OEE est donc calculé directement depuis les temps théoriques.

Sur le classeur original : **219 520 pièces conformes**, **1 250 rebuts**, **311,5 heures machine**, **OEE de 80,7 %**. Les performances supérieures à 100 % sont conservées et signalées. L’objectif initial de 85 % est une proposition configurable, absent du fichier d’origine.

## Vérifications

Dans l’historique, les relevés portant le badge bleu **Par heure** proposent deux boutons ronds **Production** et **Rebut**. Ils ouvrent les courbes horaires du relevé choisi. La production conforme est comparée au planning du poste, réparti proportionnellement sur les créneaux (y compris un dernier créneau incomplet) : rouge sous le planning, vert lorsqu’il est atteint ou dépassé. Sans planning renseigné, les points restent neutres. Le rebut horaire inclut démarrage et production et se rapporte à la quantité totale de l’heure ; son seuil réglable démarre à **7 %** et est mémorisé par atelier sur cet appareil. À la limite ou en dessous, le point est vert ; au-dessus, il est rouge. Les heures non saisies restent vides ; une heure sans production n’a pas de taux de rebut. Aucune migration SQL n’est nécessaire pour ces courbes.

```powershell
npm test
npm exec playwright test
npm run build
npm exec playwright test -- --config=playwright.pwa.config.js
```

Les tests UI démarrent leur propre serveur local sur le port 5175, avec Supabase désactivé, et utilisent Microsoft Edge en mode headless dans un contexte isolé. Ils ne réutilisent pas le serveur de travail sur le port 5173.

- Comparaison de dix résultats calculés avec les valeurs Excel pour les 63 lignes.
- Cas sans production, ratios au-delà de 100 %, pondération et validations.
- Exécution du SQL sur PostgreSQL embarqué PGlite : réexécution, import, ratios, contraintes, politiques RLS et instantanés historiques.
- Parcours UI : saisie, rechargement persistant, modification, export, ajout de références, filtres et mode réunion.
- Affichage mobile à 390 px, saisie et absence de débordement global.

Le 16 octobre 2026, l'accès public à la base réelle, au marqueur de migration et à la colonne `planned_qty` a été vérifié. Les tests d'écriture sont exécutés sur PGlite et en mode local, sans ajouter de données de test à la production.

Un APK Android signé est disponible dans `public/downloads/qos-injection.apk`. Son code source se trouve dans `android/`. Voir [le guide mobile](docs/mobile-pwa.md) pour l'installation, la compilation et la sauvegarde de la clé de signature. La PWA reste disponible sur Android et iPhone.

## Structure

`src/` contient l’interface, les calculs, le stockage et la reprise Excel. `supabase/` contient le schéma et l’import. `scripts/` contient l’extraction en lecture seule du classeur et les utilitaires. `tests/` contient les vérifications métier, SQL et UI.

Références techniques : [variables d’environnement Vite](https://vite.dev/guide/env-and-mode), [clés publiques Supabase](https://supabase.com/docs/guides/getting-started/api-keys), [connexion Supabase](https://supabase.com/docs/reference/javascript/auth-signinwithpassword), [protection des données](https://supabase.com/docs/guides/database/secure-data).
