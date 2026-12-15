/* Tango · JS unifié : textes FR/EN, barres, équipe, Avant/Après, zoom, mains GSAP.
   Charger après vendor/gsap.min.js et vendor/ScrollTrigger.min.js. */

/* ══ Textes FR / EN du case study (clés data-i18n-html utilisées uniquement) ══ */
(function () {
  if (typeof translations === 'undefined') return;
  var FR = {
 "tcf.002": "Mon rôle",
 "tcf.003": "Product Designer · UX, UI &amp; design system",
 "tcf.004": "Produits",
 "tcf.005": "App MyTango · tango.lu · Espace client",
 "tcf.006": "Secteur",
 "tcf.007": "Télécom · Luxembourg",
 "tcf.008": "Période",
 "tcf.009": "18 mois",
 "tcf.010": "<b>80 %</b><strong>des utilisateurs ont gagné en autonomie</strong><span>Utilisateurs interviewés (n = 200) capables d’activer seuls leurs avantages.</span>",
 "tcf.012": "<b>Jusqu’à 40 %</b><strong>de vélocité de développement en plus</strong><span>Estimation de l’équipe engineering</span>",
 "tcf.017": "01 · Cadrer le contexte",
 "tcf.020": "La squad interne, et les équipes avec qui elle travaille.",
 "tcf.021": "Mon rôle : relier la squad à chaque équipe, avec le bon rituel pour chacune.",
 "tcf.022": "Squad interne",
 "tcf.023": "PM",
 "tcf.024": "<strong>Product Manager</strong><small>Priorités et roadmap</small>",
 "tcf.025": "JH",
 "tcf.026": "<strong>Product Designer</strong><small>Moi · UX, UI, design system</small>",
 "tcf.027": "LD",
 "tcf.028": "<strong>Lead Dev</strong><small>Faisabilité et intégration</small>",
 "tcf.029": "<span>Handoff</span>",
 "tcf.030": "<span>Réunions d’alignement</span><span>Insights Contentsquare</span>",
 "tcf.031": "<span>Ateliers hebdomadaires</span><span>Réunions d’évolution</span>",
 "tcf.032": "<span class=\"v3-org-label\">Engineering</span><strong>Développeurs</strong><small>App mobile et web</small>",
 "tcf.033": "<span class=\"v3-org-label\">Externes</span><strong>Agences</strong><small>App et web</small>",
 "tcf.034": "<span class=\"v3-org-label\">Départements internes</span><strong>Customer experience · Communication · Support · Produit</strong>",
 "tcf.035": "L’équipe",
 "tcf.036": "Mon rôle",
 "tcf.042": "3 plateformes Tango",
 "tcf.043": "Espace client web",
 "tcf.044": "Application mobile",
 "tcf.045": "Site tango.lu en webview",
 "tcf.047": "Répartition de mon temps les premiers mois",
 "tcf.048": "<b>50 %</b><span>Structuration DS</span>",
 "tcf.049": "<b>50 %</b><span>Projets en cours</span>",
 "tcf.050": "La moitié de mon temps allait à la structuration du design system : faire le point avec les équipes engineering et documenter.",
 "tcf.051": "Répartition de mon temps à partir du 2e mois",
 "tcf.052": "<b>20 %</b><span>Structuration DS<br/>Documentation</span>",
 "tcf.053": "<b>80 %</b><span>Projets en cours</span>",
 "tcf.054": "Ensuite, la structuration passe à 20 % de mon temps, consacré à la documentation.",
 "tcf.064": "Une méthode avant chaque projet : qui, dans quel contexte, avec quels droits.",
 "tcf.065": "Avant de dessiner, je cartographie les cas d’usage : qui utilise la fonctionnalité, depuis quel compte, avec quels droits, et ce qui le bloque. Chez Tango, un même compte réunit un titulaire et des lignes rattachées : une même action ne se vit pas de la même façon pour chacun. Cette cartographie fixe les exigences avant le design.",
 "tcf.066": "<strong>John</strong><span>Titulaire du compte, tous les droits</span>",
 "tcf.067": "Veut",
 "tcf.068": "Gérer sa ligne et celles de sa famille depuis l’app, et savoir ce que son abonnement inclut.",
 "tcf.069": "Friction",
 "tcf.070": "Basculer sans cesse entre les comptes. Ses avantages inclus restent invisibles, donc inutilisés.",
 "tcf.071": "<strong>Emily</strong><span>Ligne rattachée, droits restreints</span>",
 "tcf.072": "Veut",
 "tcf.073": "Savoir ce qui est actif sur sa ligne et ce qu’elle peut faire elle-même.",
 "tcf.074": "Friction",
 "tcf.075": "Ne sait pas à quels avantages elle a accès, ni ce qu’elle a le droit de modifier.",
 "tcf.076": "Proto-personas définis par leur fonction : photos d’illustration, prénoms fictifs.",
 "tcf.086": "Écran d’accueil · Mobile",
 "tcf.087": "Premier écran de l’app MyTango : c’est là que chaque client vérifie sa consommation de data, d’appels et de roaming.",
 "tcf.088": "John",
 "tcf.089": "veut être rassuré qu’il a bien un forfait illimité.",
 "tcf.090": "veut surveiller sa consommation de data mobile pour ne pas dépasser la limite en Europe.",
 "tcf.091": "<span>Analyse des sondages clients</span><span>Data visualisation</span><span>Workshop facilitation</span><span>UI mobile</span>",
 "tcf.092": "Problème",
 "tcf.093": "Des jauges superposées (forfait, roaming, report, saisonnier), sans hiérarchie. Un point souvent remonté dans les sondages clients.",
 "tcf.094": "Réponse design",
 "tcf.095": "Un switch unique entre types de données, la donnée principale en avant, le détail à la demande.",
 "tcf.096": "Arbitrages",
 "tcf.098": "Empiler les jauges multiples pour n’en garder qu’une seule. À suivre et à tester en situation, pour vérifier que l’utilisateur comprend le calcul. Le détail s’affiche en révélation progressive.",
 "tcf.099": "Accessibilité",
 "tcf.100": "La couleur ne porte jamais seule l’information : chaque jauge est doublée d’une valeur chiffrée.",
 "tcf.101": "Le switch reste un contrôle segmenté natif, annoncé avec son état par VoiceOver et TalkBack.",
 "tcf.102": "Les textes suivent la taille de police du système sans casser la carte.",
 "tcf.103": "Résultat",
 "tcf.106": "5/5 des utilisateurs testés comprennent le design et affirment être rassurés d’avoir cette solution comme repère.",
 "tcf.107": "Avant",
 "tcf.108": "Après",
 "tcf.109": "<b>1</b><span>« Data global » ajouté au libellé pour clarifier ce que mesure la jauge.</span>",
 "tcf.110": "<b>2</b><span>Les multiples jauges sont unifiées en une seule.</span>",
 "tcf.111": "<b>3</b><span>CTA uniformisé. Fondamental UX : cohérence et standards.</span>",
 "tcf.112": "<b>1</b><span>John ne comprend pas pourquoi il voit une jauge alors qu’il est en illimité.</span>",
 "tcf.113": "<b>2</b><span>Si John a plusieurs offres data, il doit swiper pour les voir. Certaines sont pourtant déjà consommées : il faut faire des allers-retours pour se familiariser avec le mécanisme.</span>",
 "tcf.114": "<b>3</b><span>Bouton peu visible et non uniforme.</span>",
 "tcf.115": "<b>6</b><span>Accessibilité améliorée sur l’ensemble des écrans : meilleur contraste et taille de police augmentée.</span>",
 "tcf.116": "<b>4</b><span>La répartition des données mobiles est affichée pour expliquer la jauge et son total, avec le data illimité signalé par le symbole ∞.</span>",
 "tcf.117": "<b>5</b><span>Le suivi de consommation reste accessible en révélation progressive, pour réduire la charge cognitive.</span>",
 "tcf.118": "<b>4</b><span>La page de détail affiche la consommation sans distinguer le contenu de l’offre, notamment le data national illimité. Charge cognitive élevée.</span>",
 "tcf.138": "Shop in-app · Offres et avantages inclus",
 "tcf.139": "Le Shop de l’app MyTango regroupe l’abonnement, les options et les avantages inclus dans l’offre. Un enjeu qui grandit : 76 % du temps passé sur le numérique se passe désormais dans des apps (eMarketer, 2026).",
 "tcf.140": "John",
 "tcf.141": "veut voir les offres et changer d’abonnement depuis l’app, sans refaire connexion et achat au passage en webview.",
 "tcf.142": "veut savoir quels avantages de son offre sont actifs, et lesquels demandent une activation manuelle.",
 "tcf.143": "Emily",
 "tcf.144": "veut savoir ce qui est actif sur sa ligne et ce qu’elle peut faire elle-même.",
 "tcf.145": "ne doit pas voir d’actions réservées au titulaire du compte.",
 "tcf.146": "<span>Architecture de l’information</span><span>Gestion des états</span><span>Rédaction d’exigences</span><span>UI mobile</span>",
 "tcf.147": "Problème",
 "tcf.148": "Les clients retrouvaient difficilement leur abonnement et les avantages qui y étaient inclus. Leur activation nécessitait une démarche supplémentaire, tandis que le changement d’offre les faisait basculer vers le site web.",
 "tcf.149": "Réponse design",
 "tcf.150": "L’abonnement en tête du Shop, les parcours de changement d’offre et de mobile remontés en premier, les options actives signalées dans chaque catégorie, et les avantages inclus à activer mis en avant. Pour la webview, l’exigence portée à l’équipe : conserver la session et le panier.",
 "tcf.151": "Arbitrages",
 "tcf.153": "remonter les parcours d’achat dans le Shop dès maintenant, et porter l’exigence de session conservée pour la webview.",
 "tcf.155": "Accessibilité",
 "tcf.156": "Les options actives sont signalées par une coche et un libellé, pas uniquement par la couleur.",
 "tcf.157": "« Désactiver » garde la taille et la cible tactile d’« Activer » : seule la couleur change, et le libellé reste explicite.",
 "tcf.158": "Le contraste du vert Tango et des textes sur fond bleu est vérifié pour rester lisible.",
 "tcf.159": "Hypothèses suivies dans le temps",
 "tcf.160": "Plus de changements d’offre finalisés dans l’app, moins de bascules vers tango.lu.",
 "tcf.161": "Un taux d’activation en hausse pour les avantages inclus, comme Net Protect.",
 "tcf.162": "Moins d’abandons entre « Changer mon offre » et la validation.",
 "tcf.163": "Moins de contacts support du type « quelle est mon offre, quelles options sont actives ».",
 "tcf.164": "Résultat",
 "tcf.165": "80 % des utilisateurs interviewés (n = 200) ont réussi à activer leurs avantages seuls.",
 "tcf.169": "<img alt=\"\" height=\"28\" src=\"Tango/persona-alain.webp\" width=\"28\"/>John",
 "tcf.170": "<img alt=\"\" height=\"28\" src=\"Tango/persona-sophie.webp\" width=\"28\"/>Emily",
 "tcf.171": "Avant",
 "tcf.172": "Après",
 "tcf.173": "<b>1</b><span>Rien n’indique l’abonnement en cours : John doit revenir à l’accueil pour savoir quelle offre il a avant d’en changer.</span>",
 "tcf.174": "<b>2</b><span>Net Protect, inclus dans l’offre mais à activer, ressemble à n’importe quelle option payante.</span>",
 "tcf.175": "<b>3</b><span>Changer d’abonnement ou de mobile : le parcours est trop bas dans l’écran. Il ouvre une page webview qui ne récupère pas les informations connues de John.</span>",
 "tcf.176": "<b>4</b><span>Toutes les options se présentent de la même façon : impossible de voir lesquelles sont déjà actives.</span>",
 "tcf.177": "<b>5</b><span>Activer et désactiver partagent le même bouton vert : rien ne signale qu’une désactivation est un retour en arrière.</span>",
 "tcf.178": "<b>1</b><span>L’abonnement et le nombre d’options actives s’affichent en tête du Shop.</span>",
 "tcf.179": "<b>2</b><span>Une carte isole les offres qui nécessitent une action</span>",
 "tcf.180": "<b>4</b><span>Changer d’offre, de mobile ou commander une ligne : ce parcours remonte en tête du Shop, et les données sont récupérées en SSO durant la transition en webview.</span>",
 "tcf.181": "<b>3</b><span>Les options actives sont signalées par un badge coché dans leur catégorie et une coche dans la liste.</span>",
 "tcf.182": "<b>5</b><span>« Désactiver » passe en bleu : un retour en arrière ne se confond plus avec une activation.</span>",
 "tcf.183": "<b>1</b><span>Rien n’indique l’abonnement d’Emily ni ce qui est déjà actif sur sa ligne.</span>",
 "tcf.185": "<b>3</b><span>Un faux bouton est affiché comme les autres, alors qu'il n'est pas cliquable</span>",
 "tcf.186": "<b>1</b><span>Emily voit son abonnement GO)) Kids Mobile et le nombre d’options actives.</span>",
 "tcf.187": "<b>2</b><span>Indicateurs visuels sur les offres actives dans leur catégorie.</span>",
 "tcf.188": "<b>5</b><span>Faux bouton retiré : note informative claire</span>",
 "tcf.189": "<b>6</b><span>Les actions réservées au titulaire n’apparaissent pas.</span>",
 "tcf.260": "<b>2</b><span>Les options actives sont signalées par un badge coché dans leur catégorie et une coche dans la liste.</span>",
 "tcf.261": "Appel/SMS",
 "tcf.262": "Consommation de data global",
 "tcf.263": "Appels",
 "tcf.264": "SMS envoyés",
 "tcf.265": "MMS envoyés",
 "tcf.266": "Illimités",
 "tcf.224": "Ce que la mission a changé",
 "tcf.242": "Ce que je ferais différemment",
 "tcf.243": "Après le premier mois, documenter chaque évolution du design system occupait encore 20 % de mon temps. Aujourd’hui, j’automatiserais cette documentation avec un serveur local connecté à Figma et à une IA.",
 "tcf.244": "Automatisé",
 "tcf.245": "Une documentation qui se met à jour seule",
 "tcf.246": "Specs des composants, états, tokens et changelog générés à partir des fichiers Figma, à chaque évolution.",
 "tcf.247": "Humain",
 "tcf.248": "Des décisions qui restent à l’équipe",
 "tcf.249": "Relecture, arbitrages et règles d’usage restent validés par le design et l’engineering.",
 "tcf.250": "Libéré",
 "tcf.251": "Du temps rendu au produit",
 "tcf.252": "Les 20 % consacrés à la documentation repartent vers la recherche utilisateur et les projets.",
 "tcn.000": "Étude de cas · Product design · App mobile &amp; design system",
 "tcn.001": "Améliorer les parcours mobiles et unifier le Design System de trois plateformes.",
 "tcn.002": "J’ai repensé le suivi de consommation et achats de forfaits, tout en réunissant les design system de l’application, du site e-commerce et de l’espace client.",
 "tcn.003": "<b>3 → 1</b><strong>fichier Figma de référence</strong><span>Une dette technique réduite : un seul système à maintenir.</span>",
 "tcn.004": "Une app au centre de la relation client.",
 "tcn.005": "Intégré à une squad produit (PM, lead dev), mon rôle consistait à identifier les points de friction dans les parcours, analyser les retours clients et concevoir des solutions adaptées aux usages, avec handoff et atelier de cadrage.",
 "tcn.006": "02 · Cartographier les cas d’usage",
 "tcn.007": "03 · Rendre la consommation lisible",
 "tcn.008": "Une donnée principale, le détail à la demande.",
 "tcn.009": "Les jauges du dashboard étaient la première source de confusion remontée dans les sondages clients. L’enjeu : rassurer John en un coup d’œil sur ce qui compte pour lui.",
 "tcn.010": "04 · Rendre les avantages activables",
 "tcn.011": "Montrer à John ce qu’il a déjà, avant de lui vendre autre chose.",
 "tcn.012": "L’abonnement de John inclut Net Protect, une protection pour lui et jusqu’à cinq bénéficiaires. L’ancien shop listait les options comme un catalogue : rien n’indiquait ce qui était actif, ni ce qui était déjà inclus. L’avantage restait inutilisé.",
 "tcn.014": "05 · Auditer et cadrer le design system",
 "tcn.015": "Construire une référence commune aux trois plateformes",
 "tcn.016": "Pour réduire les incohérences visibles dans l’expérience client et faciliter l’évolution des interfaces, j’ai audité les trois fichiers Figma. L’objectif : identifier les composants dupliqués, leurs différences et les règles à harmoniser, puis construire un système partagé par les équipes produit et engineering.",
 "tcn.017": "L’audit : inventorier avant de construire",
 "tcn.018": "J’ai regroupé les éléments des trois fichiers pour mesurer l’écart : combien de versions d’un même bouton, d’une même couleur, d’un même espacement.",
 "tcn.019": "Trois fichiers, trois familles de boutons : couleurs, formes, tailles et propriétés différentes pour une même action.",
 "tcn.021": "La stratégie : structurer au fil des features",
 "tcn.022": "Pas de refonte d’un coup : le produit continuait d’avancer, et le système s’est construit avec lui.",
 "tcn.026": "Réunions d’évolution",
 "tcn.027": "Chaque nouveau composant est discuté avec les développeurs avant d’entrer dans la librairie.",
 "tcn.028": "Documentation de référence",
 "tcn.029": "Specs, états et règles d’usage : la source unique pour tout ce dont l’engineering a besoin.",
 "tcn.030": "Mémoire projet",
 "tcn.031": "Chaque évolution est tracée, pour savoir pourquoi un composant existe.",
 "tcn.032": "Souveraineté",
 "tcn.033": "L’équipe interne décide de l’évolution de son système, sans dépendre des agences.",
 "tcn.023": "L’architecture : tokens, composants, écrans",
 "tcn.024": "Une fondation commune aux trois plateformes : des tokens pour les couleurs, la typographie et les espacements, puis des composants documentés, assemblés en écrans.",
 "tcn.025": "La gouvernance : un système qui évolue avec le produit",
 "tcn.034": "06 · Unifier les plateformes",
 "tcn.035": "Une même fondation, des composants propres à chaque plateforme.",
 "tcn.036": "Le web et le mobile n’ont pas les mêmes contraintes : leurs composants restent différents. Ce qui devient commun, c’est la base : les mêmes tokens de couleurs, de typographie et d’espacements, les mêmes règles d’usage et une même documentation. Chaque plateforme construit ses composants sur cette fondation.",
 "tcn.037": "App MyTango · composants mobiles",
 "tcn.038": "tango.lu · composants web",
 "tcn.053": "La refonte de la page offre de tango.lu fait l’objet d’une <a href=\"tango-ecommerce-case-study.html\">étude de cas dédiée</a>.",
 "tcn.039": "07 · Mesurer l’impact",
 "tcn.040": "Suivi de consommation",
 "tcn.041": "De 2/5 à 5/5 utilisateurs",
 "tcn.042": "Tous les participants aux tests retrouvent leur consommation restante dès la première lecture, contre deux sur cinq avec l’ancien écran.",
 "tcn.043": "Achat in-app",
 "tcn.044": "80 % d’activation en autonomie",
 "tcn.045": "Sur 200 utilisateurs interviewés, 80 % ont réussi à activer leurs avantages seuls dans l’application.",
 "tcn.046": "Design System",
 "tcn.047": "Trois systèmes réunis en un",
 "tcn.048": "Une source de référence partagée entre l’application, le site et l’espace client, sans multiplier les composants et leurs variantes.",
 "tcn.049": "Engineering",
 "tcn.050": "Jusqu’à +40 % de vélocité",
 "tcn.051": "Un gain estimé par l’équipe engineering après la consolidation du Design System.",
 "tcn.052": "08 · Prendre du recul",
 "tcn.064": "Couleurs et variables",
 "tcn.065": "Sous les composants, chaque fichier avait ses propres couleurs et sa propre nomenclature, parfois incohérente au sein d’un même fichier. tango.lu s’appuyait déjà sur des variables pour certains éléments, comme les rayons. MyTango et l’espace client, conçus par la même agence, partageaient une logique proche et n’en utilisaient aucune.",
 "tcn.080": "1 · Primitives",
 "tcn.081": "Les valeurs de base",
 "tcn.082": "Le bleu Tango",
 "tcn.083": "Le vert Tango",
 "tcn.084": "Le blanc",
 "tcn.085": "L’échelle d’espacements",
 "tcn.086": "2 · Sémantiques",
 "tcn.087": "À quoi sert chaque valeur",
 "tcn.088": "Fond principal = bleu Tango",
 "tcn.089": "Couleur des actions = vert Tango",
 "tcn.090": "Texte sur fond foncé = blanc",
 "tcn.091": "Arrondi moyen = 24",
 "tcn.092": "3 · Composants",
 "tcn.093": "Ce que chaque composant utilise",
 "tcn.094": "Fond du bouton = couleur des actions",
 "tcn.095": "Fond des cartes = fond principal",
 "tcn.096": "Bouton = arrondi complet",
 "tcn.097": "Marge des cartes = 16",
 "tcn.098": "Une nomenclature commune",
 "tcn.099": "Chaque composant renvoie à un rôle, et chaque rôle à une valeur de base. Si Tango change la couleur des actions, tous les boutons suivent, sur l’app, le site et l’espace client.",
 "tcn.100": "Couleurs, typographie, espacements, rayons et iconographie suivent cette structure, documentée au même endroit. Le web et le mobile gardent leurs composants, mais parlent la même langue.",
 "tcn.110": "La rupture",
 "tcn.111": "Un problème de design system, visible par le client.",
 "tcn.112": "Depuis l’app, tango.lu et l’espace client s’ouvrent en webview. Chacun garde ses propres couleurs, composants et navigation : le client a l’impression de quitter l’application.",
 "tcn.120": "Tokens",
 "tcn.121": "Composants",
 "tcn.122": "Écrans",
 "tcn.130": "Exigence",
 "tcn.131": "John doit savoir en un coup d’œil s’il est bien en illimité, et retrouver le détail de chaque compteur sans swiper ni chercher.",
 "tcn.132": "Exigence",
 "tcn.133": "John doit voir son abonnement et les avantages qu’il inclut, et activer un avantage comme Net Protect en un geste, sans repasser par une webview.",
 "tcn.200": "Écran 1",
 "tcn.201": "Écran 2",
 "tcn.v5.a": "Challenge",
 "tcn.v6.h1": "Des parcours mobiles peu lisibles",
 "tcn.v6.p1": "Dans MyTango, deux parcours généraient des incompréhensions et des réclamations : le suivi de consommation, difficile à interpréter, et l’achat de forfaits, où les clients peinaient à identifier et activer les avantages inclus dans leur abonnement.",
 "tcn.v6.h2": "Trois plateformes, trois design systems",
 "tcn.v6.p2": "L’application MyTango, le site tango.lu et l’espace client présentaient des interfaces et des règles visuelles différentes. Cette fragmentation se retrouvait dans trois fichiers Figma distincts, hérités de deux agences, sans référentiel commun pour concevoir et faire évoluer les interfaces.",
 "tcn.v6.el": "L’enjeu",
 "tcn.v6.ep": "Simplifier les parcours mobiles et harmoniser l’expérience entre les trois plateformes grâce à un design system partagé."
};
  var EN = {
 "tcf.002": "My role",
 "tcf.003": "Product Designer · UX, UI &amp; design system",
 "tcf.004": "Products",
 "tcf.005": "MyTango app · tango.lu · Customer portal",
 "tcf.006": "Sector",
 "tcf.007": "Telecom · Luxembourg",
 "tcf.008": "Period",
 "tcf.009": "18 months",
 "tcf.010": "<b>80%</b><strong>of users gained autonomy</strong><span>Users interviewed (n = 200) able to activate their benefits on their own.</span>",
 "tcf.012": "<b>Up to 40%</b><strong>faster development velocity</strong><span>Engineering team estimate</span>",
 "tcf.017": "01 · Setting the context",
 "tcf.020": "The in-house squad, and the teams it works with.",
 "tcf.021": "My role: connect the squad with each team, with the right ritual for each one.",
 "tcf.022": "In-house squad",
 "tcf.023": "PM",
 "tcf.024": "<strong>Product Manager</strong><small>Priorities and roadmap</small>",
 "tcf.025": "JH",
 "tcf.026": "<strong>Product Designer</strong><small>Me · UX, UI, design system</small>",
 "tcf.027": "LD",
 "tcf.028": "<strong>Lead Dev</strong><small>Feasibility and integration</small>",
 "tcf.029": "<span>Handoff</span>",
 "tcf.030": "<span>Alignment meetings</span><span>Contentsquare insights</span>",
 "tcf.031": "<span>Weekly workshops</span><span>Evolution meetings</span>",
 "tcf.032": "<span class=\"v3-org-label\">Engineering</span><strong>Developers</strong><small>Mobile app and web</small>",
 "tcf.033": "<span class=\"v3-org-label\">External</span><strong>Agencies</strong><small>App and web</small>",
 "tcf.034": "<span class=\"v3-org-label\">Internal departments</span><strong>Customer experience · Communication · Support · Product</strong>",
 "tcf.035": "The team",
 "tcf.036": "My role",
 "tcf.042": "3 Tango platforms",
 "tcf.043": "Customer web portal",
 "tcf.044": "Mobile app",
 "tcf.045": "tango.lu website in webview",
 "tcf.047": "How my time was split in the first months",
 "tcf.048": "<b>50%</b><span>DS structuring</span>",
 "tcf.049": "<b>50%</b><span>Ongoing projects</span>",
 "tcf.050": "Half of my time went to structuring the design system: aligning with the engineering teams and documenting.",
 "tcf.051": "How my time was split from month two",
 "tcf.052": "<b>20%</b><span>DS structuring<br/>Documentation</span>",
 "tcf.053": "<b>80%</b><span>Ongoing projects</span>",
 "tcf.054": "After that, structuring drops to 20% of my time, spent on documentation.",
 "tcf.064": "A method before every project: who, in what context, with which rights.",
 "tcf.065": "Before designing, I map the use cases: who uses the feature, from which account, with which rights, and what blocks them. At Tango, one account brings together an account holder and linked lines: the same action is not experienced the same way by each of them. This mapping sets the requirements before design.",
 "tcf.066": "<strong>John</strong><span>Account holder, full rights</span>",
 "tcf.067": "Wants",
 "tcf.068": "Manage his line and his family’s from the app, and know what his plan includes.",
 "tcf.069": "Friction",
 "tcf.070": "Constantly switching between accounts. His included perks stay invisible, so they go unused.",
 "tcf.071": "<strong>Emily</strong><span>Linked line, restricted rights</span>",
 "tcf.072": "Wants",
 "tcf.073": "To know what is active on her line and what she can do herself.",
 "tcf.074": "Friction",
 "tcf.075": "Doesn’t know which perks she has access to, or what she is allowed to change.",
 "tcf.076": "Proto-personas defined by their role: stock photos, fictional first names.",
 "tcf.086": "Home screen · Mobile",
 "tcf.087": "The first screen of the MyTango app: where every customer checks their data, call and roaming usage.",
 "tcf.088": "John",
 "tcf.089": "wants reassurance that he really has an unlimited plan.",
 "tcf.090": "wants to track his mobile data usage so he doesn’t exceed the limit in Europe.",
 "tcf.091": "<span>Customer survey analysis</span><span>Data visualisation</span><span>Workshop facilitation</span><span>Mobile UI</span>",
 "tcf.092": "Problem",
 "tcf.093": "Stacked gauges (plan, roaming, rollover, seasonal) with no hierarchy. A point often raised in customer surveys.",
 "tcf.094": "Design response",
 "tcf.095": "A single switch between data types, the main figure up front, details on demand.",
 "tcf.096": "Trade-offs",
 "tcf.098": "Stack the multiple gauges into a single one. To monitor and test in real situations, to check that users understand the calculation. Details appear through progressive disclosure.",
 "tcf.099": "Accessibility",
 "tcf.100": "Colour never carries information alone: every gauge is paired with a numeric value.",
 "tcf.101": "The switch stays a native segmented control, announced with its state by VoiceOver and TalkBack.",
 "tcf.102": "Text follows the system font size without breaking the card.",
 "tcf.103": "Result",
 "tcf.106": "5/5 of the users tested understand the design and say they feel reassured to have this solution as a reference point.",
 "tcf.107": "Before",
 "tcf.108": "After",
 "tcf.109": "<b>1</b><span>“Total data” added to the label to clarify what the gauge measures.</span>",
 "tcf.110": "<b>2</b><span>The multiple gauges are merged into one.</span>",
 "tcf.111": "<b>3</b><span>Consistent CTA. A UX fundamental: consistency and standards.</span>",
 "tcf.112": "<b>1</b><span>John doesn’t understand why he sees a gauge when he’s on an unlimited plan.</span>",
 "tcf.113": "<b>2</b><span>If John has several data plans, he has to swipe to see them. Some are already used up, so he has to go back and forth to get familiar with the mechanism.</span>",
 "tcf.114": "<b>3</b><span>Barely visible, inconsistent button.</span>",
 "tcf.115": "<b>6</b><span>Accessibility improved on every screen: better contrast and larger font size.</span>",
 "tcf.116": "<b>4</b><span>The mobile data breakdown is shown to explain the gauge and its total, with unlimited data marked by the ∞ symbol.</span>",
 "tcf.117": "<b>5</b><span>Usage tracking stays available through progressive disclosure, to reduce cognitive load.</span>",
 "tcf.118": "<b>4</b><span>The detail page shows usage without separating what the offer includes, especially unlimited national data. High cognitive load.</span>",
 "tcf.138": "In-app Shop · Offers and included perks",
 "tcf.139": "The MyTango app Shop brings together the plan, the options and the perks included in the offer. A growing stake: 76% of time spent on digital now happens in apps (eMarketer, 2026).",
 "tcf.140": "John",
 "tcf.141": "wants to browse offers and change plan from the app, without signing in again and redoing the purchase in a webview.",
 "tcf.142": "wants to know which perks of his offer are active, and which need manual activation.",
 "tcf.143": "Emily",
 "tcf.144": "wants to know what is active on her line and what she can do herself.",
 "tcf.145": "shouldn’t see actions reserved for the account holder.",
 "tcf.146": "<span>Information architecture</span><span>State management</span><span>Requirements writing</span><span>Mobile UI</span>",
 "tcf.147": "Problem",
 "tcf.148": "Customers struggled to find their plan and the benefits included in it. Activating them required an extra step, while changing plan sent them to the website.",
 "tcf.149": "Design response",
 "tcf.150": "The plan at the top of the Shop, the plan and phone change journeys moved up first, active options flagged in each category, and included perks to activate highlighted. For the webview, the requirement brought to the team: keep the session and the basket.",
 "tcf.151": "Trade-offs",
 "tcf.153": "bring the purchase journeys into the Shop now, and push the requirement to keep the session in the webview.",
 "tcf.155": "Accessibility",
 "tcf.156": "Active options are flagged with a check mark and a label, not only by colour.",
 "tcf.157": "“Disable” keeps the size and touch target of “Activate”: only the colour changes, and the label stays explicit.",
 "tcf.158": "The contrast of Tango green and of text on blue backgrounds is checked to stay readable.",
 "tcf.159": "Hypotheses tracked over time",
 "tcf.160": "More plan changes completed in the app, fewer switches to tango.lu.",
 "tcf.161": "A higher activation rate for included perks, such as Net Protect.",
 "tcf.162": "Fewer drop-offs between “Change my plan” and confirmation.",
 "tcf.163": "Fewer support contacts like “what is my plan, which options are active”.",
 "tcf.164": "Result",
 "tcf.165": "80% of users interviewed (n = 200) managed to activate their benefits on their own.",
 "tcf.169": "<img alt=\"\" height=\"28\" src=\"Tango/persona-alain.webp\" width=\"28\"/>John",
 "tcf.170": "<img alt=\"\" height=\"28\" src=\"Tango/persona-sophie.webp\" width=\"28\"/>Emily",
 "tcf.171": "Before",
 "tcf.172": "After",
 "tcf.173": "<b>1</b><span>Nothing shows the current plan: John has to go back home to check which plan he has before changing it.</span>",
 "tcf.174": "<b>2</b><span>Net Protect, included in the offer but needing activation, looks like any paid option.</span>",
 "tcf.175": "<b>3</b><span>Changing plan or phone: this journey sits too low on the screen. It opens a webview that doesn’t retrieve the information already known about John.</span>",
 "tcf.176": "<b>4</b><span>All options look the same: no way to see which are already active.</span>",
 "tcf.177": "<b>5</b><span>Turning on and turning off share the same green button: nothing signals that turning off is a step back.</span>",
 "tcf.178": "<b>1</b><span>The plan and the number of active options show at the top of the Shop.</span>",
 "tcf.179": "<b>2</b><span>A card isolates the offers that need an action.</span>",
 "tcf.180": "<b>4</b><span>Change plan, change phone or order a line: this journey moves to the top of the Shop, and data is recovered via SSO during the transition to the webview.</span>",
 "tcf.181": "<b>3</b><span>Active options are flagged by a checked badge in their category and a check mark in the list.</span>",
 "tcf.182": "<b>5</b><span>“Disable” turns blue: a step back no longer looks like an activation.</span>",
 "tcf.183": "<b>1</b><span>Nothing shows Emily’s plan or what is already active on her line.</span>",
 "tcf.184": "<b>2</b><span>Capped Plan+ and Net Protect are presented as options to buy, without saying they’re already active.</span>",
 "tcf.185": "<b>3</b><span>A fake button looks like the others, even though it can’t be clicked.</span>",
 "tcf.186": "<b>1</b><span>Emily sees her GO)) Kids Mobile plan and the number of active options.</span>",
 "tcf.187": "<b>2</b><span>Visual indicators on active options within their category.</span>",
 "tcf.188": "<b>5</b><span>Fake button removed: a clear informational note.</span>",
 "tcf.189": "<b>6</b><span>Actions reserved for the account holder don’t appear.</span>",
 "tcf.260": "<b>2</b><span>Active options are flagged by a checked badge in their category and a check mark in the list.</span>",
 "tcf.261": "Calls/Texts",
 "tcf.262": "Total data usage",
 "tcf.263": "Calls",
 "tcf.264": "SMS sent",
 "tcf.265": "MMS sent",
 "tcf.266": "Unlimited",
 "tcf.224": "What the mission changed",
 "tcf.242": "What I would do differently",
 "tcf.243": "After the first month, documenting each design system change still took 20% of my time. Today, I would automate that documentation with a local server connected to Figma and an AI.",
 "tcf.244": "Automated",
 "tcf.245": "Documentation that updates itself",
 "tcf.246": "Component specs, states, tokens and changelog generated from the Figma files, with every change.",
 "tcf.247": "Human",
 "tcf.248": "Decisions that stay with the team",
 "tcf.249": "Review, trade-offs and usage rules are still validated by design and engineering.",
 "tcf.250": "Freed up",
 "tcf.251": "Time given back to the product",
 "tcf.252": "The 20% spent on documentation goes back to user research and projects.",
 "tcn.000": "Case study · Product design · Mobile app &amp; design system",
 "tcn.001": "Improving mobile journeys and unifying the Design System across three platforms.",
 "tcn.002": "I redesigned the usage tracking and the mobile offer purchase, while bringing together the design systems of the app, the e-commerce site and the customer portal.",
 "tcn.003": "<b>3 → 1</b><strong>reference Figma file</strong><span>Less technical debt: a single system to maintain.</span>",
 "tcn.004": "An app at the heart of the customer relationship.",
 "tcn.005": "As part of a product squad (PM, lead dev), my role was to identify friction points in the journeys, analyse customer feedback and design solutions suited to real usage, with handoff and a framing workshop.",
 "tcn.006": "02 · Mapping the use cases",
 "tcn.007": "03 · Making usage readable",
 "tcn.008": "One main figure, details on demand.",
 "tcn.009": "The dashboard gauges were the main source of confusion in customer surveys. The goal: reassure John at a glance about what matters to him.",
 "tcn.010": "04 · Making benefits activatable",
 "tcn.011": "Show John what he already has, before selling him anything else.",
 "tcn.012": "John’s plan includes Net Protect, a protection for him and up to five beneficiaries. The old shop listed options like a catalogue: nothing showed what was active, or what was already included. The perk went unused.",
 "tcn.014": "05 · Auditing and framing the design system",
 "tcn.015": "Building a shared reference across the three platforms",
 "tcn.016": "To reduce the inconsistencies visible in the customer experience and make interfaces easier to evolve, I audited the three Figma files. The goal: identify duplicated components, their differences and the rules to harmonise, then build a system shared by product and engineering teams.",
 "tcn.017": "The audit: take stock before building",
 "tcn.018": "I gathered the elements of the three files to measure the gap: how many versions of the same button, the same colour, the same spacing.",
 "tcn.019": "Three files, three button families: different colours, shapes, sizes and properties for the same action.",
 "tcn.021": "The strategy: structure feature by feature",
 "tcn.022": "No big-bang redesign: the product kept moving, and the system was built alongside it.",
 "tcn.026": "Evolution meetings",
 "tcn.027": "Each new component is discussed with developers before it enters the library.",
 "tcn.028": "Reference documentation",
 "tcn.029": "Specs, states and usage rules: the single source for everything engineering needs.",
 "tcn.030": "Project memory",
 "tcn.031": "Every change is tracked, so we know why a component exists.",
 "tcn.032": "Ownership",
 "tcn.033": "The in-house team decides how its system evolves, without depending on agencies.",
 "tcn.023": "The architecture: tokens, components, screens",
 "tcn.024": "A foundation shared by the three platforms: tokens for colours, typography and spacing, then documented components, assembled into screens.",
 "tcn.025": "Governance: a system that evolves with the product",
 "tcn.034": "06 · Unifying the platforms",
 "tcn.035": "One foundation, components specific to each platform.",
 "tcn.036": "Web and mobile don’t share the same constraints: their components remain different. What becomes shared is the base: the same colour, typography and spacing tokens, the same usage rules and one documentation. Each platform builds its components on this foundation.",
 "tcn.037": "MyTango app · mobile components",
 "tcn.038": "tango.lu · web components",
 "tcn.053": "The redesign of the tango.lu offer page has its own <a href=\"tango-ecommerce-case-study.html\">dedicated case study</a>.",
 "tcn.039": "07 · Measuring the impact",
 "tcn.040": "Usage tracking",
 "tcn.041": "From 2/5 to 5/5 users",
 "tcn.042": "All test participants found their remaining usage on first reading, versus two out of five with the previous screen.",
 "tcn.043": "In-app purchase",
 "tcn.044": "80% self-activation",
 "tcn.045": "Out of 200 users interviewed, 80% managed to activate their benefits on their own in the app.",
 "tcn.046": "Design System",
 "tcn.047": "Three systems merged into one",
 "tcn.048": "A shared reference across the app, the website and the customer portal, without multiplying components and their variants.",
 "tcn.049": "Engineering",
 "tcn.050": "Up to +40% velocity",
 "tcn.051": "A gain estimated by the engineering team after consolidating the Design System.",
 "tcn.052": "08 · Looking back",
 "tcn.064": "Colours and variables",
 "tcn.065": "Beneath the components, each file had its own colours and its own naming, sometimes inconsistent within the same file. tango.lu already relied on variables for some elements, such as corner radii. MyTango and the customer portal, built by the same agency, followed a similar logic and used none.",
 "tcn.080": "1 · Primitives",
 "tcn.081": "The base values",
 "tcn.082": "Tango blue",
 "tcn.083": "Tango green",
 "tcn.084": "White",
 "tcn.085": "The spacing scale",
 "tcn.086": "2 · Semantic",
 "tcn.087": "What each value is for",
 "tcn.088": "Main background = Tango blue",
 "tcn.089": "Action colour = Tango green",
 "tcn.090": "Text on dark = white",
 "tcn.091": "Medium radius = 24",
 "tcn.092": "3 · Components",
 "tcn.093": "What each component uses",
 "tcn.094": "Button background = action colour",
 "tcn.095": "Card background = main background",
 "tcn.096": "Button = full radius",
 "tcn.097": "Card padding = 16",
 "tcn.098": "A shared naming system",
 "tcn.099": "Each component points to a role, and each role to a base value. If Tango changes the action colour, every button follows, in the app, on the website and in the customer portal.",
 "tcn.100": "Colours, typography, spacing, radii and iconography follow this structure, documented in one place. Web and mobile keep their own components, but speak the same language.",
 "tcn.110": "The break",
 "tcn.111": "A design system problem, visible to customers.",
 "tcn.112": "From the app, tango.lu and the customer portal open in a webview. Each keeps its own colours, components and navigation: customers feel they are leaving the app.",
 "tcn.120": "Tokens",
 "tcn.121": "Components",
 "tcn.122": "Screens",
 "tcn.130": "Requirement",
 "tcn.131": "John must see at a glance that he really is on unlimited, and find each counter’s details without swiping or searching.",
 "tcn.132": "Requirement",
 "tcn.133": "John must see his plan and the perks it includes, and activate a perk such as Net Protect in one tap, without going back through a webview.",
 "tcn.200": "Screen 1",
 "tcn.201": "Screen 2",
 "tcn.v5.a": "Challenge",
 "tcn.v6.h1": "Mobile journeys that are hard to read",
 "tcn.v6.p1": "In MyTango, two journeys caused confusion and complaints: usage tracking, which was hard to interpret, and plan purchase, where customers struggled to identify and activate the perks included in their plan.",
 "tcn.v6.h2": "Three platforms, three design systems",
 "tcn.v6.p2": "The MyTango app, the tango.lu site and the customer portal had different interfaces and visual rules. This fragmentation was found in three separate Figma files, inherited from two agencies, with no shared reference to design and evolve interfaces.",
 "tcn.v6.el": "The stake",
 "tcn.v6.ep": "Simplify mobile journeys and harmonise the experience across the three platforms with a shared design system."
};
  Object.assign(translations.fr, FR);
  Object.assign(translations.en, EN);
  var META = {
    fr: { title: 'MyTango — App mobile & design system | Jacob Houmadi', desc: 'Case study NDA — Tango. Rendre l’app MyTango lisible, du dashboard au shop, et unifier le design system de l’app, du site et de l’espace client.' },
    en: { title: 'MyTango — Mobile app & design system | Jacob Houmadi', desc: 'NDA case study — Tango. Making the MyTango app readable, from the dashboard to the shop, and unifying the design system across the app, the website and the customer portal.' }
  };
  function applyExtra(lang) {
    lang = lang === 'en' ? 'en' : 'fr';
    ['alt', 'aria-label', 'title'].forEach(function (a) {
      document.querySelectorAll('[data-' + a + '-' + lang + ']').forEach(function (el) { el.setAttribute(a, el.getAttribute('data-' + a + '-' + lang)); });
    });
    var d = document.querySelector('meta[name="description"]'); if (d) d.setAttribute('content', META[lang].desc);
    document.dispatchEvent(new CustomEvent('tango:lang', { detail: lang }));
  }
  function applyExtra(lang) {
    lang = lang === 'en' ? 'en' : 'fr';
    ['alt', 'aria-label', 'title'].forEach(function (a) {
      document.querySelectorAll('[data-' + a + '-' + lang + ']').forEach(function (el) { el.setAttribute(a, el.getAttribute('data-' + a + '-' + lang)); });
    });
    var d = document.querySelector('meta[name="description"]'); if (d) d.setAttribute('content', META[lang].desc);
    document.dispatchEvent(new CustomEvent('tango:lang', { detail: lang }));
  }
  if (typeof switchLanguage === 'function') {
    var orig = switchLanguage;
    window.switchLanguage = switchLanguage = function (lang) { orig(lang); applyExtra(lang); };
  }
})();

