// Angular questions (fr), from the standalone question bank.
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
    "question": "Que rend ce template lorsque show est false ?\n@if (show) {\n  <p>Visible</p>\n} @else {\n  <p>Hidden</p>\n}",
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
    "question": "Que rend ce template lorsque items est un tableau vide ?\n@for (item of items; track item) {\n  <li>{{ item }}</li>\n} @empty {\n  <li>None</li>\n}",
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
    "question": "Qu'est-ce qui est journalisé après l'exécution de ce code ?\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nconsole.log(doubled());",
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
    "question": "Quelles valeurs ce effect peut-il journaliser après le passage de name à Grace ?\nconst name = signal('Ada');\neffect(() => console.log(name()));\nname.set('Grace');",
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
    "question": "Que rend ce template dans la locale en-US par défaut ?\n{{ '2026-01-02T12:00:00Z' | date : 'yyyy-MM-dd' : 'UTC' }}",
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
    "question": "Que rend ce template dans la locale en-US par défaut ?\n{{ 1234.5 | currency : 'USD' }}",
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
    "question": "Que doit fournir le parent pour ce composant ?\n@Component({ selector: 'app-child', standalone: true, template: '<p>{{ label() }}</p>' })\nexport class ChildComponent {\n  label = input.required<string>();\n}",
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
    "question": "Quelle liaison de template parent reçoit la valeur émise ?\n@Component({ selector: 'app-child', standalone: true, template: '' })\nexport class ChildComponent {\n  saved = output<string>();\n  save() { this.saved.emit('ok'); }\n}",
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
    "question": "Qu'est-ce qui est rendu lorsque isActive est true ?\n<div [class.active]='isActive'>Panel</div>",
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
    "question": "Quel style le paragraphe a-t-il lorsque color vaut red ?\n<p [style.color]='color'>Hi</p>",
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
    "question": "Quel est le texte du bouton après un clic lorsque count commence à 0 ?\n<button (click)='count = count + 1'>{{ count }}</button>",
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
    "question": "Que rend ce template répété pour items égal à a et b ?\n@for (item of items; track $index) {\n  <span>{{ item }}</span>\n}",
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
    "question": "Quelles classes sont appliquées au paragraphe ?\n<p [ngClass]='{ warm: true, cool: false }'>Hi</p>",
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
    "question": "Que fait cette directive appliquée à un élément ?\n@Directive({ selector: '[appHighlight]', standalone: true, host: { '[style.background]': 'background' } })\nexport class HighlightDirective {\n  background = 'yellow';\n}",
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
    "question": "Que rend ce composant ?\n@Injectable({ providedIn: 'root' })\nexport class CounterService { value = 0; }\n@Component({ selector: 'app-demo', standalone: true, template: '{{ counter.value }}' })\nexport class DemoComponent {\n  constructor(public counter: CounterService) {}\n}",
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
    "question": "Qu'est-ce qui est journalisé lorsque ce composant s'initialise si DataService.load retourne data ?\nexport class DemoComponent implements OnInit {\n  private service = inject(DataService);\n  ngOnInit() { console.log(this.service.load()); }\n}",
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
    "question": "Quand init est-il journalisé dans ce composant ?\nexport class DemoComponent implements OnInit {\n  ngOnInit() { console.log('init'); }\n}",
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
    "question": "Quel est l'effet principal de cette méthode du cycle de vie ?\nexport class DemoComponent implements OnDestroy {\n  private sub = interval(1000).subscribe(() => console.log('tick'));\n  ngOnDestroy() { this.sub.unsubscribe(); }\n}",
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
    "question": "Qu'est-ce qui est journalisé dans ngAfterViewInit ?\n@Component({ selector: 'app-demo', standalone: true, template: '<input #box>' })\nexport class DemoComponent {\n  box = viewChild<ElementRef<HTMLInputElement>>('box');\n  ngAfterViewInit() { console.log(this.box()?.nativeElement.tagName); }\n}",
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
    "question": "Quel contenu est projeté dans ce composant carte ?\n@Component({ selector: 'app-card', standalone: true, template: '<section><ng-content></ng-content></section>' })\nexport class CardComponent {}\nUsage:\n<app-card><b>Hi</b></app-card>",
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
    "question": "Quels attributs d'hôte sont produits lorsque loading est true ?\n@Component({ selector: 'app-demo', standalone: true, template: '', host: { '[attr.aria-busy]': 'loading', class: 'panel' } })\nexport class DemoComponent {\n  loading = true;\n}",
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
    "question": "Quelle affirmation est vraie pour ce composant ?\n@Component({ selector: 'app-demo', standalone: true, template: '<p>Hi</p>' })\nexport class DemoComponent {}",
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
    "question": "Que fournit exports dans ce module ?\n@NgModule({ declarations: [DemoComponent], imports: [CommonModule], exports: [DemoComponent] })\nexport class DemoModule {}",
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
    "question": "Qu'est-ce que ce pipe journalise ?\n@Pipe({ name: 'shout', standalone: true })\nexport class ShoutPipe implements PipeTransform {\n  transform(value: string) { return value.toUpperCase(); }\n}\nconsole.log(new ShoutPipe().transform('hi'));",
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
    "question": "Que rend le pipe async une fois que value$ émet Ready ?\nvalue$ = of('Ready');\nTemplate:\n{{ value$ | async }}",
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
    "question": "Que rend ce template pour un contrôle email requis non touché ?\nform = new FormGroup({ email: new FormControl('', [Validators.required]) });\nTemplate:\n{{ form.get('email')?.valid }}",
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
    "question": "Qu'est-ce qui est affiché dans le paragraphe après la saisie de a@b.com par l'utilisateur ?\n<input name='email' [(ngModel)]='email' required>\n<p>{{ email }}</p>",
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
    "question": "Quelle classe est appliquée lorsque l'URL courante est /orders ?\n<a routerLink='/orders' routerLinkActive='active'>Orders</a>",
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
    "question": "Que se passe-t-il lorsque isLoggedIn retourne false ?\nexport const canOpen: CanActivateFn = () => inject(AuthService).isLoggedIn();",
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
    "question": "Quand le code de AdminComponent est-il chargé depuis cette route ?\n{ path: 'admin', loadComponent: () => import('./admin.component').then(m => m.AdminComponent) }",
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
    "question": "Qu'est-ce qui est journalisé si l'API retourne un tableau de trois éléments ?\nthis.http.get<string[]>('/api/items').subscribe(items => console.log(items.length));",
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
    "question": "Que transmet cet intercepteur fonctionnel au gestionnaire suivant ?\nexport const interceptor: HttpInterceptorFn = (req, next) => {\n  return next(req.clone({ setHeaders: { 'X-Test': '1' } }));\n};",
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
    "question": "Qu'observe-t-on lorsque update s'exécute depuis un simple setTimeout sans markForCheck ?\n@Component({ standalone: true, template: '{{ value }}', changeDetection: ChangeDetectionStrategy.OnPush })\nexport class DemoComponent {\n  value = 'A';\n  update() { this.value = 'B'; }\n}",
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
    "question": "Quel est l'effet de cette utilisation de la zone ?\nthis.ngZone.runOutsideAngular(() => {\n  interval(1000).subscribe(() => console.log('tick'));\n});",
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
    "question": "Qu'est-ce que cet exemple de Subject journalise ?\nconst s = new Subject<number>();\ns.subscribe(v => console.log('A', v));\ns.next(1);\ns.subscribe(v => console.log('B', v));\ns.next(2);",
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
    "question": "Qu'est-ce que cet exemple de BehaviorSubject journalise ?\nconst s = new BehaviorSubject(0);\ns.next(1);\ns.subscribe(v => console.log(v));",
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
    "question": "Que déclarent les décorateurs dans ce composant ?\n@Component({ selector: 'app-demo', standalone: true, template: '' })\nexport class DemoComponent {\n  @Input() label = '';\n  @Output() changed = new EventEmitter<string>();\n}",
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
    "question": "Que se passe-t-il lorsque l'élément hôte est cliqué ?\n@Directive({ selector: '[appClick]', standalone: true })\nexport class ClickDirective {\n  @HostListener('click') onClick() { console.log('clicked'); }\n}",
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
    "question": "Que peut faire un module qui importe SharedModule ?\n@NgModule({ declarations: [SharedComponent], exports: [SharedComponent] })\nexport class SharedModule {}",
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
    "question": "Que fait cet appel bootstrap ?\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });",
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
    "question": "Combien d'appels à transform ont lieu pour des détections des changements répétées avec la même entrée ?\n@Pipe({ name: 'tmp', pure: true })\nexport class TmpPipe implements PipeTransform {\n  transform(value: string) { console.log(value); return value; }\n}\nTemplate:\n{{ 'a' | tmp }}",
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
    "question": "À quel élément ce sélecteur de directive correspond-il ?\n@Directive({ selector: 'button[appSave]', standalone: true })\nexport class SaveDirective {}",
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
    "question": "À quoi l'alias u fait-il référence lorsque user est truthy ?\n<div *ngIf='user as u'>{{ u.name }}</div>",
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
    "question": "Qu'est-ce qui est journalisé après cette mise à jour de signal ?\nconst n = signal(1);\nn.update(v => v + 2);\nconsole.log(n());",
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
    "question": "Qu'est-ce qui est journalisé après l'appel à set ?\nconst a = signal(1);\nconst b = signal(10);\nconst sum = computed(() => a() + b());\na.set(2);\nconsole.log(sum());",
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
    "question": "Quand le rappel de nettoyage s'exécute-t-il dans cet effect ?\neffect(onCleanup => {\n  const id = setInterval(() => {}, 1000);\n  onCleanup(() => clearInterval(id));\n});",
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
    "question": "Pourquoi detectChanges est-il nécessaire dans ce test ?\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.detectChanges();",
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
    "question": "Que permet ce fournisseur dans une application navigateur ?\nbootstrapApplication(AppComponent, { providers: [provideClientHydration()] });",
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
    "question": "Qu'est-ce qui est journalisé après ces deux mutations de signal ?\nconst items = signal<string[]>([]);\nitems.update(v => [...v, 'A']);\nitems.mutate(v => v.push('B'));\nconsole.log(items().join(','));",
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
    "question": "Qu’est-ce qui s’affiche dans le paragraphe après la création de ce composant par Angular ?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent {\n  count = signal(1);\n  constructor() { this.count.update(v => v + 2); this.count.update(v => v + 2); }\n}",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { computed, signal } from \"@angular/core\";\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\nconsole.log(doubled());\ncount.set(4);\nconsole.log(doubled());",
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
    "question": "Que se passe-t-il lorsque update() est appelé après la première exécution de l’effet ?\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  value = signal(0);\n  constructor() { effect((onCleanup) => { this.value(); const id = setInterval(() => console.log(\"tick\"), 1000); onCleanup(() => clearInterval(id)); }); }\n  update() { this.value.set(this.value() + 1); }\n}",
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
    "question": "Qu’est-ce que le composant hôte affiche ?\nimport { Component } from \"@angular/core\";\n@Component({ selector: \"app-card\", standalone: true, template: \"<section><ng-content></ng-content></section>\" })\nexport class CardComponent {}\n@Component({ selector: \"app-host\", standalone: true, imports: [CardComponent], template: \"<app-card><b>Hi</b></app-card>\" })\nexport class HostComponent {}",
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
    "question": "Qu’est-ce qui est journalisé dans ngAfterViewInit ?\nimport { AfterViewInit, Component, ElementRef, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #name value='Ada'>\" })\nexport class DemoComponent implements AfterViewInit {\n  @ViewChild('name') name?: ElementRef<HTMLInputElement>;\n  ngAfterViewInit() { console.log(this.name?.nativeElement.value); }\n}",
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
    "question": "Quelle classe est appliquée à l’élément hôte du composant ?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"[class.active]\": \"isActive()\" }, template: \"\" })\nexport class DemoComponent { isActive = signal(true); }",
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
    "question": "Qu’est-ce qui s’affiche dans le paragraphe ?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (user(); as u) { <p>{{ u }}</p> } @else { <p>None</p> }\" })\nexport class DemoComponent { user = signal(\"\"); }",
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
    "question": "Qu’est-ce que le template affiche ?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@for (item of items(); track item.id) { <span>{{ item.name }}</span> }\" })\nexport class DemoComponent {\n  items = signal([{ id: 1, name: \"A\" }, { id: 2, name: \"B\" }]);\n}",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { FormControl, FormGroup } from \"@angular/forms\";\nconst form = new FormGroup({ name: new FormControl(\"Ada\") });\nconsole.log(form.value);\nform.controls.name.setValue(\"Grace\");\nconsole.log(form.getRawValue());",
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
    "question": "Après la saisie de milk par l’utilisateur dans l’input, quelle est la valeur de query ?\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ standalone: true, imports: [FormsModule], template: \"<input name='q' [(ngModel)]='query'>\" })\nexport class DemoComponent { query = \"tea\"; }",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { FormControl, Validators } from \"@angular/forms\";\nconst c = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\nconsole.log(c.errors);",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { Observable } from \"rxjs\";\nconst obs$ = new Observable<number>(sub => { console.log(\"run\"); sub.next(1); sub.complete(); });\nobs$.subscribe(v => console.log(v));\nobs$.subscribe(v => console.log(v));",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nsubject.subscribe(v => console.log(\"A\", v));\nsubject.next(1);\nsubject.subscribe(v => console.log(\"B\", v));\nsubject.next(2);",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { BehaviorSubject } from \"rxjs\";\nconst subject = new BehaviorSubject<number>(0);\nsubject.subscribe(v => console.log(v));\nsubject.next(2);",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { ReplaySubject } from \"rxjs\";\nconst subject = new ReplaySubject<number>(1);\nsubject.next(1);\nsubject.next(2);\nsubject.subscribe(v => console.log(v));",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { of } from \"rxjs\";\nimport { filter, map } from \"rxjs/operators\";\nof(1, 2, 3, 4).pipe(filter(n => n % 2 === 0), map(n => n * 10)).subscribe(v => console.log(v));",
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
    "question": "Que se passe-t-il après la destruction du composant ?\nimport { Component, DestroyRef, inject } from \"@angular/core\";\nimport { takeUntilDestroyed } from \"@angular/core/rxjs-interop\";\nimport { interval } from \"rxjs\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  private destroyRef = inject(DestroyRef);\n  constructor() { interval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => console.log(\"tick\")); }\n}",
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
    "question": "Quel injecteur fournit LoggerService à DemoComponent ?\nimport { Component, Injectable } from \"@angular/core\";\n@Injectable({ providedIn: \"root\" })\nexport class LoggerService {}\n@Component({ standalone: true, providers: [LoggerService], template: \"\" })\nexport class DemoComponent { constructor(readonly logger: LoggerService) {} }",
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
    "question": "Qu’est-ce qui s’affiche dans le paragraphe ?\nimport { Component } from \"@angular/core\";\nimport { NgIf } from \"@angular/common\";\n@Component({ standalone: true, imports: [NgIf], template: \"<p *ngIf='true'>OK</p>\" })\nexport class DemoComponent {}",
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
    "question": "Qu’affiche l’enfant lorsque son parent utilise <app-child label=\"Hello\"></app-child> ?\nimport { Component, input } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<p>{{ label() }}</p>\" })\nexport class ChildComponent { label = input(\"default\"); }",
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
    "question": "Quelle charge utile est émise lorsque le bouton est cliqué ?\nimport { Component, output } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<button (click)='save.emit(1)'>Save</button>\" })\nexport class ChildComponent { save = output<number>(); }",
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
    "question": "Si le parent lie [(value)]=\"name\" et que l’enfant appelle this.value.set(\"Ada\"), que devient name ?\nimport { Component, model } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ selector: \"app-child\", standalone: true, imports: [FormsModule], template: \"<input [(ngModel)]='value'>\" })\nexport class ChildComponent { value = model(\"\"); }",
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
    "question": "Qu’est-ce qui est journalisé dans ngAfterViewInit ?\nimport { AfterViewInit, Component, ElementRef, signal, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (show()) { <p #p>Hi</p> }\" })\nexport class DemoComponent implements AfterViewInit {\n  show = signal(true);\n  @ViewChild('p') p?: ElementRef<HTMLElement>;\n  ngAfterViewInit() { console.log(this.p?.nativeElement.textContent); }\n}",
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
    "question": "Que contient le paragraphe après le temporisateur et un passage de détection de changements ?\nimport { ChangeDetectionStrategy, ChangeDetectorRef, Component } from \"@angular/core\";\n@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: \"<p>{{ value }}</p>\" })\nexport class DemoComponent {\n  value = \"A\";\n  constructor(cd: ChangeDetectorRef) { setTimeout(() => { this.value = \"B\"; cd.markForCheck(); }, 0); }\n}",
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
    "question": "Qu’est-ce qui s’affiche sans Zone.js ?\nimport { bootstrapApplication, Component, provideExperimentalZonelessChangeDetection, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class AppComponent { count = signal(0); constructor() { this.count.set(7); } }\nbootstrapApplication(AppComponent, { providers: [provideExperimentalZonelessChangeDetection()] });",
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
    "question": "Quand la requête GET est-elle envoyée ?\nimport { HttpClient } from \"@angular/common/http\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  constructor(private http: HttpClient) { this.http.get<unknown[]>(\"/api/users\").subscribe(users => console.log(users.length)); }\n}",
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
    "question": "Que reçoit le gestionnaire next ?\nimport { HttpInterceptorFn } from \"@angular/common/http\";\nexport const authInterceptor: HttpInterceptorFn = (req, next) => next(req.clone({ setHeaders: { Authorization: \"Bearer t\" } }));",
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
    "question": "Que se passe-t-il lorsque ce garde renvoie false ?\nimport { CanDeactivateFn } from \"@angular/router\";\nexport const canLeave: CanDeactivateFn<{ canLeave(): boolean }> = (component) => component.canLeave();",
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
    "question": "Quand ./admin.component est-il récupéré ?\nexport const routes = [{ path: \"admin\", loadComponent: () => import(\"./admin.component\").then(m => m.AdminComponent) }];",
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
    "question": "Étant donné title = \"Hi\", qu’affiche <p>{{ title | exclaim }}</p> ?\nimport { Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"exclaim\", standalone: true })\nexport class ExclaimPipe implements PipeTransform { transform(value: string) { return value + \"!\"; } }",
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
    "question": "Si push() s’exécute lors d’un clic sans réassignation du tableau, le pipe pur se réexécute-t-il lors de la détection de changements ?\nimport { Component, Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"join\", standalone: true })\nexport class JoinPipe implements PipeTransform { transform(value: string[]) { console.log(\"run\"); return value.join(\",\"); } }\n@Component({ standalone: true, imports: [JoinPipe], template: \"{{ items | join }}\" })\nexport class DemoComponent { items = [\"A\"]; push() { this.items.push(\"B\"); } }",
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
    "question": "Quel style en ligne le paragraphe reçoit-il ?\nimport { Directive } from \"@angular/core\";\n@Directive({ selector: \"[highlight]\", standalone: true, host: { \"[style.background]\": \"color\" } })\nexport class HighlightDirective { color = \"yellow\"; }\ntemplate: \"<p highlight>Hi</p>\"",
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
    "question": "Qu’est-ce que le template affiche ?\nimport { Directive, TemplateRef, ViewContainerRef } from \"@angular/core\";\n@Directive({ selector: \"[appIf]\", standalone: true })\nexport class AppIfDirective {\n  constructor(vc: ViewContainerRef, tpl: TemplateRef<unknown>) { vc.createEmbeddedView(tpl); }\n}\ntemplate: \"<p *appIf>Shown</p>\"",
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
    "question": "Qu’est-ce qui s’affiche après deux clics sur l’élément hôte du composant ?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"(click)\": \"count.set(count() + 1)\" }, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(0); }",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { computed, signal } from \"@angular/core\";\nconst a = signal(1);\nconst b = signal(2);\nconst sum = computed(() => a() + b());\na.set(5);\nconsole.log(sum());",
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
    "question": "En supposant que les effets ont été vidés initialement, qu’est-ce qui est journalisé après update() et un autre vidage ?\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  a = signal(1);\n  b = signal(10);\n  constructor() { effect(() => console.log(this.a() + this.b())); }\n  update() { this.b.set(2); }\n}",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { signal } from \"@angular/core\";\nconst items = signal([\"A\"]);\nitems.update(list => [...list, \"B\"]);\nconsole.log(items().length, items().join(\"\"));",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { toSignal } from \"@angular/core/rxjs-interop\";\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nconst value = toSignal(subject, { initialValue: 0 });\nconsole.log(value()); subject.next(3); console.log(value());",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { of } from \"rxjs\";\nimport { switchMap } from \"rxjs/operators\";\nof(1, 2).pipe(switchMap(n => of(n * 10))).subscribe(v => console.log(v));",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { of } from \"rxjs\";\nimport { concatMap } from \"rxjs/operators\";\nof(1, 2).pipe(concatMap(n => of(n, n + 1))).subscribe(v => console.log(v));",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { of } from \"rxjs\";\nimport { shareReplay } from \"rxjs/operators\";\nconst src$ = of(1).pipe(shareReplay(1));\nsrc$.subscribe(v => console.log(\"A\", v));\nsrc$.subscribe(v => console.log(\"B\", v));",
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
    "question": "Qu’est-ce qui est journalisé après cinq secondes ?\nimport { interval } from \"rxjs\";\nconst sub = interval(1000).subscribe(v => console.log(v));\nsub.unsubscribe();",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"\");\nconsole.log(c.valid, c.invalid);",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nconsole.log(c.pristine);\nc.markAsDirty();\nconsole.log(c.dirty);",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nc.markAsTouched();\nconsole.log(c.touched, c.untouched);",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\", { nonNullable: true });\nc.reset(\"B\");\nconsole.log(c.value);",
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
    "question": "Qu’est-ce qui est journalisé ?\nimport { FormArray, FormControl } from \"@angular/forms\";\nconst fa = new FormArray([new FormControl(\"A\", { nonNullable: true })]);\nfa.push(new FormControl(\"B\", { nonNullable: true }));\nconsole.log(fa.length, fa.getRawValue().join(\"\"));",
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
    "question": "Qu’est-ce qui est journalisé après le clic sur Go ?\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #box value='Hi'> <button (click)='log(box.value)'>Go</button>\" })\nexport class DemoComponent { log(value: string) { console.log(value); } }",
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
    "question": "Qu’affiche le paragraphe ?\nimport { NgClass } from \"@angular/common\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, imports: [NgClass], template: \"<p [ngClass]='{ active: isActive }'>Hi</p>\" })\nexport class DemoComponent { isActive = true; }",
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
    "question": "Qu’est-ce qui est journalisé après detectChanges ?\nimport { Component, signal } from \"@angular/core\";\nimport { TestBed } from \"@angular/core/testing\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(1); }\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.componentInstance.count.set(2);\nfixture.detectChanges();\nconsole.log(fixture.nativeElement.textContent.trim());",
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
    "question": "Que signifie @Injectable({ providedIn: \"root\" }) ?",
    "options": [
      "Une nouvelle instance est créée dans chaque injecteur.",
      "Le service ne peut être utilisé que par les composants racine.",
      "C’est un singleton à l’échelle de l’application, tree-shakable, dans l’injecteur racine.",
      "Le service nécessite un tableau de providers NgModule."
    ],
    "correctIndex": 2,
    "explanation": "providedIn root rend le service disponible via l’injecteur racine comme singleton lorsqu’il est utilisé. Le compilateur peut le tree-shaker si rien ne l’injecte.",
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
    "question": "Étant donné cette configuration de formulaire réactif :\nconst control = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\ncontrol.setValue(\"ab\");\nQue valent control.status et control.errors?.[\"minlength\"]?.requiredLength ?",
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
    "question": "Étant donné ce validateur et ce contrôle :\nfunction noSpaces(control: AbstractControl) {\n  return String(control.value).includes(\" \") ? { spaces: true } : null;\n}\nconst c = new FormControl(\"two words\", [noSpaces]);\nQue contient c.errors ?",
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
    "question": "Étant donné cette configuration de routes et cette navigation :\nconst routes: Routes = [\n  { path: \"\", pathMatch: \"full\", component: HomeComponent },\n  { path: \"docs\", component: DocsComponent }\n];\nrouter.navigateByUrl(\"/docs\");\nQuel composant est activé par RouterOutlet ?",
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
    "question": "Étant donné cette configuration :\nconst routes: Routes = [\n  { path: \"old\", redirectTo: \"new\", pathMatch: \"full\" },\n  { path: \"new\", component: NewComponent }\n];\nrouter.navigateByUrl(\"/old\");\nQuelle URL et quel composant en résultent ?",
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
    "question": "Étant donné ce garde et cette route :\nconst authGuard: CanActivateFn = () => inject(Router).parseUrl(\"/login\");\nconst routes: Routes = [{ path: \"admin\", component: AdminComponent, canActivate: [authGuard] }];\nrouter.navigateByUrl(\"/admin\");\nQue se passe-t-il ?",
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
    "question": "Étant donné cette configuration :\nconst canLoadAdmin: CanMatchFn = () => false;\nconst routes: Routes = [\n  { path: \"admin\", component: AdminComponent, canMatch: [canLoadAdmin] },\n  { path: \"admin\", component: BackupComponent }\n];\nrouter.navigateByUrl(\"/admin\");\nQuel composant est activé ?",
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
    "question": "Étant donné cette route :\nconst routes: Routes = [\n  { path: \"settings\", loadComponent: () => import(\"./settings/settings.component\").then(m => m.SettingsComponent) }\n];\nQuand le chunk SettingsComponent est-il demandé ?",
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
    "question": "Étant donné cette route :\nconst routes: Routes = [\n  { path: \"admin\", loadChildren: () => import(\"./admin/admin.routes\").then(m => m.ADMIN_ROUTES) }\n];\nQue doit contenir ADMIN_ROUTES ?",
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
    "question": "Étant donné cet intercepteur et cette configuration :\nconst logInterceptor: HttpInterceptorFn = (req, next) => {\n  console.log(\"before\");\n  return next(req).pipe(tap(() => console.log(\"after\")));\n};\nbootstrapApplication(AppComponent, { providers: [provideHttpClient(withInterceptors([logInterceptor]))] });\nQuel est l’ordre des journaux pour un GET réussi ?",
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
    "question": "Étant donné cet intercepteur :\nconst authInterceptor: HttpInterceptorFn = (req, next) => {\n  const copy = req.clone({ setHeaders: { Authorization: \"Bearer token\" } });\n  return next(copy);\n};\nQue reçoit le serveur ?",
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
    "question": "Étant donné ce code :\nhttp.get<{ name: string }>(\"/api/user\").subscribe(user => console.log(user.name));\nQue suppose HttpClient par défaut et qu’émet-il ?",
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
    "question": "Étant donné ce code :\nlet params = new HttpParams().set(\"page\", \"1\");\nparams = params.set(\"page\", \"2\");\nhttp.get(\"/api/items\", { params }).subscribe();\nQuelle chaîne de requête est envoyée ?",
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
    "question": "Un main.ts généré par la CLI contient :\nimport { bootstrapApplication } from \"@angular/platform-browser\";\n\nbootstrapApplication(AppComponent)\n  .catch(err => console.error(err));\nQue fait ce code ?",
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
    "question": "Étant donné cette configuration TestBed pour un composant standalone :\nawait TestBed.configureTestingModule({\n  imports: [CounterComponent]\n}).compileComponents();\nconst fixture = TestBed.createComponent(CounterComponent);\nPourquoi CounterComponent est-il dans imports ?",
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
    "question": "Étant donné ce code spec :\nservice.load().subscribe(value => results.push(value));\nconst req = httpMock.expectOne(\"/api/items\");\nreq.flush([1, 2]);\nQue contient results après flush ?",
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
    "question": "Étant donné cet assistant d’état :\nconst count = signal(0);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nQue renvoie doubled() ?",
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
    "question": "Étant donné ce code d’état de composant :\nconst todos = signal([{ id: 1, done: false }]);\ntodos.update(items => items.map(item => item.id === 1 ? { ...item, done: true } : item));\nQue vaut todos()[0].done ?",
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
    "question": "Étant donné ce réducteur NgRx :\nconst initial = { count: 0 };\nconst reducer = createReducer(\n  initial,\n  on(increment, state => ({ count: state.count + 1 }))\n);\nQue renvoie reducer({ count: 5 }, increment()) ?",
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
    "question": "Étant donné ce sélecteur :\nexport const selectTotal = createSelector(\n  selectItems,\n  items => items.reduce((sum, item) => sum + item.price, 0)\n);\nQuand la projection se réexécute-t-elle ?",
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
    "question": "Étant donné cette animation et cette liaison :\nconst fade = trigger(\"fade\", [\n  transition(\":enter\", [style({ opacity: 0 }), animate(300, style({ opacity: 1 }))])\n]);\n@Component({ animations: [fade], template: \"<div [@fade]></div>\" })\nclass CardComponent {}\nQuand l’animation s’exécute-t-elle ?",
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
    "question": "Étant donné cette liaison de template :\n<div [@slide]=\"state\"></div>\n<button (click)=\"state = state === 1 ? 2 : 1\">Toggle</button>\nQu’est-ce qui est requis pour que cette liaison fonctionne ?",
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
    "question": "Étant donné ce code de composant :\n@Component({\n  template: \"@if (browser) { <span>client</span> } @else { <span>server</span> }\"\n})\nexport class DemoComponent {\n  readonly browser = isPlatformBrowser(inject(PLATFORM_ID));\n}\nQu’affiche le serveur ?",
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
    "question": "Étant donné ce rappel dans un composant :\nconstructor() {\n  afterNextRender(() => console.log(\"rendered\"));\n}\nQue se passe-t-il pendant le rendu côté serveur ?",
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
    "question": "Étant donné ce template de composant :\n@Component({\n  template: \"@for (name of names; track name) { <p>{{ name }}</p> }\"\n})\nclass NamesComponent { names = [\"Ada\", \"Lin\"]; }\nQu’est-ce qui est rendu ?",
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
    "question": "Étant donné ce template :\n@if (score >= 90) {\n  <span>A</span>\n} @else if (score >= 80) {\n  <span>B</span>\n} @else {\n  <span>C</span>\n}\nQu’est-ce qui s’affiche lorsque score vaut 85 ?",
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
    "question": "Étant donné ce composant :\n@Component({\n  selector: \"app-demo\",\n  template: \"{{ count() }}\"\n})\nexport class DemoComponent { readonly count = signal(2); }\nQuelle vue Angular DevTools peut inspecter l’input, la valeur du signal et la source du composant ?",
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
    "question": "Dans la console du navigateur avec Angular DevTools installé :\nconst el = document.querySelector(\"app-demo\");\nconst instance = ng.getComponent(el);\nQue représente instance ?",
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
    "question": "Étant donné cet appel bootstrap :\nbootstrapApplication(AppComponent, {\n  providers: [provideRouter(routes)]\n});\nQu’est-ce qui est requis pour AppComponent par défaut dans Angular 19 et versions ultérieures ?",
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
    "question": "Étant donné ce code :\nconst count = signal(1);\ncount.update(value => value + 2);\nconsole.log(count());\nQu’est-ce qui est journalisé ?",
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
    "question": "Étant donné ce code :\nconst price = signal(10);\nconst total = computed(() => price() * 2);\nprice.set(12);\nconsole.log(total());\nQu’est-ce qui est journalisé ?",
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
    "question": "Étant donné cet effet :\nconst user = signal(\"Ada\");\nconst debug = signal(true);\neffect(() => {\n  console.log(user(), untracked(() => debug()));\n});\nQuels changements de signaux planifient à nouveau l’effet ?",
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
    "question": "Étant donné ce flux :\nof(1, 2)\n  .pipe(switchMap(value => of(value * 10)))\n  .subscribe(console.log);\nQu’est-ce qui est journalisé ?",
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
    "question": "Étant donné ce code :\nconst subject = new BehaviorSubject(1);\nsubject.next(2);\nsubject.subscribe(value => console.log(value));\nQu’est-ce qui est journalisé au moment de l’abonnement ?",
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
    "question": "Étant donné ce modèle de formulaire :\nconst form = new FormGroup({\n  name: new FormControl(\"Ada\")\n});\nconsole.log(form.get(\"name\")?.value);\nQu’est-ce qui est journalisé ?",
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
    "question": "Étant donné ce template dans un formulaire :\n<input name=\"email\" [(ngModel)]=\"email\" required>\nQue se passe-t-il lorsque name est supprimé ?",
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
    "question": "Étant donné cette utilisation d’un pipe pur :\n@Pipe({ name: \"first\" })\nclass FirstPipe implements PipeTransform {\n  transform(values: string[]) { return values[0]; }\n}\nTemplate: \"{{ items | first }}\"\nAprès items.push(\"new\"), que se passe-t-il ?",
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
    "question": "Étant donné cette directive :\n@Directive({\n  selector: \"[appHighlight]\",\n  host: { \"[class.highlight]\": \"true\" }\n})\nexport class HighlightDirective {}\nQue se passe-t-il aux éléments avec appHighlight ?",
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
    "question": "Étant donné ce template :\n<ul>\n  <li *ngFor=\"let item of items; index as i\">{{ i }}: {{ item }}</li>\n</ul>\nSi items vaut [\"a\", \"b\"], qu’est-ce qui est rendu ?",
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
    "question": "Étant donné cette liaison :\n<div [ngClass]=\"{ active: isActive, disabled: isDisabled }\"></div>\nSi isActive vaut true et isDisabled vaut false, quelles classes sont appliquées ?",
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
    "question": "Étant donné ce code de composant :\n@Component({\n  template: \"{{ name }}\"\n})\nclass DemoComponent {\n  name: string | null = null;\n}\nQuel texte est rendu ?",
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
    "question": "Étant donné ce template :\n@Component({ template: '<button (click)=\"save($event)\">Save</button>' })\nclass DemoComponent {\n  save(event: Event) { console.log(event.type); }\n}\nQu’est-ce qui est journalisé après un clic ?",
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
    "question": "Étant donné ce template :\n<app-profile></app-profile>\n@Component({\n  selector: \"app-profile\",\n  template: \"{{ user }}\"\n})\nclass ProfileComponent {\n  @Input({ required: true }) user = \"\";\n}\nQue se passe-t-il pendant la compilation du template ?",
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
    "question": "Étant donné ce composant :\nclass DemoComponent implements OnInit, OnDestroy {\n  ngOnInit() { console.log(\"init\"); }\n  ngOnDestroy() { console.log(\"destroy\"); }\n}\nQuels journaux se produisent lorsque le composant est créé puis supprimé ?",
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
    "question": "Étant donné ce service :\n@Injectable({ providedIn: \"root\" })\nexport class CacheService {\n  hits = 0;\n}\nDeux composants standalone injectent CacheService. Que reçoivent-ils ?",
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
    "question": "Étant donné ce NgModule :\n@NgModule({\n  imports: [CommonModule],\n  exports: [CommonModule, CardComponent],\n  declarations: [CardComponent]\n})\nexport class SharedModule {}\nQu’est-ce qu’un module qui importe SharedModule peut utiliser ?",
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
    "question": "Étant donné ce composant :\n@Component({ template: \"<p #message>Hi</p>\" })\nclass DemoComponent {\n  message = viewChild.required<ElementRef>(\"message\");\n}\nQuand message() peut-il être lu en toute sécurité pour la première fois ?",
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
    "question": "Étant donné cette directive :\n@Directive({\n  selector: \"[appActive]\",\n  host: { \"[class.active]\": \"isActive\" }\n})\nclass ActiveDirective { isActive = true; }\nQuelle classe est appliquée à l’hôte ?",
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
    "question": "Étant donné cet input et ce template :\nclass ToggleComponent {\n  @Input({ transform: booleanAttribute }) enabled = false;\n}\n@Component({ template: \"<app-toggle enabled></app-toggle>\" })\nclass HostComponent {}\nQue vaut enabled dans ToggleComponent ?",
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
    "question": "Étant donné ce provider bootstrap :\nbootstrapApplication(AppComponent, {\n  providers: [provideZoneChangeDetection({ eventCoalescing: true })]\n});\nQue modifie eventCoalescing ?",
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
    "question": "Étant donné ce composant enfant :\n@Component({ template: '<button (click)=\"save.emit(1)\">Save</button>' })\nclass ChildComponent { @Output() save = new EventEmitter<number>(); }\nTemplate parent : <app-child (save)=\"total += $event\"></app-child>\nSi total démarre à 0 et que le bouton est cliqué, que vaut total ?",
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
  }
];
