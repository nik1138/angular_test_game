// Angular questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "What is a component in Angular?",
    "options": [
      "A module that only stores configuration data",
      "A CSS file attached to a route",
      "A class with metadata, a template, and behavior that defines a UI piece",
      "A function that always returns an Observable"
    ],
    "correctIndex": 2,
    "explanation": "An Angular component is a directive with its own template and styles, declared with @Component metadata. It encapsulates a reusable part of the user interface.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Which template syntax renders a component property value as text?",
    "options": [
      "{{ value }}",
      "[[ value ]]",
      "#value",
      "<value></value>"
    ],
    "correctIndex": 0,
    "explanation": "Interpolation uses double curly braces to evaluate a template expression and insert its string representation into the DOM.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What does property binding such as [disabled]=isDisabled do?",
    "options": [
      "Sets a static HTML attribute value only",
      "Creates a two-way form binding",
      "Registers a DOM event listener",
      "Sets a DOM property from a template expression"
    ],
    "correctIndex": 3,
    "explanation": "Square brackets bind a DOM or directive property to a template expression. Angular updates the target property when the expression value changes.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "What is an Angular directive?",
    "options": [
      "A class that adds behavior or attributes to an element",
      "A standalone HTML file",
      "A special route configuration object",
      "A service that only performs HTTP calls"
    ],
    "correctIndex": 0,
    "explanation": "A directive is a class with @Directive metadata that can change the appearance, behavior, or structure of DOM elements. Components are directives with templates.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "decorators"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Which statement about structural directives is true?",
    "options": [
      "They only change CSS colors",
      "They can only be applied to form controls",
      "They change layout by adding, removing, or repeating DOM elements",
      "They always create a new service instance"
    ],
    "correctIndex": 2,
    "explanation": "Structural directives shape the DOM by creating or destroying embedded views. Common examples include NgIf, NgForOf, and NgSwitch.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What does an attribute directive usually do?",
    "options": [
      "Changes the appearance or behavior of an existing element",
      "Declares a lazy loaded route",
      "Creates a new component template",
      "Converts a Promise into a signal"
    ],
    "correctIndex": 0,
    "explanation": "Attribute directives are applied as attributes or properties and modify an existing element. NgClass, NgStyle, and custom highlight directives are typical examples.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "When does a pure pipe normally recompute its value?",
    "options": [
      "On every browser event, even with the same input",
      "Only when its input value changes",
      "Only during application bootstrap",
      "Never after the first render"
    ],
    "correctIndex": 1,
    "explanation": "Pure pipes are called again when Angular detects a changed input value. This caching behavior keeps transformations efficient during change detection.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "What is a service mainly used for in Angular?",
    "options": [
      "Defining CSS selectors for a component",
      "Rendering a route template directly",
      "Replacing the Angular compiler",
      "Sharing data or logic that is not tied to one view"
    ],
    "correctIndex": 3,
    "explanation": "Services hold reusable business logic, data access, or shared state. They are ordinary classes that can be provided through dependency injection.",
    "docUrl": "https://angular.dev/guide/services",
    "topics": [
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "How does dependency injection provide a service to a component?",
    "options": [
      "By copying the service code into the template",
      "By importing the service as a CSS module",
      "By giving the component an instance from an injector based on its token",
      "By turning every service into a global variable"
    ],
    "correctIndex": 2,
    "explanation": "Angular injectors create and supply dependencies using provider tokens. A component receives the matching instance through constructor parameters or inject calls.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "What does @Component metadata provide?",
    "options": [
      "Configuration such as selector, template, styles, and change detection strategy",
      "Only the module import list",
      "The implementation of HttpClient",
      "A route guard return value"
    ],
    "correctIndex": 0,
    "explanation": "The @Component decorator marks a class as a component and supplies the metadata Angular needs to create and render it. It is a TypeScript decorator applied to the class.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "What is a standalone component?",
    "options": [
      "A component that cannot have inputs",
      "A component that must be declared in two NgModules",
      "A component that can only be used inside tests",
      "A component that can be used without being declared in an NgModule"
    ],
    "correctIndex": 3,
    "explanation": "Standalone components declare their own dependencies in an imports array. They can be bootstrapped directly or imported by other standalone components and NgModules.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "What is the main purpose of an NgModule?",
    "options": [
      "To execute only server side rendering code",
      "To group declarations, imports, providers, and exports as a compilation unit",
      "To store one template per route parameter",
      "To replace TypeScript decorators"
    ],
    "correctIndex": 1,
    "explanation": "NgModules organize related declarations and configure providers and imports. They remain supported even though standalone APIs are now common.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Which lifecycle hook runs once after Angular first sets input properties?",
    "options": [
      "ngAfterViewInit",
      "ngOnDestroy",
      "ngOnInit",
      "ngDoCheck"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit runs after the first change check has set available inputs. It is the usual place for initialization logic that depends on inputs.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "How does a parent component listen for a child output event?",
    "options": [
      "By binding a parent method in parentheses, such as (saved)=onSaved($event)",
      "By declaring a parent field with @ViewChild",
      "By setting a CSS class on the child host",
      "By adding the child selector to the NgModule providers"
    ],
    "correctIndex": 0,
    "explanation": "Outputs emit values that parents receive through event bindings in parentheses. The emitted value is available as $event in the parent template expression.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "templates"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "What does ng-content do in a component template?",
    "options": [
      "Creates a new HTTP request",
      "Projects parent supplied content into a slot in the template",
      "Runs a pipe only once",
      "Defines a route outlet"
    ],
    "correctIndex": 1,
    "explanation": "Content projection lets a component accept markup from its parent and place it at an ng-content location. This enables wrapper components that surround arbitrary content.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "What does a ViewChild query retrieve?",
    "options": [
      "A route configuration object",
      "A global NgModule provider",
      "Only text nodes outside the component view",
      "A matching element, directive, or component from the view"
    ],
    "correctIndex": 3,
    "explanation": "ViewChild queries the component view for a template reference, directive, or child component. Signal based viewChild returns a function that reads the current result.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "What does @HostBinding commonly do?",
    "options": [
      "Binds a class property to a host element property, class, style, or attribute",
      "Creates a new NgModule declaration",
      "Overrides the router base href",
      "Changes a pipe to impure"
    ],
    "correctIndex": 0,
    "explanation": "HostBinding connects component or directive state to the host element. It can update classes, styles, attributes, or DOM properties on the host.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "decorators"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "What does the default change detection strategy check?",
    "options": [
      "Components from the root down when change detection is triggered",
      "Only signal based templates",
      "Only components with animations",
      "Nothing until markForCheck is called"
    ],
    "correctIndex": 0,
    "explanation": "With the default strategy, Angular checks the component tree from the root when an event, async callback, or explicit trigger starts change detection. OnPush narrows which components are checked.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "What role does Zone.js play in a classic Angular application?",
    "options": [
      "It compiles templates into JavaScript bundles",
      "It patches async APIs so Angular can be notified to run change detection",
      "It replaces the router with signals",
      "It stores component styles in local storage"
    ],
    "correctIndex": 1,
    "explanation": "Zone.js tracks asynchronous work such as timers and promises. Angular uses that notification to schedule change detection after relevant tasks complete.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "What does signal(initialValue) return?",
    "options": [
      "A Promise that resolves once",
      "An NgModule provider token",
      "A reactive value wrapper that is read by calling it as a function",
      "A route guard function"
    ],
    "correctIndex": 2,
    "explanation": "A signal holds a value and tracks where it is read. Consumers call the signal as a function to read the current value and become reactive dependents.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "What does computed() create?",
    "options": [
      "A derived signal whose value is cached until dependencies change",
      "A service provider scoped to a component",
      "A template ref variable",
      "A pipe that always stays impure"
    ],
    "correctIndex": 1,
    "explanation": "computed creates a read only signal from other reactive values. It recalculates lazily when dependencies change and caches the result between reads.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "What is the purpose of effect()?",
    "options": [
      "To define a component template",
      "To register a route guard",
      "To create a form validator",
      "To run side effects when signals read inside it change"
    ],
    "correctIndex": 3,
    "explanation": "An effect tracks signal reads and reruns when those signals change. It is intended for synchronization side effects, not for deriving new state.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "What is an Observable?",
    "options": [
      "A lazy stream that can deliver zero or more values over time",
      "A CSS utility for responsive layouts",
      "A synchronous array that never changes",
      "A decorator that only works on services"
    ],
    "correctIndex": 0,
    "explanation": "An Observable represents a stream of values and only starts producing them when subscribed. RxJS provides many operators to compose and transform such streams.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "What are RxJS operators such as map and filter?",
    "options": [
      "Lifecycle hooks for route components",
      "CSS selectors used by component styles",
      "Pure functions that transform observable streams",
      "Decorators that register providers"
    ],
    "correctIndex": 2,
    "explanation": "Operators are composable functions for observable pipelines. They return new observables instead of mutating the source stream.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "What is a Subject in RxJS?",
    "options": [
      "A component lifecycle interface",
      "An observable and observer that multicasts values to subscribers",
      "A special form control validator",
      "A static route path matcher"
    ],
    "correctIndex": 1,
    "explanation": "A Subject can receive values through next and send them to all current subscribers. Values emitted before a subscriber joins are not replayed by a plain Subject.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Which Angular form approach builds controls as an object model in TypeScript?",
    "options": [
      "Template driven forms with ngModel only",
      "Pure CSS forms",
      "Route parameter forms",
      "Reactive forms with FormControl and FormGroup"
    ],
    "correctIndex": 3,
    "explanation": "Reactive forms define FormControl, FormGroup, and FormArray objects in code. The template binds those objects and reflects their value and validity.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What do template driven forms primarily rely on?",
    "options": [
      "FormBuilder only",
      "Angular directives such as ngModel in the template",
      "RxJS Subjects for every control",
      "Lazy loaded modules only"
    ],
    "correctIndex": 1,
    "explanation": "Template driven forms create controls from directives in the template. ngModel, name attributes, and FormsModule support two way binding and validation.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "What does a FormGroup represent?",
    "options": [
      "A group of related controls with aggregate value and validity",
      "A group of CSS classes",
      "A group of route guards",
      "A group of NgModules"
    ],
    "correctIndex": 0,
    "explanation": "FormGroup tracks a set of named child controls. Its value and validity are derived from the controls it contains.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "What does Validators.required do on a control?",
    "options": [
      "Makes the control read only",
      "Marks the control invalid when its value is empty",
      "Automatically submits the form",
      "Converts the value to a number"
    ],
    "correctIndex": 1,
    "explanation": "Validators.required checks for a non empty value and returns a validation error when the value is missing. It works with both reactive and template driven forms.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "forms"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "What does RouterOutlet do in a template?",
    "options": [
      "Creates a new HttpClient instance",
      "Registers a global pipe",
      "Renders the component matched by the current route",
      "Projects arbitrary parent content"
    ],
    "correctIndex": 2,
    "explanation": "RouterOutlet is a directive that marks where the router should display the activated route component. Nested outlets support more complex route layouts.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What can a functional CanActivate guard return to block or redirect navigation?",
    "options": [
      "false or a UrlTree",
      "Only a ComponentType",
      "Only a string selector",
      "A Promise of a FormGroup"
    ],
    "correctIndex": 0,
    "explanation": "A CanActivateFn may return true, false, a UrlTree, or an observable or promise of one of those values. False cancels navigation and a UrlTree starts a redirect.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "What does a route with loadComponent provide?",
    "options": [
      "A component that is only used during tests",
      "A component rendered on every route by default",
      "A component that cannot import other components",
      "Lazy loading of a standalone component when that route is activated"
    ],
    "correctIndex": 3,
    "explanation": "loadComponent points to a dynamic import that resolves to a standalone component. The code is loaded only when the route needs to be activated.",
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
    "question": "What is an HTTP interceptor?",
    "options": [
      "A route guard that checks HTTP URLs",
      "A handler that can inspect or transform requests and responses",
      "A pipe that formats HTTP dates",
      "A decorator for form controls"
    ],
    "correctIndex": 1,
    "explanation": "Interceptors sit in the HttpClient request pipeline. They can add headers, handle errors, log requests, or otherwise transform traffic before passing it on.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "What does HttpClient.get usually return?",
    "options": [
      "A DOM element synchronously",
      "A FormGroup instance",
      "An Observable of the response body by default",
      "A CSS class name"
    ],
    "correctIndex": 2,
    "explanation": "HttpClient methods return cold Observables that issue the request on subscription. By default the emitted value is the parsed response body.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "What does ng generate component commonly do?",
    "options": [
      "Creates component files and wires the declaration or standalone usage",
      "Deletes the Angular compiler cache only",
      "Creates a new Angular workspace without files",
      "Runs production tests only"
    ],
    "correctIndex": 0,
    "explanation": "The Angular CLI schematic creates the component source, template, style, and test files. It also updates declarations or follows the standalone setup selected for the project.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "components"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "What is TestBed used for?",
    "options": [
      "Publishing a production bundle",
      "Configuring an Angular testing module and creating test fixtures",
      "Generating route guards",
      "Rendering server HTML only"
    ],
    "correctIndex": 1,
    "explanation": "TestBed provides a dynamic testing module for unit tests. It configures imports and providers, then creates component fixtures for detection and querying.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "In Redux style state management, what is the role of a reducer?",
    "options": [
      "It performs HTTP requests directly",
      "It declares component templates",
      "It renders route outlets",
      "It returns a new state from the current state and an action"
    ],
    "correctIndex": 3,
    "explanation": "A reducer is a pure function that maps state plus action to the next state. This makes state transitions predictable and testable.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What does NgRx Store provide?",
    "options": [
      "A CSS preprocessor for component styles",
      "A CLI for generating HTML only",
      "A Redux pattern implementation with actions, reducers, and selectors",
      "A replacement for TypeScript decorators"
    ],
    "correctIndex": 2,
    "explanation": "NgRx Store manages application state through dispatched actions and pure reducers. Selectors provide derived, memoized views of that state.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "What does an Angular animation trigger connect?",
    "options": [
      "A named animation to states or transition events on an element",
      "A service to a router outlet",
      "A form control to a validator",
      "A pipe to an HTTP interceptor"
    ],
    "correctIndex": 0,
    "explanation": "An animation trigger is referenced from a template and defines transitions between named states or wildcard events. It controls how an element animates as state changes.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "What does server side rendering do for an Angular app?",
    "options": [
      "Removes the need for components",
      "Generates all client JavaScript at build time only",
      "Runs all logic only in the browser",
      "Renders initial HTML on the server before it reaches the browser"
    ],
    "correctIndex": 3,
    "explanation": "Server side rendering produces initial HTML for the requested page on the server. This can improve first paint and help crawlers see content before client JavaScript runs.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Why does built in @for use a track expression?",
    "options": [
      "To style each item automatically",
      "To sort items alphabetically",
      "To identify items so Angular can reuse DOM nodes efficiently",
      "To convert every item into a string"
    ],
    "correctIndex": 2,
    "explanation": "The track expression gives each repeated view a stable identity. Angular uses that identity to match items between updates and minimize DOM changes.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "What can Angular DevTools help inspect?",
    "options": [
      "Only npm package versions",
      "Only the contents of angular.json",
      "Only CSS files on disk",
      "The component tree, inputs, state, and change detection activity"
    ],
    "correctIndex": 3,
    "explanation": "Angular DevTools shows the live component tree and lets you inspect directive and component state. Its profiler can help identify excessive change detection work.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "change-detection"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Can a standalone component import an NgModule?",
    "options": [
      "Yes, it can list NgModules in its imports array",
      "No, standalone components only import pipes",
      "No, only NgModules may import components",
      "Yes, but only during server side rendering"
    ],
    "correctIndex": 0,
    "explanation": "Standalone components can import other standalone components, directives, pipes, and NgModules. This supports gradual migration from NgModule based applications.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "modules"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "What does emulated view encapsulation do by default?",
    "options": [
      "Applies every component style globally",
      "Scopes component styles so they affect mainly that component view",
      "Disables all CSS in templates",
      "Requires Shadow DOM to be enabled in every browser"
    ],
    "correctIndex": 1,
    "explanation": "Emulated encapsulation rewrites styles and adds attributes so component CSS is scoped to its own view. It does not require native Shadow DOM support.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "What does the *ngIf microsyntax expand to behind the scenes?",
    "options": [
      "A plain CSS class toggle",
      "A HostListener on the parent element",
      "An ng-template with the structural directive applied to it",
      "A pipe that returns a boolean"
    ],
    "correctIndex": 2,
    "explanation": "Angular desugars structural directive microsyntax into an embedded ng-template. The directive controls whether and how that template is instantiated.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "What does providedIn: root mean for a service?",
    "options": [
      "The service is available from the root injector and can be tree shakable",
      "The service is recreated for every template expression",
      "The service can only be used inside AppComponent",
      "The service must be declared in every NgModule exports array"
    ],
    "correctIndex": 0,
    "explanation": "providedIn root registers the service with the application root injector. If the service is never injected, the compiler can tree shake its provider.",
    "docUrl": "https://angular.dev/guide/services",
    "topics": [
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What does the async pipe do with an Observable in a template?",
    "options": [
      "Converts it into a CSS class",
      "Calls next with the latest template value",
      "Turns it into a route guard",
      "Subscribes, returns the latest value, and unsubscribes on destroy"
    ],
    "correctIndex": 3,
    "explanation": "The async pipe manages the subscription lifecycle for Observables and Promises. It renders the latest emitted value and cleans up when the view is destroyed.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "What does the signal based input() function declare?",
    "options": [
      "A reactive input value on a component or directive",
      "A global service provider",
      "A new route outlet",
      "A CSS custom property"
    ],
    "correctIndex": 1,
    "explanation": "input creates a signal based input that parents bind from templates. input.required marks a value that must be provided by the parent.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "signals"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "How does ngOnInit interact with a signal input?",
    "options": [
      "It replaces the input with a local variable",
      "It converts the input into an Observable automatically",
      "It runs once after the first input values are set and can read the signal",
      "It forbids reading inputs until after view initialization"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit runs once during initialization after the first input bindings are available. A signal input can be read there, and later updates are tracked reactively.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "signals"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "What does the selector property in @Component metadata define?",
    "options": [
      "A CSS selector that matches the component element in a template",
      "The name of the component TypeScript file",
      "The base path for all HTTP requests",
      "The order of lifecycle hooks"
    ],
    "correctIndex": 0,
    "explanation": "The selector tells Angular which element in a parent template should instantiate the component. It uses normal CSS selector syntax with element, attribute, or class forms.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "What does this template render when show is false?\n@if (show) {\n  <p>Visible</p>\n} @else {\n  <p>Hidden</p>\n}",
    "options": [
      "Visible",
      "Nothing",
      "Hidden",
      "A compile error because @else requires a condition"
    ],
    "correctIndex": 2,
    "explanation": "The @if condition is false, so the @else block is rendered. Built in @else does not take another condition.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "What does this template render when items is an empty array?\n@for (item of items; track item) {\n  <li>{{ item }}</li>\n} @empty {\n  <li>None</li>\n}",
    "options": [
      "No list items at all",
      "A list item with text None",
      "A list item with text undefined",
      "A runtime error because track cannot be empty"
    ],
    "correctIndex": 1,
    "explanation": "The @empty block is rendered when the collection has no items. The track expression is still valid for an empty collection.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "What is logged after this code runs?\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nconsole.log(doubled());",
    "options": [
      "4",
      "6",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "count is set to 3 before doubled is read. The computed signal reads the current value and returns 6.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Which values can this effect log after name changes to Grace?\nconst name = signal('Ada');\neffect(() => console.log(name()));\nname.set('Grace');",
    "options": [
      "Only Grace",
      "Only Ada",
      "Ada and then Grace",
      "No output because effects are synchronous"
    ],
    "correctIndex": 2,
    "explanation": "Effects run at least once and then run again when tracked signals change. The effect logs the initial value Ada and later the updated value Grace.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "What does this template render in the default en US locale?\n{{ '2026-01-02T12:00:00Z' | date : 'yyyy-MM-dd' : 'UTC' }}",
    "options": [
      "2026-01-02",
      "Jan 2, 2026",
      "01/02/2026",
      "2026-01-02T12:00:00Z"
    ],
    "correctIndex": 0,
    "explanation": "The custom format asks DatePipe for a four digit year, two digit month, and two digit day. The UTC timezone prevents local timezone shifting.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "What does this template render in the default en US locale?\n{{ 1234.5 | currency : 'USD' }}",
    "options": [
      "1234.5 USD",
      "$1,234.5",
      "$1,234.50",
      "USD 1,234.50"
    ],
    "correctIndex": 2,
    "explanation": "CurrencyPipe uses the default currency format for USD in en US. That format includes the dollar symbol, grouping separators, and two decimal digits.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "What must the parent provide for this component?\n@Component({ selector: 'app-child', standalone: true, template: '<p>{{ label() }}</p>' })\nexport class ChildComponent {\n  label = input.required<string>();\n}",
    "options": [
      "A required service provider named label",
      "A required [label] input binding",
      "A required (label) output binding",
      "A CSS class named label"
    ],
    "correctIndex": 1,
    "explanation": "input.required declares a mandatory input signal. The parent must bind a value with [label] or Angular reports a required input error.",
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
    "question": "Which parent template binding receives the emitted value?\n@Component({ selector: 'app-child', standalone: true, template: '' })\nexport class ChildComponent {\n  saved = output<string>();\n  save() { this.saved.emit('ok'); }\n}",
    "options": [
      "[saved]=onSaved($event)",
      "(saved)=onSaved($event)",
      "#saved=onSaved($event)",
      "*saved=onSaved($event)"
    ],
    "correctIndex": 1,
    "explanation": "Outputs are listened to with parentheses in the parent template. The emitted string is passed to the parent handler as $event.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "What is rendered when isActive is true?\n<div [class.active]='isActive'>Panel</div>",
    "options": [
      "<div class='active'>Panel</div>",
      "<div active>Panel</div>",
      "<div class='isActive'>Panel</div>",
      "<div>No panel</div>"
    ],
    "correctIndex": 0,
    "explanation": "Class binding adds the active class when the expression is truthy. The div and its original text remain in the DOM.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "What style does the paragraph have when color is red?\n<p [style.color]='color'>Hi</p>",
    "options": [
      "color: blue",
      "color: red",
      "background: red",
      "No style binding is applied"
    ],
    "correctIndex": 1,
    "explanation": "Style binding sets the CSS color property from the expression value. With color equal to red, the paragraph text is red.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "What is the button text after one click when count starts at 0?\n<button (click)='count = count + 1'>{{ count }}</button>",
    "options": [
      "0",
      "The expression source count = count + 1",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "Event binding runs the assignment on click. The interpolation then renders the updated count value, which is 1.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "What does this repeated template render for items equal to a and b?\n@for (item of items; track $index) {\n  <span>{{ item }}</span>\n}",
    "options": [
      "One span containing a,b",
      "Two spans containing a and b",
      "One span containing b only",
      "No output because track needs an object"
    ],
    "correctIndex": 1,
    "explanation": "The @for block creates one embedded view per item. The $index value is a valid track expression, so both strings create separate spans.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Which classes are applied to the paragraph?\n<p [ngClass]='{ warm: true, cool: false }'>Hi</p>",
    "options": [
      "warm",
      "cool",
      "warm and cool",
      "No classes"
    ],
    "correctIndex": 0,
    "explanation": "NgClass adds keys whose values are truthy and omits keys whose values are falsy. Only warm is applied.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "What does this directive do when applied to an element?\n@Directive({ selector: '[appHighlight]', standalone: true, host: { '[style.background]': 'background' } })\nexport class HighlightDirective {\n  background = 'yellow';\n}",
    "options": [
      "Adds a yellow background to the host element",
      "Creates a yellow child div",
      "Changes the host tag name to yellow",
      "Adds a background pipe to the template"
    ],
    "correctIndex": 0,
    "explanation": "The host metadata binds the background property to the host style. The directive field is initialized to yellow, so the host background becomes yellow.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "decorators"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "What does this component render?\n@Injectable({ providedIn: 'root' })\nexport class CounterService { value = 0; }\n@Component({ selector: 'app-demo', standalone: true, template: '{{ counter.value }}' })\nexport class DemoComponent {\n  constructor(public counter: CounterService) {}\n}",
    "options": [
      "undefined",
      "0",
      "A service error because CounterService has no providers array",
      "The service class source"
    ],
    "correctIndex": 1,
    "explanation": "providedIn root makes CounterService injectable without a component providers array. The template reads the public service field value, which starts at 0.",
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
    "question": "What is logged when this component initializes if DataService.load returns data?\nexport class DemoComponent implements OnInit {\n  private service = inject(DataService);\n  ngOnInit() { console.log(this.service.load()); }\n}",
    "options": [
      "undefined",
      "DataService",
      "data",
      "Nothing because inject cannot be used in fields"
    ],
    "correctIndex": 2,
    "explanation": "inject can be called in an injection context such as a field initializer in a component. ngOnInit then logs the string returned by load.",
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
    "question": "When is init logged in this component?\nexport class DemoComponent implements OnInit {\n  ngOnInit() { console.log('init'); }\n}",
    "options": [
      "Before the component class is constructed",
      "Only when the component is destroyed",
      "After the first input bindings are set and before view initialization",
      "After every change detection cycle"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit runs once after the first change check has set inputs. It completes before ngAfterViewInit.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "What is the main effect of this lifecycle method?\nexport class DemoComponent implements OnDestroy {\n  private sub = interval(1000).subscribe(() => console.log('tick'));\n  ngOnDestroy() { this.sub.unsubscribe(); }\n}",
    "options": [
      "Starts logging only after destruction",
      "Stops the interval subscription when the component is destroyed",
      "Creates a new subscription on every destroy",
      "Prevents the component from being created"
    ],
    "correctIndex": 1,
    "explanation": "ngOnDestroy is called when Angular removes the component. Unsubscribing there prevents the interval from continuing to use component resources.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "rxjs"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "What is logged in ngAfterViewInit?\n@Component({ selector: 'app-demo', standalone: true, template: '<input #box>' })\nexport class DemoComponent {\n  box = viewChild<ElementRef<HTMLInputElement>>('box');\n  ngAfterViewInit() { console.log(this.box()?.nativeElement.tagName); }\n}",
    "options": [
      "undefined",
      "INPUT",
      "box",
      "A compile error because viewChild needs a service token"
    ],
    "correctIndex": 1,
    "explanation": "The template reference variable box matches the input element. The signal view query returns its ElementRef after the view is initialized, so tagName is INPUT.",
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
    "question": "What content is projected into this card component?\n@Component({ selector: 'app-card', standalone: true, template: '<section><ng-content></ng-content></section>' })\nexport class CardComponent {}\nUsage:\n<app-card><b>Hi</b></app-card>",
    "options": [
      "<section><app-card><b>Hi</b></app-card></section>",
      "<section>Hi</section> with the bold element removed",
      "<section><b>Hi</b></section>",
      "No output because ng-content needs a selector"
    ],
    "correctIndex": 2,
    "explanation": "The b element supplied by the parent is projected at the ng-content location. The section wrapper remains part of the card component template.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Which host attributes are produced when loading is true?\n@Component({ selector: 'app-demo', standalone: true, template: '', host: { '[attr.aria-busy]': 'loading', class: 'panel' } })\nexport class DemoComponent {\n  loading = true;\n}",
    "options": [
      "class='panel' and aria-busy='true'",
      "class='loading' only",
      "aria-busy='loading' only",
      "No host attributes are added"
    ],
    "correctIndex": 0,
    "explanation": "Static host metadata adds the panel class. The attribute binding converts the boolean true to the string true for aria-busy.",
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
    "question": "Which statement is true for this component?\n@Component({ selector: 'app-demo', standalone: true, template: '<p>Hi</p>' })\nexport class DemoComponent {}",
    "options": [
      "It must be declared in an NgModule before use",
      "It cannot be imported by another standalone component",
      "It can be used without an NgModule declaration",
      "It requires an imports array containing itself"
    ],
    "correctIndex": 2,
    "explanation": "standalone true means DemoComponent manages its own compilation scope. It can be imported directly by other standalone components or bootstrapped as an application root.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "What does exports provide in this module?\n@NgModule({ declarations: [DemoComponent], imports: [CommonModule], exports: [DemoComponent] })\nexport class DemoModule {}",
    "options": [
      "It makes DemoComponent usable by modules that import DemoModule",
      "It makes CommonModule hidden from DemoModule",
      "It prevents DemoComponent from being compiled",
      "It turns DemoComponent into a service"
    ],
    "correctIndex": 0,
    "explanation": "NgModule exports list the declarations that importing modules may use in their templates. DemoComponent remains declared by DemoModule.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "What is logged by this pipe?\n@Pipe({ name: 'shout', standalone: true })\nexport class ShoutPipe implements PipeTransform {\n  transform(value: string) { return value.toUpperCase(); }\n}\nconsole.log(new ShoutPipe().transform('hi'));",
    "options": [
      "hi",
      "Hi",
      "HI",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The transform method converts the input string to upper case. Calling it directly with hi returns HI.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "decorators"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "What does the async pipe render once value$ emits Ready?\nvalue$ = of('Ready');\nTemplate:\n{{ value$ | async }}",
    "options": [
      "[object Object]",
      "Ready",
      "undefined",
      "Nothing until the component is destroyed"
    ],
    "correctIndex": 1,
    "explanation": "The async pipe subscribes to value$ and renders the latest emitted value. When of emits Ready, the text Ready appears.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "What does this template render for an untouched required email control?\nform = new FormGroup({ email: new FormControl('', [Validators.required]) });\nTemplate:\n{{ form.get('email')?.valid }}",
    "options": [
      "true",
      "false",
      "undefined",
      "required"
    ],
    "correctIndex": 1,
    "explanation": "An empty value fails Validators.required, so the email control is invalid. Its valid property is false.",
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
    "question": "What is shown in the paragraph after the user types a@b.com?\n<input name='email' [(ngModel)]='email' required>\n<p>{{ email }}</p>",
    "options": [
      "An empty string",
      "The literal text ngModel",
      "a@b.com",
      "required"
    ],
    "correctIndex": 2,
    "explanation": "Two way ngModel binding updates the component field when the input changes. Interpolation then displays the current email value.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "data-binding"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Which class is applied when the current URL is /orders?\n<a routerLink='/orders' routerLinkActive='active'>Orders</a>",
    "options": [
      "active",
      "routerLink",
      "orders",
      "No class"
    ],
    "correctIndex": 0,
    "explanation": "RouterLinkActive adds its configured class when the linked route is active. Since the URL is /orders, the active class is applied.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "What happens when isLoggedIn returns false?\nexport const canOpen: CanActivateFn = () => inject(AuthService).isLoggedIn();",
    "options": [
      "Navigation is canceled",
      "The guard returns a UrlTree automatically",
      "The route component is rendered with limited access",
      "AuthService is never instantiated"
    ],
    "correctIndex": 0,
    "explanation": "A CanActivateFn returning false cancels the current navigation. The guard injects AuthService to decide the result.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "dependency-injection"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "When is AdminComponent code loaded from this route?\n{ path: 'admin', loadComponent: () => import('./admin.component').then(m => m.AdminComponent) }",
    "options": [
      "Only during unit tests",
      "At application bootstrap in every case",
      "When the admin route is activated",
      "Only after the application is destroyed"
    ],
    "correctIndex": 2,
    "explanation": "loadComponent uses a dynamic import that the router calls when the route is matched. This keeps AdminComponent out of the initial bundle when lazy loading applies.",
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
    "question": "What is logged if the API returns a three item array?\nthis.http.get<string[]>('/api/items').subscribe(items => console.log(items.length));",
    "options": [
      "0",
      "1",
      "3",
      "The URL string"
    ],
    "correctIndex": 2,
    "explanation": "HttpClient emits the parsed response body. For a three item array, items.length is 3 and that number is logged.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "What does this functional interceptor pass to the next handler?\nexport const interceptor: HttpInterceptorFn = (req, next) => {\n  return next(req.clone({ setHeaders: { 'X-Test': '1' } }));\n};",
    "options": [
      "The original request without changes",
      "A cloned request with an X-Test header",
      "A response body string",
      "A new HttpClient instance"
    ],
    "correctIndex": 1,
    "explanation": "HttpRequest is immutable, so clone creates a modified request. setHeaders adds X-Test with value 1 before next handles the request.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "What can be observed when update runs from plain setTimeout without markForCheck?\n@Component({ standalone: true, template: '{{ value }}', changeDetection: ChangeDetectionStrategy.OnPush })\nexport class DemoComponent {\n  value = 'A';\n  update() { this.value = 'B'; }\n}",
    "options": [
      "The view always shows B immediately without any check",
      "The view may still show A until the component is marked for check",
      "Angular throws an error for changing fields in setTimeout",
      "OnPush changes the field back to A"
    ],
    "correctIndex": 1,
    "explanation": "OnPush components are checked when marked dirty by inputs, events, or explicit marking. A field change from an unmarked path may not update the view until markForCheck is called.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "What is the effect of this zone usage?\nthis.ngZone.runOutsideAngular(() => {\n  interval(1000).subscribe(() => console.log('tick'));\n});",
    "options": [
      "The interval logs tick but does not itself schedule Angular change detection through Zone.js",
      "The interval never runs",
      "Every tick forces a full application check through Zone.js",
      "The NgZone instance is destroyed"
    ],
    "correctIndex": 0,
    "explanation": "runOutsideAngular executes code outside the Angular zone. Timers still run, but their async callbacks do not automatically trigger zone based change detection.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "What is logged by this Subject example?\nconst s = new Subject<number>();\ns.subscribe(v => console.log('A', v));\ns.next(1);\ns.subscribe(v => console.log('B', v));\ns.next(2);",
    "options": [
      "A 1, A 2, B 2",
      "A 1, B 1, A 2, B 2",
      "A 1, A 2, B 1, B 2",
      "Only A 2 and B 2"
    ],
    "correctIndex": 0,
    "explanation": "A plain Subject does not replay past values, so subscriber B misses 1. Both subscribers receive the later value 2.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "What is logged by this BehaviorSubject example?\nconst s = new BehaviorSubject(0);\ns.next(1);\ns.subscribe(v => console.log(v));",
    "options": [
      "0",
      "1",
      "0 and then 1",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "BehaviorSubject stores the latest value and emits it immediately to new subscribers. Because next set the value to 1 before subscribing, the log is 1.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "observables"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "What do the decorators declare in this component?\n@Component({ selector: 'app-demo', standalone: true, template: '' })\nexport class DemoComponent {\n  @Input() label = '';\n  @Output() changed = new EventEmitter<string>();\n}",
    "options": [
      "A required route and a pipe",
      "An input property and an output event emitter",
      "A service provider and an HTTP interceptor",
      "A host element and a style rule"
    ],
    "correctIndex": 1,
    "explanation": "Input marks label as bindable from a parent template. Output marks changed as an event emitter that parents can listen to.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "What happens when the host element is clicked?\n@Directive({ selector: '[appClick]', standalone: true })\nexport class ClickDirective {\n  @HostListener('click') onClick() { console.log('clicked'); }\n}",
    "options": [
      "The directive logs clicked",
      "A new component is created",
      "The click is redirected to the router",
      "Nothing because HostListener only works on components"
    ],
    "correctIndex": 0,
    "explanation": "HostListener subscribes to DOM events on the host element. A click runs onClick and logs clicked.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "decorators"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "What can a module that imports SharedModule do?\n@NgModule({ declarations: [SharedComponent], exports: [SharedComponent] })\nexport class SharedModule {}",
    "options": [
      "Use SharedComponent in its templates",
      "Redeclare SharedComponent with a different name",
      "Automatically delete SharedComponent declarations",
      "Use SharedComponent only as a service token"
    ],
    "correctIndex": 0,
    "explanation": "Exported declarations become available to modules that import the exporting module. SharedComponent should not be declared again in the importing module.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "What does this bootstrap call do?\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });",
    "options": [
      "Creates a new NgModule wrapping AppComponent",
      "Boots a standalone root component with router providers",
      "Disables routing for the application",
      "Registers AppComponent as an HTTP interceptor"
    ],
    "correctIndex": 1,
    "explanation": "bootstrapApplication is the standalone bootstrap API. The providers array makes router services available to the application injector.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "routing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "What does interpolation render when user is null?\n{{ user?.name }}",
    "options": [
      "The word null",
      "undefined",
      "An empty string",
      "A runtime error"
    ],
    "correctIndex": 2,
    "explanation": "Safe navigation prevents property access on null or undefined. Interpolation converts a null result to an empty string.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "How many transform calls happen for repeated change detection with the same input?\n@Pipe({ name: 'tmp', pure: true })\nexport class TmpPipe implements PipeTransform {\n  transform(value: string) { console.log(value); return value; }\n}\nTemplate:\n{{ 'a' | tmp }}",
    "options": [
      "Once until the input changes",
      "Once per change detection cycle",
      "Zero times",
      "Twice for every render"
    ],
    "correctIndex": 0,
    "explanation": "A pure pipe caches its result for unchanged inputs. Angular calls transform again only when the input reference or primitive value changes.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Which element does this directive selector match?\n@Directive({ selector: 'button[appSave]', standalone: true })\nexport class SaveDirective {}",
    "options": [
      "Any element with an appSave class",
      "Any button with an appSave attribute",
      "Any button inside a form",
      "Any directive named button"
    ],
    "correctIndex": 1,
    "explanation": "A compound selector requires both parts to match. The element must be a button and carry the appSave attribute.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "directives",
      "attribute-directives"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "What does the alias u refer to when user is truthy?\n<div *ngIf='user as u'>{{ u.name }}</div>",
    "options": [
      "The ng-template element",
      "A pipe instance",
      "The value of user",
      "The component class"
    ],
    "correctIndex": 2,
    "explanation": "NgIf microsyntax supports an as alias for the truthy value. The inner template can then read u.name without repeating user.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "What is logged after this signal update?\nconst n = signal(1);\nn.update(v => v + 2);\nconsole.log(n());",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update computes the next value from the current value. Starting at 1 and adding 2 makes the new value 3.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "What is logged after the set call?\nconst a = signal(1);\nconst b = signal(10);\nconst sum = computed(() => a() + b());\na.set(2);\nconsole.log(sum());",
    "options": [
      "11",
      "12",
      "10",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "The computed signal reads a and b lazily. After a becomes 2, the sum is 2 plus 10, which is 12.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "When does the cleanup callback run in this effect?\neffect(onCleanup => {\n  const id = setInterval(() => {}, 1000);\n  onCleanup(() => clearInterval(id));\n});",
    "options": [
      "Only when the page is closed",
      "Before the effect runs again or is destroyed",
      "Immediately after registration",
      "After every interval tick"
    ],
    "correctIndex": 1,
    "explanation": "Effect cleanup runs before the next execution of the effect and when the effect is destroyed. It is the right place to clear resources created by the previous run.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Why is detectChanges needed in this test?\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.detectChanges();",
    "options": [
      "It registers the component as a service",
      "It runs change detection so the template is rendered for queries",
      "It compiles the application for production",
      "It unsubscribes all Observables"
    ],
    "correctIndex": 1,
    "explanation": "createComponent instantiates the fixture but does not automatically run the first change detection. detectChanges evaluates bindings and renders the template.",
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
    "question": "What does this provider enable in a browser app?\nbootstrapApplication(AppComponent, { providers: [provideClientHydration()] });",
    "options": [
      "It disables all client side rendering",
      "It converts components into NgModules",
      "It hydrates server rendered HTML on the client",
      "It forces every request through SSR"
    ],
    "correctIndex": 2,
    "explanation": "provideClientHydration enables Angular to reuse server rendered DOM instead of replacing it. This preserves the initial HTML while attaching client behavior.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "standalone"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "What is logged after these two signal mutations?\nconst items = signal<string[]>([]);\nitems.update(v => [...v, 'A']);\nitems.mutate(v => v.push('B'));\nconsole.log(items().join(','));",
    "options": [
      "A",
      "B",
      "A,B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update replaces the array with one containing A, and mutate pushes B into the current array. The joined signal value is A,B.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Which statement best describes standalone components in modern Angular?",
    "options": [
      "They must be declared in an NgModule before use.",
      "They can only be used in zoneless applications.",
      "They declare their own dependencies through imports and can be bootstrapped directly.",
      "They replace components with plain functions and cannot have templates."
    ],
    "correctIndex": 2,
    "explanation": "A standalone component sets standalone true and lists dependencies in imports. It can be bootstrapped with bootstrapApplication without being declared in an NgModule.",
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
    "question": "What does calling a signal like count() do in a template or TypeScript expression?",
    "options": [
      "It returns the current value and registers the reader as a dependency.",
      "It subscribes to an Observable.",
      "It returns a Promise resolved on the next change detection.",
      "It mutates the value by incrementing it."
    ],
    "correctIndex": 0,
    "explanation": "Signals are zero-argument getter functions. Reading one returns its current value and tracks the consumer so Angular knows when to update it.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "change-detection"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Which property best describes a computed signal?",
    "options": [
      "It eagerly recomputes on every browser event.",
      "It always returns a new array even when dependencies do not change.",
      "It memoizes its value and recomputes lazily when a tracked dependency changes.",
      "It can call next to push values into subscribers."
    ],
    "correctIndex": 2,
    "explanation": "Computed signals cache their result and mark it dirty when dependencies change. The new value is calculated on the next read.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "When does an Angular effect run by default?",
    "options": [
      "Once per click event before listeners execute.",
      "Only when an Observable emits synchronously.",
      "During change detection after tracked signal dependencies change.",
      "Immediately inside the constructor before inputs are set."
    ],
    "correctIndex": 2,
    "explanation": "Effects run asynchronously as part of Angular change detection when one of their tracked signals changes. They are intended for synchronization side effects, not normal template state derivation.",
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
    "question": "What does ChangeDetectionStrategy.OnPush primarily change?",
    "options": [
      "It disables all template bindings.",
      "It removes the need for async pipes.",
      "It forces the whole component tree to check on every microtask.",
      "It checks a component mainly when inputs change, events occur, or signals and observables mark it dirty."
    ],
    "correctIndex": 3,
    "explanation": "OnPush reduces redundant checks by skipping components whose inputs and tracked async state are unchanged. Events and explicit marking can still schedule a check.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "What role does Zone.js traditionally play in Angular?",
    "options": [
      "It compiles templates into JavaScript.",
      "It implements route lazy loading.",
      "It stores component state in signals.",
      "It patches async APIs so Angular can run change detection after tasks complete."
    ],
    "correctIndex": 3,
    "explanation": "Zone.js tracks asynchronous work such as timers and promises and notifies Angular when the zone stabilizes. Angular can then run change detection automatically.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "In a zoneless Angular application, what most directly notifies Angular that UI state changed?",
    "options": [
      "Only a global window resize event.",
      "Signal updates, template event listeners, and explicit change detection APIs.",
      "The NgZone microtask counter alone.",
      "Every RxJS subscription regardless of emission."
    ],
    "correctIndex": 1,
    "explanation": "Without Zone.js, Angular relies on framework-aware notifications such as signal writes and user events. Developers may also call markForCheck or detectChanges when state changes outside those paths.",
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
    "question": "What does a bare ng-content element inside a component template do?",
    "options": [
      "Creates a new child component for every text node.",
      "Copies child styles into the parent document.",
      "Projects all unmatched parent content into that insertion point.",
      "Renders only the first element child and discards text."
    ],
    "correctIndex": 2,
    "explanation": "A bare ng-content acts as the default projection slot. Parent nodes that are not claimed by a select attribute are inserted there.",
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
    "question": "How can a component offer separate projection slots for a title and body?",
    "options": [
      "By using two ng-content elements with different select attributes.",
      "By declaring two template refs with the same name.",
      "By calling ViewChild twice on one ng-content.",
      "By using ng-container instead of ng-content."
    ],
    "correctIndex": 0,
    "explanation": "Multiple ng-content elements can use CSS selectors in select to route matching projected content to distinct slots. Unmatched content can go to a default ng-content slot.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "With @ViewChild(\"panel\", { static: false }), when is the query result available?",
    "options": [
      "Before the constructor runs.",
      "Only when the query targets a projected element.",
      "Only after the component is destroyed.",
      "After the view has been created, typically in ngAfterViewInit."
    ],
    "correctIndex": 3,
    "explanation": "A static false view query resolves after Angular creates the view and dynamic nodes. ngAfterViewInit is the first standard hook where the result is available.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "What type does a @ViewChildren query usually return?",
    "options": [
      "A single ElementRef.",
      "A Subject that emits the component instance once.",
      "A FormGroup containing matched controls.",
      "A QueryList that updates when the view changes."
    ],
    "correctIndex": 3,
    "explanation": "@ViewChildren returns a QueryList of all matching elements or directives. The list is live and can be observed with its changes Observable.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "observables"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Which Angular feature binds a component property or signal directly to an attribute, class, or style on its host element?",
    "options": [
      "Host binding via the host metadata or @HostBinding.",
      "Content projection via ng-content.",
      "A pure pipe declared in the template.",
      "A route resolver in the injector."
    ],
    "correctIndex": 0,
    "explanation": "Host bindings let a component or directive control its own host element. They can be declared in the host metadata map or with @HostBinding decorators.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "components"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "What does the host metadata key \"(keydown.enter)\": \"submit()\" declare?",
    "options": [
      "A named content projection slot.",
      "A listener on the host element that calls submit for Enter key events.",
      "A one-time binding that removes itself after first render.",
      "A route guard for keyboard navigation."
    ],
    "correctIndex": 1,
    "explanation": "Parenthesized host metadata keys declare event listeners. The value is a component or directive expression evaluated when that host event fires.",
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
    "question": "Which pair of built-in blocks replaces common NgIf and NgFor usage in modern Angular templates?",
    "options": [
      "@if and @for",
      "@let and @defer only",
      "*ngSwitch and *ngTemplateOutlet",
      "ng-container and ng-content"
    ],
    "correctIndex": 0,
    "explanation": "Angular built-in control flow provides @if, @for, and @switch blocks. They are compiled into efficient template instructions and do not require CommonModule directives.",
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
    "question": "Why does @for require a track expression?",
    "options": [
      "To sort items by their tracked key automatically.",
      "To assign a CSS class to each repeated element.",
      "To identify items so Angular can reuse DOM nodes correctly during updates.",
      "To convert each item into a signal."
    ],
    "correctIndex": 2,
    "explanation": "The track expression gives each row a stable identity. Angular uses that identity to move, create, or destroy views with minimal DOM churn.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Which statement accurately contrasts signals and Observables in Angular?",
    "options": [
      "Signals always deliver multiple values while Observables hold one value.",
      "Observables can only be read in templates and signals can only be read in services.",
      "Signals are synchronous value containers with dependency tracking, while Observables model push-based streams with operators.",
      "Signals require subscription and unsubscribe like Observables."
    ],
    "correctIndex": 2,
    "explanation": "A signal is read synchronously by calling it and tracks consumers automatically. Observables are stream abstractions that deliver values to subscribers and compose with RxJS operators.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "If signal a changes several times before a computed signal c is read, how many times is c recomputed?",
    "options": [
      "Once for every set of a.",
      "Only when the application is destroyed.",
      "Once on the next read after the dependencies are marked dirty.",
      "Never, because computed signals ignore later updates."
    ],
    "correctIndex": 2,
    "explanation": "Computed signals are lazy and memoized. Multiple dependency changes collapse into a dirty state, and the value is recalculated on the next read if needed.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Where can an Angular effect be created without explicitly passing an injector?",
    "options": [
      "Only inside a template expression.",
      "In a static class block before Angular creates any injector.",
      "Inside a pure pipe transform after the first value.",
      "In an injection context such as a component constructor or field initializer."
    ],
    "correctIndex": 3,
    "explanation": "The effect function uses the current injection context by default. Component constructors, field initializers, and factory functions provide that context.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "dependency-injection"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "What is the purpose of the onCleanup callback passed to an effect?",
    "options": [
      "It cancels all future signal writes in the application.",
      "It runs work before the effect reruns and when the effect is destroyed.",
      "It converts the effect into a pure pipe.",
      "It defers template creation until the browser is idle."
    ],
    "correctIndex": 1,
    "explanation": "Cleanup functions dispose resources from the previous effect run, such as timers or subscriptions. Angular runs cleanup before rerunning the effect and when the owning injector is destroyed.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "What is true of a cold Observable such as one created with of or from?",
    "options": [
      "The producer starts separately for each subscription.",
      "All subscribers share one underlying producer by default.",
      "It emits only after complete is called.",
      "It can never be canceled."
    ],
    "correctIndex": 0,
    "explanation": "Cold Observables create the producer when subscribed. Each subscription gets its own execution and emissions.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Which RxJS type both emits values imperatively and multicasts them to current subscribers?",
    "options": [
      "Promise",
      "Subject",
      "FormControl",
      "NgModule"
    ],
    "correctIndex": 1,
    "explanation": "A Subject is an Observable and an Observer. Calling next sends the value to all subscribers that are listening at that moment.",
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
    "question": "What makes BehaviorSubject different from a plain Subject?",
    "options": [
      "It never completes.",
      "It can only emit numbers.",
      "It replays every value only to completed subscribers.",
      "It stores the current value and emits it immediately to new subscribers."
    ],
    "correctIndex": 3,
    "explanation": "BehaviorSubject requires an initial value and keeps the latest one. New subscribers immediately receive that stored value.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Which Subject variant is best for replaying a bounded number of past emissions to late subscribers?",
    "options": [
      "AsyncSubject",
      "ReplaySubject",
      "BehaviorSubject only when buffer size is zero",
      "Anonymous Subject"
    ],
    "correctIndex": 1,
    "explanation": "ReplaySubject buffers a configurable number of previous values and replays them to new subscribers. AsyncSubject only emits the final value on completion.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "What does a pipeable RxJS operator such as map do?",
    "options": [
      "Mutates the source Observable in place.",
      "Returns a new Observable built from the source with the operator applied.",
      "Starts an HTTP request at operator creation time.",
      "Converts the Observable into a signal automatically."
    ],
    "correctIndex": 1,
    "explanation": "Pipeable operators are pure functions that take an Observable and return another Observable. No work starts until the returned Observable is subscribed.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "What does takeUntilDestroyed from @angular/core/rxjs-interop help prevent?",
    "options": [
      "Duplicate template declarations.",
      "Leaked subscriptions when an injection context is destroyed.",
      "Missing NgModule imports for standalone components.",
      "Unnecessary computed signal recalculation."
    ],
    "correctIndex": 1,
    "explanation": "takeUntilDestroyed completes a subscription when the associated DestroyRef is destroyed. It removes the need to manually unsubscribe in many component scenarios.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Which directive is central to template-driven forms in Angular?",
    "options": [
      "FormBuilder",
      "FormArray",
      "NgModel",
      "HttpClient"
    ],
    "correctIndex": 2,
    "explanation": "Template-driven forms rely on directives such as NgModel and ngForm to build the form model from the template. Reactive forms build the model in TypeScript instead.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "In reactive forms, what object represents a single form value and its validation state?",
    "options": [
      "NgModel",
      "ActivatedRoute",
      "NgForm only",
      "FormControl"
    ],
    "correctIndex": 3,
    "explanation": "FormControl wraps one value, its validators, and state such as touched, dirty, and valid. FormGroup and FormArray compose controls into larger structures.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "What is a benefit of typed reactive forms introduced in modern Angular?",
    "options": [
      "They remove the need for validators.",
      "They infer control values and reduce casts when reading form.value.",
      "They automatically create HTTP endpoints.",
      "They make forms work only in zoneless mode."
    ],
    "correctIndex": 1,
    "explanation": "Typed forms give FormControl, FormGroup, and FormArray generic value types. This improves compile-time safety and reduces untyped access to form values.",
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
    "question": "What happens when a control with Validators.required has an empty string value?",
    "options": [
      "The control becomes disabled.",
      "Its errors object contains required as true and valid is false.",
      "Angular replaces the empty string with null automatically.",
      "The validator throws an error."
    ],
    "correctIndex": 1,
    "explanation": "Built-in validators return a validation error object when constraints fail. An empty value fails Validators.required, so the control becomes invalid with a required error.",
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
    "question": "When do asynchronous validators on a FormControl run?",
    "options": [
      "Only during template parsing.",
      "After synchronous validators pass and the value is updated.",
      "Only after the form is submitted twice.",
      "Never for standalone controls."
    ],
    "correctIndex": 1,
    "explanation": "Angular runs async validators after synchronous validation succeeds. The control stays PENDING until all async validation completes.",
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
    "question": "What does @Injectable({ providedIn: \"root\" }) mean?",
    "options": [
      "The service is created once per component element injector only.",
      "The service can only be injected into other services.",
      "The service is instantiated for every HTTP request.",
      "The service is available from the root environment injector and tree-shakable when unused."
    ],
    "correctIndex": 3,
    "explanation": "providedIn root registers the service with the root environment injector. Angular can tree-shake the service if no code injects it.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Which injector hierarchy is correct for most Angular applications?",
    "options": [
      "Element injectors can be nested below environment injectors and can override providers.",
      "There is only one injector per application and providers cannot be overridden.",
      "NgModules always create a new element injector for each component.",
      "Signals are stored in element injectors."
    ],
    "correctIndex": 0,
    "explanation": "Angular uses both environment injectors and element injectors. A provider on a component element can shadow a provider from a higher injector.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "How does a standalone component use a directive declared by another standalone component or directive file?",
    "options": [
      "By declaring both in the same NgModule only.",
      "By adding that standalone directive or component to its imports array.",
      "By calling provideZoneChangeDetection.",
      "By using viewProviders on the root component only."
    ],
    "correctIndex": 1,
    "explanation": "Standalone components list their template dependencies directly in imports. This includes standalone components, directives, and pipes.",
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
    "question": "What does the input signal API provide in modern Angular?",
    "options": [
      "A reactive input value that can be read by calling the input function.",
      "A replacement for Dependency Injection tokens.",
      "A directive that always creates a projected node.",
      "An Observable that emits only after destroy."
    ],
    "correctIndex": 0,
    "explanation": "Signal inputs read parent-bound values through a getter function. They can be required, aliased, and transformed while participating in Angular tracking.",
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
    "question": "Which API is the modern way to declare a component output in Angular?",
    "options": [
      "EventEmitter only inside services.",
      "ViewChild with read set to OutputRef.",
      "ng-content with a select attribute.",
      "output from @angular/core."
    ],
    "correctIndex": 3,
    "explanation": "The output function creates an OutputRef that child components can emit. Parents bind to it with standard event binding syntax.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "What is the main purpose of a model signal in Angular?",
    "options": [
      "To model HTTP response types only.",
      "To support two-way binding with a writable signal-like input and output pair.",
      "To memoize an impure pipe result.",
      "To force a component to use OnPush."
    ],
    "correctIndex": 1,
    "explanation": "A model signal creates a writable two-way binding API. Parents can use banana-in-a-box syntax, and the child can update the same state.",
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
    "question": "Which hook is appropriate for initialization work that depends on bound inputs?",
    "options": [
      "constructor",
      "ngOnDestroy",
      "ngOnInit",
      "ngAfterViewChecked"
    ],
    "correctIndex": 2,
    "explanation": "Inputs are set before ngOnInit runs, so it is a good place for input-dependent setup. Constructors should generally stay limited to simple injection and field setup.",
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
    "question": "What does ChangeDetectorRef.markForCheck do for an OnPush component?",
    "options": [
      "Immediately runs change detection synchronously.",
      "Marks the component and its ancestors as needing a future check.",
      "Destroys the component view.",
      "Converts the component to default change detection permanently."
    ],
    "correctIndex": 1,
    "explanation": "markForCheck schedules an OnPush view to be checked during the next change detection pass. It does not itself run change detection immediately.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "How does detectChanges differ from markForCheck?",
    "options": [
      "detectChanges runs change detection for the view immediately, while markForCheck only marks it.",
      "detectChanges only marks ancestors, while markForCheck always runs immediately.",
      "They are identical aliases.",
      "detectChanges can only be used in services."
    ],
    "correctIndex": 0,
    "explanation": "ChangeDetectorRef.detectChanges performs a check for the view right away. markForCheck only marks the view and waits for a scheduled change detection pass.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "testing"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "What problem does Angular hydration address during server-side rendering?",
    "options": [
      "It compiles TypeScript into JavaScript faster.",
      "It reuses server-rendered DOM instead of discarding and recreating it on the client.",
      "It removes all need for browser event listeners.",
      "It makes HTTP requests synchronous."
    ],
    "correctIndex": 1,
    "explanation": "Hydration attaches Angular runtime state to the DOM generated on the server. This preserves the initial markup and avoids a visible re-render flash.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "change-detection"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "What does loadComponent in an Angular route definition do?",
    "options": [
      "Creates a component lazily when that route is first navigated to.",
      "Creates a new module for every navigation.",
      "Loads all routes eagerly at bootstrap.",
      "Disables change detection for the route."
    ],
    "correctIndex": 0,
    "explanation": "loadComponent dynamically imports a standalone component when the route is activated. It enables route-level code splitting without an NgModule wrapper.",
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
    "question": "What should a functional CanActivateFn return to allow navigation?",
    "options": [
      "undefined always allows navigation.",
      "true or a UrlTree or a Promise or Observable of either.",
      "A string describing the target route.",
      "A ComponentRef instance."
    ],
    "correctIndex": 1,
    "explanation": "Functional route guards return a boolean or a UrlTree, optionally wrapped in a Promise or Observable. A UrlTree redirects navigation.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "What is the role of an HttpInterceptorFn?",
    "options": [
      "It transforms templates before compilation.",
      "It runs only after all subscriptions complete.",
      "It replaces HttpClient with a signal.",
      "It can inspect or transform an HttpRequest before delegating to the next handler."
    ],
    "correctIndex": 3,
    "explanation": "Functional interceptors receive a request and a next function. They can clone the request, inspect responses, handle errors, or short-circuit the chain.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "When is an HttpClient request actually sent?",
    "options": [
      "When HttpClient is injected.",
      "When the returned Observable is subscribed.",
      "When the service class is declared.",
      "When the application finishes hydration only."
    ],
    "correctIndex": 1,
    "explanation": "HttpClient methods return cold Observables. The request starts on subscription, and each new subscription creates a new request.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "What is true of a pure Angular pipe by default?",
    "options": [
      "It is recalculated on every change detection cycle even with unchanged inputs.",
      "It always returns a Promise.",
      "It can inject only route guards.",
      "It is recalculated only when its input reference or primitive value changes."
    ],
    "correctIndex": 3,
    "explanation": "Pure pipes are cached by Angular and rerun only when their input values change by reference or primitive comparison. In-place mutation of the same object does not trigger a pure pipe.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Which selector is typical for an attribute directive that customizes an existing element?",
    "options": [
      "app-root",
      "[appHighlight]",
      "ng-content",
      "@defer"
    ],
    "correctIndex": 1,
    "explanation": "Attribute directives use an attribute selector in square brackets. They can modify the host element without adding a new template element.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "What does a structural directive such as ngIf do behind the scenes?",
    "options": [
      "Adds a CSS class to the host element only.",
      "Creates or destroys an embedded view from a template.",
      "Replaces all content projection slots with comments.",
      "Registers a global event listener on window."
    ],
    "correctIndex": 1,
    "explanation": "Structural directives receive a TemplateRef and a ViewContainerRef. They instantiate or remove embedded views based on their condition.",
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
    "question": "Which Angular DevTools feature helps inspect the component tree and change detection work?",
    "options": [
      "Component Inspector and Profiler.",
      "NgModule compiler cache viewer.",
      "CLI workspace generator only.",
      "HttpClient request rewriter."
    ],
    "correctIndex": 0,
    "explanation": "Angular DevTools includes a component tree inspector and a change detection profiler. The profiler records template checks and helps find expensive components.",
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
    "question": "Which approach is idiomatic for small local state in modern Angular without a full external store?",
    "options": [
      "Signals plus computed values and effects.",
      "Only direct DOM manipulation.",
      "NgModules with no providers.",
      "Only BehaviorSubject instances created in templates."
    ],
    "correctIndex": 0,
    "explanation": "Signals provide readable reactive state, computed values derive from it, and effects synchronize side effects. Larger applications may still use state libraries such as NgRx.",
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
    "question": "What does TestBed.createComponent return?",
    "options": [
      "A ModuleRef for the whole application.",
      "A ComponentFixture that exposes the component instance and native element.",
      "A NgZone instance only.",
      "A compiled template string."
    ],
    "correctIndex": 1,
    "explanation": "TestBed.createComponent creates a ComponentFixture for the configured component. The fixture exposes componentInstance, nativeElement, and detectChanges.",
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
    "question": "What renders in the paragraph after Angular creates this component?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent {\n  count = signal(1);\n  constructor() { this.count.update(v => v + 2); this.count.update(v => v + 2); }\n}",
    "options": [
      "<p>5</p>",
      "<p>3</p>",
      "<p>7</p>",
      "A runtime error about reading a signal."
    ],
    "correctIndex": 0,
    "explanation": "Each update adds 2 to the current value, so 1 becomes 3 and then 5. Interpolation calls the signal and renders its current value.",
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
    "question": "What is logged?\nimport { computed, signal } from \"@angular/core\";\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\nconsole.log(doubled());\ncount.set(4);\nconsole.log(doubled());",
    "options": [
      "2 then 4",
      "4 then 4",
      "4 then 8",
      "undefined then 8"
    ],
    "correctIndex": 2,
    "explanation": "The computed signal reads count twice. It first memoizes 4, then becomes dirty after count is set to 4 and recomputes to 8 on the next read.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "What happens when update() is called after the effect has run once?\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  value = signal(0);\n  constructor() { effect((onCleanup) => { this.value(); const id = setInterval(() => console.log(\"tick\"), 1000); onCleanup(() => clearInterval(id)); }); }\n  update() { this.value.set(this.value() + 1); }\n}",
    "options": [
      "A second interval starts and the first keeps running.",
      "The previous interval is cleared before the effect runs again.",
      "Angular throws because effects cannot use timers.",
      "The effect stops permanently after one signal read."
    ],
    "correctIndex": 1,
    "explanation": "The effect tracks value. Angular runs the registered cleanup before rerunning the effect, so the previous interval is cleared and a fresh one is created.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "What does the host component render?\nimport { Component } from \"@angular/core\";\n@Component({ selector: \"app-card\", standalone: true, template: \"<section><ng-content></ng-content></section>\" })\nexport class CardComponent {}\n@Component({ selector: \"app-host\", standalone: true, imports: [CardComponent], template: \"<app-card><b>Hi</b></app-card>\" })\nexport class HostComponent {}",
    "options": [
      "<section><b>Hi</b></section>",
      "<app-card><b>Hi</b></app-card>",
      "<section><ng-content><b>Hi</b></ng-content></section>",
      "An error because ng-content requires a select attribute."
    ],
    "correctIndex": 0,
    "explanation": "The b element is projected into the ng-content insertion point of CardComponent. ng-content itself is not rendered as a DOM element.",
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
    "question": "What is logged in ngAfterViewInit?\nimport { AfterViewInit, Component, ElementRef, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #name value='Ada'>\" })\nexport class DemoComponent implements AfterViewInit {\n  @ViewChild('name') name?: ElementRef<HTMLInputElement>;\n  ngAfterViewInit() { console.log(this.name?.nativeElement.value); }\n}",
    "options": [
      "Ada",
      "undefined",
      "An empty string",
      "A compile error because #name is not a query target."
    ],
    "correctIndex": 0,
    "explanation": "A template reference variable is a valid ViewChild target. The query resolves by ngAfterViewInit, and the input value attribute is Ada.",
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
    "question": "Which class is applied to the component host element?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"[class.active]\": \"isActive()\" }, template: \"\" })\nexport class DemoComponent { isActive = signal(true); }",
    "options": [
      "No class is applied.",
      "isActive",
      "active",
      "ng-host-active"
    ],
    "correctIndex": 2,
    "explanation": "The host class binding evaluates isActive() and applies the active class when the result is truthy. The signal currently returns true.",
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
    "question": "What renders in the paragraph?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (user(); as u) { <p>{{ u }}</p> } @else { <p>None</p> }\" })\nexport class DemoComponent { user = signal(\"\"); }",
    "options": [
      "<p></p>",
      "<p>u</p>",
      "A compile error because user is a signal.",
      "<p>None</p>"
    ],
    "correctIndex": 3,
    "explanation": "An empty string is falsy, so the @else branch renders. The alias u would receive the emitted value only when the condition is truthy.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "What does the template render?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@for (item of items(); track item.id) { <span>{{ item.name }}</span> }\" })\nexport class DemoComponent {\n  items = signal([{ id: 1, name: \"A\" }, { id: 2, name: \"B\" }]);\n}",
    "options": [
      "<span>A</span><span>B</span>",
      "<span>1</span><span>2</span>",
      "Nothing because track requires a string value.",
      "A single span containing an object description."
    ],
    "correctIndex": 0,
    "explanation": "The @for block creates one span per item and interpolates item.name. The track expression uses id only for view identity and is not rendered.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "What is logged?\nimport { FormControl, FormGroup } from \"@angular/forms\";\nconst form = new FormGroup({ name: new FormControl(\"Ada\") });\nconsole.log(form.value);\nform.controls.name.setValue(\"Grace\");\nconsole.log(form.getRawValue());",
    "options": [
      "{ name: \"Ada\" } then { name: \"Ada\" }",
      "{ name: null } then { name: \"Grace\" }",
      "{ name: \"Ada\" } then { name: \"Grace\" }",
      "A compile error because FormGroup needs a FormBuilder."
    ],
    "correctIndex": 2,
    "explanation": "FormGroup.value reflects the initial control value. setValue updates the FormControl, and getRawValue returns the current group value.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "After the user types milk into the input, what is the value of query?\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ standalone: true, imports: [FormsModule], template: \"<input name='q' [(ngModel)]='query'>\" })\nexport class DemoComponent { query = \"tea\"; }",
    "options": [
      "tea",
      "A FormGroup instance",
      "undefined",
      "milk"
    ],
    "correctIndex": 3,
    "explanation": "Two-way ngModel binding writes user input back to the query property. Its initial value is tea, but typing replaces it with milk.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "What is logged?\nimport { FormControl, Validators } from \"@angular/forms\";\nconst c = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\nconsole.log(c.errors);",
    "options": [
      "null",
      "{ required: true }",
      "{ required: true, minlength: { requiredLength: 3, actualLength: 0 } }",
      "{ minlength: { requiredLength: 3, actualLength: 0 } }"
    ],
    "correctIndex": 2,
    "explanation": "The empty string fails both validators. Angular combines their results into one errors object with required and minlength entries.",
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
    "question": "What is logged?\nimport { Observable } from \"rxjs\";\nconst obs$ = new Observable<number>(sub => { console.log(\"run\"); sub.next(1); sub.complete(); });\nobs$.subscribe(v => console.log(v));\nobs$.subscribe(v => console.log(v));",
    "options": [
      "run, 1, run, 1",
      "run, 1",
      "run, 1, 1",
      "Nothing because the Observable completes before subscription."
    ],
    "correctIndex": 0,
    "explanation": "This is a cold Observable, so each subscription creates a fresh producer. Both subscriptions log run and then 1.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "What is logged?\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nsubject.subscribe(v => console.log(\"A\", v));\nsubject.next(1);\nsubject.subscribe(v => console.log(\"B\", v));\nsubject.next(2);",
    "options": [
      "A 1, B 1, A 2, B 2",
      "A 2, B 2",
      "A 1, B 2",
      "A 1, A 2, B 2"
    ],
    "correctIndex": 3,
    "explanation": "A plain Subject does not replay past values. Subscriber A receives 1 and 2, while subscriber B only receives 2 after it subscribes.",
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
    "question": "What is logged?\nimport { BehaviorSubject } from \"rxjs\";\nconst subject = new BehaviorSubject<number>(0);\nsubject.subscribe(v => console.log(v));\nsubject.next(2);",
    "options": [
      "2 only",
      "0 only",
      "No output until complete is called",
      "0 then 2"
    ],
    "correctIndex": 3,
    "explanation": "BehaviorSubject emits its current value immediately to new subscribers. The subscriber receives 0 first and then the next value 2.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "observables"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "What is logged?\nimport { ReplaySubject } from \"rxjs\";\nconst subject = new ReplaySubject<number>(1);\nsubject.next(1);\nsubject.next(2);\nsubject.subscribe(v => console.log(v));",
    "options": [
      "1 then 2",
      "Nothing",
      "2",
      "A compile error because buffer size must be zero."
    ],
    "correctIndex": 2,
    "explanation": "ReplaySubject with buffer size 1 stores only the most recent value. The late subscriber receives 2 and does not receive 1.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "What is logged?\nimport { of } from \"rxjs\";\nimport { filter, map } from \"rxjs/operators\";\nof(1, 2, 3, 4).pipe(filter(n => n % 2 === 0), map(n => n * 10)).subscribe(v => console.log(v));",
    "options": [
      "20 then 40",
      "10 then 20 then 30 then 40",
      "2 then 4",
      "Nothing because filter runs after the subscription completes."
    ],
    "correctIndex": 0,
    "explanation": "Values flow through the operators in order. filter keeps 2 and 4, then map multiplies them by 10 to produce 20 and 40.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "What happens after the component is destroyed?\nimport { Component, DestroyRef, inject } from \"@angular/core\";\nimport { takeUntilDestroyed } from \"@angular/core/rxjs-interop\";\nimport { interval } from \"rxjs\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  private destroyRef = inject(DestroyRef);\n  constructor() { interval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => console.log(\"tick\")); }\n}",
    "options": [
      "The interval continues until the browser tab closes.",
      "The subscription completes and no more ticks are logged.",
      "Angular throws an error during destruction.",
      "The interval speed doubles."
    ],
    "correctIndex": 1,
    "explanation": "takeUntilDestroyed uses the provided DestroyRef to complete the subscription on component destruction. No further interval emissions reach the subscriber.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Which injector supplies LoggerService to DemoComponent?\nimport { Component, Injectable } from \"@angular/core\";\n@Injectable({ providedIn: \"root\" })\nexport class LoggerService {}\n@Component({ standalone: true, providers: [LoggerService], template: \"\" })\nexport class DemoComponent { constructor(readonly logger: LoggerService) {} }",
    "options": [
      "The root injector, because providedIn root always wins.",
      "No injector, because standalone components cannot have providers.",
      "The component element injector created by the providers array.",
      "The HttpClient injector only."
    ],
    "correctIndex": 2,
    "explanation": "The component providers array registers LoggerService on the component element injector. That provider shadows the root registration for this component and its children.",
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
    "question": "What renders in the paragraph?\nimport { Component } from \"@angular/core\";\nimport { NgIf } from \"@angular/common\";\n@Component({ standalone: true, imports: [NgIf], template: \"<p *ngIf='true'>OK</p>\" })\nexport class DemoComponent {}",
    "options": [
      "Nothing because standalone components cannot import NgIf.",
      "A compile error because *ngIf needs a variable.",
      "<p *ngIf=\"true\">OK</p>",
      "<p>OK</p>"
    ],
    "correctIndex": 3,
    "explanation": "NgIf is imported and the literal true condition creates the embedded view. The structural directive itself is not present in the rendered DOM.",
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
    "question": "What does the child render when its parent uses <app-child label=\"Hello\"></app-child>?\nimport { Component, input } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<p>{{ label() }}</p>\" })\nexport class ChildComponent { label = input(\"default\"); }",
    "options": [
      "<p>Hello</p>",
      "<p>default</p>",
      "A compile error because input has no setter.",
      "<p>label</p>"
    ],
    "correctIndex": 0,
    "explanation": "The parent attribute binds the label input to Hello. Calling label() in the template reads the current input value.",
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
    "question": "What payload is emitted when the button is clicked?\nimport { Component, output } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<button (click)='save.emit(1)'>Save</button>\" })\nexport class ChildComponent { save = output<number>(); }",
    "options": [
      "undefined",
      "The DOM click event",
      "1",
      "A compile error because output needs an EventEmitter."
    ],
    "correctIndex": 2,
    "explanation": "The template explicitly calls save.emit with the number 1. output returns a typed OutputRef that supports emit without manually creating an EventEmitter.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "If the parent binds [(value)]=\"name\" and the child calls this.value.set(\"Ada\"), what does name become?\nimport { Component, model } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ selector: \"app-child\", standalone: true, imports: [FormsModule], template: \"<input [(ngModel)]='value'>\" })\nexport class ChildComponent { value = model(\"\"); }",
    "options": [
      "An empty string",
      "Ada",
      "undefined",
      "The string [object Object]"
    ],
    "correctIndex": 1,
    "explanation": "A model signal connects an input and an output for two-way binding. Calling set emits the new value so the parent property is updated to Ada.",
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
    "question": "What is logged in ngAfterViewInit?\nimport { AfterViewInit, Component, ElementRef, signal, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (show()) { <p #p>Hi</p> }\" })\nexport class DemoComponent implements AfterViewInit {\n  show = signal(true);\n  @ViewChild('p') p?: ElementRef<HTMLElement>;\n  ngAfterViewInit() { console.log(this.p?.nativeElement.textContent); }\n}",
    "options": [
      "undefined",
      "An empty string",
      "A compile error because #p is inside @if.",
      "Hi"
    ],
    "correctIndex": 3,
    "explanation": "The condition is true at view initialization, so the p element exists and the static false query resolves it. Its text content is Hi.",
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
    "question": "What does the paragraph contain after the timer and a change detection pass?\nimport { ChangeDetectionStrategy, ChangeDetectorRef, Component } from \"@angular/core\";\n@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: \"<p>{{ value }}</p>\" })\nexport class DemoComponent {\n  value = \"A\";\n  constructor(cd: ChangeDetectorRef) { setTimeout(() => { this.value = \"B\"; cd.markForCheck(); }, 0); }\n}",
    "options": [
      "<p>B</p>",
      "<p>A</p>",
      "An error because OnPush forbids setTimeout.",
      "No paragraph is rendered."
    ],
    "correctIndex": 0,
    "explanation": "The setTimeout callback changes value and marks the OnPush view dirty with markForCheck. The next change detection pass renders B.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "What renders without Zone.js?\nimport { bootstrapApplication, Component, provideExperimentalZonelessChangeDetection, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class AppComponent { count = signal(0); constructor() { this.count.set(7); } }\nbootstrapApplication(AppComponent, { providers: [provideExperimentalZonelessChangeDetection()] });",
    "options": [
      "<p>0</p>",
      "No paragraph because zoneless mode ignores signals.",
      "<p>7</p>",
      "A runtime error because Zone.js is required for bootstrap."
    ],
    "correctIndex": 2,
    "explanation": "Signal writes notify Angular even in zoneless mode. The constructor set changes the value from 0 to 7 before the initial render.",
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
    "question": "When is the GET request sent?\nimport { HttpClient } from \"@angular/common/http\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  constructor(private http: HttpClient) { this.http.get<unknown[]>(\"/api/users\").subscribe(users => console.log(users.length)); }\n}",
    "options": [
      "When DemoComponent is declared.",
      "When the application is compiled.",
      "When subscribe is called in the constructor.",
      "Only when the component is destroyed."
    ],
    "correctIndex": 2,
    "explanation": "HttpClient.get returns a cold Observable. The request starts only when subscribe is called, which happens here in the constructor.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "What does the next handler receive?\nimport { HttpInterceptorFn } from \"@angular/common/http\";\nexport const authInterceptor: HttpInterceptorFn = (req, next) => next(req.clone({ setHeaders: { Authorization: \"Bearer t\" } }));",
    "options": [
      "The original request with no Authorization header.",
      "A Promise instead of an Observable.",
      "A cloned request with an Authorization header.",
      "A response object before any request is sent."
    ],
    "correctIndex": 2,
    "explanation": "HttpRequest is immutable, so clone creates a modified copy. setHeaders adds the Authorization header before the request is passed to the next handler.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "What happens when this guard returns false?\nimport { CanDeactivateFn } from \"@angular/router\";\nexport const canLeave: CanDeactivateFn<{ canLeave(): boolean }> = (component) => component.canLeave();",
    "options": [
      "Navigation is canceled.",
      "Navigation proceeds to the previous route automatically.",
      "Angular reloads the application.",
      "The component is destroyed immediately."
    ],
    "correctIndex": 0,
    "explanation": "A CanDeactivateFn returning false blocks leaving the current route. Returning true allows the navigation to continue.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "When is ./admin.component fetched?\nexport const routes = [{ path: \"admin\", loadComponent: () => import(\"./admin.component\").then(m => m.AdminComponent) }];",
    "options": [
      "At application startup for every application.",
      "During TypeScript compilation only.",
      "On the first navigation to the admin route.",
      "Only after the user logs out."
    ],
    "correctIndex": 2,
    "explanation": "loadComponent defers the dynamic import until the route is activated. This creates a lazy-loaded chunk for the standalone AdminComponent.",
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
    "question": "Given title = \"Hi\", what renders for <p>{{ title | exclaim }}</p>?\nimport { Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"exclaim\", standalone: true })\nexport class ExclaimPipe implements PipeTransform { transform(value: string) { return value + \"!\"; } }",
    "options": [
      "<p>Hi</p>",
      "<p>Hi!</p>",
      "A compile error because standalone pipes cannot be used in templates.",
      "<p>value + !</p>"
    ],
    "correctIndex": 1,
    "explanation": "The pipe transform receives Hi and appends an exclamation mark. Interpolation renders the transformed string inside the paragraph.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "If push() runs during a click with no array reassignment, does the pure pipe transform run again from change detection?\nimport { Component, Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"join\", standalone: true })\nexport class JoinPipe implements PipeTransform { transform(value: string[]) { console.log(\"run\"); return value.join(\",\"); } }\n@Component({ standalone: true, imports: [JoinPipe], template: \"{{ items | join }}\" })\nexport class DemoComponent { items = [\"A\"]; push() { this.items.push(\"B\"); } }",
    "options": [
      "Yes, because change detection always reruns pure pipes.",
      "Yes, because arrays are compared by content.",
      "No, but the rendered text becomes A,B automatically.",
      "No, because the input array reference did not change."
    ],
    "correctIndex": 3,
    "explanation": "Pure pipes only recompute when the input reference or primitive value changes. Pushing into the same array leaves the reference unchanged, so Angular reuses the cached result.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "What inline style does the paragraph receive?\nimport { Directive } from \"@angular/core\";\n@Directive({ selector: \"[highlight]\", standalone: true, host: { \"[style.background]\": \"color\" } })\nexport class HighlightDirective { color = \"yellow\"; }\ntemplate: \"<p highlight>Hi</p>\"",
    "options": [
      "background: yellow",
      "background: color",
      "class: highlight",
      "No style because host bindings need a component."
    ],
    "correctIndex": 0,
    "explanation": "The attribute selector matches the p element. The host style binding reads the color field and applies yellow as the background.",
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
    "question": "What does the template render?\nimport { Directive, TemplateRef, ViewContainerRef } from \"@angular/core\";\n@Directive({ selector: \"[appIf]\", standalone: true })\nexport class AppIfDirective {\n  constructor(vc: ViewContainerRef, tpl: TemplateRef<unknown>) { vc.createEmbeddedView(tpl); }\n}\ntemplate: \"<p *appIf>Shown</p>\"",
    "options": [
      "Nothing because no condition is provided.",
      "A compile error because *appIf needs a value.",
      "Shown",
      "The text TemplateRef"
    ],
    "correctIndex": 2,
    "explanation": "The star syntax desugars to an embedded template that the directive receives as TemplateRef. The directive creates the embedded view, so the paragraph renders Shown.",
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
    "question": "What renders after two clicks on the component host element?\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"(click)\": \"count.set(count() + 1)\" }, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(0); }",
    "options": [
      "<p>0</p>",
      "A compile error because host cannot listen to click.",
      "<p>1</p>",
      "<p>2</p>"
    ],
    "correctIndex": 3,
    "explanation": "Each host click increments the signal by one. After two clicks the signal is 2, and interpolation renders the updated value.",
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
    "question": "What is logged?\nimport { computed, signal } from \"@angular/core\";\nconst a = signal(1);\nconst b = signal(2);\nconst sum = computed(() => a() + b());\na.set(5);\nconsole.log(sum());",
    "options": [
      "3",
      "6",
      "8",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "The computed signal reads both a and b. After a becomes 5, the next read recomputes 5 + 2 and logs 7.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Assuming effects have flushed initially, what is logged after update() and another flush?\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  a = signal(1);\n  b = signal(10);\n  constructor() { effect(() => console.log(this.a() + this.b())); }\n  update() { this.b.set(2); }\n}",
    "options": [
      "11 then 3",
      "11 then 11",
      "3 only",
      "No output because effects cannot read two signals."
    ],
    "correctIndex": 0,
    "explanation": "The effect tracks both a and b. The initial sum is 11, and changing b to 2 schedules a rerun that logs 3.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "What is logged?\nimport { signal } from \"@angular/core\";\nconst items = signal([\"A\"]);\nitems.update(list => [...list, \"B\"]);\nconsole.log(items().length, items().join(\"\"));",
    "options": [
      "1 A",
      "A compile error because signals cannot hold arrays.",
      "2 A,B",
      "2 AB"
    ],
    "correctIndex": 3,
    "explanation": "update receives the current array and returns a new array with B appended. The signal then holds two items, and join with no separator produces AB.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "What is logged?\nimport { toSignal } from \"@angular/core/rxjs-interop\";\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nconst value = toSignal(subject, { initialValue: 0 });\nconsole.log(value()); subject.next(3); console.log(value());",
    "options": [
      "undefined then 3",
      "A compile error because toSignal needs an EffectRef.",
      "0 then 0",
      "0 then 3"
    ],
    "correctIndex": 3,
    "explanation": "toSignal exposes the latest stream value as a signal. With initialValue set to 0, reading before any emission returns 0 and reading after next(3) returns 3.",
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
    "question": "What is logged?\nimport { of } from \"rxjs\";\nimport { switchMap } from \"rxjs/operators\";\nof(1, 2).pipe(switchMap(n => of(n * 10))).subscribe(v => console.log(v));",
    "options": [
      "10",
      "1 then 2",
      "20 only",
      "10 then 20"
    ],
    "correctIndex": 3,
    "explanation": "switchMap projects each source value into of(n * 10). Each inner Observable completes synchronously, so both projected values 10 and 20 are logged.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "What is logged?\nimport { of } from \"rxjs\";\nimport { concatMap } from \"rxjs/operators\";\nof(1, 2).pipe(concatMap(n => of(n, n + 1))).subscribe(v => console.log(v));",
    "options": [
      "1, 2, 2, 3",
      "1, 2",
      "2, 3",
      "1, 3, 2, 4"
    ],
    "correctIndex": 0,
    "explanation": "concatMap subscribes to inner Observables one after another. The first emits 1 and 2, then the second emits 2 and 3.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "What is logged?\nimport { of } from \"rxjs\";\nimport { shareReplay } from \"rxjs/operators\";\nconst src$ = of(1).pipe(shareReplay(1));\nsrc$.subscribe(v => console.log(\"A\", v));\nsrc$.subscribe(v => console.log(\"B\", v));",
    "options": [
      "A 1 only",
      "A 1 then B 1 then A 1",
      "A 1 then B 1",
      "Nothing because of is already shared."
    ],
    "correctIndex": 2,
    "explanation": "The first subscription activates the source and logs A 1. shareReplay buffers that value, so the second subscription receives B 1 without rerunning the source.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "What is logged after five seconds?\nimport { interval } from \"rxjs\";\nconst sub = interval(1000).subscribe(v => console.log(v));\nsub.unsubscribe();",
    "options": [
      "0, 1, 2, 3, 4",
      "No output",
      "0 only",
      "An error because interval cannot be unsubscribed."
    ],
    "correctIndex": 1,
    "explanation": "unsubscribe detaches the subscriber immediately. Since no interval emission happened before it, no values are logged.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "What is logged?\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"\");\nconsole.log(c.valid, c.invalid);",
    "options": [
      "true false",
      "true true",
      "undefined undefined",
      "false true"
    ],
    "correctIndex": 3,
    "explanation": "An empty string is still a value, and no validators are configured. Because validators could be added, valid is false and invalid is true for a control without validators.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "What is logged?\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nconsole.log(c.pristine);\nc.markAsDirty();\nconsole.log(c.dirty);",
    "options": [
      "true then true",
      "false then true",
      "true then false",
      "false then false"
    ],
    "correctIndex": 0,
    "explanation": "A new control is pristine because the user has not changed it. markAsDirty sets dirty to true and leaves pristine false.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "What is logged?\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nc.markAsTouched();\nconsole.log(c.touched, c.untouched);",
    "options": [
      "false true",
      "false false",
      "true false",
      "true true"
    ],
    "correctIndex": 2,
    "explanation": "markAsTouched sets touched to true. The untouched flag is the inverse, so it becomes false.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "What is logged?\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\", { nonNullable: true });\nc.reset(\"B\");\nconsole.log(c.value);",
    "options": [
      "null",
      "A",
      "B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "reset accepts an explicit form state. Passing B resets the nonNullable control value to B instead of null.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "What is logged?\nimport { FormArray, FormControl } from \"@angular/forms\";\nconst fa = new FormArray([new FormControl(\"A\", { nonNullable: true })]);\nfa.push(new FormControl(\"B\", { nonNullable: true }));\nconsole.log(fa.length, fa.getRawValue().join(\"\"));",
    "options": [
      "1 A",
      "2 AB",
      "1 AB",
      "2 A,B"
    ],
    "correctIndex": 1,
    "explanation": "push adds a second control to the FormArray. getRawValue returns both string values, and join with no separator produces AB.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "What is logged after clicking Go?\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #box value='Hi'> <button (click)='log(box.value)'>Go</button>\" })\nexport class DemoComponent { log(value: string) { console.log(value); } }",
    "options": [
      "Hi",
      "undefined",
      "box",
      "A compile error because local refs cannot be passed to methods."
    ],
    "correctIndex": 0,
    "explanation": "The #box reference points to the input element. The click handler passes box.value, which is Hi from the value attribute.",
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
    "question": "What does the paragraph render?\nimport { NgClass } from \"@angular/common\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, imports: [NgClass], template: \"<p [ngClass]='{ active: isActive }'>Hi</p>\" })\nexport class DemoComponent { isActive = true; }",
    "options": [
      "<p>Hi</p>",
      "<p class=\"isActive\">Hi</p>",
      "<p class=\"active\">Hi</p>",
      "A compile error because NgClass needs an array."
    ],
    "correctIndex": 2,
    "explanation": "NgClass accepts an object whose truthy keys become class names. isActive is true, so the active class is applied to the paragraph.",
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
    "question": "What is logged after detectChanges?\nimport { Component, signal } from \"@angular/core\";\nimport { TestBed } from \"@angular/core/testing\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(1); }\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.componentInstance.count.set(2);\nfixture.detectChanges();\nconsole.log(fixture.nativeElement.textContent.trim());",
    "options": [
      "1",
      "An error because standalone components cannot be imported into TestBed.",
      "{{ count() }}",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "The fixture creates the component and the test updates the signal before checking the view. detectChanges renders the current value 2 into the paragraph.",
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
    "question": "In reactive forms, what does Validators.minLength(4) report for a value of abc?",
    "options": [
      "A valid control because the value is not empty",
      "An error with key minlength and requiredLength 4",
      "A required error because the value is too short",
      "An exception because validators cannot take arguments"
    ],
    "correctIndex": 1,
    "explanation": "MinLengthValidator fails when the value length is below the configured minimum. Angular reports the error under the key minlength, not minLength, and includes requiredLength and actualLength.",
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
    "question": "What must a synchronous Angular form validator return when the control is valid?",
    "options": [
      "null",
      "undefined",
      "An empty ValidationErrors object",
      "true"
    ],
    "correctIndex": 0,
    "explanation": "A synchronous validator returns null when validation passes. It returns a ValidationErrors object when validation fails.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "What does RouterOutlet do in an Angular template?",
    "options": [
      "It creates an HttpClient instance for the route.",
      "It registers a global error handler for navigation.",
      "It acts as a placeholder where Angular renders the activated route component.",
      "It converts route parameters into form controls."
    ],
    "correctIndex": 2,
    "explanation": "RouterOutlet is a directive that marks the location where the router renders the component for the currently activated route. Nested outlets support child routes.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "components"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Why is pathMatch full commonly used on an empty-path redirect?",
    "options": [
      "It makes the redirect asynchronous.",
      "It disables route guards for the redirect.",
      "It forces the redirect to match only when the whole remaining URL is empty.",
      "It allows the redirect to match every child segment."
    ],
    "correctIndex": 2,
    "explanation": "Without pathMatch full, an empty-path route can match the prefix of a longer URL. Setting pathMatch full makes the redirect apply only to the empty URL.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "What happens when a CanActivateFn guard returns a UrlTree?",
    "options": [
      "The current navigation is canceled and Angular navigates to that URL.",
      "The guard is treated as a thrown error.",
      "The route activates and the UrlTree is rendered in RouterOutlet.",
      "Angular retries the same navigation until the guard returns true."
    ],
    "correctIndex": 1,
    "explanation": "Returning a UrlTree cancels the current navigation and starts a new navigation to the tree target. Returning false simply cancels navigation.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Which guard can prevent a route from being matched at all, allowing another route to match?",
    "options": [
      "CanDeactivateFn",
      "CanMatchFn",
      "ResolveFn",
      "CanActivateChildFn"
    ],
    "correctIndex": 1,
    "explanation": "CanMatchFn controls whether the router considers a route during matching. Returning false skips that route so a later route can be evaluated.",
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
    "question": "Which guard runs before any child route of a parent route is activated?",
    "options": [
      "canActivateChild",
      "canDeactivate",
      "resolve",
      "canLoad"
    ],
    "correctIndex": 0,
    "explanation": "The canActivateChild guard checks every child activation under a parent route. It is useful for permissions that apply to an entire route section.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "What is the main difference between loadComponent and loadChildren in route configuration?",
    "options": [
      "loadComponent only works with NgModules, while loadChildren only works with standalone components.",
      "loadComponent runs guards, while loadChildren skips guards.",
      "loadComponent is used only for lazy CSS files, while loadChildren loads templates.",
      "loadComponent lazy loads one standalone component, while loadChildren lazy loads a set of route definitions."
    ],
    "correctIndex": 3,
    "explanation": "loadComponent returns a promise for a standalone component class. loadChildren returns a promise for route definitions that the router adds to the configuration.",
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
    "question": "What does the PreloadAllModules strategy do in Angular routing?",
    "options": [
      "It disables all lazy loading.",
      "It downloads every application asset before index.html.",
      "It fetches lazy-loaded route chunks in the background after initial navigation.",
      "It converts lazy routes into eager NgModule imports at build time."
    ],
    "correctIndex": 2,
    "explanation": "PreloadAllModules preloads lazy route chunks after the initial navigation completes. This can make later navigations faster without blocking the first render.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Which signature describes a functional HTTP interceptor in modern Angular?",
    "options": [
      "A function receiving HttpRequest and HttpHandlerFn that returns an Observable of HttpEvent.",
      "A function receiving only HttpResponse and returning void.",
      "A class that must implement OnDestroy and provide HttpClient.",
      "A function receiving Injector and HttpHandler that returns a Promise."
    ],
    "correctIndex": 0,
    "explanation": "A functional HttpInterceptorFn receives the outgoing request and a next handler function. It returns an Observable so it can transform requests, responses, or errors.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "With provideHttpClient(withInterceptors([a, b])), what is the interceptor order for a successful request?",
    "options": [
      "a runs on the response and b runs on the request.",
      "Only b runs because later interceptors replace earlier ones.",
      "Angular runs both in reverse registration order for requests and responses.",
      "a sees the outgoing request first, then b; responses pass through b before a."
    ],
    "correctIndex": 3,
    "explanation": "Registered interceptors form a chain in the order supplied. The request flows a then b, and the response flows back b then a.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "What does HttpClient.get by default return to a subscriber?",
    "options": [
      "The raw XMLHttpRequest object.",
      "An Observable that emits the parsed response body.",
      "A Promise resolving to the full HttpResponse.",
      "A BehaviorSubject containing request headers."
    ],
    "correctIndex": 1,
    "explanation": "HttpClient.get sends a GET request and returns an Observable. By default Angular assumes JSON and emits the parsed response body.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "How do you add a query parameter with HttpParams?",
    "options": [
      "Assign a property directly with params.page = 2 before calling get.",
      "Pass a plain string such as params: \"page=2\" to HttpClient.",
      "Call params.set and assign the returned HttpParams because HttpParams is immutable.",
      "Wrap the params object in a BehaviorSubject before calling get."
    ],
    "correctIndex": 2,
    "explanation": "HttpParams methods return a new immutable instance. Assign the result of set or append before passing it to the request.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What does ng generate component card --standalone create in a modern Angular project?",
    "options": [
      "A standalone component class, template, stylesheet, and spec file.",
      "An NgModule that declares the component and nothing else.",
      "A route guard named card.",
      "Only a lazy-loaded route file."
    ],
    "correctIndex": 0,
    "explanation": "The component schematic creates the component files with standalone metadata when requested. It also creates a spec file unless skipped.",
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
    "question": "Which Angular CLI command builds an optimized production bundle?",
    "options": [
      "ng serve --open",
      "ng test --watch=false",
      "ng lint --fix",
      "ng build --configuration production"
    ],
    "correctIndex": 3,
    "explanation": "ng build compiles the application, and the production configuration applies optimizations such as bundling and minification.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "How should a standalone component be supplied to TestBed?",
    "options": [
      "List it in declarations.",
      "Add it to providers.",
      "Import it in imports.",
      "Call TestBed.overrideComponent with no arguments."
    ],
    "correctIndex": 2,
    "explanation": "Standalone components are imported into the testing module because they declare their own dependencies. They are not declared in TestBed declarations.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "standalone"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "What does HttpTestingController.expectOne do?",
    "options": [
      "It sends a real request to the network.",
      "It asserts that exactly one matching request was made and returns a TestRequest.",
      "It creates a new HttpClient instance.",
      "It mocks change detection only."
    ],
    "correctIndex": 1,
    "explanation": "expectOne checks the open requests and fails the test unless exactly one matches the expectation. The returned TestRequest can be flushed or errored.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "What is the main benefit of a centralized state store in Angular?",
    "options": [
      "A single predictable state container with explicit updates.",
      "Automatic CSS scoping for every component.",
      "HTTP response caching by default.",
      "Compiling templates ahead of time."
    ],
    "correctIndex": 0,
    "explanation": "A store centralizes application state and changes the state through explicit actions or update functions. That makes data flow easier to observe and test.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Which statement best describes an NgRx reducer?",
    "options": [
      "It calls HTTP endpoints for each action.",
      "It stores component templates.",
      "It dispatches actions from templates automatically.",
      "It is a pure function that takes state and action and returns state."
    ],
    "correctIndex": 3,
    "explanation": "NgRx reducers are pure functions. They return a new state for an action without side effects or mutation of the previous state.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What does createSelector provide in NgRx?",
    "options": [
      "A service that performs side effects.",
      "A reducer alias that mutates state.",
      "A memoized function that derives data from store state.",
      "A component lifecycle hook."
    ],
    "correctIndex": 2,
    "explanation": "Selectors derive view data from store state and memoize the last result. The projection reruns only when its input selectors produce changed values.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Which Angular animations construct declares named states and transitions for a template element?",
    "options": [
      "style",
      "trigger",
      "bootstrapApplication",
      "NgForm"
    ],
    "correctIndex": 1,
    "explanation": "A trigger groups states and transitions under a name that can be bound in a template. The style and transition functions define what changes inside that trigger.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Which elements does a transition from void to * target?",
    "options": [
      "Elements entering the view.",
      "Elements leaving the view.",
      "Elements whose inputs are unchanged.",
      "Only route components."
    ],
    "correctIndex": 0,
    "explanation": "The void state represents an element that is not part of the view. A void to wildcard transition runs when an element enters.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "What is client hydration in an Angular server rendered application?",
    "options": [
      "It disables JavaScript on the client.",
      "It recompiles the server bundle in the browser.",
      "It removes all server rendered text before display.",
      "It reuses server rendered DOM and attaches client behavior."
    ],
    "correctIndex": 3,
    "explanation": "Hydration makes the existing server DOM interactive instead of destroying and recreating it. This preserves the rendered content and avoids a visible flicker.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Which provider enables client hydration in a browser Angular application using SSR?",
    "options": [
      "provideRouter([])",
      "provideHttpClient()",
      "provideClientHydration()",
      "provideZoneChangeDetection({ eventCoalescing: true })"
    ],
    "correctIndex": 2,
    "explanation": "provideClientHydration configures the browser application to hydrate markup produced by the server. It is added alongside other application providers.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Why is a track expression required in the @for control flow block?",
    "options": [
      "To sort items alphabetically.",
      "To give Angular a stable identity for each row.",
      "To disable change detection for the list.",
      "To make the list read only."
    ],
    "correctIndex": 1,
    "explanation": "Angular uses the track expression to associate items with DOM nodes across updates. A stable key lets Angular reuse rows efficiently.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "When does @defer (on viewport) start loading its block?",
    "options": [
      "When the placeholder enters the viewport.",
      "Only after a click event.",
      "Immediately during bootstrap.",
      "Only when the browser is offline."
    ],
    "correctIndex": 0,
    "explanation": "The viewport trigger uses intersection observation to load the deferred block when its placeholder becomes visible. A placeholder can reserve space before loading.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "lazy-loading"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Which Angular DevTools view shows the component tree along with inputs and state?",
    "options": [
      "The network throttling menu.",
      "The coverage report.",
      "The terminal output.",
      "The component inspector."
    ],
    "correctIndex": 3,
    "explanation": "The component inspector displays the Angular component hierarchy and lets you inspect component data. The profiler is separate and focuses on change detection timing.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "In Angular 19 and later, what happens when standalone is omitted from a component decorator?",
    "options": [
      "It defaults to false and the component must be declared in an NgModule.",
      "It automatically becomes a route component.",
      "It defaults to true.",
      "The component cannot have a template."
    ],
    "correctIndex": 2,
    "explanation": "Angular 19 changed the default to standalone true. Setting standalone false explicitly opt a component into NgModule declaration.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "What does signal.update do?",
    "options": [
      "It replaces the signal with a computed signal.",
      "It computes the new value from the current value and stores it.",
      "It subscribes to the signal.",
      "It resets the signal to undefined."
    ],
    "correctIndex": 1,
    "explanation": "update calls a projection function with the current signal value and writes the returned value. set is used when the new value does not depend on the old one.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "If a computed signal recomputes and returns the same value, what happens to its consumers?",
    "options": [
      "Angular skips notifying them because the value is unchanged.",
      "Angular always throws on equal values.",
      "The dependency is removed permanently.",
      "The computed signal becomes writable."
    ],
    "correctIndex": 0,
    "explanation": "Computed signals compare values after recomputation. When the value is equal, Angular can avoid propagating a change to consumers.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "How can a value be read inside an effect without making that effect depend on it?",
    "options": [
      "Every effect tracks every signal in the application.",
      "markForCheck disables tracking.",
      "computed disables all tracking.",
      "Wrap the read in untracked."
    ],
    "correctIndex": 3,
    "explanation": "The untracked helper executes a read without adding it to the current reactive consumer. Only the signals read normally in the effect are tracked.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Which RxJS operator cancels the previous inner Observable when a new source value arrives?",
    "options": [
      "concatMap",
      "mergeMap",
      "switchMap",
      "exhaustMap"
    ],
    "correctIndex": 2,
    "explanation": "switchMap unsubscribes from the previous inner Observable before subscribing to the new one. This is useful for typeahead and other superseded requests.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "How does a BehaviorSubject differ from a plain Subject?",
    "options": [
      "It only emits when completed.",
      "It stores the latest value and emits it immediately to new subscribers.",
      "It never has a current value.",
      "It is identical to a plain Observable."
    ],
    "correctIndex": 1,
    "explanation": "A BehaviorSubject requires an initial value and keeps the current value. New subscribers immediately receive that stored value.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Which Angular form approach defines the control structure primarily in TypeScript?",
    "options": [
      "Reactive forms",
      "Template-driven forms with ngModel",
      "NgClass",
      "RouterOutlet"
    ],
    "correctIndex": 0,
    "explanation": "Reactive forms build a FormGroup and FormControl model in TypeScript and bind it to the template. Template-driven forms infer the model from directives in the template.",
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
    "question": "Why should an ngModel input inside a form have a name attribute?",
    "options": [
      "To set the input default value.",
      "To make the input read only.",
      "To register a validator automatically.",
      "To register the control with the parent form."
    ],
    "correctIndex": 3,
    "explanation": "NgForm uses the name attribute to register each ngModel control. Without it, Angular reports an error for controls inside a form.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "When does a pure pipe transform run again?",
    "options": [
      "Only when the application starts.",
      "On every keystroke anywhere in the application.",
      "When a pure input reference or primitive value changes.",
      "Never after the first render."
    ],
    "correctIndex": 2,
    "explanation": "Pure pipes are recalculated when Angular detects a changed input according to pure equality. For arrays and objects, replacing the reference is required.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "What does an alias on a directive input do?",
    "options": [
      "It renames the component class.",
      "It exposes the input under a different template name.",
      "It turns the input into an output.",
      "It marks the input as required."
    ],
    "correctIndex": 1,
    "explanation": "An input alias changes the public binding name used in templates while the class property keeps its TypeScript name.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "inputs-outputs"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Which host metadata toggles a CSS class from a component property?",
    "options": [
      "host: { \"[class.active]\": \"isActive\" }",
      "providers: [isActive]",
      "exports: [\"active\"]",
      "template: \"<span active></span>\""
    ],
    "correctIndex": 0,
    "explanation": "Class bindings in the host metadata map a host CSS class to an expression. Angular adds the class when the expression is truthy.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "components"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Which API is preferred for cleanup tied to an injection context?",
    "options": [
      "ngOnChanges",
      "DoCheck",
      "ChangeDetectorRef.detach",
      "DestroyRef.onDestroy"
    ],
    "correctIndex": 3,
    "explanation": "DestroyRef.onDestroy registers a callback that runs when the injector is destroyed. It works in services and other injection contexts, not only components.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "dependency-injection"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "What does @Injectable({ providedIn: \"root\" }) mean?",
    "options": [
      "A new instance is created in every injector.",
      "The service can only be used by root components.",
      "It is a tree-shakable application wide singleton in the root injector.",
      "The service requires an NgModule provider array."
    ],
    "correctIndex": 2,
    "explanation": "providedIn root makes the service available through the root injector as a singleton when used. The compiler can tree shake it if nothing injects it.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "What does the exports array of an NgModule do?",
    "options": [
      "It creates providers for exported components.",
      "It makes selected declarations and modules usable by importing modules.",
      "It hides declarations from all other modules.",
      "It lazy loads the module."
    ],
    "correctIndex": 1,
    "explanation": "Only declarations listed in exports are visible to modules that import this NgModule. Exported modules are re exported as well.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What comparison does @switch use to select a @case block?",
    "options": [
      "Strict equality",
      "Loose equality",
      "Deep object equality",
      "Regular expression matching"
    ],
    "correctIndex": 0,
    "explanation": "The built in @switch control flow matches cases with strict equality. The first matching case is rendered.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "What does $event contain in an Angular event binding?",
    "options": [
      "Always the component instance.",
      "A string containing the template source.",
      "Always undefined.",
      "The DOM event or emitted output payload."
    ],
    "correctIndex": 3,
    "explanation": "For native DOM events, $event is the browser event object. For component outputs, it is the value emitted by the EventEmitter.",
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
    "question": "For an OnPush component, what most directly schedules a check?",
    "options": [
      "Only window resize events.",
      "Only direct DOM mutations.",
      "Changed input references, component events, async pipe emissions, or explicit marking.",
      "Every microtask in the application."
    ],
    "correctIndex": 2,
    "explanation": "OnPush skips checks when inputs and tracked async state are unchanged. Events, new input references, signal reads, and markForCheck can still schedule a check.",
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
    "question": "What does a non required viewChild signal query return before the query resolves?",
    "options": [
      "It always returns the element synchronously.",
      "It returns undefined until the query resolves.",
      "It returns an Observable of QueryList.",
      "It returns a FormGroup."
    ],
    "correctIndex": 1,
    "explanation": "A signal based view query returns undefined before the view is available unless the required option is used. After resolution, calling the signal returns the result.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Which built in directive adds or removes CSS classes from an expression?",
    "options": [
      "NgClass",
      "NgIf",
      "NgSwitch",
      "AsyncPipe"
    ],
    "correctIndex": 0,
    "explanation": "NgClass binds class names from strings, arrays, or objects. Angular applies the classes whose expression values are truthy.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "In *ngFor microsyntax, what does index as i provide?",
    "options": [
      "An alias for the array itself.",
      "An alias for the trackBy function.",
      "An alias for the parent element.",
      "An alias for the zero based item index."
    ],
    "correctIndex": 3,
    "explanation": "The index local can be aliased for use in the template. Its value is the zero based position of the current item.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "What does AsyncPipe do with an Observable in a template?",
    "options": [
      "It converts an Observable to a Promise.",
      "It prevents all change detection.",
      "It subscribes automatically and unsubscribes when the view is destroyed.",
      "It only works with signals."
    ],
    "correctIndex": 2,
    "explanation": "AsyncPipe subscribes when the view is created and cleans up the subscription on destruction. It also marks the component for check when a new value arrives.",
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
    "question": "What does eventCoalescing do in provideZoneChangeDetection?",
    "options": [
      "It disables Zone.js patches.",
      "It combines multiple events into a single change detection run.",
      "It runs change detection twice per event.",
      "It converts events to signals."
    ],
    "correctIndex": 1,
    "explanation": "Event coalescing groups several events that occur close together so Angular performs one change detection pass. This can reduce redundant work.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "What does @Input({ required: true }) enforce?",
    "options": [
      "Angular reports a compile time error if the input binding is missing.",
      "It sets the input to undefined at runtime.",
      "It makes the input private.",
      "It creates a two way binding automatically."
    ],
    "correctIndex": 0,
    "explanation": "A required input must be supplied by every template that uses the component or directive. Angular reports the missing binding during template compilation.",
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
    "question": "Given this reactive form setup:\nconst control = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\ncontrol.setValue(\"ab\");\nWhat is control.status and control.errors?.[\"minlength\"]?.requiredLength?",
    "options": [
      "VALID and 3",
      "INVALID and 3",
      "INVALID and 2",
      "PENDING and undefined"
    ],
    "correctIndex": 1,
    "explanation": "The value is not empty, so required passes. MinLengthValidator fails and reports requiredLength 3 with actualLength 2.",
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
    "question": "Given this validator and control:\nfunction noSpaces(control: AbstractControl) {\n  return String(control.value).includes(\" \") ? { spaces: true } : null;\n}\nconst c = new FormControl(\"two words\", [noSpaces]);\nWhat does c.errors contain?",
    "options": [
      "{ spaces: true }",
      "null",
      "{ required: true }",
      "An exception because validators must return ValidationErrors"
    ],
    "correctIndex": 0,
    "explanation": "The value contains a space, so the validator returns the custom error object. Angular stores that object on the control errors property.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Given this route config and navigation:\nconst routes: Routes = [\n  { path: \"\", pathMatch: \"full\", component: HomeComponent },\n  { path: \"docs\", component: DocsComponent }\n];\nrouter.navigateByUrl(\"/docs\");\nWhich component is activated by RouterOutlet?",
    "options": [
      "HomeComponent, because the empty path is listed first",
      "Neither, because an empty path blocks all later routes",
      "Both components in sequence",
      "DocsComponent, because the docs path matches"
    ],
    "correctIndex": 3,
    "explanation": "The empty route has pathMatch full, so it matches only the empty URL. The docs route matches /docs and activates DocsComponent.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "components"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Given this config:\nconst routes: Routes = [\n  { path: \"old\", redirectTo: \"new\", pathMatch: \"full\" },\n  { path: \"new\", component: NewComponent }\n];\nrouter.navigateByUrl(\"/old\");\nWhat URL and component result?",
    "options": [
      "/new remains and NewComponent activates",
      "/old stays and NewComponent activates",
      "Navigation fails because redirectTo cannot be relative",
      "/old stays and no component activates"
    ],
    "correctIndex": 0,
    "explanation": "A relative redirectTo is resolved against the route configuration. Navigation to /old redirects to /new and activates NewComponent.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Given this guard and route:\nconst authGuard: CanActivateFn = () => inject(Router).parseUrl(\"/login\");\nconst routes: Routes = [{ path: \"admin\", component: AdminComponent, canActivate: [authGuard] }];\nrouter.navigateByUrl(\"/admin\");\nWhat happens?",
    "options": [
      "AdminComponent activates and URL stays /admin",
      "The guard throws because UrlTree is not allowed",
      "Navigation is canceled and URL becomes /login",
      "AdminComponent activates, then URL becomes /login"
    ],
    "correctIndex": 2,
    "explanation": "Returning a UrlTree from CanActivateFn cancels the current navigation and navigates to that URL. The admin component is not activated.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Given this config:\nconst canLoadAdmin: CanMatchFn = () => false;\nconst routes: Routes = [\n  { path: \"admin\", component: AdminComponent, canMatch: [canLoadAdmin] },\n  { path: \"admin\", component: BackupComponent }\n];\nrouter.navigateByUrl(\"/admin\");\nWhich component is activated?",
    "options": [
      "BackupComponent",
      "AdminComponent",
      "No route matches and navigation fails",
      "The first route activates after a guard retry"
    ],
    "correctIndex": 0,
    "explanation": "CanMatchFn returning false removes that route from consideration. The router continues matching and selects the later admin route.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Given this route:\nconst routes: Routes = [\n  { path: \"settings\", loadComponent: () => import(\"./settings/settings.component\").then(m => m.SettingsComponent) }\n];\nWhen is the SettingsComponent chunk requested?",
    "options": [
      "During application bootstrap",
      "On every HTTP response",
      "Only after SettingsComponent is destroyed",
      "When navigation first matches the settings route"
    ],
    "correctIndex": 3,
    "explanation": "The dynamic import runs when the router needs to instantiate the lazy route. Later navigations to the same route reuse the loaded component.",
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
    "question": "Given this route:\nconst routes: Routes = [\n  { path: \"admin\", loadChildren: () => import(\"./admin/admin.routes\").then(m => m.ADMIN_ROUTES) }\n];\nWhat must ADMIN_ROUTES contain?",
    "options": [
      "A single standalone component class",
      "An array of Route objects for the admin feature",
      "A FormGroup instance",
      "A compiled ComponentFactory"
    ],
    "correctIndex": 1,
    "explanation": "loadChildren resolves to child route definitions. The router adds those routes beneath the admin path.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Given this interceptor and setup:\nconst logInterceptor: HttpInterceptorFn = (req, next) => {\n  console.log(\"before\");\n  return next(req).pipe(tap(() => console.log(\"after\")));\n};\nbootstrapApplication(AppComponent, { providers: [provideHttpClient(withInterceptors([logInterceptor]))] });\nWhat is the log order for a successful GET?",
    "options": [
      "after, then before",
      "Only after",
      "before, then after",
      "No logs because functional interceptors need an NgModule"
    ],
    "correctIndex": 2,
    "explanation": "The function runs before calling next, so before is logged first. The tap callback logs after when the response observable emits.",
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
    "question": "Given this interceptor:\nconst authInterceptor: HttpInterceptorFn = (req, next) => {\n  const copy = req.clone({ setHeaders: { Authorization: \"Bearer token\" } });\n  return next(copy);\n};\nWhat does the server receive?",
    "options": [
      "The original URL with an Authorization header",
      "A new URL containing the token",
      "The request body replaced by the header",
      "No request because clone is immutable"
    ],
    "correctIndex": 0,
    "explanation": "HttpRequest is immutable, and clone creates a modified request. The cloned request is passed onward with the Authorization header while the original is unchanged.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Given this code:\nhttp.get<{ name: string }>(\"/api/user\").subscribe(user => console.log(user.name));\nWhat does HttpClient assume and emit by default?",
    "options": [
      "It emits the raw XMLHttpRequest and JSON is never parsed.",
      "It emits an HttpResponse only when observe is omitted.",
      "It returns a Promise resolved with text.",
      "It sends GET, expects JSON by default, and emits the parsed response body."
    ],
    "correctIndex": 3,
    "explanation": "The default responseType is json and the default observe is body. The subscriber therefore receives the parsed body typed as the generic argument.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Given this code:\nlet params = new HttpParams().set(\"page\", \"1\");\nparams = params.set(\"page\", \"2\");\nhttp.get(\"/api/items\", { params }).subscribe();\nWhich query string is sent?",
    "options": [
      "?page=1&page=2",
      "?page=2",
      "?page=1",
      "No query string because params must be a string"
    ],
    "correctIndex": 1,
    "explanation": "HttpParams is immutable and set replaces an existing value for the same key. The request uses the reassigned params with page 2.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "A CLI generated main.ts contains:\nimport { bootstrapApplication } from \"@angular/platform-browser\";\n\nbootstrapApplication(AppComponent)\n  .catch(err => console.error(err));\nWhat does this code do?",
    "options": [
      "Declares AppComponent in AppModule",
      "Compiles templates at runtime in JIT mode",
      "Bootstraps the standalone root component and logs startup errors",
      "Starts the Angular CLI development server"
    ],
    "correctIndex": 2,
    "explanation": "bootstrapApplication creates the root application injector and renders the standalone root component. The catch handler reports startup failures.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "standalone"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Given this TestBed setup for a standalone component:\nawait TestBed.configureTestingModule({\n  imports: [CounterComponent]\n}).compileComponents();\nconst fixture = TestBed.createComponent(CounterComponent);\nWhy is CounterComponent in imports?",
    "options": [
      "Because standalone components declare dependencies through imports",
      "Because every tested component must be declared in TestBed",
      "Because imports replaces createComponent",
      "Because spec files cannot declare components"
    ],
    "correctIndex": 0,
    "explanation": "A standalone component is not declared in an NgModule or TestBed declarations. Importing it gives TestBed the component and its dependency metadata.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "standalone"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Given this spec code:\nservice.load().subscribe(value => results.push(value));\nconst req = httpMock.expectOne(\"/api/items\");\nreq.flush([1, 2]);\nWhat is in results after flush?",
    "options": [
      "[] because subscribe runs after flush only",
      "An HttpErrorResponse",
      "Two separate arrays",
      "[1, 2]"
    ],
    "correctIndex": 3,
    "explanation": "The subscription is active before flush is called. Flushing the TestRequest emits the supplied body to the subscriber.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Given this state helper:\nconst count = signal(0);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nWhat does doubled() return?",
    "options": [
      "0",
      "6",
      "3",
      "undefined until an effect runs"
    ],
    "correctIndex": 1,
    "explanation": "Setting count to 3 marks the computed signal dirty. Reading doubled recomputes it as 3 multiplied by 2.",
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
    "question": "Given this component state code:\nconst todos = signal([{ id: 1, done: false }]);\ntodos.update(items => items.map(item => item.id === 1 ? { ...item, done: true } : item));\nWhat is todos()[0].done?",
    "options": [
      "false, because signals are immutable",
      "undefined",
      "true",
      "The array reference is unchanged but the object is mutated"
    ],
    "correctIndex": 2,
    "explanation": "The update function creates a new array and a new object for the matching item. The stored signal value therefore contains done true.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management",
      "signals"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Given this NgRx reducer:\nconst initial = { count: 0 };\nconst reducer = createReducer(\n  initial,\n  on(increment, state => ({ count: state.count + 1 }))\n);\nWhat does reducer({ count: 5 }, increment()) return?",
    "options": [
      "{ count: 6 }",
      "{ count: 5 }",
      "{ count: 1 }",
      "The same state object mutated to count 6"
    ],
    "correctIndex": 0,
    "explanation": "The on handler for increment receives the supplied state and returns a new object with count 6. Reducers must not mutate the previous state.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Given this selector:\nexport const selectTotal = createSelector(\n  selectItems,\n  items => items.reduce((sum, item) => sum + item.price, 0)\n);\nWhen does the projection rerun?",
    "options": [
      "On every Angular change detection cycle",
      "Only when the store is created",
      "Never after the first read",
      "When selectItems emits a value that differs from the previous one"
    ],
    "correctIndex": 3,
    "explanation": "createSelector memoizes input results and the final projection. The projection runs again when an input selector result changes.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Given this animation and binding:\nconst fade = trigger(\"fade\", [\n  transition(\":enter\", [style({ opacity: 0 }), animate(300, style({ opacity: 1 }))])\n]);\n@Component({ animations: [fade], template: \"<div [@fade]></div>\" })\nclass CardComponent {}\nWhen does the animation run?",
    "options": [
      "When the component class is constructed",
      "When the div enters the view",
      "On every mouse move over the div",
      "Only when the component is destroyed"
    ],
    "correctIndex": 1,
    "explanation": "The :enter alias matches void to wildcard transitions. Angular animates the div from opacity 0 to opacity 1 when it enters the view.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "components"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Given this template binding:\n<div [@slide]=\"state\"></div>\n<button (click)=\"state = state === 1 ? 2 : 1\">Toggle</button>\nWhat is required for this binding to work?",
    "options": [
      "Only BrowserAnimationsModule imported anywhere",
      "A CSS class named slide",
      "A trigger named slide declared in the component animations metadata",
      "A FormControl named state"
    ],
    "correctIndex": 2,
    "explanation": "The binding name on the left of [@slide] must match an animation trigger name. Angular looks for that trigger in the component animations metadata.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Given this component code:\n@Component({\n  template: \"@if (browser) { <span>client</span> } @else { <span>server</span> }\"\n})\nexport class DemoComponent {\n  readonly browser = isPlatformBrowser(inject(PLATFORM_ID));\n}\nWhat does the server render?",
    "options": [
      "server",
      "client",
      "Both spans",
      "Nothing until hydration"
    ],
    "correctIndex": 0,
    "explanation": "isPlatformBrowser returns false when the component runs on the server. The @else branch renders the span with server text.",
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
    "question": "Given this callback in a component:\nconstructor() {\n  afterNextRender(() => console.log(\"rendered\"));\n}\nWhat happens during server-side rendering?",
    "options": [
      "The callback runs once on the server only",
      "The callback runs twice on the server",
      "Angular throws because afterNextRender is browser only",
      "The callback does not run on the server"
    ],
    "correctIndex": 3,
    "explanation": "afterNextRender callbacks are browser only. Angular skips them on the server and runs them after the next browser render.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Given this component template:\n@Component({\n  template: \"@for (name of names; track name) { <p>{{ name }}</p> }\"\n})\nclass NamesComponent { names = [\"Ada\", \"Lin\"]; }\nWhat is rendered?",
    "options": [
      "One empty p element",
      "<p>Ada</p><p>Lin</p>",
      "A compile error because @for needs ngFor",
      "<p>Ada, Lin</p>"
    ],
    "correctIndex": 1,
    "explanation": "The @for block repeats its content once per item. Interpolation renders each name inside its own paragraph.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Given this template:\n@if (score >= 90) {\n  <span>A</span>\n} @else if (score >= 80) {\n  <span>B</span>\n} @else {\n  <span>C</span>\n}\nWhat renders when score is 85?",
    "options": [
      "A",
      "C",
      "B",
      "Nothing"
    ],
    "correctIndex": 2,
    "explanation": "The first condition is false because 85 is below 90. The else if condition is true, so the span with B is rendered.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Given this component:\n@Component({\n  selector: \"app-demo\",\n  template: \"{{ count() }}\"\n})\nexport class DemoComponent { readonly count = signal(2); }\nWhich Angular DevTools view can inspect the component input, signal value, and source?",
    "options": [
      "The component inspector in the Elements panel",
      "The Network panel",
      "The Sources breakpoint panel",
      "The Lighthouse panel"
    ],
    "correctIndex": 0,
    "explanation": "Angular DevTools adds a component inspector that shows the selected component and its data. The profiler is used for change detection timing instead.",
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
    "question": "In the browser console with Angular DevTools installed:\nconst el = document.querySelector(\"app-demo\");\nconst instance = ng.getComponent(el);\nWhat does instance represent?",
    "options": [
      "The HTML element only",
      "The compiled CSS stylesheet",
      "The NgModule factory",
      "The component instance associated with the element"
    ],
    "correctIndex": 3,
    "explanation": "ng.getComponent returns the Angular component instance attached to a host element. It is a debugging API, not application code.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Given this bootstrap call:\nbootstrapApplication(AppComponent, {\n  providers: [provideRouter(routes)]\n});\nWhat is required for AppComponent by default in Angular 19 and later?",
    "options": [
      "It must be declared in AppModule",
      "It must be standalone",
      "It must use NgModule providers only",
      "It must extend RouterOutlet"
    ],
    "correctIndex": 1,
    "explanation": "bootstrapApplication bootstraps a standalone component. In Angular 19 and later, standalone is the default for components.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "routing"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Given this code:\nconst count = signal(1);\ncount.update(value => value + 2);\nconsole.log(count());\nWhat is logged?",
    "options": [
      "1",
      "2",
      "3",
      "A signal function instead of a number"
    ],
    "correctIndex": 2,
    "explanation": "Calling the signal reads its current value. update adds 2 to 1, so the read returns 3.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Given this code:\nconst price = signal(10);\nconst total = computed(() => price() * 2);\nprice.set(12);\nconsole.log(total());\nWhat is logged?",
    "options": [
      "24",
      "20",
      "12",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "price is set to 12 before total is read. The computed signal recomputes on read and returns 24.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Given this effect:\nconst user = signal(\"Ada\");\nconst debug = signal(true);\neffect(() => {\n  console.log(user(), untracked(() => debug()));\n});\nWhich signal changes schedule the effect again?",
    "options": [
      "Only debug",
      "Both user and debug",
      "Neither signal",
      "Only user"
    ],
    "correctIndex": 3,
    "explanation": "The user signal is read normally and becomes a dependency. The debug signal is read inside untracked, so it is not tracked.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Given this stream:\nof(1, 2)\n  .pipe(switchMap(value => of(value * 10)))\n  .subscribe(console.log);\nWhat is logged?",
    "options": [
      "10 only",
      "10 then 20",
      "20 only",
      "[10, 20] as one array"
    ],
    "correctIndex": 1,
    "explanation": "switchMap subscribes to the inner observable for each source value. Both synchronous inner observables complete, so 10 and 20 are emitted.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Given this code:\nconst subject = new BehaviorSubject(1);\nsubject.next(2);\nsubject.subscribe(value => console.log(value));\nWhat is logged at subscription time?",
    "options": [
      "Nothing",
      "1",
      "2",
      "1 then 2"
    ],
    "correctIndex": 2,
    "explanation": "BehaviorSubject stores the most recent emitted value. The latest value is 2, so the new subscriber immediately receives 2.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Given this form model:\nconst form = new FormGroup({\n  name: new FormControl(\"Ada\")\n});\nconsole.log(form.get(\"name\")?.value);\nWhat is logged?",
    "options": [
      "Ada",
      "undefined",
      "null",
      "FormControl"
    ],
    "correctIndex": 0,
    "explanation": "form.get returns the named FormControl, and value reads its current value. The control was created with Ada.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Given this template inside a form:\n<input name=\"email\" [(ngModel)]=\"email\" required>\nWhat happens when name is removed?",
    "options": [
      "Binding still works because ngModel is standalone",
      "Angular creates a FormGroup automatically",
      "The input becomes a reactive control",
      "Angular throws because ngModel inside a form needs a name"
    ],
    "correctIndex": 3,
    "explanation": "NgForm registers ngModel controls by name. Removing the name inside a parent form causes a template error.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Given this pure pipe usage:\n@Pipe({ name: \"first\" })\nclass FirstPipe implements PipeTransform {\n  transform(values: string[]) { return values[0]; }\n}\nTemplate: \"{{ items | first }}\"\nAfter items.push(\"new\"), what happens?",
    "options": [
      "The text updates immediately because arrays are mutable",
      "The text stays unchanged until items is assigned a new array reference",
      "The pipe throws because it is impure",
      "Angular disables the pipe"
    ],
    "correctIndex": 1,
    "explanation": "A pure pipe checks input references. Pushing into the same array does not change the reference, so the pipe is not called again.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Given this directive:\n@Directive({\n  selector: \"[appHighlight]\",\n  host: { \"[class.highlight]\": \"true\" }\n})\nexport class HighlightDirective {}\nWhat happens to elements with appHighlight?",
    "options": [
      "They get a click listener",
      "They are removed from the DOM",
      "They receive the highlight CSS class",
      "They become form controls"
    ],
    "correctIndex": 2,
    "explanation": "The host class binding evaluates to true. Angular adds the highlight class to each host element that matches the directive selector.",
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
    "question": "Given this template:\n<ul>\n  <li *ngFor=\"let item of items; index as i\">{{ i }}: {{ item }}</li>\n</ul>\nIf items is [\"a\", \"b\"], what is rendered?",
    "options": [
      "<li>0: a</li><li>1: b</li>",
      "<li>a</li><li>b</li>",
      "<li>1: a</li><li>2: b</li>",
      "A compile error because index cannot be aliased"
    ],
    "correctIndex": 0,
    "explanation": "The index alias i receives the zero based position of each item. The template renders the index, a colon, and then the item.",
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
    "question": "Given this binding:\n<div [ngClass]=\"{ active: isActive, disabled: isDisabled }\"></div>\nIf isActive is true and isDisabled is false, which classes are applied?",
    "options": [
      "disabled only",
      "active and disabled",
      "No classes",
      "active only"
    ],
    "correctIndex": 3,
    "explanation": "NgClass applies keys whose values are truthy. Only active is true in the supplied object.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "templates"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Given this component code:\n@Component({\n  template: \"{{ name }}\"\n})\nclass DemoComponent {\n  name: string | null = null;\n}\nWhat text is rendered?",
    "options": [
      "null",
      "empty text",
      "undefined",
      "A TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Angular interpolation converts null and undefined to an empty string. No error is thrown for a null binding.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Given this template:\n@Component({ template: '<button (click)=\"save($event)\">Save</button>' })\nclass DemoComponent {\n  save(event: Event) { console.log(event.type); }\n}\nWhat is logged after a click?",
    "options": [
      "undefined",
      "Save",
      "click",
      "A MouseEvent object cannot be passed to methods"
    ],
    "correctIndex": 2,
    "explanation": "The $event variable is the DOM event object for a native click listener. Its type property is the string click.",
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
    "question": "Given this template:\n<app-profile></app-profile>\n@Component({\n  selector: \"app-profile\",\n  template: \"{{ user }}\"\n})\nclass ProfileComponent {\n  @Input({ required: true }) user = \"\";\n}\nWhat happens during template compilation?",
    "options": [
      "Angular reports that required input user is missing",
      "Angular renders empty text because user has a default",
      "Angular creates a default ProfileComponent with no inputs",
      "The template compiles but throws at runtime"
    ],
    "correctIndex": 0,
    "explanation": "Required inputs must be bound in every template that uses the component. The app-profile element omits user, so Angular reports the missing input.",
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
    "question": "Given this component:\nclass DemoComponent implements OnInit, OnDestroy {\n  ngOnInit() { console.log(\"init\"); }\n  ngOnDestroy() { console.log(\"destroy\"); }\n}\nWhich logs occur when the component is created and later removed?",
    "options": [
      "destroy only",
      "init on every change detection and destroy once",
      "No logs without Zone.js",
      "init once after inputs are set, then destroy when removed"
    ],
    "correctIndex": 3,
    "explanation": "ngOnInit runs once after Angular initializes the component inputs. ngOnDestroy runs when Angular removes the component.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "components"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Given this service:\n@Injectable({ providedIn: \"root\" })\nexport class CacheService {\n  hits = 0;\n}\nTwo standalone components inject CacheService. What do they receive?",
    "options": [
      "Two unrelated instances",
      "The same root injector instance",
      "An error because root services cannot be injected into components",
      "A new instance for each change detection cycle"
    ],
    "correctIndex": 1,
    "explanation": "providedIn root registers the service with the root injector. All consumers in the same application share that instance.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Given this NgModule:\n@NgModule({\n  imports: [CommonModule],\n  exports: [CommonModule, CardComponent],\n  declarations: [CardComponent]\n})\nexport class SharedModule {}\nWhat can a module importing SharedModule use?",
    "options": [
      "Only CardComponent, not CommonModule directives",
      "Nothing until it also imports CommonModule",
      "CardComponent and directives from CommonModule",
      "Only the provider list of SharedModule"
    ],
    "correctIndex": 2,
    "explanation": "The exports array makes both CardComponent and the imported CommonModule available to importers. Imported modules are not automatically re exported unless listed.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Given this component:\n@Component({ template: \"<p #message>Hi</p>\" })\nclass DemoComponent {\n  message = viewChild.required<ElementRef>(\"message\");\n}\nWhen can message() first be read safely?",
    "options": [
      "After the view has been initialized",
      "In the constructor",
      "Before Angular creates the component",
      "Only after the component is destroyed"
    ],
    "correctIndex": 0,
    "explanation": "View queries resolve after Angular creates the component view. A required query throws if read before the result exists.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Given this directive:\n@Directive({\n  selector: \"[appActive]\",\n  host: { \"[class.active]\": \"isActive\" }\n})\nclass ActiveDirective { isActive = true; }\nWhat class is applied to the host?",
    "options": [
      "No class because host bindings need signals",
      "active only after click",
      "disabled",
      "active"
    ],
    "correctIndex": 3,
    "explanation": "The host binding expression isActive is true. Angular therefore adds the active class to the host element.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "directives"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Given this input and template:\nclass ToggleComponent {\n  @Input({ transform: booleanAttribute }) enabled = false;\n}\n@Component({ template: \"<app-toggle enabled></app-toggle>\" })\nclass HostComponent {}\nWhat is the value of enabled in ToggleComponent?",
    "options": [
      "false",
      "true",
      "The empty string",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The booleanAttribute transform converts an empty static attribute to true. The enabled input therefore receives true.",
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
    "question": "Given this bootstrap provider:\nbootstrapApplication(AppComponent, {\n  providers: [provideZoneChangeDetection({ eventCoalescing: true })]\n});\nWhat does eventCoalescing change?",
    "options": [
      "It disables all change detection.",
      "It forces one change detection per DOM event.",
      "It groups multiple events into one change detection run.",
      "It removes the need for OnPush components."
    ],
    "correctIndex": 2,
    "explanation": "Zone.js coalescing combines several nearby events into a single Angular change detection pass. This reduces duplicate checks.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Given this child component:\n@Component({ template: '<button (click)=\"save.emit(1)\">Save</button>' })\nclass ChildComponent { @Output() save = new EventEmitter<number>(); }\nParent template: <app-child (save)=\"total += $event\"></app-child>\nIf total starts at 0 and the button is clicked, what is total?",
    "options": [
      "1",
      "0",
      "The EventEmitter object",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "The child emits the number 1 from the save output. The parent handler adds the emitted value to total.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components",
      "data-binding"
    ]
  }
];