/* ══ Tango · barres de répartition : elles se remplissent à l’arrivée à l’écran ══ */
(function () {
  var bars = document.querySelectorAll('.v3-split-bar');
  if (!bars.length) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { bars.forEach(function (b) { b.classList.add('is-in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.4 });
  bars.forEach(function (b) { b.classList.add('is-armed'); io.observe(b); });
})();

/* ══ Tango · section équipe : bascule « L’équipe » / « Mon rôle » ══ */
(function () {
  var sec = document.getElementById('equipe');
  if (!sec) return;
  var btns = sec.querySelectorAll('[data-mode-btn]');
  function set(mode) {
    sec.setAttribute('data-mode', mode);
    btns.forEach(function (b) { var on = b.dataset.modeBtn === mode; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    sec.querySelectorAll('[data-show]').forEach(function (p) { p.hidden = p.dataset.show !== mode; });
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.modeBtn); }); });
})();

/* ══ Tango · Carrousel des cartes (Écran 1) : défile de gauche à droite, pause hors écran ══ */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.v3-carousel').forEach(function (c) {
    var slides = [].slice.call(c.querySelectorAll('img'));
    if (slides.length < 2) return;
    var i = 0, timer = null, visible = true;
    slides[0].classList.add('is-on');
    function step() {
      var cur = slides[i];
      i = (i + 1) % slides.length;
      var next = slides[i];
      next.classList.add('is-next');           // place la carte suivante à gauche, sans transition
      void next.offsetWidth;                   // force le recalcul du style
      next.classList.remove('is-next');
      next.classList.remove('is-out');
      next.classList.add('is-on');             // elle entre depuis la gauche
      cur.classList.remove('is-on');
      cur.classList.add('is-out');             // la carte courante sort vers la droite
      setTimeout(function () { cur.classList.remove('is-out'); }, 800);
    }
    function start() { if (!timer && !reduce) timer = setInterval(step, 4200); }
    function stop() { clearInterval(timer); timer = null; }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { visible = e.isIntersecting; visible ? start() : stop(); });
      }, { threshold: 0.3 }).observe(c);
    } else { start(); }
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : (visible && start()); });
  });
})();

