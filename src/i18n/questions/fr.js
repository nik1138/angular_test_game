// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un composant dans Angular ?",
    "options": [
      "Un module qui ne stocke que des données de configuration",
      "Un fichier CSS rattaché à une route",
      "Une classe avec des métadonnées, un template et un comportement, qui définit un morceau d'interface utilisateur",
      "Une fonction qui retourne toujours un Observable"
    ],
    "correctIndex": 2,
    "explanation": "Un composant Angular est une directive dotée de son propre template et de ses propres styles, déclarée avec les métadonnées @Component. Il encapsule une partie réutilisable de l'interface utilisateur.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Quelle syntaxe de template affiche la valeur d'une propriété de composant sous forme de texte ?",
    "options": [
      "{{ value }}",
      "[[ value ]]",
      "#value",
      "<value></value>"
    ],
    "correctIndex": 0,
    "explanation": "L'interpolation utilise des accolades doubles pour évaluer une expression de template et insérer sa représentation textuelle dans le DOM.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Que fait la liaison de propriété, comme [disabled]=isDisabled ?",
    "options": [
      "Elle définit uniquement une valeur d'attribut HTML statique",
      "Elle crée une liaison bidirectionnelle de formulaire",
      "Elle enregistre un écouteur d'événement DOM",
      "Elle définit une propriété DOM à partir d'une expression de template"
    ],
    "correctIndex": 3,
    "explanation": "Les crochets lient une propriété DOM ou de directive à une expression de template. Angular met à jour la propriété cible lorsque la valeur de l'expression change.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une directive Angular ?",
    "options": [
      "Une classe qui ajoute un comportement ou des attributs à un élément",
      "Un fichier HTML autonome",
      "Un objet de configuration de route spécial",
      "Un service qui n'effectue que des appels HTTP"
    ],
    "correctIndex": 0,
    "explanation": "Une directive est une classe avec des métadonnées @Directive qui peut modifier l'apparence, le comportement ou la structure des éléments du DOM. Les composants sont des directives avec des templates.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "decorators"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Quelle affirmation sur les directives structurelles est vraie ?",
    "options": [
      "Elles ne modifient que les couleurs CSS",
      "Elles ne peuvent être appliquées qu'aux contrôles de formulaire",
      "Elles modifient la mise en page en ajoutant, supprimant ou répétant des éléments du DOM",
      "Elles créent toujours une nouvelle instance de service"
    ],
    "correctIndex": 2,
    "explanation": "Les directives structurelles façonnent le DOM en créant ou en détruisant des vues embarquées. Citons par exemple NgIf, NgForOf et NgSwitch.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Que fait généralement une directive d'attribut ?",
    "options": [
      "Elle modifie l'apparence ou le comportement d'un élément existant",
      "Elle déclare une route chargée paresseusement",
      "Elle crée un nouveau template de composant",
      "Elle convertit une Promise en signal"
    ],
    "correctIndex": 0,
    "explanation": "Les directives d'attribut sont appliquées comme des attributs ou des propriétés et modifient un élément existant. NgClass, NgStyle et les directives de surbrillance personnalisées en sont des exemples typiques.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Quand un pipe pur recalcule-t-il normalement sa valeur ?",
    "options": [
      "À chaque événement du navigateur, même avec la même entrée",
      "Uniquement lorsque sa valeur d'entrée change",
      "Uniquement pendant le démarrage de l'application",
      "Jamais après le premier rendu"
    ],
    "correctIndex": 1,
    "explanation": "Les pipes purs sont rappelés lorsque Angular détecte un changement de la valeur d'entrée. Ce comportement de mise en cache rend les transformations efficaces pendant la détection des changements.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "À quoi sert principalement un service dans Angular ?",
    "options": [
      "À définir des sélecteurs CSS pour un composant",
      "À afficher directement un template de route",
      "À remplacer le compilateur Angular",
      "À partager des données ou une logique qui ne sont pas liées à une seule vue"
    ],
    "correctIndex": 3,
    "explanation": "Les services contiennent une logique métier réutilisable, un accès aux données ou un état partagé. Ce sont des classes ordinaires qui peuvent être fournies par l'injection de dépendances.",
    "docUrl": "https://angular.dev/guide/services",
    "topics": [
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Comment l'injection de dépendances fournit-elle un service à un composant ?",
    "options": [
      "En copiant le code du service dans le template",
      "En important le service comme un module CSS",
      "En donnant au composant une instance provenant d'un injecteur, selon son jeton",
      "En transformant chaque service en variable globale"
    ],
    "correctIndex": 2,
    "explanation": "Les injecteurs Angular créent les dépendances et les fournissent à l'aide de jetons de fournisseur. Un composant reçoit l'instance correspondante via des paramètres du constructeur ou des appels à inject.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Que fournissent les métadonnées @Component ?",
    "options": [
      "Une configuration telle que le sélecteur, le template, les styles et la stratégie de détection des changements",
      "Uniquement la liste des imports du module",
      "L'implémentation de HttpClient",
      "La valeur de retour d'un garde de route"
    ],
    "correctIndex": 0,
    "explanation": "Le décorateur @Component marque une classe comme un composant et fournit les métadonnées dont Angular a besoin pour la créer et l'afficher. C'est un décorateur TypeScript appliqué à la classe.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un composant autonome (standalone) ?",
    "options": [
      "Un composant qui ne peut pas avoir d'entrées",
      "Un composant qui doit être déclaré dans deux NgModules",
      "Un composant qui ne peut être utilisé que dans les tests",
      "Un composant qui peut être utilisé sans être déclaré dans un NgModule"
    ],
    "correctIndex": 3,
    "explanation": "Les composants autonomes déclarent leurs propres dépendances dans un tableau imports. Ils peuvent être démarrés directement ou importés par d'autres composants autonomes et par des NgModules.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Quel est le rôle principal d'un NgModule ?",
    "options": [
      "Exécuter uniquement du code de rendu côté serveur",
      "Regrouper des déclarations, des imports, des fournisseurs et des exports comme unité de compilation",
      "Stocker un template par paramètre de route",
      "Remplacer les décorateurs TypeScript"
    ],
    "correctIndex": 1,
    "explanation": "Les NgModules organisent les déclarations liées entre elles et configurent les fournisseurs et les imports. Ils restent pris en charge, même si les API autonomes sont désormais courantes.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Quel hook de cycle de vie s'exécute une seule fois après qu'Angular a défini les propriétés d'entrée pour la première fois ?",
    "options": [
      "ngAfterViewInit",
      "ngOnDestroy",
      "ngOnInit",
      "ngDoCheck"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit s'exécute après que la première vérification a défini les entrées disponibles. C'est l'endroit habituel pour la logique d'initialisation qui dépend des entrées.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Comment un composant parent écoute-t-il un événement de sortie d'un composant enfant ?",
    "options": [
      "En liant une méthode du parent entre parenthèses, par exemple (saved)=onSaved($event)",
      "En déclarant un champ du parent avec @ViewChild",
      "En définissant une classe CSS sur l'hôte de l'enfant",
      "En ajoutant le sélecteur de l'enfant aux fournisseurs du NgModule"
    ],
    "correctIndex": 0,
    "explanation": "Les sorties (outputs) émettent des valeurs que les parents reçoivent via des liaisons d'événement entre parenthèses. La valeur émise est disponible sous la forme de $event dans l'expression du template parent.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "templates"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Que fait ng-content dans un template de composant ?",
    "options": [
      "Crée une nouvelle requête HTTP",
      "Projette le contenu fourni par le parent dans un emplacement du template",
      "Exécute un pipe une seule fois",
      "Définit un outlet de route"
    ],
    "correctIndex": 1,
    "explanation": "La projection de contenu permet à un composant d'accepter du balisage de son parent et de le placer à un emplacement ng-content. Cela permet de créer des composants conteneurs qui entourent un contenu arbitraire.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Que récupère une requête ViewChild ?",
    "options": [
      "Un objet de configuration de route",
      "Un fournisseur global de NgModule",
      "Uniquement des nœuds texte situés hors de la vue du composant",
      "Un élément, une directive ou un composant correspondant dans la vue"
    ],
    "correctIndex": 3,
    "explanation": "ViewChild interroge la vue du composant pour trouver une référence de template, une directive ou un composant enfant. La version basée sur les signaux, viewChild, retourne une fonction qui lit le résultat courant.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Que fait couramment @HostBinding ?",
    "options": [
      "Il lie une propriété de classe à une propriété, une classe, un style ou un attribut de l'élément hôte",
      "Il crée une nouvelle déclaration de NgModule",
      "Il écrase le href de base du routeur",
      "Il rend un pipe impur"
    ],
    "correctIndex": 0,
    "explanation": "HostBinding relie l'état du composant ou de la directive à l'élément hôte. Il peut mettre à jour les classes, les styles, les attributs ou les propriétés DOM de l'hôte.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "decorators"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Que vérifie la stratégie de détection des changements par défaut ?",
    "options": [
      "Les composants depuis la racine lorsque la détection des changements est déclenchée",
      "Uniquement les templates basés sur les signaux",
      "Uniquement les composants avec des animations",
      "Rien tant que markForCheck n'est pas appelé"
    ],
    "correctIndex": 0,
    "explanation": "Avec la stratégie par défaut, Angular vérifie l'arborescence des composants depuis la racine lorsqu'un événement, un rappel asynchrone ou un déclenchement explicite lance la détection des changements. OnPush restreint les composants vérifiés.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Quel rôle joue Zone.js dans une application Angular classique ?",
    "options": [
      "Il compile les templates en bundles JavaScript",
      "Il intercepte (patche) les API asynchrones pour qu'Angular soit notifié et lance la détection des changements",
      "Il remplace le routeur par des signaux",
      "Il stocke les styles des composants dans le stockage local"
    ],
    "correctIndex": 1,
    "explanation": "Zone.js suit le travail asynchrone comme les temporisations et les promesses. Angular utilise cette notification pour planifier la détection des changements une fois les tâches pertinentes terminées.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Que retourne signal(initialValue) ?",
    "options": [
      "Une Promise qui se résout une seule fois",
      "Un jeton de fournisseur de NgModule",
      "Un wrapper de valeur réactive lu en l'appelant comme une fonction",
      "Une fonction de garde de route"
    ],
    "correctIndex": 2,
    "explanation": "Un signal contient une valeur et suit l'endroit où elle est lue. Les consommateurs appellent le signal comme une fonction pour lire la valeur courante et devenir des dépendants réactifs.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Que crée computed() ?",
    "options": [
      "Un signal dérivé dont la valeur est mise en cache jusqu'à ce que les dépendances changent",
      "Un fournisseur de service limité à un composant",
      "Une variable de référence de template",
      "Un pipe toujours impur"
    ],
    "correctIndex": 1,
    "explanation": "computed crée un signal en lecture seule à partir d'autres valeurs réactives. Il recalcule paresseusement lorsque les dépendances changent et met le résultat en cache entre les lectures.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Quel est l'objectif de effect() ?",
    "options": [
      "Définir un template de composant",
      "Enregistrer un garde de route",
      "Créer un validateur de formulaire",
      "Exécuter des effets de bord lorsque les signaux lus à l'intérieur changent"
    ],
    "correctIndex": 3,
    "explanation": "Un effect suit les lectures de signaux et se réexécute lorsque ces signaux changent. Il est prévu pour les effets de bord de synchronisation, et non pour dériver un nouvel état.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un Observable ?",
    "options": [
      "Un flux paresseux qui peut fournir zéro valeur ou plus au fil du temps",
      "Un utilitaire CSS pour les mises en page adaptatives",
      "Un tableau synchrone qui ne change jamais",
      "Un décorateur qui ne fonctionne que sur les services"
    ],
    "correctIndex": 0,
    "explanation": "Un Observable représente un flux de valeurs et ne commence à les produire que lorsqu'on s'y abonne. RxJS fournit de nombreux opérateurs pour composer et transformer de tels flux.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Que sont les opérateurs RxJS tels que map et filter ?",
    "options": [
      "Des hooks de cycle de vie pour les composants de route",
      "Des sélecteurs CSS utilisés par les styles des composants",
      "Des fonctions pures qui transforment les flux d'observables",
      "Des décorateurs qui enregistrent des fournisseurs"
    ],
    "correctIndex": 2,
    "explanation": "Les opérateurs sont des fonctions composables pour les pipelines d'observables. Ils retournent de nouveaux observables au lieu de modifier le flux source.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un Subject dans RxJS ?",
    "options": [
      "Une interface du cycle de vie d'un composant",
      "Un observable et un observateur qui diffuse les valeurs aux abonnés",
      "Un validateur de contrôle de formulaire spécial",
      "Un moteur de correspondance de chemins de route statique"
    ],
    "correctIndex": 1,
    "explanation": "Un Subject peut recevoir des valeurs via next et les envoyer à tous les abonnés actuels. Les valeurs émises avant l'arrivée d'un abonné ne sont pas rejouées par un Subject simple.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Quelle approche de formulaires Angular construit les contrôles comme un modèle d'objet en TypeScript ?",
    "options": [
      "Les formulaires pilotés par template avec ngModel uniquement",
      "Les formulaires en CSS pur",
      "Les formulaires basés sur les paramètres de route",
      "Les formulaires réactifs avec FormControl et FormGroup"
    ],
    "correctIndex": 3,
    "explanation": "Les formulaires réactifs définissent dans le code des objets FormControl, FormGroup et FormArray. Le template lie ces objets et reflète leur valeur et leur validité.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Sur quoi reposent principalement les formulaires pilotés par template ?",
    "options": [
      "Uniquement sur FormBuilder",
      "Sur des directives Angular telles que ngModel dans le template",
      "Sur des Subjects RxJS pour chaque contrôle",
      "Uniquement sur des modules chargés paresseusement"
    ],
    "correctIndex": 1,
    "explanation": "Les formulaires pilotés par template créent les contrôles à partir de directives dans le template. ngModel, les attributs name et FormsModule prennent en charge la liaison bidirectionnelle et la validation.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Que représente un FormGroup ?",
    "options": [
      "Un groupe de contrôles liés avec une valeur et une validité agrégées",
      "Un groupe de classes CSS",
      "Un groupe de gardes de route",
      "Un groupe de NgModules"
    ],
    "correctIndex": 0,
    "explanation": "FormGroup suit un ensemble de contrôles enfants nommés. Sa valeur et sa validité sont dérivées des contrôles qu'il contient.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Que fait Validators.required sur un contrôle ?",
    "options": [
      "Il rend le contrôle en lecture seule",
      "Il marque le contrôle invalide lorsque sa valeur est vide",
      "Il soumet automatiquement le formulaire",
      "Il convertit la valeur en nombre"
    ],
    "correctIndex": 1,
    "explanation": "Validators.required vérifie qu'une valeur non vide est présente et retourne une erreur de validation lorsque la valeur est manquante. Il fonctionne avec les formulaires réactifs comme avec les formulaires pilotés par template.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "forms"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Que fait RouterOutlet dans un template ?",
    "options": [
      "Il crée une nouvelle instance HttpClient",
      "Il enregistre un pipe global",
      "Il affiche le composant correspondant à la route courante",
      "Il projette un contenu parent arbitraire"
    ],
    "correctIndex": 2,
    "explanation": "RouterOutlet est une directive qui marque l'endroit où le routeur doit afficher le composant de la route activée. Les outlets imbriqués prennent en charge des mises en page de routes plus complexes.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Que peut retourner un garde fonctionnel CanActivate pour bloquer ou rediriger la navigation ?",
    "options": [
      "false ou un UrlTree",
      "Uniquement un ComponentType",
      "Uniquement un sélecteur (chaîne)",
      "Une Promise d'un FormGroup"
    ],
    "correctIndex": 0,
    "explanation": "Un CanActivateFn peut retourner true, false, un UrlTree, ou un observable ou une promesse de l'une de ces valeurs. False annule la navigation et un UrlTree lance une redirection.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Que fournit une route avec loadComponent ?",
    "options": [
      "Un composant utilisé uniquement pendant les tests",
      "Un composant affiché sur chaque route par défaut",
      "Un composant qui ne peut pas importer d'autres composants",
      "Le chargement paresseux d'un composant autonome lorsque cette route est activée"
    ],
    "correctIndex": 3,
    "explanation": "loadComponent pointe vers un import dynamique qui se résout en un composant autonome. Le code n'est chargé que lorsque la route doit être activée.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing",
      "standalone"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un intercepteur HTTP ?",
    "options": [
      "Un garde de route qui vérifie les URL HTTP",
      "Un gestionnaire qui peut inspecter ou transformer les requêtes et les réponses",
      "Un pipe qui formate les dates HTTP",
      "Un décorateur pour les contrôles de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "Les intercepteurs se situent dans le pipeline de requêtes de HttpClient. Ils peuvent ajouter des en-têtes, gérer les erreurs, journaliser les requêtes ou transformer le trafic avant de le transmettre.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Que retourne généralement HttpClient.get ?",
    "options": [
      "Un élément DOM de manière synchrone",
      "Une instance FormGroup",
      "Un Observable du corps de la réponse par défaut",
      "Un nom de classe CSS"
    ],
    "correctIndex": 2,
    "explanation": "Les méthodes de HttpClient retournent des Observables froids qui émettent la requête lors de l'abonnement. Par défaut, la valeur émise est le corps de la réponse analysé.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Que fait couramment ng generate component ?",
    "options": [
      "Il crée les fichiers du composant et câble la déclaration ou l'usage autonome",
      "Il supprime uniquement le cache du compilateur Angular",
      "Il crée un nouveau workspace Angular sans fichiers",
      "Il exécute uniquement les tests de production"
    ],
    "correctIndex": 0,
    "explanation": "Le schéma de l'Angular CLI crée les fichiers source, de template, de style et de test du composant. Il met aussi à jour les déclarations ou suit la configuration autonome choisie pour le projet.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "components"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "À quoi sert TestBed ?",
    "options": [
      "À publier un bundle de production",
      "À configurer un module de test Angular et à créer des fixtures de test",
      "À générer des gardes de route",
      "À afficher uniquement du HTML côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "TestBed fournit un module de test dynamique pour les tests unitaires. Il configure les imports et les fournisseurs, puis crée des fixtures de composants pour la détection et les requêtes.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Dans la gestion d'état de style Redux, quel est le rôle d'un reducer ?",
    "options": [
      "Il effectue directement des requêtes HTTP",
      "Il déclare les templates de composants",
      "Il affiche les outlets de route",
      "Il retourne un nouvel état à partir de l'état courant et d'une action"
    ],
    "correctIndex": 3,
    "explanation": "Un reducer est une fonction pure qui associe l'état et l'action à l'état suivant. Les transitions d'état deviennent ainsi prévisibles et testables.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Que fournit NgRx Store ?",
    "options": [
      "Un préprocesseur CSS pour les styles des composants",
      "Une CLI pour générer uniquement du HTML",
      "Une implémentation du pattern Redux avec actions, reducers et sélecteurs",
      "Un remplacement des décorateurs TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "NgRx Store gère l'état de l'application via des actions dispatchées et des reducers purs. Les sélecteurs fournissent des vues dérivées et mémorisées de cet état.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Que relie un déclencheur d'animation Angular ?",
    "options": [
      "Une animation nommée à des états ou à des événements de transition sur un élément",
      "Un service à un outlet de routeur",
      "Un contrôle de formulaire à un validateur",
      "Un pipe à un intercepteur HTTP"
    ],
    "correctIndex": 0,
    "explanation": "Un déclencheur d'animation est référencé depuis un template et définit les transitions entre des états nommés ou des événements génériques. Il contrôle la manière dont un élément s'anime lorsque l'état change.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Que fait le rendu côté serveur pour une application Angular ?",
    "options": [
      "Il supprime le besoin de composants",
      "Il génère tout le JavaScript client uniquement au moment du build",
      "Il exécute toute la logique uniquement dans le navigateur",
      "Il génère le HTML initial sur le serveur avant son arrivée dans le navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Le rendu côté serveur produit le HTML initial de la page demandée sur le serveur. Cela peut améliorer le premier affichage et aider les robots d'indexation à voir le contenu avant l'exécution du JavaScript client.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Pourquoi le @for intégré utilise-t-il une expression track ?",
    "options": [
      "Pour styliser automatiquement chaque élément",
      "Pour trier les éléments par ordre alphabétique",
      "Pour identifier les éléments afin qu'Angular puisse réutiliser efficacement les nœuds du DOM",
      "Pour convertir chaque élément en chaîne"
    ],
    "correctIndex": 2,
    "explanation": "L'expression track donne à chaque vue répétée une identité stable. Angular utilise cette identité pour associer les éléments entre les mises à jour et minimiser les modifications du DOM.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Qu'est-ce que Angular DevTools peut aider à inspecter ?",
    "options": [
      "Uniquement les versions des paquets npm",
      "Uniquement le contenu de angular.json",
      "Uniquement les fichiers CSS sur le disque",
      "L'arborescence des composants, les entrées, l'état et l'activité de détection des changements"
    ],
    "correctIndex": 3,
    "explanation": "Angular DevTools affiche l'arborescence en direct des composants et permet d'inspecter l'état des directives et des composants. Son profileur peut aider à identifier un travail excessif de détection des changements.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "change-detection"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Un composant autonome peut-il importer un NgModule ?",
    "options": [
      "Oui, il peut lister des NgModules dans son tableau imports",
      "Non, les composants autonomes n'importent que des pipes",
      "Non, seuls les NgModules peuvent importer des composants",
      "Oui, mais uniquement pendant le rendu côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Les composants autonomes peuvent importer d'autres composants autonomes, des directives, des pipes et des NgModules. Cela facilite la migration progressive depuis des applications basées sur les NgModules.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "modules"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Que fait l'encapsulation de vue émulée par défaut ?",
    "options": [
      "Elle applique globalement chaque style de composant",
      "Elle limite les styles du composant principalement à sa propre vue",
      "Elle désactive tout le CSS dans les templates",
      "Elle exige que le Shadow DOM soit activé dans chaque navigateur"
    ],
    "correctIndex": 1,
    "explanation": "L'encapsulation émulée réécrit les styles et ajoute des attributs afin que le CSS du composant soit limité à sa propre vue. Elle n'exige pas la prise en charge native du Shadow DOM.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "En quoi se développe la micro-syntaxe *ngIf en coulisses ?",
    "options": [
      "En un simple basculement de classe CSS",
      "En un HostListener sur l'élément parent",
      "En un ng-template auquel la directive structurelle est appliquée",
      "En un pipe qui retourne un booléen"
    ],
    "correctIndex": 2,
    "explanation": "Angular convertit la micro-syntaxe des directives structurelles en un ng-template embarqué. La directive contrôle si et comment ce template est instancié.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Que signifie providedIn: root pour un service ?",
    "options": [
      "Le service est disponible depuis l'injecteur racine et peut être éliminé par tree-shaking",
      "Le service est recréé pour chaque expression de template",
      "Le service ne peut être utilisé que dans AppComponent",
      "Le service doit être déclaré dans chaque tableau exports de NgModule"
    ],
    "correctIndex": 0,
    "explanation": "providedIn root enregistre le service auprès de l'injecteur racine de l'application. Si le service n'est jamais injecté, le compilateur peut éliminer son fournisseur par tree-shaking.",
    "docUrl": "https://angular.dev/guide/services",
    "topics": [
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Que fait le pipe async avec un Observable dans un template ?",
    "options": [
      "Il le convertit en classe CSS",
      "Il appelle next avec la dernière valeur du template",
      "Il le transforme en garde de route",
      "Il s'abonne, retourne la dernière valeur et se désabonne à la destruction"
    ],
    "correctIndex": 3,
    "explanation": "Le pipe async gère le cycle de vie de l'abonnement pour les Observables et les Promises. Il affiche la dernière valeur émise et nettoie tout lorsque la vue est détruite.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Que déclare la fonction input() basée sur les signaux ?",
    "options": [
      "Une valeur d'entrée réactive sur un composant ou une directive",
      "Un fournisseur de service global",
      "Un nouvel outlet de route",
      "Une propriété CSS personnalisée"
    ],
    "correctIndex": 1,
    "explanation": "input crée une entrée basée sur les signaux que les parents lient depuis les templates. input.required marque une valeur que le parent doit fournir.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "signals"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Comment ngOnInit interagit-il avec une entrée signal ?",
    "options": [
      "Il remplace l'entrée par une variable locale",
      "Il convertit automatiquement l'entrée en Observable",
      "Il s'exécute une fois après la définition des premières valeurs d'entrée et peut lire le signal",
      "Il interdit la lecture des entrées avant l'initialisation de la vue"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit s'exécute une fois pendant l'initialisation, après la disponibilité des premières liaisons d'entrée. Une entrée signal peut y être lue, et les mises à jour ultérieures sont suivies de manière réactive.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "signals"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Que définit la propriété selector dans les métadonnées @Component ?",
    "options": [
      "Un sélecteur CSS qui correspond à l'élément du composant dans un template",
      "Le nom du fichier TypeScript du composant",
      "Le chemin de base de toutes les requêtes HTTP",
      "L'ordre des hooks de cycle de vie"
    ],
    "correctIndex": 0,
    "explanation": "Le sélecteur indique à Angular quel élément d'un template parent doit instancier le composant. Il utilise la syntaxe normale des sélecteurs CSS, sous forme d'élément, d'attribut ou de classe.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Que rend ce template lorsque show est false ?\n\n```\n@if (show) {\n  <p>Visible</p>\n} @else {\n  <p>Hidden</p>\n}\n```",
    "options": [
      "Visible",
      "Rien",
      "Hidden",
      "Une erreur de compilation car @else exige une condition"
    ],
    "correctIndex": 2,
    "explanation": "La condition @if est fausse, donc le bloc @else est rendu. Le @else intégré ne prend pas d'autre condition.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Que rend ce template lorsque items est un tableau vide ?\n\n```\n@for (item of items; track item) {\n  <li>{{ item }}</li>\n} @empty {\n  <li>None</li>\n}\n```",
    "options": [
      "Aucun élément de liste",
      "Un élément de liste avec le texte None",
      "Un élément de liste avec le texte undefined",
      "Une erreur d'exécution car track ne peut pas être vide"
    ],
    "correctIndex": 1,
    "explanation": "Le bloc @empty est rendu lorsque la collection ne contient aucun élément. L'expression track reste valide pour une collection vide.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après l'exécution de ce code ?\n\n```\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nconsole.log(doubled());\n```",
    "options": [
      "4",
      "6",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "count vaut 3 avant la lecture de doubled. Le signal computed lit la valeur courante et retourne 6.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Quelles valeurs ce effect peut-il journaliser après le passage de name à Grace ?\n\n```\nconst name = signal('Ada');\neffect(() => console.log(name()));\nname.set('Grace');\n```",
    "options": [
      "Uniquement Grace",
      "Uniquement Ada",
      "Ada puis Grace",
      "Aucune sortie car les effects sont synchrones"
    ],
    "correctIndex": 2,
    "explanation": "Les effects s'exécutent au moins une fois, puis à nouveau lorsque les signaux suivis changent. L'effect journalise la valeur initiale Ada, puis la valeur mise à jour Grace.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Que rend ce template dans la locale en-US par défaut ?\n\n```\n{{ '2026-01-02T12:00:00Z' | date : 'yyyy-MM-dd' : 'UTC' }}\n```",
    "options": [
      "2026-01-02",
      "Jan 2, 2026",
      "01/02/2026",
      "2026-01-02T12:00:00Z"
    ],
    "correctIndex": 0,
    "explanation": "Le format personnalisé demande à DatePipe une année sur quatre chiffres, un mois sur deux chiffres et un jour sur deux chiffres. Le fuseau horaire UTC évite tout décalage lié au fuseau horaire local.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Que rend ce template dans la locale en-US par défaut ?\n\n```\n{{ 1234.5 | currency : 'USD' }}\n```",
    "options": [
      "1234.5 USD",
      "$1,234.5",
      "$1,234.50",
      "USD 1,234.50"
    ],
    "correctIndex": 2,
    "explanation": "CurrencyPipe utilise le format monétaire par défaut pour USD en en-US. Ce format inclut le symbole du dollar, les séparateurs de groupes et deux chiffres décimaux.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Que doit fournir le parent pour ce composant ?\n\n```\n@Component({ selector: 'app-child', standalone: true, template: '<p>{{ label() }}</p>' })\nexport class ChildComponent {\n  label = input.required<string>();\n}\n```",
    "options": [
      "Un fournisseur de service requis nommé label",
      "Une liaison d'entrée [label] requise",
      "Une liaison de sortie (label) requise",
      "Une classe CSS nommée label"
    ],
    "correctIndex": 1,
    "explanation": "input.required déclare un signal d'entrée obligatoire. Le parent doit lier une valeur avec [label], sinon Angular signale une erreur d'entrée requise.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "signals",
      "components"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Quelle liaison de template parent reçoit la valeur émise ?\n\n```\n@Component({ selector: 'app-child', standalone: true, template: '' })\nexport class ChildComponent {\n  saved = output<string>();\n  save() { this.saved.emit('ok'); }\n}\n```",
    "options": [
      "[saved]=onSaved($event)",
      "(saved)=onSaved($event)",
      "#saved=onSaved($event)",
      "*saved=onSaved($event)"
    ],
    "correctIndex": 1,
    "explanation": "On écoute les sorties avec des parenthèses dans le template parent. La chaîne émise est transmise au gestionnaire parent sous la forme de $event.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu lorsque isActive est true ?\n\n```\n<div [class.active]='isActive'>Panel</div>\n```",
    "options": [
      "<div class='active'>Panel</div>",
      "<div active>Panel</div>",
      "<div class='isActive'>Panel</div>",
      "<div>No panel</div>"
    ],
    "correctIndex": 0,
    "explanation": "La liaison de classe ajoute la classe active lorsque l'expression est truthy. Le div et son texte d'origine restent dans le DOM.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Quel style le paragraphe a-t-il lorsque color vaut red ?\n\n```\n<p [style.color]='color'>Hi</p>\n```",
    "options": [
      "color: blue",
      "color: red",
      "background: red",
      "Aucune liaison de style n'est appliquée"
    ],
    "correctIndex": 1,
    "explanation": "La liaison de style définit la propriété CSS de couleur à partir de la valeur de l'expression. Avec color égal à red, le texte du paragraphe est rouge.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Quel est le texte du bouton après un clic lorsque count commence à 0 ?\n\n```\n<button (click)='count = count + 1'>{{ count }}</button>\n```",
    "options": [
      "0",
      "Le code source de l'expression count = count + 1",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "La liaison d'événement exécute l'affectation au clic. L'interpolation affiche ensuite la valeur mise à jour de count, soit 1.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Que rend ce template répété pour items égal à a et b ?\n\n```\n@for (item of items; track $index) {\n  <span>{{ item }}</span>\n}\n```",
    "options": [
      "Un span contenant a,b",
      "Deux spans contenant a et b",
      "Un span contenant b uniquement",
      "Aucune sortie car track a besoin d'un objet"
    ],
    "correctIndex": 1,
    "explanation": "Le bloc @for crée une vue embarquée par élément. La valeur $index est une expression track valide, donc les deux chaînes créent des spans séparés.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Quelles classes sont appliquées au paragraphe ?\n\n```\n<p [ngClass]='{ warm: true, cool: false }'>Hi</p>\n```",
    "options": [
      "warm",
      "cool",
      "warm et cool",
      "Aucune classe"
    ],
    "correctIndex": 0,
    "explanation": "NgClass ajoute les clés dont les valeurs sont truthy et omet celles dont les valeurs sont falsy. Seule warm est appliquée.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Que fait cette directive appliquée à un élément ?\n\n```\n@Directive({ selector: '[appHighlight]', standalone: true, host: { '[style.background]': 'background' } })\nexport class HighlightDirective {\n  background = 'yellow';\n}\n```",
    "options": [
      "Elle ajoute un fond jaune à l'élément hôte",
      "Elle crée un div enfant jaune",
      "Elle change le nom de balise de l'hôte en yellow",
      "Elle ajoute un pipe background au template"
    ],
    "correctIndex": 0,
    "explanation": "Les métadonnées host lient la propriété background au style de l'hôte. Le champ de la directive est initialisé à yellow, donc le fond de l'hôte devient jaune.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "decorators"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Que rend ce composant ?\n\n```\n@Injectable({ providedIn: 'root' })\nexport class CounterService { value = 0; }\n@Component({ selector: 'app-demo', standalone: true, template: '{{ counter.value }}' })\nexport class DemoComponent {\n  constructor(public counter: CounterService) {}\n}\n```",
    "options": [
      "undefined",
      "0",
      "Une erreur de service car CounterService n'a pas de tableau providers",
      "Le code source de la classe du service"
    ],
    "correctIndex": 1,
    "explanation": "providedIn root rend CounterService injectable sans tableau providers du composant. Le template lit le champ public value du service, qui commence à 0.",
    "docUrl": "https://angular.dev/guide/services",
    "topics": [
      "services",
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé lorsque ce composant s'initialise si DataService.load retourne data ?\n\n```\nexport class DemoComponent implements OnInit {\n  private service = inject(DataService);\n  ngOnInit() { console.log(this.service.load()); }\n}\n```",
    "options": [
      "undefined",
      "DataService",
      "data",
      "Rien car inject ne peut pas être utilisé dans les champs"
    ],
    "correctIndex": 2,
    "explanation": "inject peut être appelé dans un contexte d'injection tel que l'initialisation d'un champ dans un composant. ngOnInit journalise alors la chaîne retournée par load.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Quand init est-il journalisé dans ce composant ?\n\n```\nexport class DemoComponent implements OnInit {\n  ngOnInit() { console.log('init'); }\n}\n```",
    "options": [
      "Avant la construction de la classe du composant",
      "Uniquement lorsque le composant est détruit",
      "Après la définition des premières liaisons d'entrée et avant l'initialisation de la vue",
      "Après chaque cycle de détection des changements"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit s'exécute une fois après que la première vérification a défini les entrées. Il se termine avant ngAfterViewInit.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Quel est l'effet principal de cette méthode du cycle de vie ?\n\n```\nexport class DemoComponent implements OnDestroy {\n  private sub = interval(1000).subscribe(() => console.log('tick'));\n  ngOnDestroy() { this.sub.unsubscribe(); }\n}\n```",
    "options": [
      "Elle commence à journaliser uniquement après la destruction",
      "Elle arrête l'abonnement à l'intervalle lorsque le composant est détruit",
      "Elle crée un nouvel abonnement à chaque destruction",
      "Elle empêche la création du composant"
    ],
    "correctIndex": 1,
    "explanation": "ngOnDestroy est appelé lorsque Angular supprime le composant. Le désabonnement à cet endroit empêche l'intervalle de continuer à utiliser les ressources du composant.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "rxjs"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé dans ngAfterViewInit ?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '<input #box>' })\nexport class DemoComponent {\n  box = viewChild<ElementRef<HTMLInputElement>>('box');\n  ngAfterViewInit() { console.log(this.box()?.nativeElement.tagName); }\n}\n```",
    "options": [
      "undefined",
      "INPUT",
      "box",
      "Une erreur de compilation car viewChild a besoin d'un jeton de service"
    ],
    "correctIndex": 1,
    "explanation": "La variable de référence de template box correspond à l'élément input. La requête de vue basée sur les signaux retourne son ElementRef après l'initialisation de la vue, donc tagName vaut INPUT.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Quel contenu est projeté dans ce composant carte ?\n\n```\n@Component({ selector: 'app-card', standalone: true, template: '<section><ng-content></ng-content></section>' })\nexport class CardComponent {}\nUsage:\n<app-card><b>Hi</b></app-card>\n```",
    "options": [
      "<section><app-card><b>Hi</b></app-card></section>",
      "<section>Hi</section> avec l'élément gras supprimé",
      "<section><b>Hi</b></section>",
      "Aucune sortie car ng-content a besoin d'un sélecteur"
    ],
    "correctIndex": 2,
    "explanation": "L'élément b fourni par le parent est projeté à l'emplacement ng-content. Le conteneur section reste partie intégrante du template du composant carte.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Quels attributs d'hôte sont produits lorsque loading est true ?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '', host: { '[attr.aria-busy]': 'loading', class: 'panel' } })\nexport class DemoComponent {\n  loading = true;\n}\n```",
    "options": [
      "class='panel' et aria-busy='true'",
      "class='loading' uniquement",
      "aria-busy='loading' uniquement",
      "Aucun attribut d'hôte n'est ajouté"
    ],
    "correctIndex": 0,
    "explanation": "Les métadonnées statiques de l'hôte ajoutent la classe panel. La liaison d'attribut convertit le booléen true en chaîne true pour aria-busy.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "decorators",
      "components"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Quelle affirmation est vraie pour ce composant ?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '<p>Hi</p>' })\nexport class DemoComponent {}\n```",
    "options": [
      "Il doit être déclaré dans un NgModule avant utilisation",
      "Il ne peut pas être importé par un autre composant autonome",
      "Il peut être utilisé sans déclaration dans un NgModule",
      "Il exige un tableau imports contenant lui-même"
    ],
    "correctIndex": 2,
    "explanation": "standalone true signifie que DemoComponent gère sa propre portée de compilation. Il peut être importé directement par d'autres composants autonomes ou démarré comme racine d'application.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Que fournit exports dans ce module ?\n\n```\n@NgModule({ declarations: [DemoComponent], imports: [CommonModule], exports: [DemoComponent] })\nexport class DemoModule {}\n```",
    "options": [
      "Il rend DemoComponent utilisable par les modules qui importent DemoModule",
      "Il rend CommonModule caché pour DemoModule",
      "Il empêche la compilation de DemoComponent",
      "Il transforme DemoComponent en service"
    ],
    "correctIndex": 0,
    "explanation": "Les exports d'un NgModule listent les déclarations que les modules importateurs peuvent utiliser dans leurs templates. DemoComponent reste déclaré par DemoModule.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Qu'est-ce que ce pipe journalise ?\n\n```\n@Pipe({ name: 'shout', standalone: true })\nexport class ShoutPipe implements PipeTransform {\n  transform(value: string) { return value.toUpperCase(); }\n}\nconsole.log(new ShoutPipe().transform('hi'));\n```",
    "options": [
      "hi",
      "Hi",
      "HI",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "La méthode transform convertit la chaîne d'entrée en majuscules. Son appel direct avec hi retourne HI.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "decorators"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Que rend le pipe async une fois que value$ émet Ready ?\n\n```\nvalue$ = of('Ready');\nTemplate:\n{{ value$ | async }}\n```",
    "options": [
      "[object Object]",
      "Ready",
      "undefined",
      "Rien tant que le composant n'est pas détruit"
    ],
    "correctIndex": 1,
    "explanation": "Le pipe async s'abonne à value$ et rend la dernière valeur émise. Lorsque of émet Ready, le texte Ready apparaît.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Que rend ce template pour un contrôle email requis non touché ?\n\n```\nform = new FormGroup({ email: new FormControl('', [Validators.required]) });\nTemplate:\n{{ form.get('email')?.valid }}\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "required"
    ],
    "correctIndex": 1,
    "explanation": "Une valeur vide échoue à Validators.required, donc le contrôle email est invalide. Sa propriété valid vaut false.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "reactive-forms",
      "validators",
      "forms"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché dans le paragraphe après la saisie de a@b.com par l'utilisateur ?\n\n```\n<input name='email' [(ngModel)]='email' required>\n<p>{{ email }}</p>\n```",
    "options": [
      "Une chaîne vide",
      "Le texte littéral ngModel",
      "a@b.com",
      "required"
    ],
    "correctIndex": 2,
    "explanation": "La liaison bidirectionnelle ngModel met à jour le champ du composant lorsque l'entrée change. L'interpolation affiche ensuite la valeur courante de l'email.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "data-binding"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Quelle classe est appliquée lorsque l'URL courante est /orders ?\n\n```\n<a routerLink='/orders' routerLinkActive='active'>Orders</a>\n```",
    "options": [
      "active",
      "routerLink",
      "orders",
      "Aucune classe"
    ],
    "correctIndex": 0,
    "explanation": "RouterLinkActive ajoute sa classe configurée lorsque la route liée est active. Comme l'URL est /orders, la classe active est appliquée.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Que se passe-t-il lorsque isLoggedIn retourne false ?\n\n```\nexport const canOpen: CanActivateFn = () => inject(AuthService).isLoggedIn();\n```",
    "options": [
      "La navigation est annulée",
      "Le garde retourne automatiquement un UrlTree",
      "Le composant de route est rendu avec un accès limité",
      "AuthService n'est jamais instancié"
    ],
    "correctIndex": 0,
    "explanation": "Un CanActivateFn qui retourne false annule la navigation courante. Le garde injecte AuthService pour décider du résultat.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "dependency-injection"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Quand le code de AdminComponent est-il chargé depuis cette route ?\n\n```\n{ path: 'admin', loadComponent: () => import('./admin.component').then(m => m.AdminComponent) }\n```",
    "options": [
      "Uniquement pendant les tests unitaires",
      "Au démarrage de l'application dans tous les cas",
      "Lorsque la route admin est activée",
      "Uniquement après la destruction de l'application"
    ],
    "correctIndex": 2,
    "explanation": "loadComponent utilise un import dynamique que le routeur appelle lorsque la route correspond. Cela garde AdminComponent hors du bundle initial lorsque le chargement paresseux s'applique.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing",
      "standalone"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé si l'API retourne un tableau de trois éléments ?\n\n```\nthis.http.get<string[]>('/api/items').subscribe(items => console.log(items.length));\n```",
    "options": [
      "0",
      "1",
      "3",
      "La chaîne d'URL"
    ],
    "correctIndex": 2,
    "explanation": "HttpClient émet le corps de la réponse analysé. Pour un tableau de trois éléments, items.length vaut 3 et ce nombre est journalisé.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Que transmet cet intercepteur fonctionnel au gestionnaire suivant ?\n\n```\nexport const interceptor: HttpInterceptorFn = (req, next) => {\n  return next(req.clone({ setHeaders: { 'X-Test': '1' } }));\n};\n```",
    "options": [
      "La requête d'origine sans modification",
      "Une requête clonée avec un en-tête X-Test",
      "Une chaîne de corps de réponse",
      "Une nouvelle instance HttpClient"
    ],
    "correctIndex": 1,
    "explanation": "HttpRequest est immuable, donc clone crée une requête modifiée. setHeaders ajoute X-Test avec la valeur 1 avant que next ne traite la requête.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Qu'observe-t-on lorsque update s'exécute depuis un simple setTimeout sans markForCheck ?\n\n```\n@Component({ standalone: true, template: '{{ value }}', changeDetection: ChangeDetectionStrategy.OnPush })\nexport class DemoComponent {\n  value = 'A';\n  update() { this.value = 'B'; }\n}\n```",
    "options": [
      "La vue affiche toujours immédiatement B sans aucune vérification",
      "La vue peut toujours afficher A tant que le composant n'est pas marqué pour vérification",
      "Angular lance une erreur pour les changements de champs dans setTimeout",
      "OnPush ramène le champ à A"
    ],
    "correctIndex": 1,
    "explanation": "Les composants OnPush sont vérifiés lorsqu'ils sont marqués dirty par des entrées, des événements ou un marquage explicite. Un changement de champ via un chemin non marqué peut ne pas mettre à jour la vue avant l'appel à markForCheck.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Quel est l'effet de cette utilisation de la zone ?\n\n```\nthis.ngZone.runOutsideAngular(() => {\n  interval(1000).subscribe(() => console.log('tick'));\n});\n```",
    "options": [
      "L'intervalle journalise tick mais ne planifie pas lui-même la détection des changements Angular via Zone.js",
      "L'intervalle ne s'exécute jamais",
      "Chaque tick force une vérification complète de l'application via Zone.js",
      "L'instance NgZone est détruite"
    ],
    "correctIndex": 0,
    "explanation": "runOutsideAngular exécute le code hors de la zone Angular. Les temporisations s'exécutent toujours, mais leurs rappels asynchrones ne déclenchent pas automatiquement la détection des changements basée sur la zone.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Qu'est-ce que cet exemple de Subject journalise ?\n\n```\nconst s = new Subject<number>();\ns.subscribe(v => console.log('A', v));\ns.next(1);\ns.subscribe(v => console.log('B', v));\ns.next(2);\n```",
    "options": [
      "A 1, A 2, B 2",
      "A 1, B 1, A 2, B 2",
      "A 1, A 2, B 1, B 2",
      "Uniquement A 2 et B 2"
    ],
    "correctIndex": 0,
    "explanation": "Un Subject simple ne rejoue pas les valeurs passées, donc l'abonné B manque 1. Les deux abonnés reçoivent la valeur ultérieure 2.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Qu'est-ce que cet exemple de BehaviorSubject journalise ?\n\n```\nconst s = new BehaviorSubject(0);\ns.next(1);\ns.subscribe(v => console.log(v));\n```",
    "options": [
      "0",
      "1",
      "0 puis 1",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "BehaviorSubject stocke la dernière valeur et l'émet immédiatement aux nouveaux abonnés. Comme next a défini la valeur à 1 avant l'abonnement, le journal affiche 1.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "observables"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Que déclarent les décorateurs dans ce composant ?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '' })\nexport class DemoComponent {\n  @Input() label = '';\n  @Output() changed = new EventEmitter<string>();\n}\n```",
    "options": [
      "Une route requise et un pipe",
      "Une propriété d'entrée et un émetteur d'événement de sortie",
      "Un fournisseur de service et un intercepteur HTTP",
      "Un élément hôte et une règle de style"
    ],
    "correctIndex": 1,
    "explanation": "Input marque label comme pouvant être lié depuis un template parent. Output marque changed comme un émetteur d'événement que les parents peuvent écouter.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Que se passe-t-il lorsque l'élément hôte est cliqué ?\n\n```\n@Directive({ selector: '[appClick]', standalone: true })\nexport class ClickDirective {\n  @HostListener('click') onClick() { console.log('clicked'); }\n}\n```",
    "options": [
      "La directive journalise clicked",
      "Un nouveau composant est créé",
      "Le clic est redirigé vers le routeur",
      "Rien car HostListener ne fonctionne que sur les composants"
    ],
    "correctIndex": 0,
    "explanation": "HostListener s'abonne aux événements DOM sur l'élément hôte. Un clic exécute onClick et journalise clicked.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "decorators"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Que peut faire un module qui importe SharedModule ?\n\n```\n@NgModule({ declarations: [SharedComponent], exports: [SharedComponent] })\nexport class SharedModule {}\n```",
    "options": [
      "Utiliser SharedComponent dans ses templates",
      "Redéclarer SharedComponent sous un autre nom",
      "Supprimer automatiquement les déclarations de SharedComponent",
      "Utiliser SharedComponent uniquement comme jeton de service"
    ],
    "correctIndex": 0,
    "explanation": "Les déclarations exportées deviennent disponibles pour les modules qui importent le module exportateur. SharedComponent ne doit pas être redéclaré dans le module importateur.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Que fait cet appel bootstrap ?\n\n```\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });\n```",
    "options": [
      "Il crée un nouveau NgModule enveloppant AppComponent",
      "Il démarre un composant racine autonome avec les fournisseurs du routeur",
      "Il désactive le routage pour l'application",
      "Il enregistre AppComponent comme intercepteur HTTP"
    ],
    "correctIndex": 1,
    "explanation": "bootstrapApplication est l'API de démarrage autonome. Le tableau providers rend les services du routeur disponibles à l'injecteur de l'application.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "routing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Que rend l'interpolation lorsque user est null ?\n{{ user?.name }}",
    "options": [
      "Le mot null",
      "undefined",
      "Une chaîne vide",
      "Une erreur d'exécution"
    ],
    "correctIndex": 2,
    "explanation": "La navigation sûre empêche l'accès à une propriété sur null ou undefined. L'interpolation convertit un résultat null en chaîne vide.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Combien d'appels à transform ont lieu pour des détections des changements répétées avec la même entrée ?\n\n```\n@Pipe({ name: 'tmp', pure: true })\nexport class TmpPipe implements PipeTransform {\n  transform(value: string) { console.log(value); return value; }\n}\nTemplate:\n{{ 'a' | tmp }}\n```",
    "options": [
      "Une fois tant que l'entrée ne change pas",
      "Une fois par cycle de détection des changements",
      "Zéro fois",
      "Deux fois par rendu"
    ],
    "correctIndex": 0,
    "explanation": "Un pipe pur met son résultat en cache pour des entrées inchangées. Angular rappelle transform uniquement lorsque la référence d'entrée ou la valeur primitive change.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "À quel élément ce sélecteur de directive correspond-il ?\n\n```\n@Directive({ selector: 'button[appSave]', standalone: true })\nexport class SaveDirective {}\n```",
    "options": [
      "Tout élément avec une classe appSave",
      "Tout button avec un attribut appSave",
      "Tout button à l'intérieur d'un formulaire",
      "Toute directive nommée button"
    ],
    "correctIndex": 1,
    "explanation": "Un sélecteur composé exige que les deux parties correspondent. L'élément doit être un button et porter l'attribut appSave.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "directives",
      "attribute-directives"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "À quoi l'alias u fait-il référence lorsque user est truthy ?\n\n```\n<div *ngIf='user as u'>{{ u.name }}</div>\n```",
    "options": [
      "L'élément ng-template",
      "Une instance de pipe",
      "La valeur de user",
      "La classe du composant"
    ],
    "correctIndex": 2,
    "explanation": "La micro-syntaxe de NgIf prend en charge un alias as pour la valeur truthy. Le template interne peut alors lire u.name sans répéter user.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après cette mise à jour de signal ?\n\n```\nconst n = signal(1);\nn.update(v => v + 2);\nconsole.log(n());\n```",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update calcule la valeur suivante à partir de la valeur courante. En partant de 1 et en ajoutant 2, la nouvelle valeur est 3.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après l'appel à set ?\n\n```\nconst a = signal(1);\nconst b = signal(10);\nconst sum = computed(() => a() + b());\na.set(2);\nconsole.log(sum());\n```",
    "options": [
      "11",
      "12",
      "10",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Le signal computed lit a et b paresseusement. Après le passage de a à 2, la somme est 2 plus 10, soit 12.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Quand le rappel de nettoyage s'exécute-t-il dans cet effect ?\n\n```\neffect(onCleanup => {\n  const id = setInterval(() => {}, 1000);\n  onCleanup(() => clearInterval(id));\n});\n```",
    "options": [
      "Uniquement à la fermeture de la page",
      "Avant la réexécution de l'effect ou sa destruction",
      "Immédiatement après l'enregistrement",
      "Après chaque tick de l'intervalle"
    ],
    "correctIndex": 1,
    "explanation": "Le nettoyage d'un effect s'exécute avant la prochaine exécution de l'effect et lorsque l'effect est détruit. C'est le bon endroit pour libérer les ressources créées par l'exécution précédente.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Pourquoi detectChanges est-il nécessaire dans ce test ?\n\n```\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.detectChanges();\n```",
    "options": [
      "Il enregistre le composant comme un service",
      "Il lance la détection des changements afin que le template soit rendu pour les requêtes",
      "Il compile l'application pour la production",
      "Il désabonne tous les Observables"
    ],
    "correctIndex": 1,
    "explanation": "createComponent instancie la fixture mais ne lance pas automatiquement la première détection des changements. detectChanges évalue les liaisons et rend le template.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components",
      "standalone"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Que permet ce fournisseur dans une application navigateur ?\n\n```\nbootstrapApplication(AppComponent, { providers: [provideClientHydration()] });\n```",
    "options": [
      "Il désactive tout le rendu côté client",
      "Il convertit les composants en NgModules",
      "Il hydrate le HTML rendu côté serveur sur le client",
      "Il force chaque requête via le SSR"
    ],
    "correctIndex": 2,
    "explanation": "provideClientHydration permet à Angular de réutiliser le DOM rendu côté serveur au lieu de le remplacer. Cela préserve le HTML initial tout en attachant le comportement client.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "standalone"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après ces deux mutations de signal ?\n\n```\nconst items = signal<string[]>([]);\nitems.update(v => [...v, 'A']);\nitems.mutate(v => v.push('B'));\nconsole.log(items().join(','));\n```",
    "options": [
      "A",
      "B",
      "A,B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update remplace le tableau par un tableau contenant A, et mutate pousse B dans le tableau courant. La valeur du signal, jointe, est A,B.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quelle affirmation décrit le mieux les composants autonomes dans Angular moderne ?",
    "options": [
      "Ils doivent être déclarés dans un NgModule avant utilisation.",
      "Ils ne peuvent être utilisés que dans des applications sans zone (zoneless).",
      "Ils déclarent leurs propres dépendances via imports et peuvent être démarrés directement.",
      "Ils remplacent les composants par des fonctions simples et ne peuvent pas avoir de templates."
    ],
    "correctIndex": 2,
    "explanation": "Un composant autonome définit standalone à true et liste ses dépendances dans imports. Il peut être démarré avec bootstrapApplication sans être déclaré dans un NgModule.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components",
      "modules"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Que fait l'appel d'un signal comme count() dans un template ou une expression TypeScript ?",
    "options": [
      "Il retourne la valeur courante et enregistre le lecteur comme une dépendance.",
      "Il s'abonne à un Observable.",
      "Il retourne une Promise résolue à la prochaine détection des changements.",
      "Il modifie la valeur en l'incrémentant."
    ],
    "correctIndex": 0,
    "explanation": "Les signaux sont des fonctions getter sans argument. Lire l'un d'eux retourne sa valeur courante et suit le consommateur afin qu'Angular sache quand le mettre à jour.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "change-detection"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Quelle propriété décrit le mieux un signal computed ?",
    "options": [
      "Il recalcule avidement à chaque événement du navigateur.",
      "Il retourne toujours un nouveau tableau même lorsque les dépendances ne changent pas.",
      "Il mémorise sa valeur et recalcule paresseusement lorsqu'une dépendance suivie change.",
      "Il peut appeler next pour pousser des valeurs aux abonnés."
    ],
    "correctIndex": 2,
    "explanation": "Les signaux computed mettent leur résultat en cache et le marquent comme dirty lorsque les dépendances changent. La nouvelle valeur est calculée à la prochaine lecture.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Quand un effect Angular s'exécute-t-il par défaut ?",
    "options": [
      "Une fois par événement de clic avant l'exécution des écouteurs.",
      "Uniquement lorsqu'un Observable émet de manière synchrone.",
      "Pendant la détection des changements, après le changement des dépendances signal suivies.",
      "Immédiatement dans le constructeur avant la définition des entrées."
    ],
    "correctIndex": 2,
    "explanation": "Les effects s'exécutent de manière asynchrone dans le cadre de la détection des changements Angular lorsqu'un de leurs signaux suivis change. Ils sont prévus pour les effets de bord de synchronisation, et non pour la dérivation normale de l'état du template.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals",
      "change-detection"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Que modifie principalement ChangeDetectionStrategy.OnPush ?",
    "options": [
      "Il désactive toutes les liaisons de template.",
      "Il supprime le besoin des pipes async.",
      "Il force toute l'arborescence des composants à être vérifiée à chaque microtâche.",
      "Il vérifie un composant principalement lorsque les entrées changent, que des événements se produisent, ou que des signaux et des observables le marquent dirty."
    ],
    "correctIndex": 3,
    "explanation": "OnPush réduit les vérifications redondantes en ignorant les composants dont les entrées et l'état asynchrone suivi sont inchangés. Les événements et le marquage explicite peuvent toujours planifier une vérification.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Quel rôle joue traditionnellement Zone.js dans Angular ?",
    "options": [
      "Il compile les templates en JavaScript.",
      "Il implémente le chargement paresseux des routes.",
      "Il stocke l'état des composants dans des signaux.",
      "Il intercepte (patche) les API asynchrones pour qu'Angular puisse lancer la détection des changements une fois les tâches terminées."
    ],
    "correctIndex": 3,
    "explanation": "Zone.js suit le travail asynchrone comme les temporisations et les promesses et notifie Angular lorsque la zone se stabilise. Angular peut alors lancer automatiquement la détection des changements.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Dans une application Angular sans zone, qu'est-ce qui notifie le plus directement Angular d'un changement d'état de l'interface ?",
    "options": [
      "Uniquement un événement global de redimensionnement de la fenêtre.",
      "Les mises à jour de signaux, les écouteurs d'événements des templates et les API explicites de détection des changements.",
      "Uniquement le compteur de microtâches de NgZone.",
      "Chaque abonnement RxJS, quelle que soit l'émission."
    ],
    "correctIndex": 1,
    "explanation": "Sans Zone.js, Angular s'appuie sur des notifications conscientes du framework, comme les écritures de signaux et les événements utilisateur. Les développeurs peuvent aussi appeler markForCheck ou detectChanges lorsque l'état change hors de ces chemins.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "signals",
      "change-detection"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Que fait un élément ng-content nu dans un template de composant ?",
    "options": [
      "Il crée un nouveau composant enfant pour chaque nœud texte.",
      "Il copie les styles de l'enfant dans le document parent.",
      "Il projette tout le contenu parent non apparié dans ce point d'insertion.",
      "Il rend uniquement le premier élément enfant et supprime le texte."
    ],
    "correctIndex": 2,
    "explanation": "Un ng-content nu agit comme l'emplacement de projection par défaut. Les nœuds parents qui ne sont revendiqués par aucun attribut select y sont insérés.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "templates",
      "components"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Comment un composant peut-il offrir des emplacements de projection séparés pour un titre et un corps ?",
    "options": [
      "En utilisant deux éléments ng-content avec des attributs select différents.",
      "En déclarant deux références de template portant le même nom.",
      "En appelant ViewChild deux fois sur un seul ng-content.",
      "En utilisant ng-container au lieu de ng-content."
    ],
    "correctIndex": 0,
    "explanation": "Plusieurs éléments ng-content peuvent utiliser des sélecteurs CSS dans select pour acheminer le contenu projeté correspondant vers des emplacements distincts. Le contenu non apparié peut aller dans un emplacement ng-content par défaut.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Avec @ViewChild(\"panel\", { static: false }), quand le résultat de la requête est-il disponible ?",
    "options": [
      "Avant l'exécution du constructeur.",
      "Uniquement lorsque la requête cible un élément projeté.",
      "Uniquement après la destruction du composant.",
      "Après la création de la vue, généralement dans ngAfterViewInit."
    ],
    "correctIndex": 3,
    "explanation": "Une requête de vue static: false se résout après qu'Angular a créé la vue et les nœuds dynamiques. ngAfterViewInit est le premier hook standard où le résultat est disponible.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Quel type une requête @ViewChildren retourne-t-elle généralement ?",
    "options": [
      "Un seul ElementRef.",
      "Un Subject qui émet une fois l'instance du composant.",
      "Un FormGroup contenant les contrôles appariés.",
      "Une QueryList qui se met à jour lorsque la vue change."
    ],
    "correctIndex": 3,
    "explanation": "@ViewChildren retourne une QueryList de tous les éléments ou directives correspondants. La liste est vivante et peut être observée via son Observable changes.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "observables"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quelle fonctionnalité Angular lie directement une propriété ou un signal de composant à un attribut, une classe ou un style sur son élément hôte ?",
    "options": [
      "La liaison à l'hôte via les métadonnées host ou @HostBinding.",
      "La projection de contenu via ng-content.",
      "Un pipe pur déclaré dans le template.",
      "Un résolveur de route dans l'injecteur."
    ],
    "correctIndex": 0,
    "explanation": "Les liaisons à l'hôte permettent à un composant ou à une directive de contrôler leur propre élément hôte. Elles peuvent être déclarées dans la map de métadonnées host ou avec des décorateurs @HostBinding.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "components"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Que déclare la clé de métadonnées host \"(keydown.enter)\": \"submit()\" ?",
    "options": [
      "Un emplacement nommé de projection de contenu.",
      "Un écouteur sur l'élément hôte qui appelle submit pour les événements de touche Entrée.",
      "Une liaison unique qui se supprime après le premier rendu.",
      "Un garde de route pour la navigation au clavier."
    ],
    "correctIndex": 1,
    "explanation": "Les clés de métadonnées host entre parenthèses déclarent des écouteurs d'événements. La valeur est une expression du composant ou de la directive évaluée lorsque cet événement sur l'hôte se déclenche.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "directives",
      "data-binding"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Quelle paire de blocs intégrés remplace les usages courants de NgIf et NgFor dans les templates Angular modernes ?",
    "options": [
      "@if et @for",
      "Uniquement @let et @defer",
      "*ngSwitch et *ngTemplateOutlet",
      "ng-container et ng-content"
    ],
    "correctIndex": 0,
    "explanation": "Le contrôle de flux intégré d'Angular fournit les blocs @if, @for et @switch. Ils sont compilés en instructions de template efficaces et n'exigent pas les directives de CommonModule.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates",
      "structural-directives"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Pourquoi @for exige-t-il une expression track ?",
    "options": [
      "Pour trier automatiquement les éléments selon leur clé suivie.",
      "Pour assigner une classe CSS à chaque élément répété.",
      "Pour identifier les éléments afin qu'Angular puisse réutiliser correctement les nœuds du DOM pendant les mises à jour.",
      "Pour convertir chaque élément en signal."
    ],
    "correctIndex": 2,
    "explanation": "L'expression track donne à chaque ligne une identité stable. Angular utilise cette identité pour déplacer, créer ou détruire des vues avec un minimum de modifications du DOM.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quelle affirmation oppose correctement les signaux et les Observables dans Angular ?",
    "options": [
      "Les signaux fournissent toujours plusieurs valeurs alors que les Observables contiennent une seule valeur.",
      "Les Observables ne peuvent être lus que dans les templates et les signaux uniquement dans les services.",
      "Les signaux sont des conteneurs de valeur synchrones avec suivi de dépendances, tandis que les Observables modélisent des flux basés sur la poussée avec des opérateurs.",
      "Les signaux exigent un abonnement et un désabonnement comme les Observables."
    ],
    "correctIndex": 2,
    "explanation": "Un signal se lit de manière synchrone en l'appelant et suit automatiquement les consommateurs. Les Observables sont des abstractions de flux qui fournissent des valeurs aux abonnés et se composent avec les opérateurs RxJS.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Si le signal a change plusieurs fois avant la lecture d'un signal computed c, combien de fois c est-il recalculé ?",
    "options": [
      "Une fois pour chaque set de a.",
      "Uniquement lorsque l'application est détruite.",
      "Une fois à la prochaine lecture après le marquage dirty des dépendances.",
      "Jamais, car les signaux computed ignorent les mises à jour ultérieures."
    ],
    "correctIndex": 2,
    "explanation": "Les signaux computed sont paresseux et mémorisés. Plusieurs changements de dépendances se réduisent à un état dirty, et la valeur est recalculée à la prochaine lecture si nécessaire.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Où un effect Angular peut-il être créé sans passer explicitement un injecteur ?",
    "options": [
      "Uniquement dans une expression de template.",
      "Dans un bloc de classe statique avant qu'Angular ne crée le moindre injecteur.",
      "Dans la méthode transform d'un pipe pur après la première valeur.",
      "Dans un contexte d'injection tel qu'un constructeur de composant ou un initialiseur de champ."
    ],
    "correctIndex": 3,
    "explanation": "La fonction effect utilise par défaut le contexte d'injection courant. Les constructeurs de composants, les initialiseurs de champs et les fonctions factory fournissent ce contexte.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "dependency-injection"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Quel est l'objectif du rappel onCleanup passé à un effect ?",
    "options": [
      "Il annule toutes les futures écritures de signaux dans l'application.",
      "Il exécute du travail avant la réexécution de l'effect et lorsque l'effect est détruit.",
      "Il convertit l'effect en pipe pur.",
      "Il diffère la création du template jusqu'au moment où le navigateur est inactif."
    ],
    "correctIndex": 1,
    "explanation": "Les fonctions de nettoyage libèrent les ressources de l'exécution précédente de l'effect, comme les temporisations ou les abonnements. Angular exécute le nettoyage avant de réexécuter l'effect et lorsque l'injecteur propriétaire est détruit.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Que vaut un Observable froid tel que celui créé avec of ou from ?",
    "options": [
      "Le producteur démarre séparément pour chaque abonnement.",
      "Tous les abonnés partagent par défaut un seul producteur sous-jacent.",
      "Il n'émet qu'après l'appel à complete.",
      "Il ne peut jamais être annulé."
    ],
    "correctIndex": 0,
    "explanation": "Les Observables froids créent le producteur lors de l'abonnement. Chaque abonnement obtient sa propre exécution et ses propres émissions.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Quel type RxJS émet à la fois des valeurs de manière impérative et les diffuse aux abonnés courants ?",
    "options": [
      "Promise",
      "Subject",
      "FormControl",
      "NgModule"
    ],
    "correctIndex": 1,
    "explanation": "Un Subject est un Observable et un Observer. Appeler next envoie la valeur à tous les abonnés qui écoutent à ce moment-là.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Qu'est-ce qui différencie BehaviorSubject d'un Subject simple ?",
    "options": [
      "Il ne se termine jamais.",
      "Il ne peut émettre que des nombres.",
      "Il rejoue chaque valeur uniquement aux abonnés terminés.",
      "Il stocke la valeur courante et l'émet immédiatement aux nouveaux abonnés."
    ],
    "correctIndex": 3,
    "explanation": "BehaviorSubject exige une valeur initiale et conserve la dernière. Les nouveaux abonnés reçoivent immédiatement cette valeur stockée.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Quelle variante de Subject est la mieux adaptée pour rejouer un nombre borné d'émissions passées à des abonnés tardifs ?",
    "options": [
      "AsyncSubject",
      "ReplaySubject",
      "BehaviorSubject uniquement lorsque la taille du tampon est nulle",
      "Subject anonyme"
    ],
    "correctIndex": 1,
    "explanation": "ReplaySubject met en tampon un nombre configurable de valeurs précédentes et les rejoue aux nouveaux abonnés. AsyncSubject n'émet que la valeur finale à la complétion.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Que fait un opérateur RxJS pipeable tel que map ?",
    "options": [
      "Il modifie l'Observable source sur place.",
      "Il retourne un nouveau Observable construit depuis la source avec l'opérateur appliqué.",
      "Il démarre une requête HTTP au moment de la création de l'opérateur.",
      "Il convertit automatiquement l'Observable en signal."
    ],
    "correctIndex": 1,
    "explanation": "Les opérateurs pipeables sont des fonctions pures qui prennent un Observable et en retournent un autre. Aucun travail ne démarre avant l'abonnement à l'Observable retourné.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Qu'est-ce que takeUntilDestroyed de @angular/core/rxjs-interop aide à éviter ?",
    "options": [
      "Les déclarations de template en double.",
      "Les abonnements qui fuient lorsqu'un contexte d'injection est détruit.",
      "Les imports de NgModule manquants pour les composants autonomes.",
      "Le recalcul inutile de signaux computed."
    ],
    "correctIndex": 1,
    "explanation": "takeUntilDestroyed termine un abonnement lorsque le DestroyRef associé est détruit. Cela supprime le besoin de se désabonner manuellement dans de nombreux scénarios de composants.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Quelle directive est centrale pour les formulaires pilotés par template dans Angular ?",
    "options": [
      "FormBuilder",
      "FormArray",
      "NgModel",
      "HttpClient"
    ],
    "correctIndex": 2,
    "explanation": "Les formulaires pilotés par template s'appuient sur des directives telles que NgModel et ngForm pour construire le modèle du formulaire depuis le template. Les formulaires réactifs construisent au contraire le modèle en TypeScript.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Dans les formulaires réactifs, quel objet représente une valeur de formulaire unique et son état de validation ?",
    "options": [
      "NgModel",
      "ActivatedRoute",
      "NgForm uniquement",
      "FormControl"
    ],
    "correctIndex": 3,
    "explanation": "FormControl encapsule une valeur, ses validateurs et un état tel que touched, dirty et valid. FormGroup et FormArray composent les contrôles dans des structures plus grandes.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Quel est un avantage des formulaires réactifs typés introduits dans Angular moderne ?",
    "options": [
      "Ils suppriment le besoin de validateurs.",
      "Ils infèrent les valeurs des contrôles et réduisent les conversions forcées lors de la lecture de form.value.",
      "Ils créent automatiquement des points de terminaison HTTP.",
      "Ils ne font fonctionner les formulaires qu'en mode sans zone."
    ],
    "correctIndex": 1,
    "explanation": "Les formulaires typés donnent à FormControl, FormGroup et FormArray des types de valeur génériques. Cela améliore la sécurité à la compilation et réduit l'accès non typé aux valeurs du formulaire.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms",
      "templates"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un contrôle avec Validators.required a une valeur de chaîne vide ?",
    "options": [
      "Le contrôle devient désactivé.",
      "Son objet errors contient required à true et valid vaut false.",
      "Angular remplace automatiquement la chaîne vide par null.",
      "Le validateur lance une erreur."
    ],
    "correctIndex": 1,
    "explanation": "Les validateurs intégrés retournent un objet d'erreur de validation lorsque les contraintes échouent. Une valeur vide échoue à Validators.required, donc le contrôle devient invalide avec une erreur required.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Quand les validateurs asynchrones d'un FormControl s'exécutent-ils ?",
    "options": [
      "Uniquement pendant l'analyse du template.",
      "Après la réussite des validateurs synchrones et la mise à jour de la valeur.",
      "Uniquement après la double soumission du formulaire.",
      "Jamais pour les contrôles autonomes."
    ],
    "correctIndex": 1,
    "explanation": "Angular exécute les validateurs asynchrones après la réussite de la validation synchrone. Le contrôle reste PENDING jusqu'à la fin de toute la validation asynchrone.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Que signifie @Injectable({ providedIn: \"root\" }) ?",
    "options": [
      "Le service est créé une fois par injecteur d'élément de composant uniquement.",
      "Le service ne peut être injecté que dans d'autres services.",
      "Le service est instancié pour chaque requête HTTP.",
      "Le service est disponible depuis l'injecteur d'environnement racine et peut être éliminé par tree-shaking lorsqu'il est inutilisé."
    ],
    "correctIndex": 3,
    "explanation": "providedIn root enregistre le service auprès de l'injecteur d'environnement racine. Angular peut éliminer le service par tree-shaking si aucun code ne l'injecte.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Quelle hiérarchie d'injecteurs est correcte pour la plupart des applications Angular ?",
    "options": [
      "Les injecteurs d'éléments peuvent être imbriqués sous les injecteurs d'environnement et peuvent surcharger des fournisseurs.",
      "Il n'existe qu'un seul injecteur par application et les fournisseurs ne peuvent pas être surchargés.",
      "Les NgModules créent toujours un nouvel injecteur d'élément pour chaque composant.",
      "Les signaux sont stockés dans les injecteurs d'éléments."
    ],
    "correctIndex": 0,
    "explanation": "Angular utilise à la fois des injecteurs d'environnement et des injecteurs d'éléments. Un fournisseur sur un élément de composant peut masquer un fournisseur provenant d'un injecteur supérieur.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Comment un composant autonome utilise-t-il une directive déclarée par un autre fichier de composant autonome ou de directive ?",
    "options": [
      "En déclarant les deux dans le même NgModule uniquement.",
      "En ajoutant cette directive ou ce composant autonome à son tableau imports.",
      "En appelant provideZoneChangeDetection.",
      "En utilisant viewProviders sur le composant racine uniquement."
    ],
    "correctIndex": 1,
    "explanation": "Les composants autonomes listent directement leurs dépendances de template dans imports. Cela inclut les composants autonomes, les directives et les pipes.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components",
      "directives"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Que fournit l'API des entrées signal dans Angular moderne ?",
    "options": [
      "Une valeur d'entrée réactive lisible en appelant la fonction input.",
      "Un remplacement des jetons d'injection de dépendances.",
      "Une directive qui crée toujours un nœud projeté.",
      "Un Observable qui n'émet qu'après la destruction."
    ],
    "correctIndex": 0,
    "explanation": "Les entrées signal lisent les valeurs liées par le parent via une fonction getter. Elles peuvent être requises, aliasées et transformées tout en participant au suivi Angular.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Quelle API est le moyen moderne de déclarer une sortie de composant dans Angular ?",
    "options": [
      "EventEmitter uniquement dans les services.",
      "ViewChild avec read défini à OutputRef.",
      "ng-content avec un attribut select.",
      "output de @angular/core."
    ],
    "correctIndex": 3,
    "explanation": "La fonction output crée un OutputRef que les composants enfants peuvent émettre. Les parents s'y lient avec la syntaxe standard de liaison d'événements.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Quel est l'objectif principal d'un signal modèle dans Angular ?",
    "options": [
      "Modéliser uniquement les types de réponse HTTP.",
      "Prendre en charge la liaison bidirectionnelle avec une paire entrée-sortie semblable à un signal inscriptible.",
      "Mémoriser le résultat d'un pipe impur.",
      "Forcer un composant à utiliser OnPush."
    ],
    "correctIndex": 1,
    "explanation": "Un signal modèle crée une API inscriptible de liaison bidirectionnelle. Les parents peuvent utiliser la syntaxe banana-in-a-box, et l'enfant peut mettre à jour le même état.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs",
      "data-binding"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quel hook convient au travail d'initialisation qui dépend des entrées liées ?",
    "options": [
      "constructor",
      "ngOnDestroy",
      "ngOnInit",
      "ngAfterViewChecked"
    ],
    "correctIndex": 2,
    "explanation": "Les entrées sont définies avant l'exécution de ngOnInit, ce qui en fait un bon endroit pour l'installation dépendante des entrées. Les constructeurs doivent généralement se limiter à une simple injection et à l'installation des champs.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "components",
      "inputs-outputs"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Que fait ChangeDetectorRef.markForCheck pour un composant OnPush ?",
    "options": [
      "Il lance immédiatement et de manière synchrone la détection des changements.",
      "Il marque le composant et ses ancêtres comme ayant besoin d'une vérification future.",
      "Il détruit la vue du composant.",
      "Il convertit définitivement le composant en détection des changements par défaut."
    ],
    "correctIndex": 1,
    "explanation": "markForCheck planifie la vérification d'une vue OnPush lors du prochain passage de détection des changements. Il ne lance pas lui-même immédiatement la détection des changements.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "En quoi detectChanges diffère-t-il de markForCheck ?",
    "options": [
      "detectChanges lance immédiatement la détection des changements pour la vue, tandis que markForCheck se contente de la marquer.",
      "detectChanges marque uniquement les ancêtres, tandis que markForCheck s'exécute toujours immédiatement.",
      "Ce sont des alias identiques.",
      "detectChanges ne peut être utilisé que dans les services."
    ],
    "correctIndex": 0,
    "explanation": "ChangeDetectorRef.detectChanges effectue immédiatement une vérification de la vue. markForCheck marque seulement la vue et attend un passage planifié de détection des changements.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "testing"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quel problème l'hydratation Angular résout-elle pendant le rendu côté serveur ?",
    "options": [
      "Elle compile le TypeScript en JavaScript plus vite.",
      "Elle réutilise le DOM rendu côté serveur au lieu de le supprimer et de le recréer sur le client.",
      "Elle supprime tout besoin d'écouteurs d'événements du navigateur.",
      "Elle rend les requêtes HTTP synchrones."
    ],
    "correctIndex": 1,
    "explanation": "L'hydratation attache l'état d'exécution Angular au DOM généré sur le serveur. Cela préserve le balisage initial et évite un flash visible de re-rendu.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "change-detection"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Que fait loadComponent dans une définition de route Angular ?",
    "options": [
      "Il crée un composant paresseusement lors de la première navigation vers cette route.",
      "Il crée un nouveau module à chaque navigation.",
      "Il charge toutes les routes avidement au démarrage.",
      "Il désactive la détection des changements pour la route."
    ],
    "correctIndex": 0,
    "explanation": "loadComponent importe dynamiquement un composant autonome lorsque la route est activée. Il permet le découpage du code au niveau des routes sans enveloppe NgModule.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing",
      "standalone"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Que doit retourner un CanActivateFn fonctionnel pour autoriser la navigation ?",
    "options": [
      "undefined autorise toujours la navigation.",
      "true ou un UrlTree, ou une Promise ou un Observable de l'un ou l'autre.",
      "Une chaîne décrivant la route cible.",
      "Une instance ComponentRef."
    ],
    "correctIndex": 1,
    "explanation": "Les gardes de route fonctionnels retournent un booléen ou un UrlTree, éventuellement enveloppés dans une Promise ou un Observable. Un UrlTree redirige la navigation.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Quel est le rôle d'un HttpInterceptorFn ?",
    "options": [
      "Il transforme les templates avant la compilation.",
      "Il ne s'exécute qu'après la fin de tous les abonnements.",
      "Il remplace HttpClient par un signal.",
      "Il peut inspecter ou transformer un HttpRequest avant de le déléguer au gestionnaire suivant."
    ],
    "correctIndex": 3,
    "explanation": "Les intercepteurs fonctionnels reçoivent une requête et une fonction next. Ils peuvent cloner la requête, inspecter les réponses, gérer les erreurs ou court-circuiter la chaîne.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Quand une requête HttpClient est-elle réellement envoyée ?",
    "options": [
      "Lorsque HttpClient est injecté.",
      "Lorsque l'Observable retourné est souscrit.",
      "Lorsque la classe de service est déclarée.",
      "Uniquement lorsque l'application termine l'hydratation."
    ],
    "correctIndex": 1,
    "explanation": "Les méthodes de HttpClient retournent des Observables froids. La requête démarre à l'abonnement, et chaque nouvel abonnement crée une nouvelle requête.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Qu'est-ce qui est vrai d'un pipe Angular pur par défaut ?",
    "options": [
      "Il est recalculé à chaque cycle de détection des changements même avec des entrées inchangées.",
      "Il retourne toujours une Promise.",
      "Il ne peut injecter que des gardes de route.",
      "Il est recalculé uniquement lorsque sa référence d'entrée ou sa valeur primitive change."
    ],
    "correctIndex": 3,
    "explanation": "Les pipes purs sont mis en cache par Angular et réexécutés uniquement lorsque leurs valeurs d'entrée changent par référence ou par comparaison primitive. La mutation sur place du même objet ne déclenche pas un pipe pur.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Quel sélecteur est typique pour une directive d'attribut qui personnalise un élément existant ?",
    "options": [
      "app-root",
      "[appHighlight]",
      "ng-content",
      "@defer"
    ],
    "correctIndex": 1,
    "explanation": "Les directives d'attribut utilisent un sélecteur d'attribut entre crochets. Elles peuvent modifier l'élément hôte sans ajouter un nouvel élément de template.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Que fait une directive structurelle telle que ngIf en coulisses ?",
    "options": [
      "Elle ajoute uniquement une classe CSS à l'élément hôte.",
      "Elle crée ou détruit une vue embarquée à partir d'un template.",
      "Elle remplace tous les emplacements de projection de contenu par des commentaires.",
      "Elle enregistre un écouteur d'événement global sur window."
    ],
    "correctIndex": 1,
    "explanation": "Les directives structurelles reçoivent un TemplateRef et un ViewContainerRef. Elles instancient ou suppriment des vues embarquées selon leur condition.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives",
      "templates"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Quelle fonctionnalité d'Angular DevTools aide à inspecter l'arborescence des composants et le travail de détection des changements ?",
    "options": [
      "Component Inspector et Profiler.",
      "Visionneuse du cache du compilateur des NgModules.",
      "Uniquement le générateur d'espaces de travail de la CLI.",
      "Réécriture de requêtes HttpClient."
    ],
    "correctIndex": 0,
    "explanation": "Angular DevTools inclut un inspecteur d'arborescence des composants et un profileur de détection des changements. Le profileur enregistre les vérifications des templates et aide à trouver les composants coûteux.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "change-detection",
      "components"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Quelle approche est idiomatique pour un petit état local dans Angular moderne sans magasin externe complet ?",
    "options": [
      "Les signaux, plus les valeurs computed et les effects.",
      "Uniquement la manipulation directe du DOM.",
      "Les NgModules sans fournisseurs.",
      "Uniquement des instances BehaviorSubject créées dans les templates."
    ],
    "correctIndex": 0,
    "explanation": "Les signaux fournissent un état réactif lisible, les valeurs computed en dérivent, et les effects synchronisent les effets de bord. Les applications plus grandes peuvent toujours utiliser des bibliothèques d'état telles que NgRx.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management",
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Que retourne TestBed.createComponent ?",
    "options": [
      "Un ModuleRef pour toute l'application.",
      "Un ComponentFixture qui expose l'instance du composant et l'élément natif.",
      "Uniquement une instance NgZone.",
      "Une chaîne de template compilée."
    ],
    "correctIndex": 1,
    "explanation": "TestBed.createComponent crée un ComponentFixture pour le composant configuré. La fixture expose componentInstance, nativeElement et detectChanges.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components",
      "change-detection"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Qu’est-ce qui s’affiche dans le paragraphe après la création de ce composant par Angular ?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent {\n  count = signal(1);\n  constructor() { this.count.update(v => v + 2); this.count.update(v => v + 2); }\n}\n```",
    "options": [
      "<p>5</p>",
      "<p>3</p>",
      "<p>7</p>",
      "Une erreur d’exécution concernant la lecture d’un signal."
    ],
    "correctIndex": 0,
    "explanation": "Chaque update ajoute 2 à la valeur actuelle, donc 1 devient 3, puis 5. L’interpolation appelle le signal et affiche sa valeur actuelle.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "templates",
      "components"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { computed, signal } from \"@angular/core\";\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\nconsole.log(doubled());\ncount.set(4);\nconsole.log(doubled());\n```",
    "options": [
      "2 puis 4",
      "4 puis 4",
      "4 puis 8",
      "undefined puis 8"
    ],
    "correctIndex": 2,
    "explanation": "Le signal computed lit count deux fois. Il mémoïse d’abord 4, puis devient dirty après le passage de count à 4 et recalcule 8 à la lecture suivante.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Que se passe-t-il lorsque update() est appelé après la première exécution de l’effet ?\n\n```\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  value = signal(0);\n  constructor() { effect((onCleanup) => { this.value(); const id = setInterval(() => console.log(\"tick\"), 1000); onCleanup(() => clearInterval(id)); }); }\n  update() { this.value.set(this.value() + 1); }\n}\n```",
    "options": [
      "Un deuxième intervalle démarre et le premier continue de fonctionner.",
      "L’intervalle précédent est effacé avant la nouvelle exécution de l’effet.",
      "Angular lève une erreur parce que les effets ne peuvent pas utiliser de temporisateurs.",
      "L’effet s’arrête définitivement après une seule lecture de signal."
    ],
    "correctIndex": 1,
    "explanation": "L’effet suit value. Angular exécute le nettoyage enregistré avant de réexécuter l’effet, donc l’intervalle précédent est effacé et un nouveau est créé.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Qu’est-ce que le composant hôte affiche ?\n\n```\nimport { Component } from \"@angular/core\";\n@Component({ selector: \"app-card\", standalone: true, template: \"<section><ng-content></ng-content></section>\" })\nexport class CardComponent {}\n@Component({ selector: \"app-host\", standalone: true, imports: [CardComponent], template: \"<app-card><b>Hi</b></app-card>\" })\nexport class HostComponent {}\n```",
    "options": [
      "<section><b>Hi</b></section>",
      "<app-card><b>Hi</b></app-card>",
      "<section><ng-content><b>Hi</b></ng-content></section>",
      "Une erreur parce que ng-content nécessite un attribut select."
    ],
    "correctIndex": 0,
    "explanation": "L’élément b est projeté dans le point d’insertion ng-content de CardComponent. ng-content lui-même n’est pas rendu comme élément du DOM.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components",
      "templates"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé dans ngAfterViewInit ?\n\n```\nimport { AfterViewInit, Component, ElementRef, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #name value='Ada'>\" })\nexport class DemoComponent implements AfterViewInit {\n  @ViewChild('name') name?: ElementRef<HTMLInputElement>;\n  ngAfterViewInit() { console.log(this.name?.nativeElement.value); }\n}\n```",
    "options": [
      "Ada",
      "undefined",
      "Une chaîne vide",
      "Une erreur de compilation parce que #name n’est pas une cible de requête."
    ],
    "correctIndex": 0,
    "explanation": "Une variable de référence de template est une cible ViewChild valide. La requête se résout au moment de ngAfterViewInit, et l’attribut value de l’input vaut Ada.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks",
      "components"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Quelle classe est appliquée à l’élément hôte du composant ?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"[class.active]\": \"isActive()\" }, template: \"\" })\nexport class DemoComponent { isActive = signal(true); }\n```",
    "options": [
      "Aucune classe n’est appliquée.",
      "isActive",
      "active",
      "ng-host-active"
    ],
    "correctIndex": 2,
    "explanation": "La liaison de classe hôte évalue isActive() et applique la classe active lorsque le résultat est truthy. Le signal vaut actuellement true.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "signals",
      "components"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Qu’est-ce qui s’affiche dans le paragraphe ?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (user(); as u) { <p>{{ u }}</p> } @else { <p>None</p> }\" })\nexport class DemoComponent { user = signal(\"\"); }\n```",
    "options": [
      "<p></p>",
      "<p>u</p>",
      "Une erreur de compilation parce que user est un signal.",
      "<p>None</p>"
    ],
    "correctIndex": 3,
    "explanation": "Une chaîne vide est falsy, donc la branche @else est rendue. L’alias u ne recevrait la valeur émise que si la condition était truthy.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Qu’est-ce que le template affiche ?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@for (item of items(); track item.id) { <span>{{ item.name }}</span> }\" })\nexport class DemoComponent {\n  items = signal([{ id: 1, name: \"A\" }, { id: 2, name: \"B\" }]);\n}\n```",
    "options": [
      "<span>A</span><span>B</span>",
      "<span>1</span><span>2</span>",
      "Rien, parce que track nécessite une valeur de chaîne.",
      "Un seul span contenant la description d’un objet."
    ],
    "correctIndex": 0,
    "explanation": "Le bloc @for crée un span par élément et interpole item.name. L’expression track utilise id uniquement pour l’identité de la vue et n’est pas affichée.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { FormControl, FormGroup } from \"@angular/forms\";\nconst form = new FormGroup({ name: new FormControl(\"Ada\") });\nconsole.log(form.value);\nform.controls.name.setValue(\"Grace\");\nconsole.log(form.getRawValue());\n```",
    "options": [
      "{ name: \"Ada\" } puis { name: \"Ada\" }",
      "{ name: null } puis { name: \"Grace\" }",
      "{ name: \"Ada\" } puis { name: \"Grace\" }",
      "Une erreur de compilation parce que FormGroup nécessite un FormBuilder."
    ],
    "correctIndex": 2,
    "explanation": "FormGroup.value reflète la valeur initiale du contrôle. setValue met à jour le FormControl, et getRawValue renvoie la valeur actuelle du groupe.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Après la saisie de milk par l’utilisateur dans l’input, quelle est la valeur de query ?\n\n```\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ standalone: true, imports: [FormsModule], template: \"<input name='q' [(ngModel)]='query'>\" })\nexport class DemoComponent { query = \"tea\"; }\n```",
    "options": [
      "tea",
      "Une instance de FormGroup",
      "undefined",
      "milk"
    ],
    "correctIndex": 3,
    "explanation": "La liaison bidirectionnelle ngModel écrit la saisie de l’utilisateur dans la propriété query. Sa valeur initiale est tea, mais la saisie la remplace par milk.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { FormControl, Validators } from \"@angular/forms\";\nconst c = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\nconsole.log(c.errors);\n```",
    "options": [
      "null",
      "{ required: true }",
      "{ required: true, minlength: { requiredLength: 3, actualLength: 0 } }",
      "{ minlength: { requiredLength: 3, actualLength: 0 } }"
    ],
    "correctIndex": 2,
    "explanation": "La chaîne vide échoue aux deux validateurs. Angular combine leurs résultats dans un seul objet errors avec les entrées required et minlength.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { Observable } from \"rxjs\";\nconst obs$ = new Observable<number>(sub => { console.log(\"run\"); sub.next(1); sub.complete(); });\nobs$.subscribe(v => console.log(v));\nobs$.subscribe(v => console.log(v));\n```",
    "options": [
      "run, 1, run, 1",
      "run, 1",
      "run, 1, 1",
      "Rien, parce que l’Observable se termine avant l’abonnement."
    ],
    "correctIndex": 0,
    "explanation": "Il s’agit d’un Observable cold, donc chaque abonnement crée un producteur neuf. Les deux abonnements journalisent run puis 1.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nsubject.subscribe(v => console.log(\"A\", v));\nsubject.next(1);\nsubject.subscribe(v => console.log(\"B\", v));\nsubject.next(2);\n```",
    "options": [
      "A 1, B 1, A 2, B 2",
      "A 2, B 2",
      "A 1, B 2",
      "A 1, A 2, B 2"
    ],
    "correctIndex": 3,
    "explanation": "Un Subject simple ne rejoue pas les valeurs passées. L’abonné A reçoit 1 et 2, tandis que l’abonné B ne reçoit que 2 après son abonnement.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { BehaviorSubject } from \"rxjs\";\nconst subject = new BehaviorSubject<number>(0);\nsubject.subscribe(v => console.log(v));\nsubject.next(2);\n```",
    "options": [
      "2 uniquement",
      "0 uniquement",
      "Aucune sortie tant que complete n’est pas appelé",
      "0 puis 2"
    ],
    "correctIndex": 3,
    "explanation": "BehaviorSubject émet immédiatement sa valeur actuelle aux nouveaux abonnés. L’abonné reçoit d’abord 0, puis la valeur suivante 2.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "observables"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { ReplaySubject } from \"rxjs\";\nconst subject = new ReplaySubject<number>(1);\nsubject.next(1);\nsubject.next(2);\nsubject.subscribe(v => console.log(v));\n```",
    "options": [
      "1 puis 2",
      "Rien",
      "2",
      "Une erreur de compilation parce que la taille du tampon doit être nulle."
    ],
    "correctIndex": 2,
    "explanation": "ReplaySubject avec une taille de tampon de 1 ne conserve que la valeur la plus récente. L’abonné tardif reçoit 2 et ne reçoit pas 1.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { of } from \"rxjs\";\nimport { filter, map } from \"rxjs/operators\";\nof(1, 2, 3, 4).pipe(filter(n => n % 2 === 0), map(n => n * 10)).subscribe(v => console.log(v));\n```",
    "options": [
      "20 puis 40",
      "10 puis 20 puis 30 puis 40",
      "2 puis 4",
      "Rien, parce que filter s’exécute après la fin de l’abonnement."
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs traversent les opérateurs dans l’ordre. filter conserve 2 et 4, puis map les multiplie par 10 pour produire 20 et 40.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Que se passe-t-il après la destruction du composant ?\n\n```\nimport { Component, DestroyRef, inject } from \"@angular/core\";\nimport { takeUntilDestroyed } from \"@angular/core/rxjs-interop\";\nimport { interval } from \"rxjs\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  private destroyRef = inject(DestroyRef);\n  constructor() { interval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => console.log(\"tick\")); }\n}\n```",
    "options": [
      "L’intervalle continue jusqu’à la fermeture de l’onglet du navigateur.",
      "L’abonnement se termine et plus aucun tick n’est journalisé.",
      "Angular lève une erreur pendant la destruction.",
      "La vitesse de l’intervalle double."
    ],
    "correctIndex": 1,
    "explanation": "takeUntilDestroyed utilise le DestroyRef fourni pour terminer l’abonnement lors de la destruction du composant. Aucune émission supplémentaire de l’intervalle n’atteint l’abonné.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Quel injecteur fournit LoggerService à DemoComponent ?\n\n```\nimport { Component, Injectable } from \"@angular/core\";\n@Injectable({ providedIn: \"root\" })\nexport class LoggerService {}\n@Component({ standalone: true, providers: [LoggerService], template: \"\" })\nexport class DemoComponent { constructor(readonly logger: LoggerService) {} }\n```",
    "options": [
      "L’injecteur racine, parce que providedIn root l’emporte toujours.",
      "Aucun injecteur, parce que les composants standalone ne peuvent pas avoir de providers.",
      "L’injecteur d’élément du composant créé par le tableau providers.",
      "L’injecteur HttpClient uniquement."
    ],
    "correctIndex": 2,
    "explanation": "Le tableau providers du composant enregistre LoggerService sur l’injecteur d’élément du composant. Ce provider masque l’enregistrement racine pour ce composant et ses enfants.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services",
      "components"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Qu’est-ce qui s’affiche dans le paragraphe ?\n\n```\nimport { Component } from \"@angular/core\";\nimport { NgIf } from \"@angular/common\";\n@Component({ standalone: true, imports: [NgIf], template: \"<p *ngIf='true'>OK</p>\" })\nexport class DemoComponent {}\n```",
    "options": [
      "Rien, parce que les composants standalone ne peuvent pas importer NgIf.",
      "Une erreur de compilation parce que *ngIf nécessite une variable.",
      "<p *ngIf=\"true\">OK</p>",
      "<p>OK</p>"
    ],
    "correctIndex": 3,
    "explanation": "NgIf est importé et la condition littérale true crée la vue intégrée. La directive structurelle elle-même n’apparaît pas dans le DOM rendu.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Qu’affiche l’enfant lorsque son parent utilise <app-child label=\"Hello\"></app-child> ?\n\n```\nimport { Component, input } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<p>{{ label() }}</p>\" })\nexport class ChildComponent { label = input(\"default\"); }\n```",
    "options": [
      "<p>Hello</p>",
      "<p>default</p>",
      "Une erreur de compilation parce que input n’a pas de setter.",
      "<p>label</p>"
    ],
    "correctIndex": 0,
    "explanation": "L’attribut du parent lie l’input label à Hello. L’appel à label() dans le template lit la valeur actuelle de l’input.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Quelle charge utile est émise lorsque le bouton est cliqué ?\n\n```\nimport { Component, output } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<button (click)='save.emit(1)'>Save</button>\" })\nexport class ChildComponent { save = output<number>(); }\n```",
    "options": [
      "undefined",
      "L’événement DOM click",
      "1",
      "Une erreur de compilation parce que output nécessite un EventEmitter."
    ],
    "correctIndex": 2,
    "explanation": "Le template appelle explicitement save.emit avec le nombre 1. output renvoie un OutputRef typé qui prend en charge emit sans créer manuellement un EventEmitter.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Si le parent lie [(value)]=\"name\" et que l’enfant appelle this.value.set(\"Ada\"), que devient name ?\n\n```\nimport { Component, model } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ selector: \"app-child\", standalone: true, imports: [FormsModule], template: \"<input [(ngModel)]='value'>\" })\nexport class ChildComponent { value = model(\"\"); }\n```",
    "options": [
      "Une chaîne vide",
      "Ada",
      "undefined",
      "La chaîne [object Object]"
    ],
    "correctIndex": 1,
    "explanation": "Un signal model connecte un input et un output pour la liaison bidirectionnelle. L’appel à set émet la nouvelle valeur, de sorte que la propriété du parent passe à Ada.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "template-driven-forms",
      "inputs-outputs"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé dans ngAfterViewInit ?\n\n```\nimport { AfterViewInit, Component, ElementRef, signal, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (show()) { <p #p>Hi</p> }\" })\nexport class DemoComponent implements AfterViewInit {\n  show = signal(true);\n  @ViewChild('p') p?: ElementRef<HTMLElement>;\n  ngAfterViewInit() { console.log(this.p?.nativeElement.textContent); }\n}\n```",
    "options": [
      "undefined",
      "Une chaîne vide",
      "Une erreur de compilation parce que #p se trouve dans @if.",
      "Hi"
    ],
    "correctIndex": 3,
    "explanation": "La condition est true lors de l’initialisation de la vue, donc l’élément p existe et la requête statique false le résout. Son contenu textuel est Hi.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "control-flow",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Que contient le paragraphe après le temporisateur et un passage de détection de changements ?\n\n```\nimport { ChangeDetectionStrategy, ChangeDetectorRef, Component } from \"@angular/core\";\n@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: \"<p>{{ value }}</p>\" })\nexport class DemoComponent {\n  value = \"A\";\n  constructor(cd: ChangeDetectorRef) { setTimeout(() => { this.value = \"B\"; cd.markForCheck(); }, 0); }\n}\n```",
    "options": [
      "<p>B</p>",
      "<p>A</p>",
      "Une erreur parce que OnPush interdit setTimeout.",
      "Aucun paragraphe n’est rendu."
    ],
    "correctIndex": 0,
    "explanation": "Le rappel setTimeout modifie value et marque la vue OnPush comme dirty avec markForCheck. Le passage suivant de détection de changements affiche B.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Qu’est-ce qui s’affiche sans Zone.js ?\n\n```\nimport { bootstrapApplication, Component, provideExperimentalZonelessChangeDetection, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class AppComponent { count = signal(0); constructor() { this.count.set(7); } }\nbootstrapApplication(AppComponent, { providers: [provideExperimentalZonelessChangeDetection()] });\n```",
    "options": [
      "<p>0</p>",
      "Aucun paragraphe, parce que le mode zoneless ignore les signaux.",
      "<p>7</p>",
      "Une erreur d’exécution parce que Zone.js est requis pour le bootstrap."
    ],
    "correctIndex": 2,
    "explanation": "Les écritures dans les signaux notifient Angular même en mode zoneless. Le set dans le constructeur fait passer la valeur de 0 à 7 avant le rendu initial.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "signals",
      "change-detection"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Quand la requête GET est-elle envoyée ?\n\n```\nimport { HttpClient } from \"@angular/common/http\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  constructor(private http: HttpClient) { this.http.get<unknown[]>(\"/api/users\").subscribe(users => console.log(users.length)); }\n}\n```",
    "options": [
      "Lorsque DemoComponent est déclaré.",
      "Lorsque l’application est compilée.",
      "Lorsque subscribe est appelé dans le constructeur.",
      "Uniquement lorsque le composant est détruit."
    ],
    "correctIndex": 2,
    "explanation": "HttpClient.get renvoie un Observable cold. La requête ne démarre que lorsque subscribe est appelé, ce qui se produit ici dans le constructeur.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Que reçoit le gestionnaire next ?\n\n```\nimport { HttpInterceptorFn } from \"@angular/common/http\";\nexport const authInterceptor: HttpInterceptorFn = (req, next) => next(req.clone({ setHeaders: { Authorization: \"Bearer t\" } }));\n```",
    "options": [
      "La requête d’origine sans en-tête Authorization.",
      "Une Promise au lieu d’un Observable.",
      "Une requête clonée avec un en-tête Authorization.",
      "Un objet réponse avant l’envoi de toute requête."
    ],
    "correctIndex": 2,
    "explanation": "HttpRequest est immuable, donc clone crée une copie modifiée. setHeaders ajoute l’en-tête Authorization avant le passage de la requête au gestionnaire suivant.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce garde renvoie false ?\n\n```\nimport { CanDeactivateFn } from \"@angular/router\";\nexport const canLeave: CanDeactivateFn<{ canLeave(): boolean }> = (component) => component.canLeave();\n```",
    "options": [
      "La navigation est annulée.",
      "La navigation se poursuit automatiquement vers la route précédente.",
      "Angular recharge l’application.",
      "Le composant est détruit immédiatement."
    ],
    "correctIndex": 0,
    "explanation": "Un CanDeactivateFn renvoyant false empêche de quitter la route actuelle. Renvoyer true permet à la navigation de continuer.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Quand ./admin.component est-il récupéré ?\n\n```\nexport const routes = [{ path: \"admin\", loadComponent: () => import(\"./admin.component\").then(m => m.AdminComponent) }];\n```",
    "options": [
      "Au démarrage de l’application pour chaque application.",
      "Uniquement pendant la compilation TypeScript.",
      "À la première navigation vers la route admin.",
      "Uniquement après la déconnexion de l’utilisateur."
    ],
    "correctIndex": 2,
    "explanation": "loadComponent diffère l’import dynamique jusqu’à l’activation de la route. Cela crée un chunk chargé paresseusement pour le AdminComponent standalone.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing",
      "standalone"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Étant donné title = \"Hi\", qu’affiche <p>{{ title | exclaim }}</p> ?\n\n```\nimport { Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"exclaim\", standalone: true })\nexport class ExclaimPipe implements PipeTransform { transform(value: string) { return value + \"!\"; } }\n```",
    "options": [
      "<p>Hi</p>",
      "<p>Hi!</p>",
      "Une erreur de compilation parce que les pipes standalone ne peuvent pas être utilisés dans les templates.",
      "<p>value + !</p>"
    ],
    "correctIndex": 1,
    "explanation": "La transformation du pipe reçoit Hi et ajoute un point d’exclamation. L’interpolation affiche la chaîne transformée dans le paragraphe.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Si push() s’exécute lors d’un clic sans réassignation du tableau, le pipe pur se réexécute-t-il lors de la détection de changements ?\n\n```\nimport { Component, Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"join\", standalone: true })\nexport class JoinPipe implements PipeTransform { transform(value: string[]) { console.log(\"run\"); return value.join(\",\"); } }\n@Component({ standalone: true, imports: [JoinPipe], template: \"{{ items | join }}\" })\nexport class DemoComponent { items = [\"A\"]; push() { this.items.push(\"B\"); } }\n```",
    "options": [
      "Oui, parce que la détection de changements réexécute toujours les pipes purs.",
      "Oui, parce que les tableaux sont comparés par contenu.",
      "Non, mais le texte affiché devient automatiquement A,B.",
      "Non, parce que la référence du tableau d’entrée n’a pas changé."
    ],
    "correctIndex": 3,
    "explanation": "Les pipes purs ne se recalculent que lorsque la référence d’entrée ou la valeur primitive change. L’ajout dans le même tableau laisse la référence inchangée, donc Angular réutilise le résultat en cache.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Quel style en ligne le paragraphe reçoit-il ?\n\n```\nimport { Directive } from \"@angular/core\";\n@Directive({ selector: \"[highlight]\", standalone: true, host: { \"[style.background]\": \"color\" } })\nexport class HighlightDirective { color = \"yellow\"; }\ntemplate: \"<p highlight>Hi</p>\"\n```",
    "options": [
      "background: yellow",
      "background: color",
      "class: highlight",
      "Aucun style, parce que les liaisons hôte nécessitent un composant."
    ],
    "correctIndex": 0,
    "explanation": "Le sélecteur d’attribut correspond à l’élément p. La liaison de style hôte lit le champ color et applique yellow comme arrière-plan.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "host-binding",
      "directives"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Qu’est-ce que le template affiche ?\n\n```\nimport { Directive, TemplateRef, ViewContainerRef } from \"@angular/core\";\n@Directive({ selector: \"[appIf]\", standalone: true })\nexport class AppIfDirective {\n  constructor(vc: ViewContainerRef, tpl: TemplateRef<unknown>) { vc.createEmbeddedView(tpl); }\n}\ntemplate: \"<p *appIf>Shown</p>\"\n```",
    "options": [
      "Rien, parce qu’aucune condition n’est fournie.",
      "Une erreur de compilation parce que *appIf nécessite une valeur.",
      "Shown",
      "Le texte TemplateRef"
    ],
    "correctIndex": 2,
    "explanation": "La syntaxe étoile se désucre en un template intégré que la directive reçoit comme TemplateRef. La directive crée la vue intégrée, donc le paragraphe affiche Shown.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives",
      "templates"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Qu’est-ce qui s’affiche après deux clics sur l’élément hôte du composant ?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"(click)\": \"count.set(count() + 1)\" }, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(0); }\n```",
    "options": [
      "<p>0</p>",
      "Une erreur de compilation parce que host ne peut pas écouter click.",
      "<p>1</p>",
      "<p>2</p>"
    ],
    "correctIndex": 3,
    "explanation": "Chaque clic sur l’hôte incrémente le signal de un. Après deux clics, le signal vaut 2, et l’interpolation affiche la valeur mise à jour.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "signals",
      "components"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { computed, signal } from \"@angular/core\";\nconst a = signal(1);\nconst b = signal(2);\nconst sum = computed(() => a() + b());\na.set(5);\nconsole.log(sum());\n```",
    "options": [
      "3",
      "6",
      "8",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Le signal computed lit à la fois a et b. Après le passage de a à 5, la lecture suivante recalcule 5 + 2 et journalise 7.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "En supposant que les effets ont été vidés initialement, qu’est-ce qui est journalisé après update() et un autre vidage ?\n\n```\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  a = signal(1);\n  b = signal(10);\n  constructor() { effect(() => console.log(this.a() + this.b())); }\n  update() { this.b.set(2); }\n}\n```",
    "options": [
      "11 puis 3",
      "11 puis 11",
      "3 uniquement",
      "Aucune sortie, parce que les effets ne peuvent pas lire deux signaux."
    ],
    "correctIndex": 0,
    "explanation": "L’effet suit à la fois a et b. La somme initiale vaut 11, et le passage de b à 2 planifie une nouvelle exécution qui journalise 3.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { signal } from \"@angular/core\";\nconst items = signal([\"A\"]);\nitems.update(list => [...list, \"B\"]);\nconsole.log(items().length, items().join(\"\"));\n```",
    "options": [
      "1 A",
      "Une erreur de compilation parce que les signaux ne peuvent pas contenir de tableaux.",
      "2 A,B",
      "2 AB"
    ],
    "correctIndex": 3,
    "explanation": "update reçoit le tableau actuel et renvoie un nouveau tableau auquel B est ajouté. Le signal contient ensuite deux éléments, et join sans séparateur produit AB.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { toSignal } from \"@angular/core/rxjs-interop\";\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nconst value = toSignal(subject, { initialValue: 0 });\nconsole.log(value()); subject.next(3); console.log(value());\n```",
    "options": [
      "undefined puis 3",
      "Une erreur de compilation parce que toSignal nécessite un EffectRef.",
      "0 puis 0",
      "0 puis 3"
    ],
    "correctIndex": 3,
    "explanation": "toSignal expose la dernière valeur du flux sous forme de signal. Avec initialValue à 0, la lecture avant toute émission renvoie 0 et celle après next(3) renvoie 3.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "rxjs",
      "signals",
      "observables"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { of } from \"rxjs\";\nimport { switchMap } from \"rxjs/operators\";\nof(1, 2).pipe(switchMap(n => of(n * 10))).subscribe(v => console.log(v));\n```",
    "options": [
      "10",
      "1 puis 2",
      "20 uniquement",
      "10 puis 20"
    ],
    "correctIndex": 3,
    "explanation": "switchMap projette chaque valeur source dans of(n * 10). Chaque Observable interne se termine de façon synchrone, donc les deux valeurs projetées 10 et 20 sont journalisées.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { of } from \"rxjs\";\nimport { concatMap } from \"rxjs/operators\";\nof(1, 2).pipe(concatMap(n => of(n, n + 1))).subscribe(v => console.log(v));\n```",
    "options": [
      "1, 2, 2, 3",
      "1, 2",
      "2, 3",
      "1, 3, 2, 4"
    ],
    "correctIndex": 0,
    "explanation": "concatMap s’abonne aux Observables internes les uns après les autres. Le premier émet 1 et 2, puis le second émet 2 et 3.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { of } from \"rxjs\";\nimport { shareReplay } from \"rxjs/operators\";\nconst src$ = of(1).pipe(shareReplay(1));\nsrc$.subscribe(v => console.log(\"A\", v));\nsrc$.subscribe(v => console.log(\"B\", v));\n```",
    "options": [
      "A 1 uniquement",
      "A 1 puis B 1 puis A 1",
      "A 1 puis B 1",
      "Rien, parce que of est déjà partagé."
    ],
    "correctIndex": 2,
    "explanation": "Le premier abonnement active la source et journalise A 1. shareReplay met cette valeur en tampon, donc le deuxième abonnement reçoit B 1 sans réexécuter la source.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé après cinq secondes ?\n\n```\nimport { interval } from \"rxjs\";\nconst sub = interval(1000).subscribe(v => console.log(v));\nsub.unsubscribe();\n```",
    "options": [
      "0, 1, 2, 3, 4",
      "Aucune sortie",
      "0 uniquement",
      "Une erreur parce que interval ne peut pas être désabonné."
    ],
    "correctIndex": 1,
    "explanation": "unsubscribe détache immédiatement l’abonné. Comme aucune émission de l’intervalle n’a eu lieu avant, aucune valeur n’est journalisée.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"\");\nconsole.log(c.valid, c.invalid);\n```",
    "options": [
      "true false",
      "true true",
      "undefined undefined",
      "false true"
    ],
    "correctIndex": 3,
    "explanation": "Une chaîne vide reste une valeur, et aucun validateur n’est configuré. Comme des validateurs pourraient être ajoutés, valid vaut false et invalid vaut true pour un contrôle sans validateurs.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nconsole.log(c.pristine);\nc.markAsDirty();\nconsole.log(c.dirty);\n```",
    "options": [
      "true puis true",
      "false puis true",
      "true puis false",
      "false puis false"
    ],
    "correctIndex": 0,
    "explanation": "Un nouveau contrôle est pristine parce que l’utilisateur ne l’a pas modifié. markAsDirty fait passer dirty à true et laisse pristine à false.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nc.markAsTouched();\nconsole.log(c.touched, c.untouched);\n```",
    "options": [
      "false true",
      "false false",
      "true false",
      "true true"
    ],
    "correctIndex": 2,
    "explanation": "markAsTouched fait passer touched à true. Le drapeau untouched est l’inverse, donc il devient false.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\", { nonNullable: true });\nc.reset(\"B\");\nconsole.log(c.value);\n```",
    "options": [
      "null",
      "A",
      "B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "reset accepte un état de formulaire explicite. Le passage de B réinitialise la valeur du contrôle nonNullable à B au lieu de null.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé ?\n\n```\nimport { FormArray, FormControl } from \"@angular/forms\";\nconst fa = new FormArray([new FormControl(\"A\", { nonNullable: true })]);\nfa.push(new FormControl(\"B\", { nonNullable: true }));\nconsole.log(fa.length, fa.getRawValue().join(\"\"));\n```",
    "options": [
      "1 A",
      "2 AB",
      "1 AB",
      "2 A,B"
    ],
    "correctIndex": 1,
    "explanation": "push ajoute un deuxième contrôle au FormArray. getRawValue renvoie les deux valeurs de chaîne, et join sans séparateur produit AB.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé après le clic sur Go ?\n\n```\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #box value='Hi'> <button (click)='log(box.value)'>Go</button>\" })\nexport class DemoComponent { log(value: string) { console.log(value); } }\n```",
    "options": [
      "Hi",
      "undefined",
      "box",
      "Une erreur de compilation parce que les références locales ne peuvent pas être passées à des méthodes."
    ],
    "correctIndex": 0,
    "explanation": "La référence #box pointe vers l’élément input. Le gestionnaire de clic passe box.value, qui vaut Hi d’après l’attribut value.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding",
      "components"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Qu’affiche le paragraphe ?\n\n```\nimport { NgClass } from \"@angular/common\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, imports: [NgClass], template: \"<p [ngClass]='{ active: isActive }'>Hi</p>\" })\nexport class DemoComponent { isActive = true; }\n```",
    "options": [
      "<p>Hi</p>",
      "<p class=\"isActive\">Hi</p>",
      "<p class=\"active\">Hi</p>",
      "Une erreur de compilation parce que NgClass nécessite un tableau."
    ],
    "correctIndex": 2,
    "explanation": "NgClass accepte un objet dont les clés truthy deviennent des noms de classes. isActive vaut true, donc la classe active est appliquée au paragraphe.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Qu’est-ce qui est journalisé après detectChanges ?\n\n```\nimport { Component, signal } from \"@angular/core\";\nimport { TestBed } from \"@angular/core/testing\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(1); }\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.componentInstance.count.set(2);\nfixture.detectChanges();\nconsole.log(fixture.nativeElement.textContent.trim());\n```",
    "options": [
      "1",
      "Une erreur parce que les composants standalone ne peuvent pas être importés dans TestBed.",
      "{{ count() }}",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "La fixture crée le composant et le test met à jour le signal avant de vérifier la vue. detectChanges affiche la valeur actuelle 2 dans le paragraphe.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "signals",
      "change-detection"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Dans les formulaires réactifs, que signale Validators.minLength(4) pour une valeur abc ?",
    "options": [
      "Un contrôle valide parce que la valeur n’est pas vide",
      "Une erreur avec la clé minlength et requiredLength 4",
      "Une erreur required parce que la valeur est trop courte",
      "Une exception parce que les validateurs ne peuvent pas prendre d’arguments"
    ],
    "correctIndex": 1,
    "explanation": "MinLengthValidator échoue lorsque la longueur de la valeur est inférieure au minimum configuré. Angular signale l’erreur sous la clé minlength, et non minLength, et inclut requiredLength et actualLength.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Que doit renvoyer un validateur de formulaire Angular synchrone lorsque le contrôle est valide ?",
    "options": [
      "null",
      "undefined",
      "Un objet ValidationErrors vide",
      "true"
    ],
    "correctIndex": 0,
    "explanation": "Un validateur synchrone renvoie null lorsque la validation réussit. Il renvoie un objet ValidationErrors lorsque la validation échoue.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Que fait RouterOutlet dans un template Angular ?",
    "options": [
      "Il crée une instance HttpClient pour la route.",
      "Il enregistre un gestionnaire d’erreurs global pour la navigation.",
      "Il sert d’emplacement où Angular affiche le composant de la route activée.",
      "Il convertit les paramètres de route en contrôles de formulaire."
    ],
    "correctIndex": 2,
    "explanation": "RouterOutlet est une directive qui marque l’emplacement où le routeur affiche le composant de la route actuellement activée. Les outlets imbriqués prennent en charge les routes enfants.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "components"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Pourquoi pathMatch full est-il couramment utilisé sur une redirection à chemin vide ?",
    "options": [
      "Il rend la redirection asynchrone.",
      "Il désactive les gardes de route pour la redirection.",
      "Il force la redirection à ne correspondre que lorsque l’URL restante entière est vide.",
      "Il permet à la redirection de correspondre à chaque segment enfant."
    ],
    "correctIndex": 2,
    "explanation": "Sans pathMatch full, une route à chemin vide peut correspondre au préfixe d’une URL plus longue. Le réglage pathMatch full limite la redirection à l’URL vide.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu’un garde CanActivateFn renvoie un UrlTree ?",
    "options": [
      "La navigation actuelle est annulée et Angular navigue vers cette URL.",
      "Le garde est traité comme une erreur levée.",
      "La route s’active et le UrlTree est rendu dans RouterOutlet.",
      "Angular réessaie la même navigation jusqu’à ce que le garde renvoie true."
    ],
    "correctIndex": 1,
    "explanation": "Renvoyer un UrlTree annule la navigation actuelle et démarre une nouvelle navigation vers la cible de l’arbre. Renvoyer false annule simplement la navigation.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Quel garde peut empêcher toute correspondance d’une route, permettant à une autre route de correspondre ?",
    "options": [
      "CanDeactivateFn",
      "CanMatchFn",
      "ResolveFn",
      "CanActivateChildFn"
    ],
    "correctIndex": 1,
    "explanation": "CanMatchFn contrôle si le routeur prend une route en compte pendant la correspondance. Renvoyer false ignore cette route afin qu’une route ultérieure puisse être évaluée.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing",
      "lazy-loading"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Quel garde s’exécute avant l’activation de toute route enfant d’une route parente ?",
    "options": [
      "canActivateChild",
      "canDeactivate",
      "resolve",
      "canLoad"
    ],
    "correctIndex": 0,
    "explanation": "Le garde canActivateChild vérifie chaque activation enfant sous une route parente. Il est utile pour les permissions qui s’appliquent à toute une section de routes.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quelle est la principale différence entre loadComponent et loadChildren dans la configuration des routes ?",
    "options": [
      "loadComponent ne fonctionne qu’avec les NgModules, tandis que loadChildren ne fonctionne qu’avec les composants standalone.",
      "loadComponent exécute les gardes, tandis que loadChildren les ignore.",
      "loadComponent sert uniquement aux fichiers CSS chargés paresseusement, tandis que loadChildren charge les templates.",
      "loadComponent charge paresseusement un composant standalone, tandis que loadChildren charge paresseusement un ensemble de définitions de routes."
    ],
    "correctIndex": 3,
    "explanation": "loadComponent renvoie une promesse vers une classe de composant standalone. loadChildren renvoie une promesse vers des définitions de routes que le routeur ajoute à la configuration.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing",
      "standalone"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Que fait la stratégie PreloadAllModules dans le routage Angular ?",
    "options": [
      "Elle désactive tout chargement paresseux.",
      "Elle télécharge chaque ressource de l’application avant index.html.",
      "Elle récupère en arrière-plan les chunks de routes chargées paresseusement après la navigation initiale.",
      "Elle convertit les routes paresseuses en imports NgModule eager au moment du build."
    ],
    "correctIndex": 2,
    "explanation": "PreloadAllModules précharge les chunks de routes paresseuses après la fin de la navigation initiale. Cela peut accélérer les navigations ultérieures sans bloquer le premier rendu.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quelle signature décrit un intercepteur HTTP fonctionnel dans Angular moderne ?",
    "options": [
      "Une fonction recevant HttpRequest et HttpHandlerFn qui renvoie un Observable de HttpEvent.",
      "Une fonction recevant uniquement HttpResponse et renvoyant void.",
      "Une classe qui doit implémenter OnDestroy et fournir HttpClient.",
      "Une fonction recevant Injector et HttpHandler qui renvoie une Promise."
    ],
    "correctIndex": 0,
    "explanation": "Un HttpInterceptorFn fonctionnel reçoit la requête sortante et une fonction gestionnaire next. Il renvoie un Observable afin de pouvoir transformer les requêtes, les réponses ou les erreurs.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Avec provideHttpClient(withInterceptors([a, b])), quel est l’ordre des intercepteurs pour une requête réussie ?",
    "options": [
      "a s’exécute sur la réponse et b s’exécute sur la requête.",
      "Seul b s’exécute parce que les intercepteurs ultérieurs remplacent les précédents.",
      "Angular les exécute tous deux dans l’ordre inverse d’enregistrement pour les requêtes et les réponses.",
      "a voit d’abord la requête sortante, puis b ; les réponses traversent b avant a."
    ],
    "correctIndex": 3,
    "explanation": "Les intercepteurs enregistrés forment une chaîne dans l’ordre fourni. La requête suit a puis b, et la réponse revient par b puis a.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Que renvoie HttpClient.get par défaut à un abonné ?",
    "options": [
      "L’objet XMLHttpRequest brut.",
      "Un Observable qui émet le corps de la réponse analysé.",
      "Une Promise résolue avec le HttpResponse complet.",
      "Un BehaviorSubject contenant les en-têtes de la requête."
    ],
    "correctIndex": 1,
    "explanation": "HttpClient.get envoie une requête GET et renvoie un Observable. Par défaut, Angular suppose du JSON et émet le corps de la réponse analysé.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Comment ajouter un paramètre de requête avec HttpParams ?",
    "options": [
      "Assigner une propriété directement avec params.page = 2 avant d’appeler get.",
      "Passer une chaîne simple telle que params: \"page=2\" à HttpClient.",
      "Appeler params.set et assigner le HttpParams renvoyé, parce que HttpParams est immuable.",
      "Envelopper l’objet params dans un BehaviorSubject avant d’appeler get."
    ],
    "correctIndex": 2,
    "explanation": "Les méthodes de HttpParams renvoient une nouvelle instance immuable. Assignez le résultat de set ou append avant de le passer à la requête.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Que crée ng generate component card --standalone dans un projet Angular moderne ?",
    "options": [
      "Une classe de composant standalone, un template, une feuille de style et un fichier spec.",
      "Un NgModule qui déclare le composant et rien d’autre.",
      "Un garde de route nommé card.",
      "Uniquement un fichier de route chargé paresseusement."
    ],
    "correctIndex": 0,
    "explanation": "Le schematic de composant crée les fichiers du composant avec les métadonnées standalone lorsque cela est demandé. Il crée également un fichier spec, sauf s’il est ignoré.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "standalone",
      "components"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Quelle commande Angular CLI construit un bundle de production optimisé ?",
    "options": [
      "ng serve --open",
      "ng test --watch=false",
      "ng lint --fix",
      "ng build --configuration production"
    ],
    "correctIndex": 3,
    "explanation": "ng build compile l’application, et la configuration production applique des optimisations telles que le bundling et la minification.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Comment un composant standalone doit-il être fourni à TestBed ?",
    "options": [
      "Le lister dans declarations.",
      "L’ajouter à providers.",
      "L’importer dans imports.",
      "Appeler TestBed.overrideComponent sans arguments."
    ],
    "correctIndex": 2,
    "explanation": "Les composants standalone sont importés dans le module de test parce qu’ils déclarent leurs propres dépendances. Ils ne sont pas déclarés dans les declarations de TestBed.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "standalone"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Que fait HttpTestingController.expectOne ?",
    "options": [
      "Il envoie une véritable requête au réseau.",
      "Il affirme qu’exactement une requête correspondante a été émise et renvoie un TestRequest.",
      "Il crée une nouvelle instance HttpClient.",
      "Il simule uniquement la détection de changements."
    ],
    "correctIndex": 1,
    "explanation": "expectOne vérifie les requêtes ouvertes et fait échouer le test sauf si exactement une correspond à l’attente. Le TestRequest renvoyé peut être flushé ou mis en erreur.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Quel est le principal avantage d’un magasin d’état centralisé dans Angular ?",
    "options": [
      "Un conteneur d’état unique et prévisible avec des mises à jour explicites.",
      "Une portée CSS automatique pour chaque composant.",
      "La mise en cache des réponses HTTP par défaut.",
      "La compilation anticipée des templates."
    ],
    "correctIndex": 0,
    "explanation": "Un magasin centralise l’état de l’application et le modifie via des actions explicites ou des fonctions de mise à jour. Cela rend le flux de données plus facile à observer et à tester.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Quelle affirmation décrit le mieux un réducteur NgRx ?",
    "options": [
      "Il appelle des endpoints HTTP pour chaque action.",
      "Il stocke les templates des composants.",
      "Il dispatche automatiquement des actions depuis les templates.",
      "C’est une fonction pure qui prend l’état et une action et renvoie l’état."
    ],
    "correctIndex": 3,
    "explanation": "Les réducteurs NgRx sont des fonctions pures. Ils renvoient un nouvel état pour une action sans effets de bord ni mutation de l’état précédent.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Que fournit createSelector dans NgRx ?",
    "options": [
      "Un service qui effectue des effets de bord.",
      "Un alias de réducteur qui mute l’état.",
      "Une fonction mémoïsée qui dérive des données de l’état du magasin.",
      "Un hook du cycle de vie d’un composant."
    ],
    "correctIndex": 2,
    "explanation": "Les sélecteurs dérivent les données de vue de l’état du magasin et mémoïsent le dernier résultat. La projection ne se réexécute que lorsque ses sélecteurs d’entrée produisent des valeurs modifiées.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Quel constructeur d’animations Angular déclare des états nommés et des transitions pour un élément de template ?",
    "options": [
      "style",
      "trigger",
      "bootstrapApplication",
      "NgForm"
    ],
    "correctIndex": 1,
    "explanation": "Un trigger regroupe des états et des transitions sous un nom qui peut être lié dans un template. Les fonctions style et transition définissent ce qui change à l’intérieur de ce trigger.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Quels éléments une transition de void vers * cible-t-elle ?",
    "options": [
      "Les éléments entrant dans la vue.",
      "Les éléments quittant la vue.",
      "Les éléments dont les inputs sont inchangés.",
      "Uniquement les composants de route."
    ],
    "correctIndex": 0,
    "explanation": "L’état void représente un élément qui ne fait pas partie de la vue. Une transition de void vers le wildcard s’exécute lorsqu’un élément entre.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Qu’est-ce que l’hydratation côté client dans une application Angular rendue côté serveur ?",
    "options": [
      "Elle désactive JavaScript côté client.",
      "Elle recompile le bundle serveur dans le navigateur.",
      "Elle supprime tout le texte rendu côté serveur avant l’affichage.",
      "Elle réutilise le DOM rendu côté serveur et y attache le comportement côté client."
    ],
    "correctIndex": 3,
    "explanation": "L’hydratation rend le DOM serveur existant interactif au lieu de le détruire et de le recréer. Cela préserve le contenu rendu et évite un scintillement visible.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Quel provider active l’hydratation côté client dans une application Angular de navigateur utilisant le SSR ?",
    "options": [
      "provideRouter([])",
      "provideHttpClient()",
      "provideClientHydration()",
      "provideZoneChangeDetection({ eventCoalescing: true })"
    ],
    "correctIndex": 2,
    "explanation": "provideClientHydration configure l’application de navigateur pour hydrater le balisage produit par le serveur. Il est ajouté à côté des autres providers de l’application.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Pourquoi une expression track est-elle requise dans le bloc de contrôle de flux @for ?",
    "options": [
      "Pour trier les éléments par ordre alphabétique.",
      "Pour donner à Angular une identité stable pour chaque ligne.",
      "Pour désactiver la détection de changements pour la liste.",
      "Pour rendre la liste en lecture seule."
    ],
    "correctIndex": 1,
    "explanation": "Angular utilise l’expression track pour associer les éléments aux nœuds du DOM entre les mises à jour. Une clé stable permet à Angular de réutiliser efficacement les lignes.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quand @defer (on viewport) commence-t-il à charger son bloc ?",
    "options": [
      "Lorsque le placeholder entre dans la fenêtre d’affichage.",
      "Uniquement après un événement click.",
      "Immédiatement pendant le bootstrap.",
      "Uniquement lorsque le navigateur est hors ligne."
    ],
    "correctIndex": 0,
    "explanation": "Le déclencheur viewport utilise l’observation d’intersection pour charger le bloc différé lorsque son placeholder devient visible. Un placeholder peut réserver de l’espace avant le chargement.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "lazy-loading"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Quelle vue Angular DevTools affiche l’arbre des composants ainsi que les inputs et l’état ?",
    "options": [
      "Le menu de limitation du réseau.",
      "Le rapport de couverture.",
      "La sortie du terminal.",
      "L’inspecteur de composants."
    ],
    "correctIndex": 3,
    "explanation": "L’inspecteur de composants affiche la hiérarchie des composants Angular et permet d’inspecter les données des composants. Le profileur est distinct et se concentre sur le timing de la détection de changements.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Dans Angular 19 et versions ultérieures, que se passe-t-il lorsque standalone est omis d’un décorateur de composant ?",
    "options": [
      "Il vaut false par défaut et le composant doit être déclaré dans un NgModule.",
      "Il devient automatiquement un composant de route.",
      "Il vaut true par défaut.",
      "Le composant ne peut pas avoir de template."
    ],
    "correctIndex": 2,
    "explanation": "Angular 19 a changé la valeur par défaut en standalone true. Définir explicitement standalone à false fait basculer un composant vers la déclaration NgModule.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Que fait signal.update ?",
    "options": [
      "Il remplace le signal par un signal computed.",
      "Il calcule la nouvelle valeur à partir de la valeur actuelle et la stocke.",
      "Il s’abonne au signal.",
      "Il réinitialise le signal à undefined."
    ],
    "correctIndex": 1,
    "explanation": "update appelle une fonction de projection avec la valeur actuelle du signal et écrit la valeur renvoyée. set est utilisé lorsque la nouvelle valeur ne dépend pas de l’ancienne.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Si un signal computed se recalcule et renvoie la même valeur, que se passe-t-il pour ses consommateurs ?",
    "options": [
      "Angular évite de les notifier parce que la valeur est inchangée.",
      "Angular lève toujours une erreur sur des valeurs égales.",
      "La dépendance est supprimée définitivement.",
      "Le signal computed devient writable."
    ],
    "correctIndex": 0,
    "explanation": "Les signaux computed comparent les valeurs après le recalcul. Lorsque la valeur est égale, Angular peut éviter de propager un changement aux consommateurs.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Comment lire une valeur dans un effet sans rendre cet effet dépendant d’elle ?",
    "options": [
      "Chaque effet suit chaque signal de l’application.",
      "markForCheck désactive le suivi.",
      "computed désactive tout le suivi.",
      "Envelopper la lecture dans untracked."
    ],
    "correctIndex": 3,
    "explanation": "L’assistant untracked exécute une lecture sans l’ajouter au consommateur réactif actuel. Seuls les signaux lus normalement dans l’effet sont suivis.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Quel opérateur RxJS annule l’Observable interne précédent lorsqu’une nouvelle valeur source arrive ?",
    "options": [
      "concatMap",
      "mergeMap",
      "switchMap",
      "exhaustMap"
    ],
    "correctIndex": 2,
    "explanation": "switchMap se désabonne de l’Observable interne précédent avant de s’abonner au nouveau. Cela est utile pour la saisie anticipée (typeahead) et les autres requêtes devenues obsolètes.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "En quoi un BehaviorSubject diffère-t-il d’un Subject simple ?",
    "options": [
      "Il n’émet que lorsqu’il est terminé.",
      "Il stocke la dernière valeur et l’émet immédiatement aux nouveaux abonnés.",
      "Il n’a jamais de valeur actuelle.",
      "Il est identique à un Observable simple."
    ],
    "correctIndex": 1,
    "explanation": "Un BehaviorSubject nécessite une valeur initiale et conserve la valeur actuelle. Les nouveaux abonnés reçoivent immédiatement cette valeur stockée.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Quelle approche de formulaire Angular définit principalement la structure des contrôles en TypeScript ?",
    "options": [
      "Les formulaires réactifs",
      "Les formulaires dirigés par le template avec ngModel",
      "NgClass",
      "RouterOutlet"
    ],
    "correctIndex": 0,
    "explanation": "Les formulaires réactifs construisent un modèle FormGroup et FormControl en TypeScript et le lient au template. Les formulaires dirigés par le template déduisent le modèle des directives du template.",
    "docUrl": "https://angular.dev/guide/forms-overview",
    "topics": [
      "forms",
      "reactive-forms",
      "template-driven-forms"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Pourquoi un input ngModel dans un formulaire doit-il avoir un attribut name ?",
    "options": [
      "Pour définir la valeur par défaut de l’input.",
      "Pour rendre l’input en lecture seule.",
      "Pour enregistrer automatiquement un validateur.",
      "Pour enregistrer le contrôle auprès du formulaire parent."
    ],
    "correctIndex": 3,
    "explanation": "NgForm utilise l’attribut name pour enregistrer chaque contrôle ngModel. Sans lui, Angular signale une erreur pour les contrôles à l’intérieur d’un formulaire.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Quand la transformation d’un pipe pur s’exécute-t-elle à nouveau ?",
    "options": [
      "Uniquement au démarrage de l’application.",
      "À chaque frappe au clavier dans l’application.",
      "Lorsqu’une référence d’entrée pure ou une valeur primitive change.",
      "Jamais après le premier rendu."
    ],
    "correctIndex": 2,
    "explanation": "Les pipes purs sont recalculés lorsque Angular détecte une entrée modifiée selon l’égalité pure. Pour les tableaux et les objets, il faut remplacer la référence.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Que fait un alias sur un input de directive ?",
    "options": [
      "Il renomme la classe du composant.",
      "Il expose l’input sous un nom de template différent.",
      "Il transforme l’input en output.",
      "Il marque l’input comme requis."
    ],
    "correctIndex": 1,
    "explanation": "Un alias d’input modifie le nom public de liaison utilisé dans les templates, tandis que la propriété de la classe conserve son nom TypeScript.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "inputs-outputs"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Quelles métadonnées hôte basculent une classe CSS à partir d’une propriété de composant ?",
    "options": [
      "host: { \"[class.active]\": \"isActive\" }",
      "providers: [isActive]",
      "exports: [\"active\"]",
      "template: \"<span active></span>\""
    ],
    "correctIndex": 0,
    "explanation": "Les liaisons de classe dans les métadonnées hôte associent une classe CSS hôte à une expression. Angular ajoute la classe lorsque l’expression est truthy.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "components"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Quelle API est préférée pour un nettoyage lié à un contexte d’injection ?",
    "options": [
      "ngOnChanges",
      "DoCheck",
      "ChangeDetectorRef.detach",
      "DestroyRef.onDestroy"
    ],
    "correctIndex": 3,
    "explanation": "DestroyRef.onDestroy enregistre un rappel qui s’exécute lorsque l’injecteur est détruit. Il fonctionne dans les services et les autres contextes d’injection, pas seulement dans les composants.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "dependency-injection"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quelles valeurs providedIn @Injectable accepte-t-il en plus de 'root', et à quoi chacune correspond-elle ?",
    "options": [
      "'platform' est invalide ; seul 'root' existe",
      "'platform' limite le service à l'injecteur de plateforme, et 'any' à une instance par application",
      "'any' crée une nouvelle instance à chaque injection",
      "'platform' limite le service à chaque module chargé paresseusement"
    ],
    "correctIndex": 1,
    "explanation": "En plus de 'root' (l'injecteur d'environnement de l'application), Angular prend en charge 'platform' pour l'injecteur de niveau plateforme partagé entre les applications de la page, et 'any' qui crée une instance par application, utile pour les services de plateforme à ne pas dupliquer. Les services 'root' sont aussi tree-shakables lorsqu'ils ne sont pas utilisés.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Que fait le tableau exports d’un NgModule ?",
    "options": [
      "Il crée des providers pour les composants exportés.",
      "Il rend les déclarations et modules sélectionnés utilisables par les modules qui les importent.",
      "Il masque les déclarations à tous les autres modules.",
      "Il charge le module paresseusement."
    ],
    "correctIndex": 1,
    "explanation": "Seules les déclarations listées dans exports sont visibles par les modules qui importent ce NgModule. Les modules exportés sont également réexportés.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quelle comparaison @switch utilise-t-il pour sélectionner un bloc @case ?",
    "options": [
      "L’égalité stricte",
      "L’égalité faible",
      "L’égalité profonde d’objets",
      "La correspondance par expression régulière"
    ],
    "correctIndex": 0,
    "explanation": "Le contrôle de flux intégré @switch fait correspondre les cas avec l’égalité stricte. Le premier cas correspondant est rendu.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Que contient $event dans une liaison d’événement Angular ?",
    "options": [
      "Toujours l’instance du composant.",
      "Une chaîne contenant le code source du template.",
      "Toujours undefined.",
      "L’événement DOM ou la charge utile émise par l’output."
    ],
    "correctIndex": 3,
    "explanation": "Pour les événements DOM natifs, $event est l’objet d’événement du navigateur. Pour les outputs de composants, il s’agit de la valeur émise par l’EventEmitter.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "inputs-outputs",
      "templates"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Pour un composant OnPush, qu’est-ce qui planifie le plus directement une vérification ?",
    "options": [
      "Uniquement les événements de redimensionnement de la fenêtre.",
      "Uniquement les mutations directes du DOM.",
      "Des références d’input modifiées, des événements du composant, des émissions du pipe async ou un marquage explicite.",
      "Chaque microtâche de l’application."
    ],
    "correctIndex": 2,
    "explanation": "OnPush ignore les vérifications lorsque les inputs et l’état asynchrone suivi sont inchangés. Les événements, les nouvelles références d’input, les lectures de signaux et markForCheck peuvent toutefois planifier une vérification.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components",
      "signals"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Que renvoie une requête de signal viewChild non requise avant la résolution de la requête ?",
    "options": [
      "Elle renvoie toujours l’élément de façon synchrone.",
      "Elle renvoie undefined jusqu’à la résolution de la requête.",
      "Elle renvoie un Observable de QueryList.",
      "Elle renvoie un FormGroup."
    ],
    "correctIndex": 1,
    "explanation": "Une requête de vue basée sur les signaux renvoie undefined avant que la vue soit disponible, sauf si l’option required est utilisée. Après résolution, l’appel au signal renvoie le résultat.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Quelle directive intégrée ajoute ou supprime des classes CSS à partir d’une expression ?",
    "options": [
      "NgClass",
      "NgIf",
      "NgSwitch",
      "AsyncPipe"
    ],
    "correctIndex": 0,
    "explanation": "NgClass lie des noms de classes à partir de chaînes, de tableaux ou d’objets. Angular applique les classes dont les valeurs d’expression sont truthy.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Dans la microsyntaxe *ngFor, que fournit index as i ?",
    "options": [
      "Un alias du tableau lui-même.",
      "Un alias de la fonction trackBy.",
      "Un alias de l’élément parent.",
      "Un alias de l’index de l’élément basé sur zéro."
    ],
    "correctIndex": 3,
    "explanation": "La variable locale index peut être aliasée pour être utilisée dans le template. Sa valeur est la position basée sur zéro de l'élément actuel.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Que fait AsyncPipe avec un Observable dans un template ?",
    "options": [
      "Il convertit un Observable en Promise.",
      "Il empêche toute détection de changements.",
      "Il s’abonne automatiquement et se désabonne lorsque la vue est détruite.",
      "Il ne fonctionne qu’avec les signaux."
    ],
    "correctIndex": 2,
    "explanation": "AsyncPipe s’abonne lors de la création de la vue et nettoie l’abonnement à la destruction. Il marque aussi le composant pour vérification lorsqu’une nouvelle valeur arrive.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "templates",
      "change-detection"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Que fait eventCoalescing dans provideZoneChangeDetection ?",
    "options": [
      "Il désactive les correctifs Zone.js.",
      "Il combine plusieurs événements en une seule exécution de détection de changements.",
      "Il exécute la détection de changements deux fois par événement.",
      "Il convertit les événements en signaux."
    ],
    "correctIndex": 1,
    "explanation": "La coalescence d’événements regroupe plusieurs événements rapprochés afin qu’Angular effectue un seul passage de détection de changements. Cela peut réduire le travail redondant.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Qu’impose @Input({ required: true }) ?",
    "options": [
      "Angular signale une erreur de compilation si la liaison d’input est manquante.",
      "Il définit l’input à undefined au moment de l’exécution.",
      "Il rend l’input privé.",
      "Il crée automatiquement une liaison bidirectionnelle."
    ],
    "correctIndex": 0,
    "explanation": "Un input requis doit être fourni par chaque template utilisant le composant ou la directive. Angular signale la liaison manquante pendant la compilation du template.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Étant donné cette configuration de formulaire réactif :\n\n```\nconst control = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\ncontrol.setValue(\"ab\");\n```\n\nQue valent control.status et control.errors?.[\"minlength\"]?.requiredLength ?",
    "options": [
      "VALID et 3",
      "INVALID et 3",
      "INVALID et 2",
      "PENDING et undefined"
    ],
    "correctIndex": 1,
    "explanation": "La valeur n’est pas vide, donc required réussit. MinLengthValidator échoue et signale requiredLength 3 avec actualLength 2.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Étant donné ce validateur et ce contrôle :\n\n```\nfunction noSpaces(control: AbstractControl) {\n  return String(control.value).includes(\" \") ? { spaces: true } : null;\n}\nconst c = new FormControl(\"two words\", [noSpaces]);\n```\n\nQue contient c.errors ?",
    "options": [
      "{ spaces: true }",
      "null",
      "{ required: true }",
      "Une exception parce que les validateurs doivent renvoyer ValidationErrors"
    ],
    "correctIndex": 0,
    "explanation": "La valeur contient un espace, donc le validateur renvoie l’objet d’erreur personnalisé. Angular stocke cet objet sur la propriété errors du contrôle.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Étant donné cette configuration de routes et cette navigation :\n\n```\nconst routes: Routes = [\n  { path: \"\", pathMatch: \"full\", component: HomeComponent },\n  { path: \"docs\", component: DocsComponent }\n];\nrouter.navigateByUrl(\"/docs\");\n```\n\nQuel composant est activé par RouterOutlet ?",
    "options": [
      "HomeComponent, parce que le chemin vide est listé en premier",
      "Aucun, parce qu’un chemin vide bloque toutes les routes suivantes",
      "Les deux composants successivement",
      "DocsComponent, parce que le chemin docs correspond"
    ],
    "correctIndex": 3,
    "explanation": "La route vide a pathMatch full, donc elle ne correspond qu’à l’URL vide. La route docs correspond à /docs et active DocsComponent.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "components"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Étant donné cette configuration :\n\n```\nconst routes: Routes = [\n  { path: \"old\", redirectTo: \"new\", pathMatch: \"full\" },\n  { path: \"new\", component: NewComponent }\n];\nrouter.navigateByUrl(\"/old\");\n```\n\nQuelle URL et quel composant en résultent ?",
    "options": [
      "/new reste et NewComponent s’active",
      "/old reste et NewComponent s’active",
      "La navigation échoue parce que redirectTo ne peut pas être relatif",
      "/old reste et aucun composant ne s’active"
    ],
    "correctIndex": 0,
    "explanation": "Un redirectTo relatif est résolu par rapport à la configuration des routes. La navigation vers /old redirige vers /new et active NewComponent.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Étant donné ce garde et cette route :\n\n```\nconst authGuard: CanActivateFn = () => inject(Router).parseUrl(\"/login\");\nconst routes: Routes = [{ path: \"admin\", component: AdminComponent, canActivate: [authGuard] }];\nrouter.navigateByUrl(\"/admin\");\n```\n\nQue se passe-t-il ?",
    "options": [
      "AdminComponent s’active et l’URL reste /admin",
      "Le garde lève une erreur parce que UrlTree n’est pas autorisé",
      "La navigation est annulée et l’URL devient /login",
      "AdminComponent s’active, puis l’URL devient /login"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer un UrlTree depuis CanActivateFn annule la navigation actuelle et navigue vers cette URL. Le composant admin n’est pas activé.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Étant donné cette configuration :\n\n```\nconst canLoadAdmin: CanMatchFn = () => false;\nconst routes: Routes = [\n  { path: \"admin\", component: AdminComponent, canMatch: [canLoadAdmin] },\n  { path: \"admin\", component: BackupComponent }\n];\nrouter.navigateByUrl(\"/admin\");\n```\n\nQuel composant est activé ?",
    "options": [
      "BackupComponent",
      "AdminComponent",
      "Aucune route ne correspond et la navigation échoue",
      "La première route s’active après un nouvel essai du garde"
    ],
    "correctIndex": 0,
    "explanation": "CanMatchFn renvoyant false retire cette route de la considération. Le routeur continue la correspondance et sélectionne la route admin ultérieure.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Étant donné cette route :\n\n```\nconst routes: Routes = [\n  { path: \"settings\", loadComponent: () => import(\"./settings/settings.component\").then(m => m.SettingsComponent) }\n];\n```\n\nQuand le chunk SettingsComponent est-il demandé ?",
    "options": [
      "Pendant le bootstrap de l’application",
      "À chaque réponse HTTP",
      "Uniquement après la destruction de SettingsComponent",
      "Lorsque la navigation correspond pour la première fois à la route settings"
    ],
    "correctIndex": 3,
    "explanation": "L’import dynamique s’exécute lorsque le routeur a besoin d’instancier la route paresseuse. Les navigations ultérieures vers la même route réutilisent le composant chargé.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing",
      "standalone"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Étant donné cette route :\n\n```\nconst routes: Routes = [\n  { path: \"admin\", loadChildren: () => import(\"./admin/admin.routes\").then(m => m.ADMIN_ROUTES) }\n];\n```\n\nQue doit contenir ADMIN_ROUTES ?",
    "options": [
      "Une seule classe de composant standalone",
      "Un tableau d’objets Route pour la fonctionnalité admin",
      "Une instance FormGroup",
      "Une ComponentFactory compilée"
    ],
    "correctIndex": 1,
    "explanation": "loadChildren se résout en définitions de routes enfants. Le routeur ajoute ces routes sous le chemin admin.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Étant donné cet intercepteur et cette configuration :\n\n```\nconst logInterceptor: HttpInterceptorFn = (req, next) => {\n  console.log(\"before\");\n  return next(req).pipe(tap(() => console.log(\"after\")));\n};\nbootstrapApplication(AppComponent, { providers: [provideHttpClient(withInterceptors([logInterceptor]))] });\n```\n\nQuel est l’ordre des journaux pour un GET réussi ?",
    "options": [
      "after, puis before",
      "after uniquement",
      "before, puis after",
      "Aucun journal parce que les intercepteurs fonctionnels nécessitent un NgModule"
    ],
    "correctIndex": 2,
    "explanation": "La fonction s’exécute avant l’appel à next, donc before est journalisé en premier. Le rappel tap journalise after lorsque l’Observable de réponse émet.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client",
      "rxjs"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Étant donné cet intercepteur :\n\n```\nconst authInterceptor: HttpInterceptorFn = (req, next) => {\n  const copy = req.clone({ setHeaders: { Authorization: \"Bearer token\" } });\n  return next(copy);\n};\n```\n\nQue reçoit le serveur ?",
    "options": [
      "L’URL d’origine avec un en-tête Authorization",
      "Une nouvelle URL contenant le jeton",
      "Le corps de la requête remplacé par l’en-tête",
      "Aucune requête parce que clone est immuable"
    ],
    "correctIndex": 0,
    "explanation": "HttpRequest est immuable, et clone crée une requête modifiée. La requête clonée est transmise avec l’en-tête Authorization, tandis que l’originale reste inchangée.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nhttp.get<{ name: string }>(\"/api/user\").subscribe(user => console.log(user.name));\n```\n\nQue suppose HttpClient par défaut et qu’émet-il ?",
    "options": [
      "Il émet le XMLHttpRequest brut et JSON n’est jamais analysé.",
      "Il émet un HttpResponse uniquement lorsque observe est omis.",
      "Il renvoie une Promise résolue avec du texte.",
      "Il envoie un GET, attend du JSON par défaut et émet le corps de la réponse analysé."
    ],
    "correctIndex": 3,
    "explanation": "Le responseType par défaut est json et le observe par défaut est body. L’abonné reçoit donc le corps analysé typé selon l’argument générique.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nlet params = new HttpParams().set(\"page\", \"1\");\nparams = params.set(\"page\", \"2\");\nhttp.get(\"/api/items\", { params }).subscribe();\n```\n\nQuelle chaîne de requête est envoyée ?",
    "options": [
      "?page=1&page=2",
      "?page=2",
      "?page=1",
      "Aucune chaîne de requête parce que params doit être une chaîne"
    ],
    "correctIndex": 1,
    "explanation": "HttpParams est immuable et set remplace une valeur existante pour la même clé. La requête utilise les params réassignés avec page 2.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Un main.ts généré par la CLI contient :\n\n```\nimport { bootstrapApplication } from \"@angular/platform-browser\";\n\nbootstrapApplication(AppComponent)\n  .catch(err => console.error(err));\n```\n\nQue fait ce code ?",
    "options": [
      "Il déclare AppComponent dans AppModule",
      "Il compile les templates au moment de l’exécution en mode JIT",
      "Il bootstrap le composant racine standalone et journalise les erreurs de démarrage",
      "Il démarre le serveur de développement Angular CLI"
    ],
    "correctIndex": 2,
    "explanation": "bootstrapApplication crée l’injecteur racine de l’application et affiche le composant racine standalone. Le gestionnaire catch signale les échecs de démarrage.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "standalone"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Étant donné cette configuration TestBed pour un composant standalone :\n\n```\nawait TestBed.configureTestingModule({\n  imports: [CounterComponent]\n}).compileComponents();\nconst fixture = TestBed.createComponent(CounterComponent);\n```\n\nPourquoi CounterComponent est-il dans imports ?",
    "options": [
      "Parce que les composants standalone déclarent leurs dépendances via imports",
      "Parce que chaque composant testé doit être déclaré dans TestBed",
      "Parce que imports remplace createComponent",
      "Parce que les fichiers spec ne peuvent pas déclarer de composants"
    ],
    "correctIndex": 0,
    "explanation": "Un composant standalone n’est déclaré ni dans un NgModule ni dans les declarations de TestBed. Son import donne à TestBed le composant et ses métadonnées de dépendances.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "standalone"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Étant donné ce code spec :\n\n```\nservice.load().subscribe(value => results.push(value));\nconst req = httpMock.expectOne(\"/api/items\");\nreq.flush([1, 2]);\n```\n\nQue contient results après flush ?",
    "options": [
      "[] parce que subscribe ne s’exécute qu’après flush",
      "Un HttpErrorResponse",
      "Deux tableaux distincts",
      "[1, 2]"
    ],
    "correctIndex": 3,
    "explanation": "L’abonnement est actif avant l’appel à flush. Le flush du TestRequest émet le corps fourni à l’abonné.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Étant donné cet assistant d’état :\n\n```\nconst count = signal(0);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nQue renvoie doubled() ?\n```",
    "options": [
      "0",
      "6",
      "3",
      "undefined tant qu’un effet ne s’exécute pas"
    ],
    "correctIndex": 1,
    "explanation": "Le passage de count à 3 marque le signal computed comme dirty. La lecture de doubled le recalcule comme 3 multiplié par 2.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management",
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Étant donné ce code d’état de composant :\n\n```\nconst todos = signal([{ id: 1, done: false }]);\ntodos.update(items => items.map(item => item.id === 1 ? { ...item, done: true } : item));\nQue vaut todos()[0].done ?\n```",
    "options": [
      "false, parce que les signaux sont immuables",
      "undefined",
      "true",
      "La référence du tableau est inchangée mais l’objet est muté"
    ],
    "correctIndex": 2,
    "explanation": "La fonction update crée un nouveau tableau et un nouvel objet pour l’élément correspondant. La valeur stockée du signal contient donc done à true.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management",
      "signals"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Étant donné ce réducteur NgRx :\n\n```\nconst initial = { count: 0 };\nconst reducer = createReducer(\n  initial,\n  on(increment, state => ({ count: state.count + 1 }))\n);\nQue renvoie reducer({ count: 5 }, increment()) ?\n```",
    "options": [
      "{ count: 6 }",
      "{ count: 5 }",
      "{ count: 1 }",
      "Le même objet d’état muté à count 6"
    ],
    "correctIndex": 0,
    "explanation": "Le gestionnaire on pour increment reçoit l’état fourni et renvoie un nouvel objet avec count 6. Les réducteurs ne doivent pas muter l’état précédent.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Étant donné ce sélecteur :\n\n```\nexport const selectTotal = createSelector(\n  selectItems,\n  items => items.reduce((sum, item) => sum + item.price, 0)\n);\n```\n\nQuand la projection se réexécute-t-elle ?",
    "options": [
      "À chaque cycle de détection de changements Angular",
      "Uniquement lors de la création du magasin",
      "Jamais après la première lecture",
      "Lorsque selectItems émet une valeur différente de la précédente"
    ],
    "correctIndex": 3,
    "explanation": "createSelector mémoïse les résultats d’entrée et la projection finale. La projection se réexécute lorsqu’un résultat de sélecteur d’entrée change.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Étant donné cette animation et cette liaison :\n\n```\nconst fade = trigger(\"fade\", [\n  transition(\":enter\", [style({ opacity: 0 }), animate(300, style({ opacity: 1 }))])\n]);\n@Component({ animations: [fade], template: \"<div [@fade]></div>\" })\nclass CardComponent {}\n```\n\nQuand l’animation s’exécute-t-elle ?",
    "options": [
      "Lorsque la classe du composant est construite",
      "Lorsque le div entre dans la vue",
      "À chaque mouvement de souris sur le div",
      "Uniquement lorsque le composant est détruit"
    ],
    "correctIndex": 1,
    "explanation": "L’alias :enter fait correspondre les transitions de void vers wildcard. Angular anime le div de opacity 0 à opacity 1 lorsqu’il entre dans la vue.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "components"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Étant donné cette liaison de template :\n\n```\n<div [@slide]=\"state\"></div>\n<button (click)=\"state = state === 1 ? 2 : 1\">Toggle</button>\n```\n\nQu’est-ce qui est requis pour que cette liaison fonctionne ?",
    "options": [
      "Uniquement BrowserAnimationsModule importé n’importe où",
      "Une classe CSS nommée slide",
      "Un trigger nommé slide déclaré dans les métadonnées animations du composant",
      "Un FormControl nommé state"
    ],
    "correctIndex": 2,
    "explanation": "Le nom de liaison à gauche de [@slide] doit correspondre à un nom de trigger d’animation. Angular recherche ce trigger dans les métadonnées animations du composant.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Étant donné ce code de composant :\n\n```\n@Component({\n  template: \"@if (browser) { <span>client</span> } @else { <span>server</span> }\"\n})\nexport class DemoComponent {\n  readonly browser = isPlatformBrowser(inject(PLATFORM_ID));\n}\n```\n\nQu’affiche le serveur ?",
    "options": [
      "server",
      "client",
      "Les deux spans",
      "Rien tant que l’hydratation n’a pas lieu"
    ],
    "correctIndex": 0,
    "explanation": "isPlatformBrowser renvoie false lorsque le composant s’exécute sur le serveur. La branche @else affiche le span avec le texte server.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Étant donné ce rappel dans un composant :\n\n```\nconstructor() {\n  afterNextRender(() => console.log(\"rendered\"));\n}\n```\n\nQue se passe-t-il pendant le rendu côté serveur ?",
    "options": [
      "Le rappel s’exécute une fois uniquement sur le serveur",
      "Le rappel s’exécute deux fois sur le serveur",
      "Angular lève une erreur parce que afterNextRender est réservé au navigateur",
      "Le rappel ne s’exécute pas sur le serveur"
    ],
    "correctIndex": 3,
    "explanation": "Les rappels afterNextRender sont réservés au navigateur. Angular les ignore sur le serveur et les exécute après le prochain rendu dans le navigateur.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Étant donné ce template de composant :\n\n```\n@Component({\n  template: \"@for (name of names; track name) { <p>{{ name }}</p> }\"\n})\nclass NamesComponent { names = [\"Ada\", \"Lin\"]; }\n```\n\nQu’est-ce qui est rendu ?",
    "options": [
      "Un élément p vide",
      "<p>Ada</p><p>Lin</p>",
      "Une erreur de compilation parce que @for nécessite ngFor",
      "<p>Ada, Lin</p>"
    ],
    "correctIndex": 1,
    "explanation": "Le bloc @for répète son contenu une fois par élément. L’interpolation affiche chaque nom dans son propre paragraphe.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Étant donné ce template :\n\n```\n@if (score >= 90) {\n  <span>A</span>\n} @else if (score >= 80) {\n  <span>B</span>\n} @else {\n  <span>C</span>\n}\n```\n\nQu’est-ce qui s’affiche lorsque score vaut 85 ?",
    "options": [
      "A",
      "C",
      "B",
      "Rien"
    ],
    "correctIndex": 2,
    "explanation": "La première condition est false parce que 85 est inférieur à 90. La condition else if est true, donc le span avec B est rendu.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Étant donné ce composant :\n\n```\n@Component({\n  selector: \"app-demo\",\n  template: \"{{ count() }}\"\n})\nexport class DemoComponent { readonly count = signal(2); }\n```\n\nQuelle vue Angular DevTools peut inspecter l’input, la valeur du signal et la source du composant ?",
    "options": [
      "L’inspecteur de composants dans le panneau Elements",
      "Le panneau Network",
      "Le panneau de points d’arrêt Sources",
      "Le panneau Lighthouse"
    ],
    "correctIndex": 0,
    "explanation": "Angular DevTools ajoute un inspecteur de composants qui affiche le composant sélectionné et ses données. Le profileur sert plutôt au timing de la détection de changements.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "components",
      "signals"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Dans la console du navigateur avec Angular DevTools installé :\n\n```\nconst el = document.querySelector(\"app-demo\");\nconst instance = ng.getComponent(el);\n```\n\nQue représente instance ?",
    "options": [
      "Uniquement l’élément HTML",
      "La feuille de style CSS compilée",
      "La fabrique NgModule",
      "L’instance du composant associée à l’élément"
    ],
    "correctIndex": 3,
    "explanation": "ng.getComponent renvoie l’instance du composant Angular attachée à un élément hôte. C’est une API de débogage, pas du code d’application.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Étant donné cet appel bootstrap :\n\n```\nbootstrapApplication(AppComponent, {\n  providers: [provideRouter(routes)]\n});\n```\n\nQu’est-ce qui est requis pour AppComponent par défaut dans Angular 19 et versions ultérieures ?",
    "options": [
      "Il doit être déclaré dans AppModule",
      "Il doit être standalone",
      "Il doit utiliser uniquement des providers NgModule",
      "Il doit étendre RouterOutlet"
    ],
    "correctIndex": 1,
    "explanation": "bootstrapApplication bootstrap un composant standalone. Dans Angular 19 et versions ultérieures, standalone est la valeur par défaut des composants.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "routing"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst count = signal(1);\ncount.update(value => value + 2);\nconsole.log(count());\n```\n\nQu’est-ce qui est journalisé ?",
    "options": [
      "1",
      "2",
      "3",
      "Une fonction de signal au lieu d’un nombre"
    ],
    "correctIndex": 2,
    "explanation": "L’appel au signal lit sa valeur actuelle. update ajoute 2 à 1, donc la lecture renvoie 3.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst price = signal(10);\nconst total = computed(() => price() * 2);\nprice.set(12);\nconsole.log(total());\n```\n\nQu’est-ce qui est journalisé ?",
    "options": [
      "24",
      "20",
      "12",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "price passe à 12 avant la lecture de total. Le signal computed se recalcule à la lecture et renvoie 24.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Étant donné cet effet :\n\n```\nconst user = signal(\"Ada\");\nconst debug = signal(true);\neffect(() => {\n  console.log(user(), untracked(() => debug()));\n});\n```\n\nQuels changements de signaux planifient à nouveau l’effet ?",
    "options": [
      "debug uniquement",
      "user et debug tous deux",
      "Aucun des deux signaux",
      "user uniquement"
    ],
    "correctIndex": 3,
    "explanation": "Le signal user est lu normalement et devient une dépendance. Le signal debug est lu dans untracked, donc il n’est pas suivi.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Étant donné ce flux :\n\n```\nof(1, 2)\n  .pipe(switchMap(value => of(value * 10)))\n  .subscribe(console.log);\n```\n\nQu’est-ce qui est journalisé ?",
    "options": [
      "10 uniquement",
      "10 puis 20",
      "20 uniquement",
      "[10, 20] sous forme d’un seul tableau"
    ],
    "correctIndex": 1,
    "explanation": "switchMap s’abonne à l’observable interne pour chaque valeur source. Les deux observables internes synchrones se terminent, donc 10 et 20 sont émis.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst subject = new BehaviorSubject(1);\nsubject.next(2);\nsubject.subscribe(value => console.log(value));\n```\n\nQu’est-ce qui est journalisé au moment de l’abonnement ?",
    "options": [
      "Rien",
      "1",
      "2",
      "1 puis 2"
    ],
    "correctIndex": 2,
    "explanation": "BehaviorSubject stocke la valeur la plus récemment émise. La dernière valeur est 2, donc le nouvel abonné reçoit immédiatement 2.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Étant donné ce modèle de formulaire :\n\n```\nconst form = new FormGroup({\n  name: new FormControl(\"Ada\")\n});\nconsole.log(form.get(\"name\")?.value);\n```\n\nQu’est-ce qui est journalisé ?",
    "options": [
      "Ada",
      "undefined",
      "null",
      "FormControl"
    ],
    "correctIndex": 0,
    "explanation": "form.get renvoie le FormControl nommé, et value lit sa valeur actuelle. Le contrôle a été créé avec Ada.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Étant donné ce template dans un formulaire :\n\n```\n<input name=\"email\" [(ngModel)]=\"email\" required>\n```\n\nQue se passe-t-il lorsque name est supprimé ?",
    "options": [
      "La liaison fonctionne toujours parce que ngModel est standalone",
      "Angular crée automatiquement un FormGroup",
      "L’input devient un contrôle réactif",
      "Angular lève une erreur parce que ngModel dans un formulaire nécessite un name"
    ],
    "correctIndex": 3,
    "explanation": "NgForm enregistre les contrôles ngModel par nom. La suppression du name à l’intérieur d’un formulaire parent provoque une erreur de template.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Étant donné cette utilisation d’un pipe pur :\n\n```\n@Pipe({ name: \"first\" })\nclass FirstPipe implements PipeTransform {\n  transform(values: string[]) { return values[0]; }\n}\nTemplate: \"{{ items | first }}\"\nAprès items.push(\"new\"), que se passe-t-il ?\n```",
    "options": [
      "Le texte se met à jour immédiatement parce que les tableaux sont mutables",
      "Le texte reste inchangé jusqu’à l’assignation d’une nouvelle référence de tableau à items",
      "Le pipe lève une erreur parce qu’il est impur",
      "Angular désactive le pipe"
    ],
    "correctIndex": 1,
    "explanation": "Un pipe pur vérifie les références d’entrée. L’ajout dans le même tableau ne modifie pas la référence, donc le pipe n’est pas rappelé.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Étant donné cette directive :\n\n```\n@Directive({\n  selector: \"[appHighlight]\",\n  host: { \"[class.highlight]\": \"true\" }\n})\nexport class HighlightDirective {}\n```\n\nQue se passe-t-il aux éléments avec appHighlight ?",
    "options": [
      "Ils reçoivent un écouteur de clic",
      "Ils sont supprimés du DOM",
      "Ils reçoivent la classe CSS highlight",
      "Ils deviennent des contrôles de formulaire"
    ],
    "correctIndex": 2,
    "explanation": "La liaison de classe hôte s’évalue à true. Angular ajoute la classe highlight à chaque élément hôte correspondant au sélecteur de la directive.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives",
      "host-binding"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Étant donné ce template :\n\n```\n<ul>\n  <li *ngFor=\"let item of items; index as i\">{{ i }}: {{ item }}</li>\n</ul>\n```\n\nSi items vaut [\"a\", \"b\"], qu’est-ce qui est rendu ?",
    "options": [
      "<li>0: a</li><li>1: b</li>",
      "<li>a</li><li>b</li>",
      "<li>1: a</li><li>2: b</li>",
      "Une erreur de compilation parce que index ne peut pas être aliasé"
    ],
    "correctIndex": 0,
    "explanation": "L’alias d’index i reçoit la position basée sur zéro de chaque élément. Le template affiche l’index, deux-points, puis l’élément.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives",
      "templates"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Étant donné cette liaison :\n\n```\n<div [ngClass]=\"{ active: isActive, disabled: isDisabled }\"></div>\n```\n\nSi isActive vaut true et isDisabled vaut false, quelles classes sont appliquées ?",
    "options": [
      "disabled uniquement",
      "active et disabled",
      "Aucune classe",
      "active uniquement"
    ],
    "correctIndex": 3,
    "explanation": "NgClass applique les clés dont les valeurs sont truthy. Seul active vaut true dans l’objet fourni.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "templates"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Étant donné ce code de composant :\n\n```\n@Component({\n  template: \"{{ name }}\"\n})\nclass DemoComponent {\n  name: string | null = null;\n}\n```\n\nQuel texte est rendu ?",
    "options": [
      "null",
      "un texte vide",
      "undefined",
      "Un TypeError"
    ],
    "correctIndex": 1,
    "explanation": "L’interpolation Angular convertit null et undefined en chaîne vide. Aucune erreur n’est levée pour une liaison null.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Étant donné ce template :\n\n```\n@Component({ template: '<button (click)=\"save($event)\">Save</button>' })\nclass DemoComponent {\n  save(event: Event) { console.log(event.type); }\n}\n```\n\nQu’est-ce qui est journalisé après un clic ?",
    "options": [
      "undefined",
      "Save",
      "click",
      "Un objet MouseEvent ne peut pas être passé à des méthodes"
    ],
    "correctIndex": 2,
    "explanation": "La variable $event est l’objet d’événement DOM d’un écouteur de clic natif. Sa propriété type est la chaîne click.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates",
      "components"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Étant donné ce template :\n\n```\n<app-profile></app-profile>\n@Component({\n  selector: \"app-profile\",\n  template: \"{{ user }}\"\n})\nclass ProfileComponent {\n  @Input({ required: true }) user = \"\";\n}\n```\n\nQue se passe-t-il pendant la compilation du template ?",
    "options": [
      "Angular signale que l’input requis user est manquant",
      "Angular affiche un texte vide parce que user a une valeur par défaut",
      "Angular crée un ProfileComponent par défaut sans inputs",
      "Le template se compile mais lève une erreur au moment de l’exécution"
    ],
    "correctIndex": 0,
    "explanation": "Les inputs requis doivent être liés dans chaque template utilisant le composant. L’élément app-profile omet user, donc Angular signale l’input manquant.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Étant donné ce composant :\n\n```\nclass DemoComponent implements OnInit, OnDestroy {\n  ngOnInit() { console.log(\"init\"); }\n  ngOnDestroy() { console.log(\"destroy\"); }\n}\n```\n\nQuels journaux se produisent lorsque le composant est créé puis supprimé ?",
    "options": [
      "destroy uniquement",
      "init à chaque détection de changements et destroy une fois",
      "Aucun journal sans Zone.js",
      "init une fois après la définition des inputs, puis destroy lors de la suppression"
    ],
    "correctIndex": 3,
    "explanation": "ngOnInit s’exécute une fois après qu’Angular a initialisé les inputs du composant. ngOnDestroy s’exécute lorsque Angular supprime le composant.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "components"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Étant donné ce service :\n\n```\n@Injectable({ providedIn: \"root\" })\nexport class CacheService {\n  hits = 0;\n}\n```\n\nDeux composants standalone injectent CacheService. Que reçoivent-ils ?",
    "options": [
      "Deux instances sans rapport",
      "La même instance de l’injecteur racine",
      "Une erreur parce que les services racine ne peuvent pas être injectés dans des composants",
      "Une nouvelle instance à chaque cycle de détection de changements"
    ],
    "correctIndex": 1,
    "explanation": "providedIn root enregistre le service auprès de l’injecteur racine. Tous les consommateurs de la même application partagent cette instance.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Étant donné ce NgModule :\n\n```\n@NgModule({\n  imports: [CommonModule],\n  exports: [CommonModule, CardComponent],\n  declarations: [CardComponent]\n})\nexport class SharedModule {}\n```\n\nQu’est-ce qu’un module qui importe SharedModule peut utiliser ?",
    "options": [
      "Uniquement CardComponent, pas les directives de CommonModule",
      "Rien tant qu’il n’importe pas aussi CommonModule",
      "CardComponent et les directives de CommonModule",
      "Uniquement la liste de providers de SharedModule"
    ],
    "correctIndex": 2,
    "explanation": "Le tableau exports rend à la fois CardComponent et le CommonModule importé disponibles pour les importateurs. Les modules importés ne sont pas automatiquement réexportés sauf s’ils sont listés.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Étant donné ce composant :\n\n```\n@Component({ template: \"<p #message>Hi</p>\" })\nclass DemoComponent {\n  message = viewChild.required<ElementRef>(\"message\");\n}\nQuand message() peut-il être lu en toute sécurité pour la première fois ?\n```",
    "options": [
      "Après l’initialisation de la vue",
      "Dans le constructeur",
      "Avant qu’Angular crée le composant",
      "Uniquement après la destruction du composant"
    ],
    "correctIndex": 0,
    "explanation": "Les requêtes de vue se résolvent après qu’Angular a créé la vue du composant. Une requête requise lève une erreur si elle est lue avant l’existence du résultat.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Étant donné cette directive :\n\n```\n@Directive({\n  selector: \"[appActive]\",\n  host: { \"[class.active]\": \"isActive\" }\n})\nclass ActiveDirective { isActive = true; }\n```\n\nQuelle classe est appliquée à l’hôte ?",
    "options": [
      "Aucune classe parce que les liaisons hôte nécessitent des signaux",
      "active uniquement après un clic",
      "disabled",
      "active"
    ],
    "correctIndex": 3,
    "explanation": "L’expression de liaison hôte isActive vaut true. Angular ajoute donc la classe active à l’élément hôte.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "directives"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Étant donné cet input et ce template :\n\n```\nclass ToggleComponent {\n  @Input({ transform: booleanAttribute }) enabled = false;\n}\n@Component({ template: \"<app-toggle enabled></app-toggle>\" })\nclass HostComponent {}\n```\n\nQue vaut enabled dans ToggleComponent ?",
    "options": [
      "false",
      "true",
      "La chaîne vide",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "La transformation booleanAttribute convertit un attribut statique vide en true. L’input enabled reçoit donc true.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs",
      "templates"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Étant donné ce provider bootstrap :\n\n```\nbootstrapApplication(AppComponent, {\n  providers: [provideZoneChangeDetection({ eventCoalescing: true })]\n});\n```\n\nQue modifie eventCoalescing ?",
    "options": [
      "Il désactive toute détection de changements.",
      "Il force une détection de changements par événement DOM.",
      "Il regroupe plusieurs événements en une seule exécution de détection de changements.",
      "Il supprime le besoin de composants OnPush."
    ],
    "correctIndex": 2,
    "explanation": "La coalescence Zone.js combine plusieurs événements rapprochés en un seul passage de détection de changements Angular. Cela réduit les vérifications en double.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Étant donné ce composant enfant :\n\n```\n@Component({ template: '<button (click)=\"save.emit(1)\">Save</button>' })\nclass ChildComponent { @Output() save = new EventEmitter<number>(); }\nTemplate parent : <app-child (save)=\"total += $event\"></app-child>\n```\n\nSi total démarre à 0 et que le bouton est cliqué, que vaut total ?",
    "options": [
      "1",
      "0",
      "L’objet EventEmitter",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "L’enfant émet le nombre 1 depuis l’output save. Le gestionnaire du parent ajoute la valeur émise à total.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components",
      "data-binding"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Que fait ViewEncapsulation.ShadowDom pour les styles d'un composant ?",
    "options": [
      "Elle désactive tous les styles du composant jusqu'à leur ajout dans index.html",
      "Elle copie les styles du composant dans une feuille de style globale partagée",
      "Elle limite les styles à l'arbre shadow DOM du composant, de sorte qu'ils ne fuient pas vers les autres composants",
      "Elle fait s'appliquer les styles du composant à tous les éléments du document"
    ],
    "correctIndex": 2,
    "explanation": "L'encapsulation ShadowDom rattache les styles à la frontière shadow du composant. Contrairement au mode émulé par défaut, les sélecteurs correspondants hors de cet arbre shadow ne sont pas affectés, et les styles globaux n'y entrent pas simplement.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une variable de référence de template comme #box dans un template ?",
    "options": [
      "Une propriété de composant créée automatiquement à partir du texte de l'élément",
      "Un handle nommé vers un élément ou une instance de directive, utilisable ailleurs dans le même template",
      "Une classe CSS qu'Angular applique à l'élément",
      "Un paramètre de route disponible pour chaque composant enfant"
    ],
    "correctIndex": 1,
    "explanation": "Une variable de référence de template se déclare avec #nom et peut être transmise à des gestionnaires d'événements ou à des liaisons de propriété dans ce template. Sa valeur est l'élément lui-même, sauf si une directive exporte une autre valeur avec exportAs.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Quand faut-il utiliser la liaison d'attribut comme [attr.aria-label] plutôt que la liaison de propriété ?",
    "options": [
      "Chaque fois qu'une valeur vient d'une propriété de composant",
      "Lorsqu'on définit un attribut HTML sans propriété DOM correspondante, ou lorsque la valeur de l'attribut doit être une chaîne",
      "Uniquement dans les formulaires gérés par NgModel",
      "Uniquement pour les attributs sur l'élément hôte du composant"
    ],
    "correctIndex": 1,
    "explanation": "La liaison de propriété définit une propriété DOM ; la liaison d'attribut définit l'attribut HTML littéral. Les attributs sans propriété correspondante, ou les attributs aria/data qui doivent être rendus comme des chaînes, nécessitent [attr.nom].",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Que fait le suffixe d'unité dans une liaison de style comme [style.width.px] ?",
    "options": [
      "Il convertit la valeur de pixels en pourcentage",
      "Il répète le style pour chaque pixel de largeur",
      "Il lie la propriété width au lieu du style CSS",
      "Il ajoute l'unité px à une valeur numérique avant de l'appliquer au style"
    ],
    "correctIndex": 3,
    "explanation": "Le suffixe .unité dans [style.prop.unit] fait ajouter par Angular cette unité lorsque la valeur liée est numérique. Sans lui, un nombre n'a pas d'unité et le navigateur peut ignorer la déclaration.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "En quoi se désassemble la liaison bidirectionnelle [(value)] ?",
    "options": [
      "Une liaison de propriété [value] plus une liaison d'événement pour l'output correspondant (valueChange)",
      "Une directive ngModel plus un contrôle de formulaire nommé value",
      "Une directive structurelle qui affiche ou masque l'élément",
      "Deux liaisons de propriété, une pour la lecture et une pour l'écriture"
    ],
    "correctIndex": 0,
    "explanation": "La syntaxe banana-in-a-box combine la liaison de propriété [value] et la liaison d'événement (valueChange). Les liaisons bidirectionnelles personnalisées exigent donc un input et un output correspondant nommé <input>Change.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "inputs-outputs"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Pour ngTemplateOutlet, que fournit l'objet de contexte facultatif ?",
    "options": [
      "Les paramètres de route du composant de l'outlet",
      "Un nouvel scope d'injection de dépendances pour le template",
      "Des valeurs exposées au template via les variables let- déclarées dans le ng-template",
      "L'élément DOM devant lequel le template est inséré"
    ],
    "correctIndex": 2,
    "explanation": "ngTemplateOutlet instancie le template référencé et lui transmet un objet de contexte. Le template déclare une variable let- pour chaque entrée de contexte qu'il veut recevoir.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Qu'advient-il du contenu d'un ng-template jamais instancié ?",
    "options": [
      "Il est rendu comme un commentaire visible dans la page",
      "Angular lève une erreur parce que le template est inutilisé",
      "Il est analysé mais non rendu dans le DOM",
      "Il remplace l'élément qui déclare le template"
    ],
    "correctIndex": 2,
    "explanation": "ng-template ne définit qu'un fragment de template réutilisable. Rien n'apparaît dans le DOM tant qu'une directive structurelle ou ngTemplateOutlet n'en crée pas une vue embarquée.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Dans une microsyntaxe comme *ngFor avec let i = index, que lie cette déclaration ?",
    "options": [
      "Un champ de composant nommé i qui persiste entre les rendus",
      "Un pipe nommé index appliqué à items",
      "Une variable locale de template i liée à la valeur de contexte index de la vue embarquée",
      "Un index de route utilisé par le routeur"
    ],
    "correctIndex": 2,
    "explanation": "La microsyntaxe des directives structurelles étend let-x = y en une variable locale liée à l'entrée y du contexte de la vue embarquée. D'autres valeurs de contexte comme first, last, even et odd peuvent se lier de la même façon.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Qu'une directive structurelle personnalisée doit-elle injecter pour créer des vues embarquées à partir de son template ?",
    "options": [
      "HttpClient et Router pour qu'elle puisse récupérer la vue",
      "Uniquement ChangeDetectorRef et NgZone",
      "TemplateRef pour le template hôte et ViewContainerRef pour le point d'insertion",
      "Uniquement ElementRef et Renderer2"
    ],
    "correctIndex": 2,
    "explanation": "Une directive structurelle reçoit le template via TemplateRef et le conteneur via ViewContainerRef. Elle appelle ensuite createEmbeddedView sur le conteneur pour rendre des copies du template.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Que fait l'ancienne fonction trackBy de *ngFor, comme le fait une expression track de @for ?",
    "options": [
      "Elle trie les éléments avant de les rendre",
      "Elle donne à Angular une identité stable pour chaque élément afin que le DOM existant et l'état des vues puissent être réutilisés",
      "Elle limite le nombre d'éléments rendus à la fois",
      "Elle supprime les doublons de la collection"
    ],
    "correctIndex": 1,
    "explanation": "trackBy (et track de @for) identifie les éléments entre les mises à jour par une clé plutôt que par position. Un réordonnancement déplace alors les vues existantes au lieu de les recréer, préservant le focus et l'état interne.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "control-flow"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Qu'accepte [ngStyle] et qu'applique-t-il à son élément hôte ?",
    "options": [
      "Une liste de noms de classes séparés par des virgules",
      "Une URL vers une feuille de style externe",
      "Un objet (ou null) associant des propriétés CSS à des valeurs, qui met à jour les styles lorsque l'objet change",
      "Uniquement la seule propriété de style nommée color"
    ],
    "correctIndex": 2,
    "explanation": "NgStyle applique chaque paire clé/valeur comme style en ligne et met à jour l'élément lorsque l'objet lié change. Les clés peuvent inclure un suffixe d'unité comme width.px, et null efface les styles précédemment définis.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "data-binding"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Que sont les arguments séparés par deux-points dans une expression de pipe comme value | slice:1:3 ?",
    "options": [
      "Des arguments supplémentaires transmis à la méthode transform du pipe après la valeur d'entrée",
      "Des options nommées comparées au nom du pipe",
      "Des paramètres de route consommés par le pipe",
      "Des pseudo-classes CSS appliquées au résultat"
    ],
    "correctIndex": 0,
    "explanation": "Les arguments après le nom du pipe sont séparés par des deux-points et transmis, dans l'ordre, après la valeur pipée à transform(value, ...args). Ce sont des expressions de template, elles peuvent donc référencer l'état du composant.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Quand un pipe impur (pure: false) est-il utile malgré son exécution à chaque passage de détection de changements ?",
    "options": [
      "Pour faire exécuter un pipe une seule fois au démarrage",
      "Pour empêcher Angular de vérifier le composant",
      "Pour remplacer le nom du pipe dans les templates",
      "Pour les valeurs temporelles ou basées sur des flux qui doivent se rafraîchir même si leur référence d'entrée ne change jamais"
    ],
    "correctIndex": 3,
    "explanation": "Un pipe pur ne se réexécute que lorsque sa référence d'entrée change, ce qui convient aux données immuables. Un pipe impur est réévalué à chaque cycle de détection de changements, utile pour des valeurs comme l'heure actuelle ou les résultats du pipe async, au prix d'une performance moindre.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "À quoi ressemble l'argument digitsInfo des pipes numériques comme currency, par exemple '1.2-2' ?",
    "options": [
      "Un motif de date pour formater les horodatages",
      "Chiffres entiers minimums . chiffres fractionnaires minimums - chiffres fractionnaires maximums",
      "Le nombre de nouvelles tentatives HTTP pour une requête",
      "Une plage de valeurs acceptées par le pipe"
    ],
    "correctIndex": 1,
    "explanation": "digitsInfo a la forme minIntegerDigits.minFractionDigits-maxFractionDigits. Par exemple '1.2-2' affiche au moins un chiffre entier et exactement deux chiffres fractionnaires après arrondi.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Que fait le pipe titlecase sur une chaîne comme 'the quick brown' ?",
    "options": [
      "Il met en majuscules toutes les lettres de la chaîne",
      "Il met en majuscule la première lettre de chaque mot et en minuscules les lettres restantes",
      "Il met en majuscule uniquement le tout premier mot",
      "Il inverse l'ordre des mots"
    ],
    "correctIndex": 1,
    "explanation": "TitleCasePipe met chaque mot en titre en utilisant les frontières de mots de la locale. Il met le reste de chaque mot en minuscules, contrairement à une transformation qui capitalise uniquement la première lettre.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Quelle est la différence entre providedIn: 'root' et providedIn: 'any' pour un service chargé paresseusement ?",
    "options": [
      "'any' crée une nouvelle instance à chaque injection",
      "'root' est limité à un seul composant",
      "'any' enregistre le service dans l'injecteur qui le charge en premier, tandis que 'root' utilise toujours l'injecteur racine",
      "'any' désactive l'injection de dépendances pour le service"
    ],
    "correctIndex": 2,
    "explanation": "providedIn: 'any' se comporte comme 'root' mais est enregistré dans le premier injecteur qui charge le service, y compris un injecteur de fonctionnalité paresseuse. Cela peut créer une instance distincte par contexte paresseux au lieu d'un singleton unique pour toute l'application.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services",
      "lazy-loading"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Où la fonction inject() peut-elle être appelée en dehors d'un constructeur ?",
    "options": [
      "Uniquement dans les méthodes de classe après la construction",
      "Uniquement dans les constructeurs, jamais ailleurs",
      "Dans un initialiseur de champ ou dans une fonction exécutée dans un contexte d'injection, comme un garde de route",
      "Uniquement dans les templates"
    ],
    "correctIndex": 2,
    "explanation": "inject() résout les dépendances lorsqu'elle est appelée dans un contexte d'injection : un constructeur, un initialiseur de champ ou un rappel du framework comme un garde, un intercepteur ou un effet. L'appeler plus tard, hors de ce contexte, lève une erreur.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Quand un InjectionToken est-il utile pour fournir une dépendance ?",
    "options": [
      "Pour remplacer les routes dans la configuration du routeur",
      "Pour marquer un service comme fourni à la racine",
      "Pour déclarer un input de composant",
      "Lorsque la dépendance n'a pas de classe à utiliser comme token, comme une valeur de configuration ou une interface"
    ],
    "correctIndex": 3,
    "explanation": "Un InjectionToken<T> est un token d'exécution pour les valeurs sans constructeur de classe, comme les objets simples ou la configuration typée par une interface. Les providers enregistrent les valeurs sous le token et les consommateurs injectent le token.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Que fait l'option optional: true dans inject(Token, { optional: true }) lorsqu'aucun provider n'existe ?",
    "options": [
      "Elle retourne null au lieu de lever une erreur",
      "Elle crée automatiquement une nouvelle instance",
      "Elle fait de la dépendance un singleton",
      "Elle marque le provider comme chargé paresseusement"
    ],
    "correctIndex": 0,
    "explanation": "Avec optional: true, inject retourne null si aucun provider n'est trouvé plutôt que de lever une NullInjectorError. Cela reflète l'ancien décorateur @Optional() pour les dépendances possiblement non enregistrées.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "decorators"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Qu'enregistre un provider comme { provide: Logger, useFactory: () => createLogger() } ?",
    "options": [
      "Une classe qu'Angular instancie sans arguments",
      "Une instance existante réutilisée depuis un autre token",
      "Une fonction factory dont la valeur de retour fournit la dépendance Logger",
      "Un module chargé paresseusement contenant Logger"
    ],
    "correctIndex": 2,
    "explanation": "useFactory enregistre une fonction ; Angular l'appelle (dans un contexte d'injection, donc elle peut injecter d'autres tokens) et utilise la valeur retournée comme dépendance. Utilisez useClass pour une classe à instancier et useValue pour une valeur existante.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Que fait { provide: NewToken, useExisting: OldToken } dans un tableau providers ?",
    "options": [
      "Il enregistre NewToken comme alias qui se résout vers la même instance que OldToken",
      "Il copie la valeur de OldToken au démarrage de l'app",
      "Il remplace OldToken partout dans l'app",
      "Il charge OldToken paresseusement à la première utilisation"
    ],
    "correctIndex": 0,
    "explanation": "useExisting fait d'un token un alias d'un autre provider. Les deux tokens se résolvent vers l'instance identique, ce qui est utile lorsqu'une bibliothèque attend un token que votre app fournit déjà.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Que permet multi: true sur des providers pour le même token ?",
    "options": [
      "Elle crée des injecteurs enfants distincts par provider",
      "Elle restreint le token aux routes chargées paresseusement",
      "Elle collecte toutes les valeurs enregistrées en un seul tableau injecté comme une seule dépendance",
      "Elle fait que le dernier enregistrement remplace les précédents"
    ],
    "correctIndex": 2,
    "explanation": "Avec multi: true, plusieurs providers pour un token se combinent en un tableau. Les intercepteurs sont couramment enregistrés ainsi, de sorte que de nombreux intercepteurs peuvent coexister sous HTTP_INTERCEPTORS.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "interceptors"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Si un composant liste un service dans son propre tableau providers au lieu de providedIn: 'root', qu'est-ce qui change ?",
    "options": [
      "Ce composant et ses descendants obtiennent leur propre instance, qui masque celle de la racine",
      "Le service devient indisponible pour les composants enfants",
      "Angular crée une nouvelle instance à chaque rendu",
      "Le service est enregistré globalement pour toute l'app"
    ],
    "correctIndex": 0,
    "explanation": "Les providers sur un composant créent une instance dans le scope de l'injecteur de ce composant. Les descendants la partagent, mais les frères recevant chacun le provider limité au composant obtiennent des instances distinctes plutôt que le singleton racine.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Que sert @ContentChild à interroger ?",
    "options": [
      "Uniquement les éléments dans le propre template du composant",
      "Le contenu projeté par le parent qui correspond à la requête, disponible plus tôt dans le cycle de vie que le contenu de vue",
      "Les composants de route gérés par le routeur",
      "Les nœuds DOM créés par des directives structurelles"
    ],
    "correctIndex": 1,
    "explanation": "@ContentChild (et la requête signal contentChild) trouve les nœuds projetés entre les balises du composant par son parent. Parce que ce contenu vient du parent, il est disponible dès ngAfterContentInit, avant que la vue soit entièrement initialisée.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "content-projection"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Après quoi ngAfterContentInit s'exécute-t-il, et à quoi sert-il ?",
    "options": [
      "Les enfants de la vue finissent de se rendre ; utilisé pour des lectures DOM",
      "Angular initialise le contenu projeté ; les hooks y peuvent lire les résultats de @ContentChild",
      "Le composant est en cours de destruction ; utilisé pour le nettoyage",
      "Il s'exécute avant le constructeur"
    ],
    "correctIndex": 1,
    "explanation": "Les enfants projetés (de contenu) sont initialisés avant ngAfterContentInit, c'est donc le premier point sûr pour lire fiablement les requêtes @ContentChild.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "content-projection"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Quand faut-il implémenter ngDoCheck plutôt que de compter sur ngOnChanges ?",
    "options": [
      "Pour chaque input de chaque composant",
      "Uniquement pour remplacer ngOnInit",
      "Lorsqu'on détecte des changements dans une collection mutable ou un autre état qu'Angular ne peut pas voir par référence",
      "Lorsque le composant utilise exclusivement des signaux"
    ],
    "correctIndex": 2,
    "explanation": "ngOnChanges ne se déclenche que lorsque les références d'inputs changent. ngDoCheck s'exécute à chaque cycle de détection de changements et, combiné à un IterableDiffer, permet à un composant de détecter des mutations sur place comme les ajouts à un tableau.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Que contient l'objet SimpleChanges transmis à ngOnChanges pour chaque input modifié ?",
    "options": [
      "Uniquement la nouvelle valeur et l'élément DOM de l'input",
      "Une liste des paramètres de route modifiés",
      "Le HTML complet du template du composant",
      "Les valeurs précédente et actuelle, plus un indicateur firstChange pour la liaison initiale"
    ],
    "correctIndex": 3,
    "explanation": "ngOnChanges reçoit un SimpleChange par input modifié avec previousValue, currentValue et firstChange === true à la première affectation. Il ne se déclenche à nouveau que lorsqu'une référence d'input change.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Pourquoi écrire dans un état lié pendant ngAfterViewChecked est-il risqué ?",
    "options": [
      "Angular interdit tous les effets secondaires dans les hooks de cycle de vie",
      "Cela empêche ngOnInit de jamais s'exécuter",
      "Cela peut planifier un autre contrôle et déclencher des erreurs ExpressionChangedAfterItHasBeenChecked ou des boucles",
      "Cela supprime le template du composant"
    ],
    "correctIndex": 2,
    "explanation": "Muter des liaisons pendant un contrôle peut faire différer la valeur rendue de ce que le contrôle juste terminé a vu. Angular détecte cela en mode développement et lève ExpressionChangedAfterItHasBeenCheckedError.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "change-detection"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Que garantit DestroyRef.onDestroy(callback) par rapport à l'implémentation de ngOnDestroy ?",
    "options": [
      "Il s'exécute avant le constructeur du composant",
      "Il s'exécute à chaque passage de détection de changements",
      "Le rappel s'exécute lorsque l'injecteur ou le composant associé est détruit, sans implémenter d'interface",
      "Il remplace le besoin de se désabonner des flux"
    ],
    "correctIndex": 2,
    "explanation": "S'enregistrer auprès de DestroyRef est l'équivalent fonctionnel et favorable à la composition de la logique de nettoyage. takeUntilDestroyed s'appuie dessus, et les rappels s'exécutent lorsque le contexte d'injection est détruit.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "dependency-injection"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Que doit satisfaire une fonction utilisée comme transformée d'input (par exemple booleanAttribute) ?",
    "options": [
      "Elle retourne un Observable de la valeur d'input",
      "Elle doit être une méthode de la classe du composant",
      "Elle accepte la valeur chaîne liée et retourne le type d'input transformé avant l'affectation",
      "Elle s'exécute après ngOnInit à chaque contrôle"
    ],
    "correctIndex": 2,
    "explanation": "Les transformées d'input sont des fonctions pures appliquées à la valeur entrante avant son stockage sur l'input. booleanAttribute convertit un attribut nu (chaîne vide) en true et la chaîne littérale 'false' en false, imitant les attributs booléens HTML.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Quel output supplémentaire un signal model() déclare-t-il automatiquement ?",
    "options": [
      "Un contrôle de formulaire généré automatiquement",
      "Une nouvelle route pour le composant",
      "Un ChangeDetectorRef pour l'élément hôte",
      "Un output <nom>Change émis chaque fois que la valeur du modèle est définie depuis l'intérieur du composant"
    ],
    "correctIndex": 3,
    "explanation": "model() crée un input signal inscriptible plus un output compagnon nommé d'après l'input plus Change (pour value, valueChange). C'est cet appariement qui fait fonctionner la liaison bidirectionnelle [(value)] avec les signaux.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Par quoi commence l'ordre correct du cycle de vie d'un composant avec des inputs liés ?",
    "options": [
      "Constructeur, puis ngOnChanges, puis ngOnInit, puis ngDoCheck",
      "ngOnInit, puis constructeur, puis ngOnChanges",
      "ngAfterViewInit, puis ngOnInit, puis ngOnChanges",
      "ngOnDestroy, puis ngDoCheck, puis ngOnInit"
    ],
    "correctIndex": 0,
    "explanation": "Angular construit l'instance, applique les premières liaisons d'inputs (déclenchant ngOnChanges), appelle ngOnInit, puis exécute ngDoCheck à chaque passage avant les hooks de contenu et de vue.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Pour un composant OnPush, pourquoi la mutation d'une propriété d'un objet @Input sans changer sa référence ne met-elle pas à jour la vue ?",
    "options": [
      "Angular gèle profondément tous les objets d'input",
      "Les composants OnPush ne se rendent jamais à nouveau",
      "L'enfant doit appeler ngOnChanges manuellement",
      "OnPush compare les références d'inputs ; la même référence est traitée comme inchangée"
    ],
    "correctIndex": 3,
    "explanation": "OnPush suppose des inputs immuables : si la référence est identique, Angular saute le contrôle de cet arbre. Produire une nouvelle référence d'objet (ou marquer pour contrôle) est nécessaire pour que la mise à jour se rende.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "inputs-outputs"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Que fait ChangeDetectorRef.detach() ?",
    "options": [
      "Il détache définitivement le composant du DOM",
      "Il désabonne tous les Observables du composant",
      "Il fait passer le composant à la stratégie Default",
      "Il retire l'arbre du composant de la détection automatique de changements jusqu'à l'appel de reattach()"
    ],
    "correctIndex": 3,
    "explanation": "detach() exclut l'arbre des parcours de détection de changements, tandis que detectChanges() peut toujours l'exécuter manuellement et de façon synchrone. reattach() reprend le contrôle automatique de l'arbre.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Dans une app zonée, que notifie l'événement onStable de NgZone ?",
    "options": [
      "Les signaux ne changent plus nulle part dans l'app",
      "Le routeur termine une navigation",
      "Les requêtes HTTP retournent le statut 200",
      "La zone Angular devient stable : il ne reste aucune microtâche, minuterie ou tâche en attente"
    ],
    "correctIndex": 3,
    "explanation": "onStable émet lorsque les compteurs de tâches de la zone se vident et qu'Angular est inactif. Les tests et bibliothèques l'utilisent pour savoir que le travail asynchrone dans la zone est terminé.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Que contrôle une fonction d'égalité personnalisée passée à signal(initial, { equal }) ?",
    "options": [
      "La façon dont le signal est sérialisé en JSON",
      "Si le signal peut être lu dans les templates",
      "La valeur initiale utilisée sur le serveur",
      "Si la définition d'une valeur compte comme un changement et notifie les consommateurs"
    ],
    "correctIndex": 3,
    "explanation": "Par défaut, les signaux comparent avec Object.is. Une fonction equal personnalisée peut supprimer les notifications lorsqu'une nouvelle valeur est considérée équivalente, empêchant les réexécutions en aval des computed et des effets.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Qu'ajoute linkedSignal par rapport à un signal inscriptible simple ?",
    "options": [
      "Un signal inscriptible dont la valeur se réinitialise depuis une expression source chaque fois que cette source change",
      "Un signal qui ne peut être lu que dans les effets",
      "Une synchronisation automatique avec l'URL",
      "Un signal adossé à localStorage"
    ],
    "correctIndex": 0,
    "explanation": "linkedSignal(source, computation) reste inscriptible localement mais se recalcule depuis la source chaque fois que la valeur source change — utile pour un état éditable dérivé d'un input. Les signaux simples ne se resynchronisent jamais d'eux-mêmes.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Que retourne toObservable(signalRef), et quand émet-il ?",
    "options": [
      "Une Promise résolue avec la valeur initiale du signal",
      "Un Observable qui n'émet que sur abonnement manuel",
      "Un Observable qui n'émet qu'une fois lorsque le signal se termine",
      "Un Observable qui émet la valeur du signal chaque fois que le signal change"
    ],
    "correctIndex": 3,
    "explanation": "toObservable fait le pont entre les signaux inscriptibles/en lecture et les flux RxJS dans un contexte d'injection. Il émet la valeur actuelle à l'abonnement et à chaque changement, et se termine lorsque le contexte est détruit.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "En quoi afterRenderEffect diffère-t-il de effect() ?",
    "options": [
      "Il exécute son rappel après que le composant actuel s'est rendu dans le DOM",
      "Il s'exécute avant les constructeurs pendant le bootstrap",
      "Il remplace entièrement la détection de changements",
      "Il s'exécute sur le serveur pendant le SSR"
    ],
    "correctIndex": 0,
    "explanation": "afterRenderEffect planifie un travail à exécuter après le rendu, ce qui le rend sûr pour les lectures et écritures DOM dépendant de la vue terminée. effect() simple s'exécute hors rendu et n'a aucune garantie de voir le DOM mis à jour.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Que fait différemment un opérateur defer RxJS par rapport à of(...) pour son producteur ?",
    "options": [
      "Il retarde toutes les émissions d'un tick",
      "Il invoque la factory Observable à neuf pour chaque abonnement",
      "Il partage un abonnement unique entre tous les observateurs",
      "Il se termine sans émettre aucune valeur"
    ],
    "correctIndex": 1,
    "explanation": "defer appelle sa factory par abonné, de sorte que chaque abonnement obtient une logique de création indépendante — utile lorsque le producteur dépend de l'état au moment de l'abonnement plutôt qu'au moment de la création.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Dans shareReplay({ bufferSize: 1, refCount: true }), que change refCount: true ?",
    "options": [
      "Il limite la relecture à une seconde de valeurs",
      "Il garantit exactement un abonné à la fois",
      "Lorsque le nombre d'abonnés tombe à zéro, la source se désabonne et le tampon de relecture se réinitialise",
      "Il désactive la relecture pour les abonnés tardifs"
    ],
    "correctIndex": 2,
    "explanation": "Avec refCount, la source partagée se connecte au premier abonné et se déconnecte lorsque le dernier part, en effaçant les valeurs tamponnées. Sans lui, la source reste abonnée indéfiniment après l'arrivée du premier abonné.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Qu'émet un AsyncSubject à ses abonnés ?",
    "options": [
      "Chaque valeur immédiatement, comme un Subject",
      "Uniquement la dernière valeur avant la complétion, et seulement lorsqu'il se termine",
      "La valeur initiale plus toutes les valeurs suivantes",
      "Rien jusqu'à son erreur, puis l'erreur"
    ],
    "correctIndex": 1,
    "explanation": "AsyncSubject tamponne uniquement la dernière valeur et l'émet uniquement lorsque complete() est appelé. Les abonnés à un AsyncSubject déjà terminé reçoivent quand même cette valeur finale.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Que fait exhaustMap des nouvelles valeurs source pendant qu'un Observable interne est actif ?",
    "options": [
      "Il les ignore jusqu'à ce que l'Observable interne actuel se termine",
      "Il annule l'Observable interne actuel",
      "Il les met en file et les exécute dans l'ordre",
      "Il les fusionne concurremment"
    ],
    "correctIndex": 0,
    "explanation": "exhaustMap abandonne les émissions source pendant son occupation, contrairement à switchMap (annule l'actuel) ou concatMap (met en file). Il convient à des actions comme les clics de connexion où les répétitions pendant une requête en cours doivent être ignorées.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Qu'expose la QueryList retournée par @ViewChildren au-delà des éléments correspondants ?",
    "options": [
      "L'instance du composant parent pour chaque enfant",
      "Les données de route pour chaque élément correspondant",
      "L'injecteur qui a créé chaque enfant",
      "Un Observable changes qui émet chaque fois que l'ensemble des vues correspondantes change"
    ],
    "correctIndex": 3,
    "explanation": "QueryList est un itérable des instances de vues/directives correspondantes avec un flux changes. S'abonner à changes vous notifie lorsque des enfants sont ajoutés ou retirés dynamiquement, pas seulement au moment de la requête.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "En quoi @HostListener('window:resize') diffère-t-il d'un écouteur hôte 'resize' simple ?",
    "options": [
      "Il ne se déclenche que pendant le rendu côté serveur",
      "Il déclenche automatiquement la détection de changements deux fois",
      "Il écoute sur l'objet window plutôt que sur l'élément hôte",
      "Il retire l'écouteur après le premier redimensionnement"
    ],
    "correctIndex": 2,
    "explanation": "Les cibles HostListener peuvent être préfixées par window: ou document: pour écouter en dehors de l'élément hôte. Les noms simples écoutent sur l'élément auquel la directive est appliquée.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "directives"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Que provoque track $index dans @for lorsque des éléments sont retirés du milieu d'une liste ?",
    "options": [
      "Angular lève une erreur de clé dupliquée",
      "L'état local de la vue retirée passe à l'élément suivant",
      "Les vues sont appariées par position, de sorte que les vues survivantes sont réutilisées avec des valeurs d'éléments décalées",
      "Angular recrée chaque vue à chaque passage"
    ],
    "correctIndex": 2,
    "explanation": "Suivre par $index associe les vues à leur position, non à leur identité. Retirer un élément au milieu réutilise les vues par index, de sorte que l'état local par vue reste avec l'emplacement plutôt qu'avec l'élément.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Quel est un avantage clé de l'encapsulation émulée par défaut par rapport au CSS global pour les styles de composant ?",
    "options": [
      "Les styles du composant sont limités par des attributs générés, de sorte qu'ils ne s'appliquent qu'à l'intérieur de la vue de ce composant",
      "Les styles sont stockés dans le shadow DOM et totalement isolés des styles du document",
      "Les styles sont compilés en classes TypeScript",
      "Les styles sont intégrés dans le HTML du template"
    ],
    "correctIndex": 0,
    "explanation": "L'encapsulation émulée réécrit les sélecteurs avec des attributs uniques et place les styles dans la tête du document. Elle empêche la plupart des fuites involontaires tout en conservant l'héritage CSS normal et le comportement des outils.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Que fait différemment un tableau styles au niveau composant par rapport à styleUrl/styles dans @Component ?",
    "options": [
      "Les styles du tableau sont globaux à toute l'app",
      "Les tableaux de styles ne peuvent pas utiliser de fichiers préprocessés",
      "Rien fonctionnellement — les trois rattachent le CSS à ce composant ; le choix est organisationnel",
      "Les styles du tableau ne s'appliquent que sur le serveur"
    ],
    "correctIndex": 2,
    "explanation": "styles, styleUrl et styleUrls définissent tous les styles limités pour un composant. styleUrl est le raccourci moderne pour une seule feuille externe ; la forme tableau convient aux blocs en ligne.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Que permet inject(DestroyRef) dans un service au service ?",
    "options": [
      "Enregistrer un nettoyage qui s'exécute lorsque le scope d'injecteur du service est détruit",
      "S'abonner automatiquement aux changements de route",
      "Fournir le service dans l'injecteur racine",
      "Mettre en cache les réponses HTTP jusqu'à la destruction"
    ],
    "correctIndex": 0,
    "explanation": "DestroyRef est disponible dans tout contexte d'injection, y compris les services. Les services utilisent les rappels onDestroy pour se désabonner ou libérer des ressources lorsque leur injecteur est démantelé.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Pourquoi la lecture d'une propriété simple non suivie dans effect() peut-elle manquer des mises à jour ?",
    "options": [
      "Parce que les effets ne suivent que les lectures de signaux ; les propriétés simples ne créent aucune dépendance réactive",
      "Les effets ne s'exécutent qu'une fois par composant",
      "Angular interdit les propriétés simples dans les effets",
      "Les effets ne suivent que les propriétés définies avec update()"
    ],
    "correctIndex": 0,
    "explanation": "La réactivité vient de la lecture de signaux (ou de l'appel d'inputs signaux). Les champs simples ne notifient ni les effets ni les valeurs computed, donc un effet qui les lit ne se réexécutera pas lorsqu'ils changent.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Étant donné ce formulaire réactif :\n\n```\nconst form = new FormGroup({ name: new FormControl('Ada'), age: new FormControl(36) });\nform.patchValue({ age: 37 });\n```\n\nQue vaut form.value ?",
    "options": [
      "{ name: 'Ada', age: 36 }",
      "{ age: 37 }",
      "Une erreur parce que patchValue n'a reçu qu'une seule clé",
      "{ name: 'Ada', age: 37 }"
    ],
    "correctIndex": 3,
    "explanation": "patchValue ne définit que les clés fournies et laisse les autres contrôles inchangés. Contrairement à setValue, il n'exige pas une valeur pour chaque contrôle du groupe.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Étant donné ce FormArray :\n\n```\nconst tags = new FormArray([new FormControl('a')]);\ntags.push(new FormControl('b'));\ntags.removeAt(0);\n```\n\nQue contient tags.value ?",
    "options": [
      "['a']",
      "['a', 'b']",
      "[]",
      "['b']"
    ],
    "correctIndex": 3,
    "explanation": "push ajoute un contrôle et removeAt(0) retire le premier contrôle. Seule l'ancienne deuxième valeur, 'b', subsiste.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Étant donné ce contrôle :\n\n```\nconst code = new FormControl('AB12', [Validators.pattern(/^[A-Z]{2}[0-9]{2}$/)]);\n```\n\nQue vaut code.valid ?",
    "options": [
      "false, avec une erreur pattern",
      "false, avec une erreur required",
      "Une exception parce que pattern nécessite une chaîne",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "La valeur 'AB12' correspond à deux lettres majuscules suivies de deux chiffres, donc le validateur pattern réussit. Il signalerait une erreur { pattern: ... } pour une valeur non correspondante.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Étant donné un FormControl dont le seul validateur est un validateur asynchrone pas encore résolu, que vaut control.status pendant la vérification en attente ?",
    "options": [
      "PENDING",
      "VALID",
      "INVALID",
      "DISABLED"
    ],
    "correctIndex": 0,
    "explanation": "Pendant l'exécution des validateurs asynchrones, le statut du contrôle est PENDING. Il devient VALID ou INVALID lorsqu'ils se résolvent avec null ou avec des erreurs.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Étant donné ce formulaire piloté par template :\n\n```\n<form #f=\"ngForm\" (ngSubmit)=\"save(f)\">\n  <input name=\"city\" [(ngModel)]=\"city\" required>\n  <button>Save</button>\n</form>\n```\n\nSi city vaut 'Paris' et que l'utilisateur soumet, que reçoit save pour f.valid et f.value ?",
    "options": [
      "false et {}",
      "true et { ngModel: 'Paris' }",
      "true et { city: 'Paris' }",
      "undefined parce que ngModel nécessite un FormGroup"
    ],
    "correctIndex": 2,
    "explanation": "ngForm agrège les contrôles ngModel nommés dans son objet valeur, indexés par le name de chaque input. Avec une ville required non vide, le formulaire est valide et sa valeur est { city: 'Paris' }.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Étant donné ce formulaire réactif :\n\n```\nconst form = new FormGroup({ a: new FormControl('x'), b: new FormControl('y') });\nform.get('b')?.disable();\n```\n\nQue vaut form.value ?",
    "options": [
      "{ a: 'x', b: 'y' }",
      "{ a: 'x' }",
      "{ b: 'y' }",
      "Une erreur parce que les contrôles désactivés ne peuvent pas être dans un groupe"
    ],
    "correctIndex": 1,
    "explanation": "Les contrôles désactivés sont exclus de FormGroup.value (mais restent disponibles via getRawValue()). La valeur ne contient donc que le contrôle activé a.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Étant donné ce FormGroup :\n\n```\nconst form = new FormGroup({ name: new FormControl(''), city: new FormControl('') });\nQue se passe-t-il lorsque form.setValue({ name: 'Ada' }) est appelé ?\n```",
    "options": [
      "Il lève une erreur parce qu'une valeur pour city manque",
      "Il définit name et laisse silencieusement city inchangée",
      "Il définit les deux contrôles à 'Ada'",
      "Il marque tout le formulaire comme désactivé"
    ],
    "correctIndex": 0,
    "explanation": "setValue exige une valeur pour chaque contrôle ; les clés manquantes lèvent une erreur. patchValue est l'alternative indulgente qui autorise les objets partiels.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Étant donné ce formulaire réactif imbriqué :\n\n```\nconst form = new FormGroup({ address: new FormGroup({ city: new FormControl('Rome') }) });\nQue retourne form.get('address.city')?.value ?\n```",
    "options": [
      "'address.city'",
      "{ city: 'Rome' }",
      "'Rome'",
      "undefined parce que get ne fonctionne qu'au niveau supérieur"
    ],
    "correctIndex": 2,
    "explanation": "get() accepte un chemin pointé à travers les groupes et tableaux imbriqués et retourne le contrôle à ce chemin. Ici, il atteint le contrôle city dans le groupe address.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Étant donné un composant routé activé pour l'URL /user/42 et ce code :\n\n```\nconstructor(private route: ActivatedRoute) {}\nthis.route.paramMap.subscribe(p => console.log(p.get('id')));\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "42 comme nombre",
      "'user'",
      "'42'",
      "undefined parce que paramMap ne donne que les paramètres de requête"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres de route du chemin sont exposés comme chaînes via ActivatedRoute.paramMap. Pour /user/42, le paramètre id est la chaîne '42' ; convertissez avec Number() si un calcul est nécessaire.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Étant donné une navigation vers /search?q=angular&page=2 et ce code :\n\n```\nthis.route.queryParamMap.subscribe(p => console.log(p.get('q')));\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "'q=angular'",
      "2",
      "undefined parce que les paramètres de requête nécessitent HttpParams",
      "'angular'"
    ],
    "correctIndex": 3,
    "explanation": "ActivatedRoute.queryParamMap expose la chaîne de requête après '?' comme un ParamMap de chaînes. Le paramètre q donne donc 'angular'.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Étant donné cette route et ce composant activé :\n\n```\n{ path: 'user/:id', component: UserComponent, data: { title: 'Profile' } }\nthis.route.data.subscribe(d => console.log(d['title']));\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "L'instance UserComponent",
      "'Profile'",
      "'user/:id'",
      "undefined parce que data doit venir d'un resolver"
    ],
    "correctIndex": 1,
    "explanation": "Les données statiques déclarées sur la route sont livrées via ActivatedRoute.data avec toutes les valeurs résolues. Ici, l'entrée title est la chaîne 'Profile'.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "guards"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Étant donné ces routes dans l'ordre :\n\n```\nconst routes: Routes = [\n  { path: 'home', component: HomeComponent },\n  { path: '**', redirectTo: 'home' }\n];\n```\n\nL'utilisateur navigue vers /no/such/page. Que se passe-t-il ?",
    "options": [
      "Il affiche une erreur parce qu'aucune route n'a correspondu",
      "Il correspond directement à HomeComponent sans redirection",
      "Il reste sur l'URL navigateur d'origine",
      "Il redirige vers /home"
    ],
    "correctIndex": 3,
    "explanation": "Le chemin générique '**' correspond à toute URL non appariée plus tôt, de sorte que les URL inconnues sont redirigées vers 'home'. Par convention, il se place en dernier.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Étant donné cette configuration de garde :\n\n```\n{ path: 'admin', canActivateChild: [isAdmin], children: [{ path: 'settings', component: SettingsComponent }] }\n```\n\nUn utilisateur connecté non-admin navigue vers /admin/settings. Que se passe-t-il ?",
    "options": [
      "La coque admin s'affiche mais settings est remplacé par une page vierge",
      "La navigation réussit parce que canActivateChild ne s'exécute que sur le parent",
      "La navigation vers settings est bloquée par le garde",
      "Le routeur lève une erreur parce que canActivateChild nécessite aussi canActivate"
    ],
    "correctIndex": 2,
    "explanation": "canActivateChild protège chaque activation enfant sous la route parente. Retourner false annule la navigation vers settings pour un non-admin.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Étant donné cette route avec un resolver :\n\n```\nconst userResolver: ResolveFn<User> = (route) => inject(UserService).getById(route.paramMap.get('id')!);\n{ path: 'user/:id', component: UserComponent, resolve: { user: userResolver } }\n```\n\nQuand UserComponent devient-il actif ?",
    "options": [
      "Après que le resolver émet sa valeur User",
      "Immédiatement, avant le démarrage de la requête HTTP",
      "Uniquement après que l'utilisateur clique quelque chose dans le template",
      "Lorsque le garde de route retourne true, indépendamment du resolver"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs de resolve sont attendues avant la fin de l'activation, puis disponibles via ActivatedRoute.data. Le composant n'est pas activé tant que le resolver n'a pas émis.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "guards",
      "http-client"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nlet headers = new HttpHeaders({ 'X-Old': '1' });\nheaders = headers.append('X-New', '2');\n```\n\nQuels sont les en-têtes sur l'objet résultant ?",
    "options": [
      "Uniquement X-New: 2, parce que append remplace l'objet",
      "X-Old: 1 et X-New: 2",
      "X-Old: 1 avec la valeur '12'",
      "Aucun, parce que HttpHeaders est en lecture seule après création"
    ],
    "correctIndex": 1,
    "explanation": "HttpHeaders est immuable : append retourne un nouvel HttpHeaders contenant les entrées précédentes plus celle ajoutée, de sorte que la réaffectation conserve les deux en-têtes. La valeur intermédiaire est inchangée.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "interceptors"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nthis.http.get('/api/report', { responseType: 'text' }).subscribe(text => console.log(typeof text));\n```\n\nLe serveur retourne du texte brut. Qu'est-ce qui est journalisé ?",
    "options": [
      "'object'",
      "L'objet JSON analysé",
      "'string'",
      "'undefined' parce que HttpClient retourne toujours du JSON"
    ],
    "correctIndex": 2,
    "explanation": "responseType: 'text' indique à HttpClient de ne pas analyser le corps comme JSON et d'émettre la chaîne brute. Sans lui, le responseType par défaut est 'json'.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Étant donné cet intercepteur :\n\n```\nexport const errorInterceptor: HttpInterceptorFn = (req, next) =>\n  next(req).pipe(catchError(err => { console.log('failed'); throw err; }));\n```\n\nLa requête échoue avec le statut 500. Qu'est-ce qui est journalisé, et que reçoit l'abonné ?",
    "options": [
      "'failed', puis une valeur vide réussie",
      "Rien, parce que catchError avale les erreurs",
      "L'objet requête, puis l'erreur",
      "'failed', puis l'erreur d'origine"
    ],
    "correctIndex": 3,
    "explanation": "catchError exécute son gestionnaire pour la requête échouée ; relancer avec throw err maintient le flux de l'erreur de sorte que le rappel d'erreur de l'abonné la reçoit. Avaler exigerait de retourner un Observable de remplacement.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client",
      "rxjs"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Étant donné ces intercepteurs enregistrés comme withInterceptors([first, second]) et une requête réussie tracée avec des opérateurs tap journalisant 'first-in'/'first-out' avant et après next(req) :\nQuel ordre est journalisé ?",
    "options": [
      "first-in, second-in, second-out, first-out",
      "second-in, first-in, first-out, second-out",
      "first-in, second-in, first-out, second-out",
      "first-out, second-out, first-in, second-in"
    ],
    "correctIndex": 0,
    "explanation": "Les intercepteurs forment une chaîne : le premier enregistré voit la requête en premier et la réponse en dernier, comme des enveloppes imbriquées autour de next. Le deuxième intercepteur s'exécute à l'intérieur du premier.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Étant donné cette route :\n\n```\n{ path: 'report', loadComponent: () => import('./report.component').then(m => m.ReportCmp) }\n```\n\nMais report.component.ts exporte ReportComponent, pas ReportCmp. Que se passe-t-il lorsque l'utilisateur navigue vers /report ?",
    "options": [
      "La route rend ReportComponent quand même",
      "Le routeur retombe sur un rechargement complet de page",
      "Angular utilise silencieusement l'export par défaut",
      "La navigation échoue parce que l'export nommé ReportCmp est undefined"
    ],
    "correctIndex": 3,
    "explanation": "loadComponent résout l'export nommé de l'import ; un export manquant donne undefined et la navigation ne peut pas activer un composant, donc elle échoue avec une erreur. Le mapping .then doit nommer un export existant.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing",
      "standalone"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Étant donné ce composant autonome :\n\n```\n@Component({ standalone: true, imports: [DatePipe], template: '{{ today | date }}' })\n```\n\nQue doit-il être vrai pour que le template compile ?",
    "options": [
      "DatePipe doit être importé dans le tableau imports du composant",
      "DatePipe doit être déclaré dans un NgModule",
      "Le template doit utiliser *ngIf à la place",
      "today doit être un signal"
    ],
    "correctIndex": 0,
    "explanation": "Les composants autonomes n'exposent les directives et pipes que via leur tableau imports. DatePipe y est importé, donc le pipe date est disponible dans ce template.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "pipes",
      "components"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Étant donné cette déclaration :\n\n```\nconst routes: Routes = [{ path: '', component: AppComponent }];\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });\n```\n\nQue configure la fourniture de provideRouter ?",
    "options": [
      "Un NgModule qui déclare AppComponent",
      "Le rendu côté serveur pour l'app",
      "Les intercepteurs HTTP pour l'app",
      "Le service Router et l'état du routeur pour l'app, sans NgModule"
    ],
    "correctIndex": 3,
    "explanation": "provideRouter enregistre les providers du routeur (Router, ActivatedRoute et tokens associés) directement dans les providers d'environnement de l'application. C'est le remplacement fonctionnel de RouterModule.forRoot.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "standalone",
      "routing",
      "modules"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Vous exécutez : ng generate service data/cache\nQue crée l'Angular CLI par défaut dans un projet moderne ?",
    "options": [
      "Un composant avec un template et des styles",
      "Un NgModule nommé DataModule",
      "Un fichier cache.service.ts avec une classe @Injectable fournie à 'root'",
      "Une entrée de route dans app.routes.ts"
    ],
    "correctIndex": 2,
    "explanation": "ng generate service échafaude une classe de service dans un fichier <name>.service.ts, décorée avec @Injectable({ providedIn: 'root' }) par défaut. Il ne crée ni composants, ni modules, ni routes.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "services"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Vous exécutez : ng build --configuration production\nQuel est l'effet principal de la configuration de production ?",
    "options": [
      "Il démarre le serveur de développement avec le mode watch",
      "Il construit un bundle optimisé (compilé en amont, minifié) destiné au déploiement",
      "Il exécute les tests unitaires",
      "Il génère un nouvel échafaudage d'application"
    ],
    "correctIndex": 1,
    "explanation": "La configuration de production applique des optimisations de build comme la compilation AOT et la minification et écrit la sortie déployable dans dist. Le service de développement est assuré par ng serve à la place.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Étant donné ce test utilisant fakeAsync :\n\n```\nfixture.detectChanges();\nconst button = fixture.nativeElement.querySelector('button');\nbutton.click();\ntick(1000);\nexpect(component.message).toBe('Saved');\nPourquoi tick(1000) est-il nécessaire avant l'attente ?\n```",
    "options": [
      "tick clique le bouton une deuxième fois",
      "detectChanges a déjà exécuté la minuterie",
      "Le gestionnaire de clic utilise un setTimeout qui ne se déclenche que lorsque le temps virtuel avance",
      "expect exige qu'une seconde complète s'écoule en temps réel"
    ],
    "correctIndex": 2,
    "explanation": "fakeAsync remplace les minuteries réelles par une horloge virtuelle. tick(1000) avance cette horloge afin que le rappel setTimeout de 1000 ms s'exécute de façon synchrone avant l'assertion.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Étant donné cette configuration de test :\n\n```\nconst fixture = TestBed.createComponent(CounterComponent);\nconst el = fixture.debugElement.query(By.css('.count'));\n```\n\nQue contient el.nativeElement après detectChanges avec count valant 3 ?",
    "options": [
      "L'instance CounterComponent",
      "La chaîne '.count'",
      "L'élément DOM dont la classe est count, affichant 3",
      "Une QueryList de tous les éléments bouton"
    ],
    "correctIndex": 2,
    "explanation": "By.css('.count') est un prédicat DebugElement qui correspond aux éléments avec la classe count. Son nativeElement est le nœud DOM rendu, dont le texte affiche la valeur interpolée 3.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst a = signal(1);\nconst b = signal(10);\nconst total = computed(() => a() + untracked(() => b()));\nconsole.log(total());\nb.set(20);\nconsole.log(total());\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "11 puis 11",
      "11 puis 21",
      "21 puis 21",
      "11 puis une erreur"
    ],
    "correctIndex": 0,
    "explanation": "untracked lit b sans créer de dépendance, donc changer b seul n'invalide pas la valeur computed. total reste à 1 + 10 = 11 même après b.set(20), jusqu'à ce que a change.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals",
      "effects"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Étant donné cet état de composant :\n\n```\nitems = signal([{ id: 1, done: false }]);\nitems.update(list => list.map(item => item.id === 1 ? { ...item, done: true } : item));\nQue devient items()[0].done, et s'agit-il d'un nouveau tableau ?\n```",
    "options": [
      "true, dans le même tableau muté sur place",
      "true, dans un nouveau tableau",
      "false, parce que update ne peut pas changer les objets imbriqués",
      "Une erreur parce que update ne fonctionne que sur les nombres"
    ],
    "correctIndex": 1,
    "explanation": "update remplace la valeur du signal par le tableau retourné. map crée un nouveau tableau et un nouvel objet pour l'élément basculé, donc items()[0].done vaut true dans une référence de tableau différente.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Étant donné ce code d'un composant avec un input :\n\n```\nconst source = signal('server');\nconst draft = linkedSignal(() => source());\ndraft.set('typed');\nsource.set('server-2');\nQue vaut draft() ensuite ?\n```",
    "options": [
      "'typed'",
      "'server'",
      "'server-2'",
      "Une erreur parce que linkedSignal est en lecture seule"
    ],
    "correctIndex": 2,
    "explanation": "linkedSignal est inscriptible localement, mais chaque fois que sa source change, il se recalcule depuis l'expression source. Changer source après l'édition locale réinitialise donc draft à 'server-2'.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Étant donné ce code d'interopérabilité :\n\n```\nconst clicks$ = new Subject<number>();\nconst last = toSignal(clicks$, { initialValue: 0 });\nconsole.log(last());\nclicks$.next(7);\nconsole.log(last());\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "undefined puis 7",
      "0 puis 7",
      "7 puis 7",
      "0 puis undefined parce que les Subjects ne sont pas pris en charge"
    ],
    "correctIndex": 1,
    "explanation": "toSignal convertit un Observable en signal ; initialValue fournit la valeur avant la première émission. Il lit 0 initialement et 7 après l'émission du Subject.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst count = signal(1);\nconst count$ = toObservable(count);\ncount$.subscribe(v => console.log(v));\ncount.set(2);\ncount.set(2);\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "1 puis 2",
      "1, 2, puis à nouveau 2",
      "2 uniquement",
      "Rien tant que count n'est pas lu dans un template"
    ],
    "correctIndex": 0,
    "explanation": "toObservable émet la valeur actuelle à l'abonnement et à nouveau chaque fois que le signal change vers une valeur différente. Définir deux fois la même valeur 2 ne produit pas de seconde notification (égalité Object.is par défaut).",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Étant donné cet effet dans un composant :\n\n```\nconst value = signal('initial');\nconst log: string[] = [];\neffect(() => { log.push('run ' + value()); });\nvalue.set('a');\nvalue.set('b');\n```\n\nEn supposant que les effets se vident après chaque set, que contient log ?",
    "options": [
      "['run b']",
      "['run a', 'run b']",
      "[] parce que les effets ne s'exécutent jamais de façon synchrone",
      "['run initial', 'run a', 'run b']"
    ],
    "correctIndex": 3,
    "explanation": "Un effet s'exécute une fois à sa création et se réexécute chaque fois qu'un signal suivi qu'il a lu change. Avec un vidage après chaque set, la valeur initiale et les deux mises à jour sont journalisées dans l'ordre.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Étant donné ce code de composant :\n\n```\nprivate destroyRef = inject(DestroyRef);\ninterval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.ticks++);\n```\n\nLe composant est détruit. Que devient ticks ?",
    "options": [
      "Il cesse d'augmenter parce que l'abonnement se termine",
      "Il continue d'augmenter indéfiniment",
      "Il augmente deux fois plus vite",
      "Il se réinitialise automatiquement à zéro"
    ],
    "correctIndex": 0,
    "explanation": "takeUntilDestroyed termine le flux lorsque le contexte de DestroyRef est détruit, en se désabonnant de interval. Aucune émission supplémentaire n'atteint l'incrément de ticks.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Étant donné ce template et items valant initialement ['a', 'b', 'c'] :\n\n```\n@for (item of items; track $index) { <span>{{ item }}</span> }\n```\n\nitems devient ensuite ['a', 'c']. Que se rend-il, et quelles vues sont réutilisées ?",
    "options": [
      "a, c — les vues suivent l'identité de chaque élément",
      "a, b — la vue du milieu est conservée",
      "a, c — l'ancienne deuxième vue est réutilisée pour c par position",
      "Rien, parce que les suivis $index sont invalides après retrait"
    ],
    "correctIndex": 2,
    "explanation": "Suivre par $index associe les vues à la position, non à l'identité de l'élément. La vue du deuxième emplacement est réutilisée et affiche désormais c, donc l'état local par vue reste avec la position plutôt que de suivre un élément.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Étant donné ce template :\n\n```\n@defer (on viewport) { <app-heavy /> }\n<button>Top</button>\n```\n\nQuand app-heavy est-il chargé ?",
    "options": [
      "Lorsque le placeholder du bloc différé entre dans le viewport",
      "Immédiatement au premier rendu",
      "Après 1000 ms indépendamment du défilement",
      "Uniquement lorsque le bouton est cliqué"
    ],
    "correctIndex": 0,
    "explanation": "@defer (on viewport) retarde le chargement du bloc jusqu'à ce que son placeholder entre dans le viewport. D'ici là, seul le placeholder (ou rien) est affiché.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "lazy-loading"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Étant donné ce template avec status = 'loading' :\n\n```\n@switch (status) {\n  @case ('ready') { <p>Done</p> }\n  @case ('loading') { <p>Wait</p> }\n  @default { <p>Unknown</p> }\n}\n```\n\nQue se rend-il ?",
    "options": [
      "<p>Wait</p>",
      "<p>Done</p>",
      "<p>Unknown</p>",
      "Les trois paragraphes"
    ],
    "correctIndex": 0,
    "explanation": "@switch compare l'expression à chaque @case par égalité stricte (===) et rend le premier bloc correspondant. 'loading' correspond au deuxième cas, donc seul <p>Wait</p> se rend.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Étant donné isActive = true et level = 'hot' :\n\n```\n<div [ngClass]=\"['base', isActive ? 'on' : 'off', level]\"></div>\n```\n\nQuelles classes reçoit le div ?",
    "options": [
      "base, off, hot",
      "base uniquement",
      "base, on, hot",
      "base, on, isActive"
    ],
    "correctIndex": 2,
    "explanation": "ngClass accepte un tableau de chaînes de noms de classes ; les branches ternaires ne contribuent que la chaîne sélectionnée. Le résultat est base, on et hot.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "templates",
      "directives"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Étant donné width = 42 :\n\n```\n<div [ngStyle]=\"{ width: width + 'px', opacity: 0.5 }\"></div>\n```\n\nQuels styles en ligne sont appliqués ?",
    "options": [
      "width: 42 et opacity: '0.5px'",
      "width: 42px et opacity: 0.5",
      "width: '42px' uniquement, opacity est ignoré",
      "width: 42px, opacity: 0.5px"
    ],
    "correctIndex": 1,
    "explanation": "ngStyle applique chaque entrée d'objet comme style en ligne. width porte déjà le suffixe px dans la chaîne '42px', et opacity prend le nombre sans unité 0.5.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "data-binding"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Étant donné cette directive utilisée comme <button appConfirm>Save</button> :\n\n```\n@Directive({ selector: '[appConfirm]', standalone: true })\nexport class ConfirmDirective {\n  @HostListener('click')\n  onClick() { this.confirmed = true; }\n}\n```\n\nQue se passe-t-il lorsque le bouton est cliqué ?",
    "options": [
      "onClick s'exécute et confirmed devient true",
      "Un nouveau bouton est créé dans le DOM",
      "La directive est retirée de l'élément",
      "Angular lève une erreur parce que HostListener nécessite ngModel"
    ],
    "correctIndex": 0,
    "explanation": "@HostListener('click') enregistre un écouteur sur l'élément hôte (le bouton). Le cliquer invoque onClick, qui définit confirmed à true.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "host-binding"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Étant donné le template d'un composant carte :\n\n```\n<section><header><ng-content select=\"[title]\"></ng-content></header><ng-content></ng-content></section>\nEt l'utilisation :\n<app-card><h1 title>Hi</h1><p>Body</p></app-card>\n```\n\nQue se rend-il dans l'en-tête ?",
    "options": [
      "<p>Body</p>",
      "h1 et p tous deux",
      "Un en-tête vide parce que select nécessite un ng-container",
      "<h1 title>Hi</h1>"
    ],
    "correctIndex": 3,
    "explanation": "Le ng-content avec select=\"[title]\" projette uniquement les nœuds du DOM léger correspondant à [title] dans l'en-tête. Le <p> restant va dans l'emplacement ng-content nu.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "templates",
      "components"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Étant donné ce composant :\n\n```\n@Component({ template: '<p #msg>Hi</p>' })\nexport class DemoComponent {\n  msg = viewChild.required<ElementRef>('msg');\n  ngAfterViewInit() { console.log(this.msg().nativeElement.textContent); }\n}\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "'Hi'",
      "undefined parce que les requêtes required ne se résolvent jamais",
      "Une erreur parce que viewChild ne peut pas être utilisé dans ngAfterViewInit",
      "L'instance DemoComponent"
    ],
    "correctIndex": 0,
    "explanation": "viewChild.required se résout vers l'élément #msg dès que la vue existe, donc dans ngAfterViewInit son texte nativeElement vaut 'Hi'. Les requêtes required lèvent une erreur si l'élément est absent à ce moment.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Étant donné cet enfant :\n\n```\n@Component({ selector: 'app-user', template: '{{ id() }}' })\nexport class UserComponent { id = input.required<number>(); }\nEt ce template parent : <app-user></app-user>\n```\n\nQue se passe-t-il à la compilation ?",
    "options": [
      "L'enfant se rend avec id undefined",
      "L'enfant rend 0 par défaut",
      "Une erreur d'exécution uniquement lorsque id() est appelé",
      "Une erreur de compilation parce que l'input requis id n'est pas fourni"
    ],
    "correctIndex": 3,
    "explanation": "input.required rend l'input obligatoire ; le compilateur signale une erreur lorsqu'un template instancie le composant sans lier cet input, au lieu de le laisser undefined.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components",
      "templates"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Étant donné ce parent et cet enfant :\n\n```\n@Component({ selector: 'app-meter', template: '<button (click)=\"changed.emit(5)\">Set</button>' })\nexport class MeterComponent { changed = output<number>(); }\nParent : <app-meter (changed)=\"level = $event\"></app-meter>\n```\n\nlevel commence à 0. Après un clic, que vaut level ?",
    "options": [
      "0, parce que output() est en lecture seule",
      "L'instance MeterComponent",
      "Une erreur parce que output nécessite EventEmitter",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "L'enfant émet le nombre 5 depuis son output changed ; la liaison du parent affecte $event (5) à level. output() crée un OutputEmitterRef dont emit() envoie les valeurs aux écouteurs.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Étant donné un enfant OnPush avec @Input() user, et ce code parent :\n\n```\nthis.user.name = 'Grace';\nthis.cdr.markForCheck();\n```\n\nQue se passe-t-il au prochain contrôle ?",
    "options": [
      "Rien ne se rend parce que OnPush ignore markForCheck",
      "L'enfant rend Grace parce que markForCheck le planifie malgré la même référence",
      "L'enfant rend l'ancien nom jusqu'à ce que la référence change",
      "Angular lève une erreur parce que les inputs doivent être des signaux"
    ],
    "correctIndex": 1,
    "explanation": "markForCheck marque l'arbre OnPush comme sale afin qu'il soit contrôlé au prochain passage même si la référence d'input est inchangée. Le nom muté Grace est alors rendu.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "inputs-outputs"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Étant donné un composant OnPush dont le gestionnaire de bouton s'exécute dans setTimeout :\n\n```\nsetTimeout(() => { this.message = 'Done'; this.cdr.markForCheck(); }, 500);\n```\n\nQue se rend-il après le déclenchement du délai ?",
    "options": [
      "Done, parce que markForCheck planifie un contrôle",
      "L'ancien message, parce que les minuteries ne déclenchent jamais de contrôles",
      "Une erreur parce que OnPush interdit setTimeout",
      "Done uniquement si detectChanges est appelé à la place"
    ],
    "correctIndex": 0,
    "explanation": "Hors de la zone/du pipeline asynchrone, changer la propriété seule ne planifie pas de contrôle pour OnPush. markForCheck signale le composant afin que le prochain passage de détection de changements rende 'Done'.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\nÉtant donné une app sans zone (provideZonelessChangeDetection) et un gestionnaire de bouton qui appelle count.update(v => v + 1) sur un signal affiché dans le template :\n```\n\nQu'est-ce qui met à jour la vue après le clic ?",
    "options": [
      "Zone.js patche l'événement de clic pour déclencher la détection",
      "Le gestionnaire doit appeler manuellement detectChanges",
      "Rien ne se met à jour avant une navigation de route",
      "Le changement du signal notifie Angular et planifie le contrôle du composant"
    ],
    "correctIndex": 3,
    "explanation": "Dans les apps sans zone, les écritures de signaux notifient directement le planificateur. Mettre à jour le signal count marque donc les consommateurs comme sales et rerend la nouvelle valeur sans Zone.js.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "zone-js",
      "signals",
      "change-detection"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Étant donné ce code de composant rendu côté serveur :\n\n```\nconstructor() { this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID)); }\nTemplate : @if (isBrowser) { <span>client</span> } @else { <span>server</span> }\n```\n\nQue se rend-il pendant le rendu côté serveur ?",
    "options": [
      "<span>client</span>",
      "<span>server</span>",
      "Les deux spans",
      "Une erreur d'hydratation parce que @if n'est pas pris en charge sur le serveur"
    ],
    "correctIndex": 1,
    "explanation": "PLATFORM_ID vaut 'server' pendant le SSR, donc isPlatformBrowser retourne false et la branche @else se rend. Le même composant rend la branche client dans le navigateur.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "control-flow"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Étant donné un test qui appelle TestBed.createComponent puis lit fixture.componentInstance.title AVANT fixture.detectChanges() :\nLe template est '<h1>{{ title }}</h1>' et title = 'Hello'.\nQue contient fixture.nativeElement.textContent à ce moment ?",
    "options": [
      "'Hello', parce que createComponent rend immédiatement",
      "'{{ title }}' comme texte littéral",
      "Une erreur parce que componentInstance est indisponible avant detectChanges",
      "'' (vide), parce que le template n'a pas encore été rendu"
    ],
    "correctIndex": 3,
    "explanation": "createComponent instancie le composant mais ne rend pas son template. Appeler detectChanges() exécute la détection de changements pour que le h1 affiche 'Hello'.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components",
      "change-detection"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Dans la console du navigateur avec Angular DevTools installé :\n\n```\nconst el = document.querySelector('[appHighlight]');\nng.getDirective(el);\n```\n\nQue retourne ceci ?",
    "options": [
      "L'instance du composant racine",
      "Une liste de toutes les routes",
      "L'instance NgZone",
      "L'instance HighlightDirective rattachée à cet élément"
    ],
    "correctIndex": 3,
    "explanation": "ng.getDirective retourne l'instance de directive créée sur l'élément donné, ou null si aucune ne correspond. C'est un outil de débogage DevTools pour inspecter l'état des directives.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "directives"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Étant donné cette animation :\n\n```\ntrigger('shrink', [\n  state('small', style({ transform: 'scale(1)' })),\n  state('big', style({ transform: 'scale(2)' })),\n  transition('small <=> big', animate('200ms'))\n])\n```\n\nL'état lié passe de 'small' à 'big'. Que se passe-t-il ?",
    "options": [
      "L'élément est retiré du DOM",
      "Les noms d'états sont ajoutés comme classes CSS",
      "Une erreur parce que les états ne peuvent pas partager de transitions",
      "L'élément anime sa transformation de scale(1) à scale(2) sur 200ms"
    ],
    "correctIndex": 3,
    "explanation": "La transition '<=>' correspond aux changements dans les deux sens entre small et big. Passer la valeur liée à 'big' anime la transformation entre les deux styles déclarés sur 200ms.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Étant donné ce code NgRx :\n\n```\nexport const addTodo = createAction('[Todos] Add', props<{ text: string }>());\nconst reducer = createReducer(initialState, on(addTodo, (state, { text }) => ({ todos: [...state.todos, text] })));\nstore.dispatch(addTodo({ text: 'milk' }));\n```\n\nQue valent les todos du nouvel état ?",
    "options": [
      "Les todos précédents plus 'milk' ajouté",
      "['milk'] indépendamment de l'état précédent",
      "Inchangés, parce que les reducers ne peuvent pas lire les props d'action",
      "Une erreur parce que createAction nécessite un reducer"
    ],
    "correctIndex": 0,
    "explanation": "dispatch envoie l'action addTodo avec sa prop text ; le gestionnaire on() correspondant du reducer retourne un nouvel état dont les todos étalent l'ancien tableau plus 'milk'.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Que se passe-t-il si un composant avec standalone: false est déclaré dans un NgModule qui ne l'importe jamais nulle part ?",
    "options": [
      "Il n'est simplement pas utilisable dans les templates, parce que la déclaration seule ne l'expose pas aux autres modules",
      "Angular le démarre automatiquement comme composant racine",
      "Il devient implicitement un composant autonome",
      "Il est ajouté automatiquement à la table des routes du routeur"
    ],
    "correctIndex": 0,
    "explanation": "Déclarer un composant dans un NgModule le rend disponible pour le bootstrap ou pour les templates de ce module. Sauf si le module l'exporte et qu'un autre module l'importe, les templates consommateurs ne peuvent pas utiliser son sélecteur.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "standalone",
      "components"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Quel est l'objet du motif forRoot() sur un NgModule de bibliothèque ?",
    "options": [
      "Stocker les définitions de routes de la bibliothèque",
      "Marquer le module comme chargé paresseusement",
      "Enregistrer les providers de la bibliothèque une seule fois, généralement dans le module racine ou les providers d'environnement, afin que les services soient configurés pour toute l'application",
      "Déclarer tous les composants de la bibliothèque à la fois"
    ],
    "correctIndex": 2,
    "explanation": "forRoot() retourne des métadonnées de module avec des providers destinés à l'injecteur racine. C'est ainsi que des bibliothèques comme RouterModule configurent les services singleton exactement une fois pour toute l'application.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Pourquoi un composant partagé doit-il figurer dans les exports d'un NgModule pour qu'un autre module puisse l'utiliser ?",
    "options": [
      "Les exports sont l'API publique du module ; les imports seuls ne rendent pas ses déclarations visibles aux importateurs",
      "Parce que les composants non exportés sont supprimés à la compilation",
      "Parce que les imports n'enregistrent que des routes",
      "Parce qu'Angular exige un ordre alphabétique des exports"
    ],
    "correctIndex": 0,
    "explanation": "Les déclarations d'un module sont privées par défaut. Seules les déclarations exportées deviennent visibles pour les modules qui importent ce module, ce qui maintient des frontières de modules explicites.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Comment un NgModule chargé paresseusement affecte-t-il le scope des services qu'il fournit ?",
    "options": [
      "Tous ses providers sont forcés dans l'injecteur racine",
      "Ses services ne peuvent être injectés nulle part",
      "Il crée un injecteur d'environnement enfant, de sorte que ses providers peuvent être des instances distinctes de celles de la racine",
      "Il désactive l'injection de dépendances pour toute l'app"
    ],
    "correctIndex": 2,
    "explanation": "Le chargement paresseux charge l'injecteur de la fonctionnalité à la demande. Les providers enregistrés là sont limités à cet injecteur, c'est pourquoi une fonctionnalité paresseuse peut obtenir sa propre instance d'un service providedIn: 'any'.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "lazy-loading",
      "dependency-injection"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un objet EnvironmentProviders, tel que retourné par provideRouter ou provideHttpClient ?",
    "options": [
      "Une liste de sélecteurs de composants",
      "Un ensemble de providers enregistrés au niveau de l'environnement applicatif plutôt qu'à l'intérieur d'un arbre de composants",
      "Une configuration de rendu côté serveur",
      "Un garde de route qui s'exécute avant le bootstrap"
    ],
    "correctIndex": 1,
    "explanation": "Les EnvironmentProviders sont des providers pour les scopes EnvironmentInjector — la racine de l'application ou une fonctionnalité paresseuse — plutôt que les scopes ElementInjector (composant). Les API fonctionnelles provide* les retournent.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "standalone",
      "modules"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Que fait ViewEncapsulation.None aux styles d'un composant ?",
    "options": [
      "Elle place les styles dans le shadow DOM",
      "Elle désactive entièrement les styles du composant",
      "Elle laisse les styles globaux, les appliquant dans tout le document partout où les sélecteurs correspondent",
      "Elle limite les styles avec des attributs générés comme le mode par défaut"
    ],
    "correctIndex": 2,
    "explanation": "Avec l'encapsulation None, le CSS du composant n'est ni réécrit ni limité et se comporte comme du CSS global. C'est utile pour des styles volontairement globaux mais risque de fuir dans d'autres composants.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une directive hôte, déclarée via hostDirectives dans les métadonnées @Component ou @Directive ?",
    "options": [
      "Une directive qui ne s'exécute que sur le serveur",
      "Une directive sans template propre qui doit envelopper des enfants",
      "Une directive existante composée sur l'hôte pour que le composant ou la directive hôte gagne son comportement et ses inputs ou outputs",
      "Une liaison d'élément hôte écrite en CSS"
    ],
    "correctIndex": 2,
    "explanation": "hostDirectives compose d'autres directives sur le même élément hôte et peut exposer des inputs et outputs sélectionnés via l'hôte. Il réutilise le comportement des directives sans sous-classer.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "host-binding",
      "components"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Une directive peut-elle déclarer un input signal avec input() comme un composant ?",
    "options": [
      "Non, les directives doivent utiliser uniquement les décorateurs @Input",
      "Oui, les directives prennent en charge les mêmes API input() et output() basées sur les signaux dans leur classe",
      "Oui, mais uniquement dans ngOnInit",
      "Non, les inputs sont une fonctionnalité réservée aux composants"
    ],
    "correctIndex": 1,
    "explanation": "Les directives autonomes et les composants partagent les API d'input/output par signaux. Une classe de directive peut déclarer des signaux input() et les lire de façon réactive, comme un composant.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "inputs-outputs",
      "signals"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Que fait le contenu de repli à l'intérieur de <ng-content>fallback</ng-content> dans la projection de contenu ?",
    "options": [
      "Il se rend toujours, au-dessus du contenu projeté",
      "Il projette du contenu dans des composants enfants imbriqués",
      "Il se rend uniquement lorsque le parent ne projette aucun nœud dans cet emplacement",
      "Il supprime le contenu projeté qui échoue à la requête select"
    ],
    "correctIndex": 2,
    "explanation": "Le contenu entre les balises ng-content est le contenu par défaut (de repli) affiché lorsqu'aucun nœud du DOM léger n'est affecté à cet emplacement. Dès que des nœuds sont projetés, le repli est remplacé par eux.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components",
      "templates"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Comment créer une instance de composant par programmation hors d'un template dans Angular moderne ?",
    "options": [
      "Injecter des alternatives à ComponentFactoryResolver comme createComponent via Injector/ViewContainerRef, ou utiliser les aides de bootstrap ApplicationRef pour le rendu dynamique",
      "L'ajouter au tableau routes",
      "Le déclarer dans index.html",
      "Appeler new MonComposant() et Angular l'adopte"
    ],
    "correctIndex": 0,
    "explanation": "Les composants dynamiques sont créés via une API adossée à un injecteur (par exemple ViewContainerRef.createComponent) afin qu'Angular câble inputs, détection de changements et destruction. Instancier directement une classe de composant avec new contourne le cycle de vie du framework.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "dependency-injection"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Que permet exportAs dans les métadonnées @Directive d'une directive ?",
    "options": [
      "Les variables de référence de template peuvent référencer l'instance de directive par ce nom exporté, par exemple #menu=\"matMenu\"",
      "Il exporte la directive depuis un NgModule",
      "Il rend la directive autonome",
      "Il renomme le sélecteur de la directive"
    ],
    "correctIndex": 0,
    "explanation": "exportAs nomme la valeur qu'une variable de référence de template devrait recevoir lorsque la variable est placée sur un élément portant cette directive. Sans lui, la variable est l'élément DOM.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "templates",
      "decorators"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Que fait l'opérateur de navigation sûre ?. dans une interpolation comme {{ user?.address?.city }} lorsque user est null ?",
    "options": [
      "Il rend un texte vide et court-circuite le reste de la chaîne au lieu de lever une erreur",
      "Il lève une TypeError comme un accès de propriété simple",
      "Il rend la chaîne 'null'",
      "Il arrête la détection de changements pour le template"
    ],
    "correctIndex": 0,
    "explanation": "L'opérateur ?. retourne null/undefined pour toute la chaîne lorsque le côté gauche est nullish, ce que l'interpolation rend comme un texte vide. Les accès de propriétés restants dans cette chaîne sont sautés.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Dans une expression de template, comment l'opérateur pipe se lie-t-il par rapport à une expression ternaire ?",
    "options": [
      "Les pipes se lient plus fort que tout, s'appliquant toujours à tout le ternaire",
      "Le ternaire se lie plus fort que les pipes dans tous les cas",
      "Un pipe s'applique à toute l'expression précédente, donc a ? b : c | pipe ne pipe que la branche c sauf avec des parenthèses",
      "Les pipes ne peuvent pas être utilisés près des ternaires"
    ],
    "correctIndex": 2,
    "explanation": "Les pipes de template ont une faible précédence : value | pipe s'applique après l'évaluation de value. Pour piper le résultat d'un ternaire, entourez-le : (a ? b : c) | pipe.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "pipes"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Comment le pipe async interagit-il avec un composant OnPush lorsque l'Observable sous-jacent émet ?",
    "options": [
      "AsyncPipe marque la vue pour contrôle à l'émission, donc les templates OnPush l'utilisant se mettent à jour",
      "AsyncPipe ne fait rien pour OnPush ; un detectChanges manuel est requis",
      "Les composants OnPush ne peuvent pas utiliser le pipe async",
      "L'Observable doit être un Subject pour que le pipe async fonctionne"
    ],
    "correctIndex": 0,
    "explanation": "Lorsque le pipe async reçoit une nouvelle valeur, il appelle markForCheck sur sa vue hôte. C'est pourquoi {{ value$ | async }} se met à jour correctement dans les composants OnPush.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables",
      "change-detection"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Que contrôle l'argument display du pipe currency ?",
    "options": [
      "Si le résultat affiche le code de la devise, son symbole, ou une chaîne personnalisée comme 'EUR '",
      "Le nombre de chiffres fractionnaires",
      "La locale utilisée pour le formatage",
      "Si la valeur est arrondie"
    ],
    "correctIndex": 0,
    "explanation": "currency accepte un code et un argument display ('code', 'symbol', 'narrowSymbol' ou une chaîne personnalisée). digitsInfo contrôle séparément les chiffres entiers et fractionnaires.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Que fait l'argument timezone du pipe date sur une valeur d'horodatage ?",
    "options": [
      "Il change le système de calendrier",
      "Il convertit l'instant dans ce fuseau horaire avant le formatage, par exemple 'UTC' ou 'America/New_York'",
      "Il ajoute un décalage fixe en heures comme nombre",
      "Il rend le pipe impur"
    ],
    "correctIndex": 1,
    "explanation": "Le troisième argument du pipe date est un identifiant de fuseau horaire (ou un décalage). Fournir 'UTC' formate l'instant en UTC ; sans lui, la zone locale de l'environnement d'exécution est utilisée.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Que fait i18nPlural (le pipe plural) avec une valeur numérique et un objet de correspondance ?",
    "options": [
      "Il convertit le nombre en sa forme de mot pluriel en anglais",
      "Il répète le texte valeur fois",
      "Il sélectionne la chaîne de template dont la clé correspond à la valeur, avec repli sur 'other'",
      "Il valide que le nombre est supérieur à un"
    ],
    "correctIndex": 2,
    "explanation": "i18nPlural prend un compteur et une correspondance comme { zero: 'none', one: 'one item', other: '# items' }. L'espace réservé '#' est remplacé par le nombre, et 'other' est requis comme repli.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Pourquoi un pipe autonome ne fonctionne-t-il dans un template de composant qu'après son import ?",
    "options": [
      "Les pipes doivent toujours être déclarés dans un NgModule",
      "Angular n'autorise que les pipes intégrés dans les templates",
      "Le pipe doit figurer dans les providers",
      "Les pipes autonomes ne sont exposés à un template que via le tableau imports du composant"
    ],
    "correctIndex": 3,
    "explanation": "Comme les directives autonomes, un pipe autonome ne devient disponible dans le template d'un composant donné que lorsque ce composant l'importe. Il n'y a aucun registre global de pipes pour les composants autonomes.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "standalone",
      "decorators"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Que signifie providedIn: 'platform' pour un service injectable ?",
    "options": [
      "Il n'est disponible que pendant le rendu côté serveur",
      "Il est créé une fois par composant",
      "Il ne peut pas être injecté dans les services",
      "Le service est fourni dans l'injecteur de plateforme, partagé entre les applications démarrées sur la même plateforme"
    ],
    "correctIndex": 3,
    "explanation": "Les providers à scope plateforme sont des singletons au-dessus de l'injecteur racine de l'application. Ils sont rares et principalement utilisés par les services de plateforme d'Angular eux-mêmes.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "À quoi sert APP_INITIALIZER ?",
    "options": [
      "Un garde de route pour la route racine",
      "Enregistrer des fonctions multi-provider qui s'exécutent avant le démarrage de l'application, généralement pour charger une configuration",
      "Un intercepteur HTTP qui s'exécute en premier",
      "Un hook de cycle de vie qui remplace ngOnInit"
    ],
    "correctIndex": 1,
    "explanation": "APP_INITIALIZER accepte des fonctions retournant void, Promise ou Observable ; le bootstrap les attend (y compris les initialiseurs asynchrones) avant de rendre le composant racine. Des dépendances peuvent être injectées dans la factory.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Que fait @SkipSelf dans une déclaration de dépendance de constructeur ?",
    "options": [
      "Il saute entièrement la dépendance, en injectant undefined",
      "Il enregistre le service dans l'injecteur racine",
      "Il fait chercher la dépendance par l'injecteur à partir de l'injecteur parent plutôt que de l'actuel",
      "Il rend la dépendance facultative"
    ],
    "correctIndex": 2,
    "explanation": "@SkipSelf (ou { skipSelf: true } dans inject()) contourne le provider de l'injecteur local et se résout depuis les ancêtres. Il sert à atteindre un provider limité au parent avec le même token.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "decorators"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Quelle est la différence entre un ElementInjector et un EnvironmentInjector ?",
    "options": [
      "ElementInjector n'est que pour les tests",
      "ElementInjector limite les providers à un nœud de l'arbre des composants et à ses descendants ; EnvironmentInjector les limite à un environnement d'application ou de fonctionnalité paresseuse",
      "EnvironmentInjector n'est que pour le SSR",
      "Ce sont le même injecteur sous deux noms"
    ],
    "correctIndex": 1,
    "explanation": "Les providers de composant et de directive vivent dans des injecteurs d'élément liés à l'arbre des composants, tandis que les providers d'environnement (provideRouter, services racine) vivent dans des injecteurs d'environnement. La visibilité va des injecteurs d'environnement vers les injecteurs d'élément, pas l'inverse.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Quand le décorateur de constructeur @Inject(token) est-il nécessaire plutôt qu'un paramètre typé simple ?",
    "options": [
      "Chaque fois qu'un service est providedIn root",
      "Uniquement pour les services utilisés par des directives",
      "Uniquement dans les tests",
      "Lorsque le token de dépendance n'est pas le type de classe du paramètre, par exemple un InjectionToken, un token chaîne ou une classe abstraite"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript émet le type de classe comme token pour les paramètres normaux. @Inject remplace ce token, ce qui est requis pour les valeurs InjectionToken, les interfaces (qui n'ont pas de classe d'exécution) et les tokens abstraits.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "decorators",
      "services"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Que signifie pathMatch: 'prefix' (par défaut) d'une route pour la correspondance ?",
    "options": [
      "La route ne correspond qu'aux URL entières exactement",
      "La route correspond lorsque l'URL commence par son chemin, permettant aux segments restants d'être consommés par les routes enfants",
      "La route correspond lorsqu'un segment contient le texte du chemin",
      "Les routes préfixe ne peuvent pas avoir d'enfants"
    ],
    "correctIndex": 1,
    "explanation": "Avec la correspondance par préfixe, /admin/settings correspond au chemin 'admin' et laisse 'settings' aux enfants. Les routes à chemin vide ont donc généralement besoin de pathMatch: 'full' pour ne pas avaler toutes les URL.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Que deviennent les paramètres de route Angular dans une URL comme /user/:id à l'exécution ?",
    "options": [
      "Des propriétés typées Number sur le composant",
      "Des paramètres de requête fusionnés dans le chemin",
      "Uniquement une partie de l'objet data de la route",
      "Des valeurs d'entrée (chaînes) dans le paramMap du snapshot ActivatedRoute et l'Observable paramMap"
    ],
    "correctIndex": 3,
    "explanation": "Les paramètres de chemin sont capturés par nom de segment et exposés comme chaînes via ActivatedRoute.paramMap (et snapshot.paramMap). Ils sont distincts de queryParamMap et des données de route statiques.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Que protège un garde CanDeactivate ?",
    "options": [
      "L'entrée dans un module chargé paresseusement",
      "La correspondance d'un segment de route",
      "La sortie d'une route ou d'un composant, sur la base d'un contrôle comme des modifications de formulaire non enregistrées",
      "Les réponses HTTP"
    ],
    "correctIndex": 2,
    "explanation": "CanDeactivate est consulté avant que le routeur quitte le composant actuel ; retourner false annule la navigation de sortie. Il demande généralement à un composant s'il peut abandonner son état.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Pourquoi un garde fonctionnel peut-il simplement appeler inject() sans un garde basé sur une classe ?",
    "options": [
      "Les gardes s'exécutent avant l'initialisation de l'injection de dépendances, donc inject est simulé",
      "inject() fonctionne partout sans contexte",
      "Les gardes fonctionnels s'exécutent dans un contexte d'injection fourni par le routeur",
      "Seuls les gardes de classe peuvent utiliser l'injection de dépendances"
    ],
    "correctIndex": 2,
    "explanation": "CanActivateFn et ses analogues sont invoqués par le routeur dans un contexte d'injection, donc inject(AuthService) se résout normalement en eux. Cela a remplacé les gardes de classe verbeux par des fonctions simples.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "dependency-injection"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Que contrôle une stratégie de réutilisation de route personnalisée (RouteReuseStrategy) ?",
    "options": [
      "Quels morceaux paresseux sont préchargés",
      "L'ordre des gardes de route",
      "Les en-têtes de cache HTTP",
      "Si la navigation de sortie détache puis rattache ultérieurement une vue de composant routé au lieu de la détruire et de la recréer"
    ],
    "correctIndex": 3,
    "explanation": "RouteReuseStrategy décide si l'arbre du composant d'une route est détaché (mis en cache) à la sortie et rattaché au retour, préservant son état. La stratégie par défaut détruit et recrée toujours.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "standalone"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Que change l'option observe: 'response' de HttpClient ?",
    "options": [
      "Elle rend la requête synchrone",
      "Elle désactive les intercepteurs pour cette requête",
      "Elle retourne une Promise au lieu d'un Observable",
      "L'Observable émet la HttpResponse complète avec statut, en-têtes et corps au lieu du seul corps"
    ],
    "correctIndex": 3,
    "explanation": "Par défaut, HttpClient émet uniquement le corps analysé. observe: 'response' émet l'objet HttpResponse complet ; observe: 'events' émet aussi les événements de progression HttpEvent.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Pourquoi un intercepteur doit-il cloner une requête avant de modifier ses en-têtes ?",
    "options": [
      "Le clonage permet le rendu côté serveur de la requête",
      "Les objets HttpRequest sont gelés par le navigateur",
      "HttpRequest est immuable, donc les modifications exigent req.clone({...}) qui retourne une nouvelle requête",
      "Les intercepteurs ne peuvent pas recevoir la requête d'origine"
    ],
    "correctIndex": 2,
    "explanation": "HttpRequest traite ses champs (y compris en-têtes et paramètres) comme immuables. clone() crée une copie modifiée transmise à next.handle() ; muter l'original n'aurait aucun effet.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Que change provideHttpClient(withFetch()) concernant le backend utilisé par HttpClient ?",
    "options": [
      "Il utilise l'API fetch du navigateur au lieu du backend XMLHttpRequest par défaut",
      "Il désactive les intercepteurs",
      "Il fait retourner des Promises aux requêtes",
      "Il ne fonctionne que pendant le SSR"
    ],
    "correctIndex": 0,
    "explanation": "withFetch() remplace le backend XHR par un HttpBackend implémenté avec fetch. Les intercepteurs et l'API Observable se comportent de la même façon.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "standalone"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Que devient une requête HttpClient en vol lorsque son abonnement est annulé ?",
    "options": [
      "La requête est annulée et aucune autre valeur n'est livrée à cet abonné",
      "La requête continue et sa réponse est mise en cache automatiquement",
      "Angular la réessaie trois fois",
      "Une erreur est levée dans le composant"
    ],
    "correctIndex": 0,
    "explanation": "Les Observables HttpClient sont froids et liés à l'abonnement. Se désabonner interrompt le XHR/fetch sous-jacent et termine le flux, c'est pourquoi takeUntilDestroyed empêche les rappels parasites après destruction.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Que fait le système de schémas de l'Angular CLI lorsque vous exécutez une commande generate ?",
    "options": [
      "Il exécute un schéma : un programme qui crée ou modifie des fichiers du projet selon des templates et des options",
      "Il compile l'application pour la production",
      "Il démarre le serveur de développement",
      "Il génère la table des routes depuis les composants"
    ],
    "correctIndex": 0,
    "explanation": "Les schémas sont des programmes réutilisables de transformation de fichiers. ng generate component exécute le schéma de composant, en appliquant templates et options CLI pour échafauder des fichiers.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Que fait ng generate module feature --route feature différemment de ng generate module feature simple ?",
    "options": [
      "Il rend le module autonome automatiquement",
      "Il crée aussi un module de routage pour la fonctionnalité et enregistre une route paresseuse pour elle dans les routes de l'app",
      "Il génère un composant nommé FeatureComponent",
      "Il ajoute le module à index.html"
    ],
    "correctIndex": 1,
    "explanation": "Passer --route échafaude un module de routage de fonctionnalité et câble une entrée loadChildren paresseuse dans les routes de l'application. Sans l'indicateur, seule la coque NgModule simple est créée.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "lazy-loading",
      "routing"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Dans la configuration d'espace de travail Angular, que décrivent les sections projects et targets de angular.json ?",
    "options": [
      "Uniquement les couleurs de thème UI",
      "La liste des paquets npm installés",
      "Les routes proxy HTTP",
      "Les projets sont les applications/bibliothèques de l'espace de travail ; les cibles sont les commandes (build, serve, test) avec leurs builders et options"
    ],
    "correctIndex": 3,
    "explanation": "angular.json déclare chaque projet et ses cibles d'architecte comme build et serve, chacune pointant vers un builder avec options et configurations comme production.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "standalone"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Que fait l'activation de autoDetectChanges dans un test TestBed ?",
    "options": [
      "Elle fait exécuter par TestBed la détection de changements automatiquement après la stabilisation du travail asynchrone, au lieu d'appels manuels à detectChanges()",
      "Elle rend le composant sans configuration TestBed",
      "Elle remplace le besoin d'assertions",
      "Elle active le SSR dans les tests"
    ],
    "correctIndex": 0,
    "explanation": "Avec autoDetectChanges activé, TestBed déclenche la détection de changements après la stabilisation des tâches de zone, donc les tests n'ont pas besoin d'appels explicites à fixture.detectChanges() à chaque étape. Les appels manuels fonctionnent toujours.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "change-detection"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Quelle est la principale différence entre fakeAsync (temps virtuel) et l'attente d'une complétion asynchrone réelle dans les tests ?",
    "options": [
      "fakeAsync remplace minuteries et microtâches par une horloge virtuelle que tick() avance de façon synchrone",
      "fakeAsync exécute le code sur le serveur",
      "Les tests asynchrones réels ne peuvent pas utiliser HttpClient",
      "fakeAsync désactive la détection de changements"
    ],
    "correctIndex": 0,
    "explanation": "fakeAsync patche setTimeout et les intervalles dans un planificateur simulé ; tick(ms) exécute immédiatement les rappels dus sans attente réelle. Les tests de minuteries d'anti-rebond nécessitent généralement ce contrôle.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "rxjs"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Que vérifie HttpTestingController.verify() à la fin d'un test ?",
    "options": [
      "Qu'aucune requête HTTP inattendue ou non vidée par le test n'a été faite",
      "Que chaque requête attendue a utilisé un en-tête spécifique",
      "Que le service a retourné un Observable",
      "Que TestBed a été configuré avec des imports"
    ],
    "correctIndex": 0,
    "explanation": "verify() fait échouer le test s'il reste des requêtes simulées jamais appariées avec expectOne, expectNone ou match. Il attrape les requêtes qui fuient au-delà de la fin d'une spécification.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Pourquoi les actions NgRx devraient-elles porter des charges utiles simples et sérialisables ?",
    "options": [
      "Parce que les reducers ne peuvent recevoir que des primitifs",
      "Les actions sont enregistrées et rejouées par DevTools ; les fonctions ou instances de classe cassent le voyage dans le temps et la sérialisation",
      "Parce que createAction exige du JSON",
      "Parce que les effets ne peuvent pas gérer les objets"
    ],
    "correctIndex": 1,
    "explanation": "NgRx traite les actions comme des événements sérialisables dans l'historique du magasin. Garder les charges utiles comme données simples permet le voyage dans le temps Redux DevTools et évite les références périmées vers des objets mutables.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Que garantit un sélecteur mémoïsé dans NgRx (createSelector) ?",
    "options": [
      "Il met en cache les actions dans localStorage",
      "Sa fonction projecteur ne se réexécute que lorsqu'un de ses résultats de sélecteurs d'entrée change",
      "Il exécute le reducer pour chaque action",
      "Il s'abonne au magasin pour vous"
    ],
    "correctIndex": 1,
    "explanation": "createSelector mémoïse sur ses entrées : si les tranches sélectionnées sont inchangées par référence, le résultat précédent est retourné sans réexécuter le projecteur. Cela garde les données dérivées peu coûteuses et référentiellement stables.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management",
      "computed-signals"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Quel est le rôle d'une valeur de liaison [@trigger] dans un élément de template ?",
    "options": [
      "Elle désactive l'animation pour cet élément",
      "Elle ajoute une classe CSS portant le nom du déclencheur",
      "Elle lie un contrôle de formulaire à l'animation",
      "Elle nomme l'état du déclencheur d'animation auquel les transitions de l'élément sont appariées"
    ],
    "correctIndex": 3,
    "explanation": "Écrire [@fade]=\"state\" connecte l'élément au déclencheur fade ; la valeur de l'expression sélectionne quelles définitions state() et transition() s'appliquent.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Que contrôlent query() et stagger() dans une animation Angular ?",
    "options": [
      "query() sélectionne des éléments enfants pour des images clés, et stagger() décale leurs délais d'animation séquentiellement",
      "Ils préchargent des composants paresseux",
      "Ils ordonnancent les gardes de route",
      "Ils regroupent les requêtes HTTP"
    ],
    "correctIndex": 0,
    "explanation": "query(':enter') collecte les éléments enfants entrants et applique les étapes suivantes à chacun ; les envelopper dans stagger('50ms', ...) retarde l'animation de chaque élément successif de 50ms.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Qu'est-ce que le risque de mésappariement d'hydratation en SSR, et comment les développeurs l'évitent-ils habituellement ?",
    "options": [
      "Le mésappariement est impossible parce que le SSR désactive la détection de changements",
      "Si le DOM rendu côté serveur diffère du rendu initial côté client, l'hydratation peut échouer ; protégez le code réservé au navigateur avec des contrôles isPlatformBrowser",
      "Les développeurs doivent tout rendre deux fois manuellement",
      "L'hydratation ne més'apparie que les routes, pas les templates"
    ],
    "correctIndex": 1,
    "explanation": "L'hydratation réutilise le DOM du serveur et attend que le premier rendu du client produise la même structure. Utiliser PLATFORM_ID et isPlatformBrowser pour les API réservées au navigateur garde le rendu client initial aligné avec le HTML du serveur.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Que fait TransferState dans une application Angular rendue côté serveur ?",
    "options": [
      "Il transfère des routes entre routeurs serveur et client",
      "Il transporte les données récupérées sur le serveur (par exemple des réponses HTTP) vers le client afin qu'elles ne soient pas récupérées à nouveau pendant l'hydratation",
      "Il stocke l'état des formulaires dans des cookies",
      "Il synchronise les messages WebSocket"
    ],
    "correctIndex": 1,
    "explanation": "Pendant le SSR, HttpClient peut stocker les réponses éligibles dans TransferState ; côté client, les mêmes requêtes sont servies depuis ce cache au lieu de frapper à nouveau le réseau pendant l'hydratation.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "http-client",
      "state-management"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Que le profileur enregistre-t-il ?",
    "options": [
      "Uniquement les temps des requêtes HTTP",
      "L'historique de navigation du routeur",
      "Les exécutions de détection de changements par composant : la fréquence de contrôle de chaque composant et la durée des images",
      "Les tailles des templates compilés"
    ],
    "correctIndex": 2,
    "explanation": "Le profileur capture l'exécution de la détection de changements pendant une session d'enregistrement, en surlignant les composants contrôlés fréquemment ou coûteusement — utile pour repérer les occasions manquées OnPush et les contrôles inutiles.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "change-detection"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Comment Angular DevTools peut-il aider lorsqu'une directive ne semble pas s'appliquer ?",
    "options": [
      "Il ajoute automatiquement la directive à l'élément",
      "Son inspecteur de directives affiche les directives présentes sur l'élément sélectionné avec leurs inputs et leur état",
      "Il compile les templates dans le navigateur",
      "Il liste toutes les classes CSS de l'app"
    ],
    "correctIndex": 1,
    "explanation": "Sélectionner un élément dans DevTools liste le composant et les directives qu'Angular a créés pour lui, avec des propriétés dépliables. Si votre directive est absente de cette liste, le sélecteur ou le câblage d'import est fautif.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "directives"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Dans les formulaires pilotés par template, quand un contrôle NgModel devient-il touched ou dirty ?",
    "options": [
      "Touched après que l'utilisateur quitte le champ ou qu'il est marqué ; dirty après que l'utilisateur modifie la valeur",
      "Touched uniquement à la soumission",
      "Dirty lorsque la propriété du composant change depuis le code",
      "Les deux sont définis lorsque le formulaire est réinitialisé"
    ],
    "correctIndex": 0,
    "explanation": "Les contrôles pilotés par template suivent l'interaction comme les réactifs : taper définit dirty, quitter le champ définit touched. Changer la propriété adossée par programmation met à jour la valeur mais pas dirty.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un FormControl non nullable change aux types de valeurs des formulaires réactifs ?",
    "options": [
      "Il force tous les validateurs à s'exécuter de façon synchrone",
      "Son type de valeur exclut null, et reset() exige ou réutilise une valeur initiale au lieu d'accepter null",
      "Il rend chaque contrôle requis",
      "Il désactive patchValue sur le groupe"
    ],
    "correctIndex": 1,
    "explanation": "Un FormControl<T> non nullable rapporte value: T au lieu de T | null, donc les expressions obtiennent des types précis. reset() a alors besoin d'une valeur (ou retombe sur la valeur initiale) plutôt que d'accepter null.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Que produit Validators.compose([v1, v2]) ?",
    "options": [
      "Un validateur qui réussit si un enfant réussit",
      "Un validateur unique qui exécute les deux et fusionne leurs objets d'erreur, retournant null si les deux réussissent",
      "Un validateur asynchrone",
      "Un FormGroup contenant deux contrôles"
    ],
    "correctIndex": 1,
    "explanation": "compose combine des fonctions de validation en une seule ; les erreurs de tous les validateurs en échec sont fusionnées dans un seul objet ValidationErrors.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Quand les validateurs asynchrones d'un FormControl s'exécutent-ils par rapport aux validateurs synchrones ?",
    "options": [
      "Les validateurs asynchrones s'exécutent toujours en premier",
      "Uniquement après que les validateurs synchrones réussissent ; si la validation synchrone échoue déjà, les validateurs asynchrones sont sautés",
      "Les validateurs asynchrones ne s'exécutent qu'à la soumission",
      "Ils s'exécutent en parallèle dans un ordre aléatoire"
    ],
    "correctIndex": 1,
    "explanation": "Angular exécute d'abord les validateurs synchrones ; s'ils produisent des erreurs, le contrôle est INVALID et les validateurs asynchrones ne s'exécutent pas. Lorsque le synchrone réussit, les validateurs asynchrones s'exécutent et le statut devient PENDING jusqu'à leur résolution.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Étant donné items = [{ id: 2, name: 'b' }, { id: 1, name: 'a' }] et ce template :\n\n```\n@for (item of items; track item.id) { <span>{{ item.name }}</span> }\n```\n\nQue se rend-il ?",
    "options": [
      "a puis b",
      "Une erreur parce que les ids doivent être triés",
      "b puis a",
      "1 puis 2"
    ],
    "correctIndex": 2,
    "explanation": "@for itère dans l'ordre du tableau et utilise track item.id uniquement pour apparier les vues par identité entre les mises à jour. L'ordre rendu suit le tableau : b d'abord, puis a.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Étant donné ce template avec user = { name: 'Ada' } :\n\n```\n@let displayName = user.name.toUpperCase();\n<p>{{ displayName }}</p><p>{{ displayName }}</p>\n```\n\nQue se rend-il dans les deux paragraphes ?",
    "options": [
      "Ada dans le premier et ADA dans le second",
      "Une erreur parce que @let doit envelopper des éléments",
      "Le texte littéral displayName",
      "ADA"
    ],
    "correctIndex": 3,
    "explanation": "@let déclare un alias local au template pour une expression, évaluée dans la vue actuelle. displayName vaut 'ADA' partout où il est référencé dans ce scope.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "templates",
      "control-flow"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Étant donné message = 'Hello World' et ce template :\n\n```\n{{ message | lowercase | slice:0:5 }}\n```\n\nQue se rend-il ?",
    "options": [
      "Hello",
      " hello",
      "HELLO",
      "hello"
    ],
    "correctIndex": 3,
    "explanation": "Les pipes s'enchaînent de gauche à droite : lowercase produit 'hello world', puis slice:0:5 conserve les cinq premiers caractères 'hello'.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Étant donné ce template rendu dans la locale en-US :\n\n```\n{{ '2026-06-15T23:30:00Z' | date:'yyyy-MM-dd HH:mm':'UTC' }}\n```\n\nQuel texte apparaît ?",
    "options": [
      "2026-06-15 19:30",
      "2026-06-16 23:30",
      "2026-06-15 23:30",
      "Une erreur parce que date nécessite un objet Date"
    ],
    "correctIndex": 2,
    "explanation": "Le pipe date accepte les chaînes ISO et convertit l'instant dans le fuseau UTC donné avant le formatage avec le motif. 23:30 UTC le 15 juin se formate exactement comme indiqué.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Étant donné amount = 7.5 et ce template :\n\n```\n{{ amount | currency:'USD':'symbol':'1.0-0' }}\n```\n\nQue se rend-il en en-US ?",
    "options": [
      "$8",
      "$7.50",
      "USD7",
      "$7"
    ],
    "correctIndex": 0,
    "explanation": "digitsInfo '1.0-0' signifie au moins un chiffre entier et zéro chiffre fractionnaire. 7.5 s'arrondit à 8, affiché avec le symbole $ et sans décimales.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Étant donné ce code et ce template :\n\n```\nconst status$ = new Subject<string>();\nTemplate : {{ status$ | async }}\nstatus$.next('Ready');\n```\n\nQu'affiche le template après l'émission ?",
    "options": [
      "Ready",
      "Rien tant que le Subject ne se termine pas",
      "Le texte 'undefined'",
      "Une erreur parce que async nécessite BehaviorSubject"
    ],
    "correctIndex": 0,
    "explanation": "Le pipe async s'abonne et rend chaque émission ; 'Ready' s'affiche dès que le Subject l'émet. Il n'exige ni BehaviorSubject ni complétion.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Étant donné grade = 'B' et ce template :\n\n```\n<div [ngSwitch]=\"grade\">\n  <span *ngSwitchCase=\"'A'\">Excellent</span>\n  <span *ngSwitchCase=\"'B'\">Good</span>\n  <span *ngSwitchDefault>Other</span>\n</div>\n```\n\nQue se rend-il ?",
    "options": [
      "Excellent",
      "Other",
      "Les trois spans",
      "Good"
    ],
    "correctIndex": 3,
    "explanation": "ngSwitch rend le *ngSwitchCase dont la valeur égale strictement l'expression du commutateur. 'B' correspond au deuxième cas, donc seul Good apparaît.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates",
      "control-flow"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Étant donné ce template :\n\n```\n<ng-template #row let-value=\"val\">{{ value }}</ng-template>\n<ng-container *ngTemplateOutlet=\"row; context: { val: 'loaded' }\"></ng-container>\n```\n\nQue se rend-il ?",
    "options": [
      "Un outlet vide parce que context nécessite let- sur l'hôte",
      "loaded",
      "Le texte littéral val",
      "Une erreur parce que ngTemplateOutlet ne peut pas passer de chaînes"
    ],
    "correctIndex": 1,
    "explanation": "ngTemplateOutlet instancie #row avec l'objet de contexte donné. Le let-value=\"val\" du template lie l'entrée val du contexte, donc 'loaded' se rend.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Étant donné cet hôte de directive structurelle personnalisée :\n\n```\n<ng-template appRepeat [appRepeatTimes]=\"2\"><li>Item</li></ng-template>\nEt la directive appelle viewContainer.createEmbeddedView(templateRef) deux fois dans la configuration initiale de ngOnChanges. Combien d'éléments <li> apparaissent ?\n```",
    "options": [
      "1, parce que les vues embarquées partagent une copie",
      "2",
      "0, parce que createEmbeddedView nécessite ng-content",
      "Une erreur parce que les directives structurelles ne peuvent pas répéter les templates"
    ],
    "correctIndex": 1,
    "explanation": "Chaque appel createEmbeddedView depuis le même TemplateRef crée une vue embarquée indépendante. Deux appels rendent deux copies du <li>.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Étant donné ce template :\n\n```\n<ng-container *ngIf=\"isLoading; else readyTemplate\">Loading</ng-container>\n<ng-template #readyTemplate>Ready</ng-template>\nAvec isLoading = false, que se rend-il ?\n```",
    "options": [
      "Loading (le texte du ng-container n'est lui-même pas rendu)",
      "Loading et Ready tous deux",
      "Une erreur parce que else nécessite *ngIf sur un élément réel",
      "Ready"
    ],
    "correctIndex": 3,
    "explanation": "ng-container ne rend aucun élément DOM propre ; son contenu ne s'affiche que lorsque la condition est vraie. Avec false, le template else #readyTemplate est instancié et affiche Ready.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "structural-directives"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Étant donné cette configuration FormBuilder :\n\n```\nconst form = fb.group({ email: fb.control('', [Validators.required]), age: fb.control(0) });\n```\n\nQue vaut form.valid initialement ?",
    "options": [
      "true, parce que fb.control est valide par défaut",
      "Une exception parce que fb.control nécessite nonNullable",
      "false, parce que le contrôle email requis est vide",
      "true jusqu'à ce que email soit touché"
    ],
    "correctIndex": 2,
    "explanation": "Le contrôle email requis commence vide, donc il est invalide et le groupe est invalide. Les aides du builder ne changent pas la sémantique des validateurs.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Étant donné un contrôle requis non touché et invalide, avec cette logique de template :\n\n```\n@if (control.touched && control.invalid) { <p>Required</p> }\n```\n\nQue se rend-il avant toute interaction ?",
    "options": [
      "Rien",
      "Required",
      "La valeur du contrôle",
      "Une erreur parce que touched est en lecture seule"
    ],
    "correctIndex": 0,
    "explanation": "La condition @if exige que touched soit vrai. Un contrôle invalide intact et non touché n'affiche donc pas encore de message d'erreur.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "validators",
      "forms"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Étant donné cette configuration de tableau imbriqué :\n\n```\nconst order = new FormGroup({ lines: new FormArray([new FormControl('pen')]) });\n(order.get('lines') as FormArray).push(new FormControl('book'));\n```\n\nQue vaut order.value ?",
    "options": [
      "{ lines: ['pen'] }",
      "['pen', 'book']",
      "{ lines: ['pen', 'book'] }",
      "{ lines: 'penbook' }"
    ],
    "correctIndex": 2,
    "explanation": "Ajouter un contrôle dans le FormArray lines l'ajoute à la valeur du groupe imbriqué. La valeur du groupe est un objet dont le tableau lines vaut ['pen', 'book'].",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Étant donné cet input piloté par template :\n\n```\n<input name=\"query\" [(ngModel)]=\"query\" (ngModelChange)=\"query = $event.trim()\">\nL'utilisateur tape '  hi  ' (avec des espaces). Que vaut query ensuite ?\n```",
    "options": [
      "'hi'",
      "'  hi  ' inchangé",
      "undefined parce que ngModelChange est en lecture seule",
      "Une erreur parce que deux gestionnaires ne peuvent pas partager ngModel"
    ],
    "correctIndex": 0,
    "explanation": "ngModelChange émet à chaque mise à jour au niveau de la frappe, et le gestionnaire rogne la chaîne émise dans query. ngModel bidirectionnel plus un gestionnaire explicite ngModelChange est une combinaison prise en charge.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms",
      "data-binding"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Étant donné ce template :\n\n```\n<a [routerLink]=\"['/search']\" [queryParams]=\"{ q: term, page: 1 }\">Go</a>\nAvec term = 'angular', quel href le lien produit-il ?\n```",
    "options": [
      "/search/angular?page=1",
      "/search (queryParams sont ignorés)",
      "angular*q=1",
      "/search?q=angular&page=1"
    ],
    "correctIndex": 3,
    "explanation": "routerLink construit le chemin depuis le tableau, et queryParams ajoute des entrées de chaîne de requête encodées. L'URL résultante est /search?q=angular&page=1.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Étant donné un composant activé à /product/9 et ce code dans ngOnInit :\n\n```\nconst id = this.route.snapshot.paramMap.get('id');\n```\n\nQue vaut id ?",
    "options": [
      "9 (un nombre)",
      "'9' (une chaîne)",
      "undefined tant que paramMap n'émet pas",
      "Tout le snapshot"
    ],
    "correctIndex": 1,
    "explanation": "snapshot.paramMap donne les paramètres de route actuels de façon synchrone comme chaînes. C'est une lecture ponctuelle, contrairement à l'Observable paramMap qui émet lors des navigations ultérieures.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Étant donné ce garde :\n\n```\nexport const checkoutGuard: CanActivateFn = () => inject(AuthService).user$.pipe(map(user => user ? true : inject(Router).parseUrl('/login')));\n```\n\nPour un utilisateur déconnecté, que se passe-t-il ?",
    "options": [
      "La navigation est bloquée sans redirection",
      "La navigation est redirigée vers /login lorsque le flux d'authentification émet un utilisateur null",
      "La navigation réussit après la complétion du flux",
      "La fonction de garde lève une erreur d'injection"
    ],
    "correctIndex": 1,
    "explanation": "Retourner un UrlTree depuis un garde redirige au lieu d'annuler. Ici, map transforme un utilisateur null en parseUrl('/login'), donc le routeur y navigue ; un utilisateur connecté donne true et l'activation procède.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing",
      "rxjs"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nthis.http.post<{ id: number }>('/api/users', { name: 'Ada' }).subscribe(res => console.log(res.id));\nLe serveur répond 201 avec le corps JSON { \"id\": 5 }. Qu'est-ce qui est journalisé, et quel corps a été envoyé ?\n```",
    "options": [
      "201, sans aucun corps envoyé",
      "L'objet { id: 5 } imprimé, et la chaîne de requête name=Ada",
      "Une erreur parce que post nécessite HttpHeaders",
      "5, avec le corps de requête { name: 'Ada' } en JSON"
    ],
    "correctIndex": 3,
    "explanation": "post envoie l'objet sérialisé en JSON par défaut et émet le corps de réponse analysé. res.id vaut donc 5.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Étant donné cet intercepteur :\n\n```\nexport const tenantInterceptor: HttpInterceptorFn = (req, next) =>\n  next(req.clone({ url: req.url + '?tenant=acme' }));\nUn service appelle http.get('/api/items'). Quelle URL est demandée ?\n```",
    "options": [
      "/api/items?tenant=acme&tenant=acme",
      "/api/items (url est en lecture seule)",
      "Une erreur parce que clone ne peut pas changer url",
      "/api/items?tenant=acme"
    ],
    "correctIndex": 3,
    "explanation": "clone() peut remplacer l'url (ou ajouter des paramètres via HttpParams). La requête clonée avec la requête tenant ajoutée est celle qui atteint le backend.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nthis.http.get('/api/flaky').pipe(retry(2)).subscribe({ next: v => console.log('ok'), error: () => console.log('failed') });\n```\n\nLe serveur échoue deux fois avec 500, puis réussit. Qu'est-ce qui est journalisé ?",
    "options": [
      "ok",
      "failed",
      "ok, ok",
      "Rien, parce que retry nécessite d'abord catchError"
    ],
    "correctIndex": 0,
    "explanation": "retry(2) se réabonne à l'Observable HttpClient froid jusqu'à deux fois de plus après des erreurs. La troisième tentative réussit, donc next journalise 'ok' une fois et aucune erreur n'atteint l'abonné.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Étant donné un CounterService fourni à la racine et ce composant parent :\n\n```\n@Component({ standalone: true, providers: [CounterService], template: '<app-child></app-child><app-child></app-child>' })\n```\n\nLes deux enfants injectent CounterService. Combien d'instances partagent-ils ?",
    "options": [
      "Une instance limitée à ce composant parent (partagée par les deux enfants)",
      "Deux instances, une par enfant",
      "Zéro, parce que les providers masquent entièrement la racine",
      "Une instance racine globale partagée dans toute l'app"
    ],
    "correctIndex": 0,
    "explanation": "Un provider listé sur un composant crée une instance dans le scope de l'injecteur de ce composant. Les enfants descendants partagent cette instance limitée, distincte du singleton racine utilisé ailleurs.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services",
      "components"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Étant donné cet input enfant :\n\n```\nwidth = input(0, { transform: numberAttribute });\nEt le template parent : <app-box width=\"42px\"></app-box>\nQue vaut width() dans l'enfant ?\n```",
    "options": [
      "42",
      "'42px'",
      "Une erreur parce que numberAttribute nécessite une liaison",
      "NaN"
    ],
    "correctIndex": 3,
    "explanation": "numberAttribute convertit la valeur entrante avec Number(value). Number('42px') vaut NaN parce que la chaîne entière doit être numérique, donc width() vaut NaN ; un simple width=\"42\" donnerait 42.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "decorators",
      "signals"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Étant donné cet enfant :\n\n```\nprice = input.required<number>();\ntotal = computed(() => this.price() * 2);\nEt le parent lie [price]=\"10\", puis le change ensuite en 15. Que retourne total() après le changement ?\n```",
    "options": [
      "20, parce que computed ne s'exécute qu'une fois",
      "undefined, parce que les inputs ne peuvent pas alimenter computed",
      "10",
      "30"
    ],
    "correctIndex": 3,
    "explanation": "Les signaux computed suivent les signaux d'input qu'ils lisent. Lorsque price passe à 15, total se recalcule et retourne 30.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst theme = signal('light');\nconst log: string[] = [];\neffect(() => { log.push(theme()); untracked(() => log.push('seen')); });\nEn supposant un vidage initial, puis theme.set('dark') et un autre vidage, que contient log ?\n```",
    "options": [
      "['light', 'seen']",
      "['light', 'seen', 'dark', 'seen']",
      "['dark', 'seen']",
      "['light', 'dark']"
    ],
    "correctIndex": 1,
    "explanation": "Lire theme() le suit, donc l'effet s'exécute initialement et à nouveau après set('dark'). L'ajout untracked n'ajoute pas de dépendance mais s'exécute toujours à chaque passe, donnant deux entrées par exécution.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Étant donné un composant enfant avec un badge projeté :\nParent : <app-card><span #badge>New</span></app-card>\n\n```\nEnfant : badge = contentChild<ElementRef>('badge');\nDans ngAfterContentInit, console.log(this.badge()?.nativeElement.textContent);\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "undefined, parce que le contenu projeté n'est pas interrogeable",
      "'New'",
      "Le nom de balise HTML de l'élément 'span'",
      "Une erreur parce que contentChild nécessite @ContentChild"
    ],
    "correctIndex": 1,
    "explanation": "contentChild interroge le contenu projeté du DOM léger et se résout avant ngAfterContentInit. Le span #badge a été projeté par le parent, donc son textContent 'New' est journalisé.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "content-projection",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Étant donné une classe de composant qui journalise dans son constructeur et dans ngOnChanges, ngOnInit et ngDoCheck, créée par un parent liant [title] au premier rendu :\nQuel ordre est journalisé pour le premier rendu ?",
    "options": [
      "ngOnInit, constructeur, ngDoCheck, ngOnChanges",
      "ngDoCheck, ngOnInit, constructeur, ngOnChanges",
      "constructeur, ngOnChanges, ngOnInit, ngDoCheck",
      "constructeur, ngOnInit, ngDoCheck, ngOnChanges"
    ],
    "correctIndex": 2,
    "explanation": "L'instance est construite d'abord, puis la liaison initiale de l'input déclenche ngOnChanges, puis ngOnInit s'exécute une fois, et ngDoCheck s'exécute lors du même premier passage de contrôle.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Étant donné ce code dans un composant :\n\n```\nngAfterViewChecked() { this.label = 'changed during check'; }\nTemplate : {{ label }}\n```\n\nQue se passe-t-il probablement en mode développement ?",
    "options": [
      "Rien, parce que ngAfterViewChecked s'exécute après le rendu en toute sécurité",
      "La vue se met à jour silencieusement à chaque image",
      "ExpressionChangedAfterItHasBeenCheckedError, parce que la liaison a changé après son contrôle",
      "ngOnInit s'exécute à nouveau pour réinitialiser label"
    ],
    "correctIndex": 2,
    "explanation": "Écrire une propriété liée dans ngAfterViewChecked peut faire différer la valeur rendue de ce que le contrôle juste terminé a vu. Le contrôle en mode développement d'Angular détecte cela et lève ExpressionChangedAfterItHasBeenCheckedError.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "change-detection"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst subject = new ReplaySubject<number>(2);\nsubject.next(1); subject.next(2); subject.next(3);\nsubject.subscribe(v => console.log(v));\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "1, 2, puis 3",
      "2 puis 3",
      "3 uniquement",
      "Rien, parce que ReplaySubject nécessite d'abord une complétion"
    ],
    "correctIndex": 1,
    "explanation": "ReplaySubject(2) tamponne les deux dernières émissions. Un abonné tardif reçoit immédiatement les 2 et 3 tamponnés, dans l'ordre.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst subject = new AsyncSubject<string>();\nsubject.subscribe(v => console.log('got', v));\nsubject.next('draft');\nsubject.next('final');\nconsole.log('before complete');\nsubject.complete();\n```\n\nQu'est-ce qui est journalisé, dans l'ordre ?",
    "options": [
      "got draft, got final",
      "before complete, puis got final",
      "before complete uniquement",
      "got final, before complete"
    ],
    "correctIndex": 1,
    "explanation": "AsyncSubject n'émet rien avant complete(), et alors uniquement sa dernière valeur. Le 'before complete' synchrone se journalise donc d'abord, suivi de 'got final'.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Étant donné ce flux :\n\n```\nconst searches$ = new Subject<string>();\nsearches$.pipe(switchMap(q => of('results for ' + q))).subscribe(v => console.log(v));\nsearches$.next('a');\nsearches$.next('ab');\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "results for ab uniquement",
      "results for a, results for ab, results for a",
      "Rien, parce que of() est synchrone dans switchMap",
      "results for a, puis results for ab"
    ],
    "correctIndex": 3,
    "explanation": "Avec des Observables internes synchrones, chaque abonnement switchMap se termine avant l'arrivée de la valeur externe suivante, donc les deux résultats se journalisent. Avec des internes asynchrones, le premier serait annulé.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Étant donné les sources de combineLatest a$ émettant 1 puis 2, et b$ émettant 'x' puis 'y', abonné avant toute émission :\nQuelles combinaisons sont émises une fois que les deux ont émis au moins une fois ?",
    "options": [
      "Un seul tableau à la toute fin lorsque les deux se terminent",
      "Chaque valeur comme un flux fusionné plat",
      "Rien avant que les deux se terminent, puis un tableau",
      "Chaque nouvelle émission de l'une ou l'autre source réémet la dernière paire : [1,'x'], puis [2,'x'] ou [1,'y'] selon l'ordre (plus une paire finale avec la plus récente de chacune)"
    ],
    "correctIndex": 3,
    "explanation": "combineLatest attend que chaque source émette une fois, puis émet un nouveau tableau chaque fois qu'une source émet, en l'associant aux dernières valeurs des autres.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nforkJoin([of(1), of(2), of(3)]).subscribe(vals => console.log(vals));\n```\n\nQu'est-ce qui est journalisé ?",
    "options": [
      "1, 2, 3 comme trois émissions distinctes",
      "[1, 2, 3] comme un seul tableau",
      "Une erreur parce que forkJoin nécessite HttpClient",
      "42 (la somme)"
    ],
    "correctIndex": 1,
    "explanation": "forkJoin émet un seul tableau des dernières valeurs lorsque toutes les sources se terminent. Avec of(1), of(2), of(3), l'émission unique est [1, 2, 3].",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Étant donné un champ de recherche câblé comme :\n\n```\nthis.search.valueChanges.pipe(debounceTime(300), distinctUntilChanged()).subscribe(q => this.load(q));\n```\n\nL'utilisateur tape 'a', puis 'an', puis 'ang' rapidement, fait une pause, supprime un caractère, puis le retapez après une autre pause.\nQuand load s'exécute-t-il ?",
    "options": [
      "À chaque frappe immédiatement",
      "Uniquement après la soumission du formulaire",
      "Jamais, parce que valueChanges nécessite un bouton",
      "Une fois après la pause de frappe pour 'ang', et à nouveau plus tard si la valeur distincte anti-rebond change"
    ],
    "correctIndex": 3,
    "explanation": "debounceTime fusionne les frappes rapides en une émission après 300 ms de silence, et distinctUntilChanged supprime une émission ultérieure égale à la valeur anti-rebond précédente.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "forms",
      "reactive-forms"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Étant donné ce pipe pur et ce template :\n\n```\n@Pipe({ name: 'summary', standalone: true })\nexport class SummaryPipe { transform(items: string[]) { return items.join(','); } }\nTemplate : {{ items | summary }}\nitems.push('c') s'exécute sans réaffectation, puis la détection de changements s'exécute à nouveau. Qu'affiche le template ?\n```",
    "options": [
      "La nouvelle chaîne jointe incluant c",
      "Une erreur parce que les pipes sont impurs par défaut",
      "Une chaîne vide parce que push mute l'entrée du pipe",
      "L'ancienne chaîne jointe, parce qu'un pipe pur n'est pas réexécuté pour la même référence de tableau"
    ],
    "correctIndex": 3,
    "explanation": "Les pipes purs ne se réexécutent que lorsque la référence d'entrée change. Ajouter dans le même tableau conserve la référence, donc la chaîne précédemment calculée reste à l'écran ; affecter items = [...items, 'c'] la rafraîchirait.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Étant donné un champ de composant OnPush message = 'before' affiché dans son template, et ce code :\n\n```\nthis.cdr.detach();\nthis.message = 'after';\nthis.cdr.detectChanges();\n```\n\nQu'affiche le template ?",
    "options": [
      "after, parce que detectChanges exécute manuellement l'arbre détaché",
      "before, parce que detach désactive tout rendu",
      "Une erreur parce que detectChanges nécessite d'abord reattach",
      "Rien, parce que detach retire le composant du DOM"
    ],
    "correctIndex": 0,
    "explanation": "detach() retire l'arbre des parcours automatiques de détection de changements, mais un detectChanges() manuel le contrôle toujours de façon synchrone. Le message mis à jour se rend donc.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Étant donné ce code dans une app zonée :\n\n```\nthis.ngZone.runOutsideAngular(() => {\n  setInterval(() => { this.outsideTicks++; }, 1000);\n});\n```\n\nthis.outsideTicks est affiché dans le template mais jamais marqué. Que devient la valeur affichée ?",
    "options": [
      "Elle se met à jour chaque seconde automatiquement",
      "Angular lève une erreur parce que runOutsideAngular interdit les minuteries",
      "Elle reste périmée, parce que le travail hors de la zone ne déclenche pas de détection de changements",
      "Le composant est détruit après une seconde"
    ],
    "correctIndex": 2,
    "explanation": "runOutsideAngular empêche la minuterie de planifier des rappels de zone, donc aucun contrôle n'est déclenché. Muter outsideTicks change le champ mais la vue ne se rafraîchit pas tant que quelque chose ne le marque pas pour contrôle.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Étant donné le SSR avec le cache de transfert HttpClient activé et un service qui GET /api/config à la fois sur le serveur et le client :\nQue fait le client pour ce GET pendant l'hydratation ?",
    "options": [
      "Il récupère toujours à nouveau et remplace la valeur du serveur",
      "Il reçoit la réponse mise en cache serveur depuis TransferState sans seconde requête réseau",
      "Il affiche une erreur parce que HTTP est réservé au client",
      "Il reposte la réponse mise en cache vers le serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les réponses GET éligibles sont sérialisées dans TransferState pendant le rendu côté serveur. Côté client, la même URL est servie depuis ce cache pendant l'hydratation au lieu de répéter la requête.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "http-client"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Étant donné cette animation dans une liste :\n\n```\ntransition('* => *', [\n  query(':enter', style({ opacity: 0 }), { optional: true }),\n  stagger(80, [animate('300ms', style({ opacity: 1 }))])\n])\n```\n\nTrois éléments entrent à la fois. Que se passe-t-il visuellement ?",
    "options": [
      "Tous les éléments s'animent ensemble sans décalage",
      "Les éléments entrants apparaissent en fondu l'un après l'autre, retardés de 80ms chacun",
      "La liste est retirée et réentrée",
      "Une erreur parce que query nécessite un nom de déclencheur"
    ],
    "correctIndex": 1,
    "explanation": "query(':enter') sélectionne les éléments entrants, et stagger décale l'animation de chaque enfant de 80ms, produisant un fondu en cascade.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Étant donné cet effet NgRx :\n\n```\nload$ = createEffect(() =>\n  this.actions$.pipe(\n    ofType('[Users] Load'),\n    switchMap(() => this.userService.getAll().pipe(map(users => ({ type: '[Users] Load Success', users })), catchError(() => of({ type: '[Users] Load Fail' }))))\n  ));\n```\n\nQue provoque l'envoi de '[Users] Load' ?",
    "options": [
      "Uniquement une journalisation console, parce que les effets ne peuvent pas envoyer",
      "Un appel à getAll(), suivi d'une action Success ou Fail renvoyée au magasin",
      "Le reducer s'exécute de façon synchrone avec les utilisateurs",
      "Une requête HTTP faite par le reducer"
    ],
    "correctIndex": 1,
    "explanation": "L'effet écoute l'action Load, bascule vers l'Observable HTTP et mappe son résultat dans une nouvelle action. dispatch: true par défaut renvoie les actions Success/Fail dans le magasin.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management",
      "rxjs"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Vous exécutez : ng generate pipe pipes/percent\nQuels fichiers le CLI crée-t-il dans un projet autonome moderne ?",
    "options": [
      "Un percent.component.ts avec un template",
      "Un percent.pipe.ts avec une classe @Pipe autonome nommée 'percent'",
      "Une route pour /percent",
      "Un NgModule déclarant PercentPipe dans declarations"
    ],
    "correctIndex": 1,
    "explanation": "ng generate pipe échafaude une classe PipeTransform dans un fichier <name>.pipe.ts, autonome par défaut dans les versions actuelles du CLI, prête à être importée dans un composant.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "pipes",
      "decorators"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Étant donné ce test :\n\n```\nconst service = TestBed.inject(DataService);\nconst spy = vi.spyOn(service, 'load').mockReturnValue(of('mocked'));\ncomponent.ngOnInit();\nexpect(spy).toHaveBeenCalled();\n```\n\nQue vérifie l'assertion du spy ?",
    "options": [
      "Que ngOnInit a appelé DataService.load (sur l'instance singleton injectée)",
      "Que le backend HTTP a reçu une requête",
      "Que load est une fonction pure",
      "Que TestBed a créé deux instances du service"
    ],
    "correctIndex": 0,
    "explanation": "TestBed.inject retourne l'instance de l'injecteur d'environnement de test — le même singleton que reçoit le composant. Espionner dessus intercepte donc l'appel du composant et l'attente confirme que ngOnInit l'a invoqué.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Étant donné ce composant autonome :\n\n```\n@Component({ standalone: true, imports: [CommonModule], template: '<p *ngIf=\"ready\">Ready</p>' })\nAvec ready = true, que se rend-il ?\n```",
    "options": [
      "Une erreur de compilation parce que *ngIf est interdit dans les composants autonomes",
      "Ready",
      "Rien, parce que CommonModule est obsolète",
      "Le texte littéral *ngIf"
    ],
    "correctIndex": 1,
    "explanation": "Les composants autonomes peuvent importer des classes NgModule comme CommonModule pour obtenir leurs directives. *ngIf de CommonModule fonctionne alors dans ce template, et ready = true affiche Ready.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "modules",
      "structural-directives"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Étant donné ce composant :\n\n```\n@Component({ selector: 'app-editor', template: '<p>Editing</p>', host: { '(keydown.enter)': 'save()' } })\nexport class EditorComponent { save() { this.saved = true; } }\n```\n\nL'utilisateur appuie sur Entrée avec le focus n'importe où à l'intérieur de l'hôte du composant. Que se passe-t-il ?",
    "options": [
      "Entrée est tapée dans le texte du paragraphe",
      "Le composant est détruit",
      "Une erreur parce que les événements hôtes ne nécessitent que @HostListener",
      "save() s'exécute et saved devient true"
    ],
    "correctIndex": 3,
    "explanation": "La clé de métadonnées hôte '(keydown.enter)' enregistre une liaison d'événement sur l'élément hôte avec un filtre de touche Entrée. Appuyer sur Entrée remonte jusqu'à l'hôte et invoque save().",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "components",
      "directives"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Étant donné ce service :\n\n```\n@Injectable({ providedIn: 'root' })\nexport class PollerService {\n  private intervalId = setInterval(() => this.tick(), 1000);\n  private destroyRef = inject(DestroyRef);\n  constructor() { this.destroyRef.onDestroy(() => clearInterval(this.intervalId)); }\n}\n```\n\nL'injecteur racine est détruit. Que se passe-t-il ?",
    "options": [
      "Le service est recréé automatiquement",
      "Le rappel d'intervalle est effacé à la destruction",
      "L'intervalle s'exécute une dernière fois pendant le SSR",
      "Une erreur parce que DestroyRef est réservé aux composants"
    ],
    "correctIndex": 1,
    "explanation": "DestroyRef.onDestroy enregistre le nettoyage pour le scope d'injecteur du service. Lorsque ce scope est détruit, le rappel efface l'intervalle, donc tick() s'arrête.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst threshold = signal(10, { equal: (a, b) => Math.abs(a - b) < 2 });\nconst seen: number[] = [];\neffect(() => seen.push(threshold()));\nEn supposant que les effets se vident, threshold.set(11) s'exécute, puis threshold.set(20). Que contient seen ?\n```",
    "options": [
      "[10, 11, 20]",
      "[10, 20]",
      "[10]",
      "[11, 20]"
    ],
    "correctIndex": 1,
    "explanation": "La fonction equal personnalisée traite 11 comme égal à 10 (différence < 2), donc les consommateurs ne sont pas notifiés et l'effet ne se réexécute pas. Définir 20 diffère, met à jour le signal et réexécute l'effet.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Étant donné cette paire parent-enfant :\n\n```\nEnfant : value = model<string>('');\nTemplate parent : <app-editor [(value)]=\"draft\"></app-editor>, draft = 'start'\nDans l'enfant, value.set('typed') s'exécute. Que vaut draft dans le parent ensuite ?\n```",
    "options": [
      "'start', parce que les parents ne peuvent pas être écrits depuis les enfants",
      "L'objet signal model lui-même",
      "'typed'",
      "undefined, parce que model nécessite @Output"
    ],
    "correctIndex": 2,
    "explanation": "Un input model() est inscriptible et émet automatiquement un output valueChange lorsqu'il est défini depuis l'intérieur. La liaison bidirectionnelle [(value)] réaffecte ce 'typed' émis au draft du parent.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Étant donné ce code :\n\n```\nconst control = new FormControl('');\nconst values: string[] = [];\ncontrol.valueChanges.subscribe(v => values.push(v));\ncontrol.setValue('a');\ncontrol.setValue('a');\ncontrol.setValue('b');\n```\n\nQue contient values ?",
    "options": [
      "['a', 'b']",
      "['a', 'a', 'b']",
      "['a', 'b', 'b']",
      "[] parce que valueChanges nécessite markAsDirty"
    ],
    "correctIndex": 1,
    "explanation": "valueChanges émet à chaque appel setValue avec le emitEvent: true par défaut, même lorsque le nouveau primitif égale l'actuel. Supprimer des doublons comme le second 'a' exige un opérateur comme distinctUntilChanged().",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms",
      "observables"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Étant donné ce template :\n\n```\n@for (user of users; track user.id) {\n  <app-row [user]=\"user\" />\n}\n```\n\nusers est remplacé par un nouveau tableau avec les mêmes ids en ordre inverse, et chaque app-row est OnPush. Que deviennent les composants lignes ?",
    "options": [
      "Chaque ligne est détruite et recréée",
      "Les lignes conservent leurs anciennes positions parce que track est ignoré après le premier rendu",
      "Les instances de lignes existantes sont réutilisées et réordonnées pour correspondre à la nouvelle séquence",
      "Angular lève une erreur de clé dupliquée"
    ],
    "correctIndex": 2,
    "explanation": "Suivre par user.id associe les vues embarquées par identité. Inverser le tableau réordonne les vues de lignes existantes (dont les inputs OnPush reçoivent les mêmes références d'objets) au lieu de les recréer.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "components",
      "change-detection"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Étant donné ce composant autonome :\n\n```\n@Component({ standalone: true, imports: [UpperCasePipe], template: '{{ name | uppercase }}' })\nEt name = 'ada'. Que se rend-il, et que se passe-t-il si UpperCasePipe est retiré des imports ?\n```",
    "options": [
      "Rien ne se rend maintenant parce que les pipes nécessitent des déclarations NgModule",
      "Retirer l'import ne journalise qu'un avertissement",
      "ada se rend inchangé sans le pipe",
      "ADA se rend maintenant ; retirer l'import fait échouer la compilation du template"
    ],
    "correctIndex": 3,
    "explanation": "Importer le UpperCasePipe autonome rend le pipe uppercase disponible dans ce template, donc 'ada' se rend comme 'ADA'. Sans l'import, le pipe inconnu est une erreur à la compilation.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "pipes",
      "components"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Étant donné une application démarrée avec provideHttpClient(withInterceptors([authInterceptor, loggingInterceptor])) et un composant qui appelle http.get('/api/me') sans s'abonner :\nQue se passe-t-il réellement ?",
    "options": [
      "Rien n'est envoyé tant que quelque chose ne s'abonne pas, parce que HttpClient retourne un Observable froid",
      "La requête est envoyée immédiatement pendant le bootstrap",
      "authInterceptor s'exécute une fois au démarrage",
      "Le GET est mis en cache et rejoué aux futurs abonnés"
    ],
    "correctIndex": 0,
    "explanation": "Les requêtes HttpClient sont froides : créer l'Observable ne fait rien. Les intercepteurs et le backend ne s'exécutent que lorsque subscribe() (ou le pipe async/toSignal) active le flux.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "interceptors",
      "observables"
    ]
  }
];