/* ══ Tango · Avant / Après : deux écrans côte à côte, switch Écran 1 / Écran 2 ══
   Écran 1 = avant, Écran 2 = après. Le switch met en avant un écran (ses annotations
   et sa légende) ; le persona (John / Emily) change les paires d’écrans du Shop. */
(function () {
  document.querySelectorAll('.v3-ba').forEach(function (fig) {
    var screenBtns = fig.querySelectorAll('[data-ba]');
    var personaBtns = fig.querySelectorAll('[data-persona]');
    var cols = fig.querySelectorAll('[data-col]');
    var eye = fig.querySelector('[data-annot-toggle]');
    var art = fig.closest('article') || fig;
    var screen = 'before', persona = 'john';

    function render() {
      var modeFig = fig.getAttribute('data-images') === 'mode';
      var base = persona === 'john' ? '' : persona + '-';
      var key = modeFig ? (screen === 'before' ? 'gif' : 'comp') : base + screen;
      var prefix = modeFig ? key + '-' : base;
      fig.setAttribute('data-state', screen);
      screenBtns.forEach(function (b) { var on = b.dataset.ba === screen; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      personaBtns.forEach(function (b) { var on = b.dataset.persona === persona; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      cols.forEach(function (col) {
        var name = col.dataset.col;
        col.querySelectorAll('[data-ba-img]').forEach(function (i) { i.classList.toggle('is-on', i.dataset.baImg === prefix + name); });
      });
      fig.querySelectorAll('[data-ba-for]').forEach(function (el) { el.hidden = el.dataset.baFor !== key; });
      art.querySelectorAll('[data-persona-for]').forEach(function (el) { el.hidden = el.dataset.personaFor !== persona; });
    }

    screenBtns.forEach(function (b) { b.addEventListener('click', function () { screen = b.dataset.ba; render(); }); });
    personaBtns.forEach(function (b) { b.addEventListener('click', function () { persona = b.dataset.persona; render(); }); });
    if (eye) eye.addEventListener('click', function () {
      var show = eye.getAttribute('aria-pressed') !== 'true';
      eye.setAttribute('aria-pressed', show ? 'true' : 'false');
      var en = document.documentElement.lang === 'en';
      var lbl = show ? (en ? 'Hide annotations' : 'Masquer les annotations') : (en ? 'Show annotations' : 'Afficher les annotations');
      eye.removeAttribute('data-aria-label-fr'); eye.removeAttribute('data-aria-label-en'); eye.removeAttribute('data-title-fr'); eye.removeAttribute('data-title-en');
      eye.setAttribute('aria-label', lbl); eye.title = lbl;
      fig.classList.toggle('is-noannot', !show);
    });
    render();
  });
})();



/* ══ Mains des héros (MyTango, e-commerce, Venue) : animation GSAP au scroll ══
   RÉGLAGES : seules ces 7 lignes sont à toucher. */
var HANDS = {
  play: 'top 60%',       // démarre quand le HAUT du visuel atteint 60 % de l’écran (plus petit = plus tard)
  reverse: 'bottom 80%', // en remontant, rembobine quand le BAS du visuel repasse à 80 % de l’écran
  wrist: 12,             // rotation de la paume et des doigts autour du poignet, en degrés (0 = aucune)
  speed: 1,              // vitesse globale (2 = deux fois plus rapide, 0.5 = deux fois plus lent)
  drop: 45,              // le téléphone reste visible et descend de ce nombre de px en attente
  open: 150,             // au reverse, les mains s’ouvrent et descendent de ce nombre de px
  markers: false         // true = affiche les repères play/reverse sur la page pour régler
};

(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  var s = HANDS.speed;

  // Le poignet = le haut des traits du bras (éléments hors paume, tracés sans remplissage).
  function wrist(hand) {
    var minY = Infinity, xs = [];
    Array.prototype.forEach.call(hand.children, function (el) {
      if (el.classList.contains('palm')) return;
      var b = el.getBBox();
      if (b.y < minY) minY = b.y;
      xs.push(b.x + b.width / 2);
    });
    if (!xs.length) { var b = hand.getBBox(); return (b.x + b.width / 2) + ' ' + (b.y + b.height * 0.65); }
    return (xs.reduce(function (a, v) { return a + v; }, 0) / xs.length) + ' ' + minY;
  }
  function fingerOrigin(i, el) {
    return (el.style.getPropertyValue('--px') || '50%') + ' ' + (el.style.getPropertyValue('--py') || '100%');
  }
  // px écran → unités du viewBox SVG
  function px(svg, v) {
    var vb = svg.viewBox && svg.viewBox.baseVal, w = svg.getBoundingClientRect().width;
    return vb && vb.width && w ? v * vb.width / w : v;
  }

  document.querySelectorAll('.tango-hands').forEach(function (hero) {
    var svg = hero.querySelector('svg');
    if (!svg) return;
    var device = svg.querySelector('.hp-phone');
    var tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
    var parts = [];   // mains animées : on les ouvre / referme ensuite sans les faire disparaître
    var played = false;

    gsap.set(device, { y: HANDS.drop });

    ['hand-l', 'hand-r'].forEach(function (side, n) {
      var hand = svg.querySelector('.hand.' + side + ':not(.hp-thumb)');
      if (!hand) return;
      var thumb = svg.querySelector('.hand.' + side + '.hp-thumb');
      var palm = hand.querySelector('.palm');
      var thumbPalm = thumb && thumb.querySelector('.palm');
      var at = 0.45 + n * 0.4;
      var dir = side === 'hand-l' ? -1 : 1;
      var origin = wrist(hand);
      var group = thumb ? [hand, thumb] : hand;
      var palms = thumbPalm ? [palm, thumbPalm] : palm;
      var fingers = hand.querySelectorAll('.f');

      tl.from(group, { y: 90, autoAlpha: 0, duration: 1.2 }, at);
      tl.from(palms, { rotation: dir * HANDS.wrist, svgOrigin: origin, duration: 1.5, ease: 'power2.out' }, at);
      // les doigts (hors pouce) se referment depuis leur base
      tl.from(fingers, { rotation: dir * 26, transformOrigin: fingerOrigin, duration: 1.3, ease: 'expo.out', stagger: 0.05 }, at + 0.75);
      parts.push({ group: group, palms: palms, fingers: fingers, dir: dir, origin: origin });
    });

    // Aller-retour : les mains s’ouvrent et descendent, puis remontent se refermer sur le device
    var release = function () {
      parts.forEach(function (p) {
        gsap.to(p.group, { y: px(svg, HANDS.open), duration: 0.9 / s, ease: 'power2.inOut', overwrite: 'auto' });
        gsap.to(p.palms, { rotation: p.dir * HANDS.wrist, svgOrigin: p.origin, duration: 0.7 / s, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(p.fingers, { rotation: p.dir * 26, transformOrigin: fingerOrigin, duration: 0.6 / s, ease: 'power2.out', overwrite: 'auto' });
      });
    };
    var grab = function () {
      parts.forEach(function (p, n) {
        var at = 0.15 + n * 0.25;
        gsap.to(p.group, { y: 0, duration: 1.1 / s, delay: at / s, ease: 'power3.out', overwrite: 'auto' });
        gsap.to(p.palms, { rotation: 0, svgOrigin: p.origin, duration: 1.3 / s, delay: at / s, ease: 'power2.out', overwrite: 'auto' });
        gsap.to(p.fingers, { rotation: 0, transformOrigin: fingerOrigin, duration: 1.2 / s, delay: (at + 0.6) / s, ease: 'expo.out', stagger: 0.05, overwrite: 'auto' });
      });
    };
    var play = function () {
      gsap.to(device, { y: 0, duration: 1 / s, ease: 'power3.out', overwrite: true });
      if (!played) { played = true; tl.timeScale(s).play(); }
      else { tl.progress(1); grab(); }
    };
    var rewind = function () {
      if (!played) return;
      gsap.to(device, { y: HANDS.drop, duration: 0.8 / s, ease: 'power2.out', overwrite: true });
      tl.progress(1);
      release();
    };
    ScrollTrigger.create({ trigger: device, start: HANDS.play, markers: HANDS.markers, onEnter: play, onLeaveBack: rewind });
    ScrollTrigger.create({ trigger: device, start: HANDS.reverse, markers: HANDS.markers, onLeaveBack: rewind });
  });
})();
