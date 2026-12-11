// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
    "question": "What does this template render when show is false?\n\n```\n@if (show) {\n  <p>Visible</p>\n} @else {\n  <p>Hidden</p>\n}\n```",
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
    "question": "What does this template render when items is an empty array?\n\n```\n@for (item of items; track item) {\n  <li>{{ item }}</li>\n} @empty {\n  <li>None</li>\n}\n```",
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
    "question": "What is logged after this code runs?\n\n```\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nconsole.log(doubled());\n```",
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
    "question": "Which values can this effect log after name changes to Grace?\n\n```\nconst name = signal('Ada');\neffect(() => console.log(name()));\nname.set('Grace');\n```",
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
    "question": "What does this template render in the default en US locale?\n\n```\n{{ '2026-01-02T12:00:00Z' | date : 'yyyy-MM-dd' : 'UTC' }}\n```",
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
    "question": "What does this template render in the default en US locale?\n\n```\n{{ 1234.5 | currency : 'USD' }}\n```",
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
    "question": "What must the parent provide for this component?\n\n```\n@Component({ selector: 'app-child', standalone: true, template: '<p>{{ label() }}</p>' })\nexport class ChildComponent {\n  label = input.required<string>();\n}\n```",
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
    "question": "Which parent template binding receives the emitted value?\n\n```\n@Component({ selector: 'app-child', standalone: true, template: '' })\nexport class ChildComponent {\n  saved = output<string>();\n  save() { this.saved.emit('ok'); }\n}\n```",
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
    "question": "What is rendered when isActive is true?\n\n```\n<div [class.active]='isActive'>Panel</div>\n```",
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
    "question": "What style does the paragraph have when color is red?\n\n```\n<p [style.color]='color'>Hi</p>\n```",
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
    "question": "What is the button text after one click when count starts at 0?\n\n```\n<button (click)='count = count + 1'>{{ count }}</button>\n```",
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
    "question": "What does this repeated template render for items equal to a and b?\n\n```\n@for (item of items; track $index) {\n  <span>{{ item }}</span>\n}\n```",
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
    "question": "Which classes are applied to the paragraph?\n\n```\n<p [ngClass]='{ warm: true, cool: false }'>Hi</p>\n```",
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
    "question": "What does this directive do when applied to an element?\n\n```\n@Directive({ selector: '[appHighlight]', standalone: true, host: { '[style.background]': 'background' } })\nexport class HighlightDirective {\n  background = 'yellow';\n}\n```",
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
    "question": "What does this component render?\n\n```\n@Injectable({ providedIn: 'root' })\nexport class CounterService { value = 0; }\n@Component({ selector: 'app-demo', standalone: true, template: '{{ counter.value }}' })\nexport class DemoComponent {\n  constructor(public counter: CounterService) {}\n}\n```",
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
    "question": "What is logged when this component initializes if DataService.load returns data?\n\n```\nexport class DemoComponent implements OnInit {\n  private service = inject(DataService);\n  ngOnInit() { console.log(this.service.load()); }\n}\n```",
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
    "question": "When is init logged in this component?\n\n```\nexport class DemoComponent implements OnInit {\n  ngOnInit() { console.log('init'); }\n}\n```",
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
    "question": "What is the main effect of this lifecycle method?\n\n```\nexport class DemoComponent implements OnDestroy {\n  private sub = interval(1000).subscribe(() => console.log('tick'));\n  ngOnDestroy() { this.sub.unsubscribe(); }\n}\n```",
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
    "question": "What is logged in ngAfterViewInit?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '<input #box>' })\nexport class DemoComponent {\n  box = viewChild<ElementRef<HTMLInputElement>>('box');\n  ngAfterViewInit() { console.log(this.box()?.nativeElement.tagName); }\n}\n```",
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
    "question": "What content is projected into this card component?\n\n```\n@Component({ selector: 'app-card', standalone: true, template: '<section><ng-content></ng-content></section>' })\nexport class CardComponent {}\nUsage:\n<app-card><b>Hi</b></app-card>\n```",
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
    "question": "Which host attributes are produced when loading is true?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '', host: { '[attr.aria-busy]': 'loading', class: 'panel' } })\nexport class DemoComponent {\n  loading = true;\n}\n```",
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
    "question": "Which statement is true for this component?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '<p>Hi</p>' })\nexport class DemoComponent {}\n```",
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
    "question": "What does exports provide in this module?\n\n```\n@NgModule({ declarations: [DemoComponent], imports: [CommonModule], exports: [DemoComponent] })\nexport class DemoModule {}\n```",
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
    "question": "What is logged by this pipe?\n\n```\n@Pipe({ name: 'shout', standalone: true })\nexport class ShoutPipe implements PipeTransform {\n  transform(value: string) { return value.toUpperCase(); }\n}\nconsole.log(new ShoutPipe().transform('hi'));\n```",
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
    "question": "What does the async pipe render once value$ emits Ready?\n\n```\nvalue$ = of('Ready');\nTemplate:\n{{ value$ | async }}\n```",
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
    "question": "What does this template render for an untouched required email control?\n\n```\nform = new FormGroup({ email: new FormControl('', [Validators.required]) });\nTemplate:\n{{ form.get('email')?.valid }}\n```",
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
    "question": "What is shown in the paragraph after the user types a@b.com?\n\n```\n<input name='email' [(ngModel)]='email' required>\n<p>{{ email }}</p>\n```",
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
    "question": "Which class is applied when the current URL is /orders?\n\n```\n<a routerLink='/orders' routerLinkActive='active'>Orders</a>\n```",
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
    "question": "What happens when isLoggedIn returns false?\n\n```\nexport const canOpen: CanActivateFn = () => inject(AuthService).isLoggedIn();\n```",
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
    "question": "When is AdminComponent code loaded from this route?\n\n```\n{ path: 'admin', loadComponent: () => import('./admin.component').then(m => m.AdminComponent) }\n```",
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
    "question": "What is logged if the API returns a three item array?\n\n```\nthis.http.get<string[]>('/api/items').subscribe(items => console.log(items.length));\n```",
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
    "question": "What does this functional interceptor pass to the next handler?\n\n```\nexport const interceptor: HttpInterceptorFn = (req, next) => {\n  return next(req.clone({ setHeaders: { 'X-Test': '1' } }));\n};\n```",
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
    "question": "What can be observed when update runs from plain setTimeout without markForCheck?\n\n```\n@Component({ standalone: true, template: '{{ value }}', changeDetection: ChangeDetectionStrategy.OnPush })\nexport class DemoComponent {\n  value = 'A';\n  update() { this.value = 'B'; }\n}\n```",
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
    "question": "What is the effect of this zone usage?\n\n```\nthis.ngZone.runOutsideAngular(() => {\n  interval(1000).subscribe(() => console.log('tick'));\n});\n```",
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
    "question": "What is logged by this Subject example?\n\n```\nconst s = new Subject<number>();\ns.subscribe(v => console.log('A', v));\ns.next(1);\ns.subscribe(v => console.log('B', v));\ns.next(2);\n```",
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
    "question": "What is logged by this BehaviorSubject example?\n\n```\nconst s = new BehaviorSubject(0);\ns.next(1);\ns.subscribe(v => console.log(v));\n```",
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
    "question": "What do the decorators declare in this component?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '' })\nexport class DemoComponent {\n  @Input() label = '';\n  @Output() changed = new EventEmitter<string>();\n}\n```",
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
    "question": "What happens when the host element is clicked?\n\n```\n@Directive({ selector: '[appClick]', standalone: true })\nexport class ClickDirective {\n  @HostListener('click') onClick() { console.log('clicked'); }\n}\n```",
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
    "question": "What can a module that imports SharedModule do?\n\n```\n@NgModule({ declarations: [SharedComponent], exports: [SharedComponent] })\nexport class SharedModule {}\n```",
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
    "question": "What does this bootstrap call do?\n\n```\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });\n```",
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
    "question": "How many transform calls happen for repeated change detection with the same input?\n\n```\n@Pipe({ name: 'tmp', pure: true })\nexport class TmpPipe implements PipeTransform {\n  transform(value: string) { console.log(value); return value; }\n}\nTemplate:\n{{ 'a' | tmp }}\n```",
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
    "question": "Which element does this directive selector match?\n\n```\n@Directive({ selector: 'button[appSave]', standalone: true })\nexport class SaveDirective {}\n```",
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
    "question": "What does the alias u refer to when user is truthy?\n\n```\n<div *ngIf='user as u'>{{ u.name }}</div>\n```",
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
    "question": "What is logged after this signal update?\n\n```\nconst n = signal(1);\nn.update(v => v + 2);\nconsole.log(n());\n```",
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
    "question": "What is logged after the set call?\n\n```\nconst a = signal(1);\nconst b = signal(10);\nconst sum = computed(() => a() + b());\na.set(2);\nconsole.log(sum());\n```",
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
    "question": "When does the cleanup callback run in this effect?\n\n```\neffect(onCleanup => {\n  const id = setInterval(() => {}, 1000);\n  onCleanup(() => clearInterval(id));\n});\n```",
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
    "question": "Why is detectChanges needed in this test?\n\n```\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.detectChanges();\n```",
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
    "question": "What does this provider enable in a browser app?\n\n```\nbootstrapApplication(AppComponent, { providers: [provideClientHydration()] });\n```",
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
    "question": "What is logged after these two signal mutations?\n\n```\nconst items = signal<string[]>([]);\nitems.update(v => [...v, 'A']);\nitems.mutate(v => v.push('B'));\nconsole.log(items().join(','));\n```",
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
    "question": "What renders in the paragraph after Angular creates this component?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent {\n  count = signal(1);\n  constructor() { this.count.update(v => v + 2); this.count.update(v => v + 2); }\n}\n```",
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
    "question": "What is logged?\n\n```\nimport { computed, signal } from \"@angular/core\";\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\nconsole.log(doubled());\ncount.set(4);\nconsole.log(doubled());\n```",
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
    "question": "What happens when update() is called after the effect has run once?\n\n```\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  value = signal(0);\n  constructor() { effect((onCleanup) => { this.value(); const id = setInterval(() => console.log(\"tick\"), 1000); onCleanup(() => clearInterval(id)); }); }\n  update() { this.value.set(this.value() + 1); }\n}\n```",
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
    "question": "What does the host component render?\n\n```\nimport { Component } from \"@angular/core\";\n@Component({ selector: \"app-card\", standalone: true, template: \"<section><ng-content></ng-content></section>\" })\nexport class CardComponent {}\n@Component({ selector: \"app-host\", standalone: true, imports: [CardComponent], template: \"<app-card><b>Hi</b></app-card>\" })\nexport class HostComponent {}\n```",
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
    "question": "What is logged in ngAfterViewInit?\n\n```\nimport { AfterViewInit, Component, ElementRef, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #name value='Ada'>\" })\nexport class DemoComponent implements AfterViewInit {\n  @ViewChild('name') name?: ElementRef<HTMLInputElement>;\n  ngAfterViewInit() { console.log(this.name?.nativeElement.value); }\n}\n```",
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
    "question": "Which class is applied to the component host element?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"[class.active]\": \"isActive()\" }, template: \"\" })\nexport class DemoComponent { isActive = signal(true); }\n```",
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
    "question": "What renders in the paragraph?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (user(); as u) { <p>{{ u }}</p> } @else { <p>None</p> }\" })\nexport class DemoComponent { user = signal(\"\"); }\n```",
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
    "question": "What does the template render?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@for (item of items(); track item.id) { <span>{{ item.name }}</span> }\" })\nexport class DemoComponent {\n  items = signal([{ id: 1, name: \"A\" }, { id: 2, name: \"B\" }]);\n}\n```",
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
    "question": "What is logged?\n\n```\nimport { FormControl, FormGroup } from \"@angular/forms\";\nconst form = new FormGroup({ name: new FormControl(\"Ada\") });\nconsole.log(form.value);\nform.controls.name.setValue(\"Grace\");\nconsole.log(form.getRawValue());\n```",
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
    "question": "After the user types milk into the input, what is the value of query?\n\n```\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ standalone: true, imports: [FormsModule], template: \"<input name='q' [(ngModel)]='query'>\" })\nexport class DemoComponent { query = \"tea\"; }\n```",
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
    "question": "What is logged?\n\n```\nimport { FormControl, Validators } from \"@angular/forms\";\nconst c = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\nconsole.log(c.errors);\n```",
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
    "question": "What is logged?\n\n```\nimport { Observable } from \"rxjs\";\nconst obs$ = new Observable<number>(sub => { console.log(\"run\"); sub.next(1); sub.complete(); });\nobs$.subscribe(v => console.log(v));\nobs$.subscribe(v => console.log(v));\n```",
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
    "question": "What is logged?\n\n```\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nsubject.subscribe(v => console.log(\"A\", v));\nsubject.next(1);\nsubject.subscribe(v => console.log(\"B\", v));\nsubject.next(2);\n```",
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
    "question": "What is logged?\n\n```\nimport { BehaviorSubject } from \"rxjs\";\nconst subject = new BehaviorSubject<number>(0);\nsubject.subscribe(v => console.log(v));\nsubject.next(2);\n```",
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
    "question": "What is logged?\n\n```\nimport { ReplaySubject } from \"rxjs\";\nconst subject = new ReplaySubject<number>(1);\nsubject.next(1);\nsubject.next(2);\nsubject.subscribe(v => console.log(v));\n```",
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
    "question": "What is logged?\n\n```\nimport { of } from \"rxjs\";\nimport { filter, map } from \"rxjs/operators\";\nof(1, 2, 3, 4).pipe(filter(n => n % 2 === 0), map(n => n * 10)).subscribe(v => console.log(v));\n```",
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
    "question": "What happens after the component is destroyed?\n\n```\nimport { Component, DestroyRef, inject } from \"@angular/core\";\nimport { takeUntilDestroyed } from \"@angular/core/rxjs-interop\";\nimport { interval } from \"rxjs\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  private destroyRef = inject(DestroyRef);\n  constructor() { interval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => console.log(\"tick\")); }\n}\n```",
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
    "question": "Which injector supplies LoggerService to DemoComponent?\n\n```\nimport { Component, Injectable } from \"@angular/core\";\n@Injectable({ providedIn: \"root\" })\nexport class LoggerService {}\n@Component({ standalone: true, providers: [LoggerService], template: \"\" })\nexport class DemoComponent { constructor(readonly logger: LoggerService) {} }\n```",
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
    "question": "What renders in the paragraph?\n\n```\nimport { Component } from \"@angular/core\";\nimport { NgIf } from \"@angular/common\";\n@Component({ standalone: true, imports: [NgIf], template: \"<p *ngIf='true'>OK</p>\" })\nexport class DemoComponent {}\n```",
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
    "question": "What does the child render when its parent uses <app-child label=\"Hello\"></app-child>?\n\n```\nimport { Component, input } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<p>{{ label() }}</p>\" })\nexport class ChildComponent { label = input(\"default\"); }\n```",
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
    "question": "What payload is emitted when the button is clicked?\n\n```\nimport { Component, output } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<button (click)='save.emit(1)'>Save</button>\" })\nexport class ChildComponent { save = output<number>(); }\n```",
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
    "question": "If the parent binds [(value)]=\"name\" and the child calls this.value.set(\"Ada\"), what does name become?\n\n```\nimport { Component, model } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ selector: \"app-child\", standalone: true, imports: [FormsModule], template: \"<input [(ngModel)]='value'>\" })\nexport class ChildComponent { value = model(\"\"); }\n```",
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
    "question": "What is logged in ngAfterViewInit?\n\n```\nimport { AfterViewInit, Component, ElementRef, signal, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (show()) { <p #p>Hi</p> }\" })\nexport class DemoComponent implements AfterViewInit {\n  show = signal(true);\n  @ViewChild('p') p?: ElementRef<HTMLElement>;\n  ngAfterViewInit() { console.log(this.p?.nativeElement.textContent); }\n}\n```",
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
    "question": "What does the paragraph contain after the timer and a change detection pass?\n\n```\nimport { ChangeDetectionStrategy, ChangeDetectorRef, Component } from \"@angular/core\";\n@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: \"<p>{{ value }}</p>\" })\nexport class DemoComponent {\n  value = \"A\";\n  constructor(cd: ChangeDetectorRef) { setTimeout(() => { this.value = \"B\"; cd.markForCheck(); }, 0); }\n}\n```",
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
    "question": "What renders without Zone.js?\n\n```\nimport { bootstrapApplication, Component, provideExperimentalZonelessChangeDetection, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class AppComponent { count = signal(0); constructor() { this.count.set(7); } }\nbootstrapApplication(AppComponent, { providers: [provideExperimentalZonelessChangeDetection()] });\n```",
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
    "question": "When is the GET request sent?\n\n```\nimport { HttpClient } from \"@angular/common/http\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  constructor(private http: HttpClient) { this.http.get<unknown[]>(\"/api/users\").subscribe(users => console.log(users.length)); }\n}\n```",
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
    "question": "What does the next handler receive?\n\n```\nimport { HttpInterceptorFn } from \"@angular/common/http\";\nexport const authInterceptor: HttpInterceptorFn = (req, next) => next(req.clone({ setHeaders: { Authorization: \"Bearer t\" } }));\n```",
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
    "question": "What happens when this guard returns false?\n\n```\nimport { CanDeactivateFn } from \"@angular/router\";\nexport const canLeave: CanDeactivateFn<{ canLeave(): boolean }> = (component) => component.canLeave();\n```",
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
    "question": "When is ./admin.component fetched?\n\n```\nexport const routes = [{ path: \"admin\", loadComponent: () => import(\"./admin.component\").then(m => m.AdminComponent) }];\n```",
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
    "question": "Given title = \"Hi\", what renders for <p>{{ title | exclaim }}</p>?\n\n```\nimport { Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"exclaim\", standalone: true })\nexport class ExclaimPipe implements PipeTransform { transform(value: string) { return value + \"!\"; } }\n```",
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
    "question": "If push() runs during a click with no array reassignment, does the pure pipe transform run again from change detection?\n\n```\nimport { Component, Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"join\", standalone: true })\nexport class JoinPipe implements PipeTransform { transform(value: string[]) { console.log(\"run\"); return value.join(\",\"); } }\n@Component({ standalone: true, imports: [JoinPipe], template: \"{{ items | join }}\" })\nexport class DemoComponent { items = [\"A\"]; push() { this.items.push(\"B\"); } }\n```",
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
    "question": "What inline style does the paragraph receive?\n\n```\nimport { Directive } from \"@angular/core\";\n@Directive({ selector: \"[highlight]\", standalone: true, host: { \"[style.background]\": \"color\" } })\nexport class HighlightDirective { color = \"yellow\"; }\ntemplate: \"<p highlight>Hi</p>\"\n```",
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
    "question": "What does the template render?\n\n```\nimport { Directive, TemplateRef, ViewContainerRef } from \"@angular/core\";\n@Directive({ selector: \"[appIf]\", standalone: true })\nexport class AppIfDirective {\n  constructor(vc: ViewContainerRef, tpl: TemplateRef<unknown>) { vc.createEmbeddedView(tpl); }\n}\ntemplate: \"<p *appIf>Shown</p>\"\n```",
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
    "question": "What renders after two clicks on the component host element?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"(click)\": \"count.set(count() + 1)\" }, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(0); }\n```",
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
    "question": "What is logged?\n\n```\nimport { computed, signal } from \"@angular/core\";\nconst a = signal(1);\nconst b = signal(2);\nconst sum = computed(() => a() + b());\na.set(5);\nconsole.log(sum());\n```",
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
    "question": "Assuming effects have flushed initially, what is logged after update() and another flush?\n\n```\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  a = signal(1);\n  b = signal(10);\n  constructor() { effect(() => console.log(this.a() + this.b())); }\n  update() { this.b.set(2); }\n}\n```",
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
    "question": "What is logged?\n\n```\nimport { signal } from \"@angular/core\";\nconst items = signal([\"A\"]);\nitems.update(list => [...list, \"B\"]);\nconsole.log(items().length, items().join(\"\"));\n```",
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
    "question": "What is logged?\n\n```\nimport { toSignal } from \"@angular/core/rxjs-interop\";\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nconst value = toSignal(subject, { initialValue: 0 });\nconsole.log(value()); subject.next(3); console.log(value());\n```",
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
    "question": "What is logged?\n\n```\nimport { of } from \"rxjs\";\nimport { switchMap } from \"rxjs/operators\";\nof(1, 2).pipe(switchMap(n => of(n * 10))).subscribe(v => console.log(v));\n```",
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
    "question": "What is logged?\n\n```\nimport { of } from \"rxjs\";\nimport { concatMap } from \"rxjs/operators\";\nof(1, 2).pipe(concatMap(n => of(n, n + 1))).subscribe(v => console.log(v));\n```",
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
    "question": "What is logged?\n\n```\nimport { of } from \"rxjs\";\nimport { shareReplay } from \"rxjs/operators\";\nconst src$ = of(1).pipe(shareReplay(1));\nsrc$.subscribe(v => console.log(\"A\", v));\nsrc$.subscribe(v => console.log(\"B\", v));\n```",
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
    "question": "What is logged after five seconds?\n\n```\nimport { interval } from \"rxjs\";\nconst sub = interval(1000).subscribe(v => console.log(v));\nsub.unsubscribe();\n```",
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
    "question": "What is logged?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"\");\nconsole.log(c.valid, c.invalid);\n```",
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
    "question": "What is logged?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nconsole.log(c.pristine);\nc.markAsDirty();\nconsole.log(c.dirty);\n```",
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
    "question": "What is logged?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nc.markAsTouched();\nconsole.log(c.touched, c.untouched);\n```",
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
    "question": "What is logged?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\", { nonNullable: true });\nc.reset(\"B\");\nconsole.log(c.value);\n```",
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
    "question": "What is logged?\n\n```\nimport { FormArray, FormControl } from \"@angular/forms\";\nconst fa = new FormArray([new FormControl(\"A\", { nonNullable: true })]);\nfa.push(new FormControl(\"B\", { nonNullable: true }));\nconsole.log(fa.length, fa.getRawValue().join(\"\"));\n```",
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
    "question": "What is logged after clicking Go?\n\n```\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #box value='Hi'> <button (click)='log(box.value)'>Go</button>\" })\nexport class DemoComponent { log(value: string) { console.log(value); } }\n```",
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
    "question": "What does the paragraph render?\n\n```\nimport { NgClass } from \"@angular/common\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, imports: [NgClass], template: \"<p [ngClass]='{ active: isActive }'>Hi</p>\" })\nexport class DemoComponent { isActive = true; }\n```",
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
    "question": "What is logged after detectChanges?\n\n```\nimport { Component, signal } from \"@angular/core\";\nimport { TestBed } from \"@angular/core/testing\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(1); }\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.componentInstance.count.set(2);\nfixture.detectChanges();\nconsole.log(fixture.nativeElement.textContent.trim());\n```",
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
    "question": "Which providedIn values can @Injectable use besides \"root\", and what does each scope to?",
    "options": [
      "\"platform\" is invalid; only \"root\" exists",
      "\"platform\" scopes the service to the platform injector, and \"any\" to one instance per application",
      "\"any\" creates a new instance for every injection",
      "\"platform\" scopes the service to each lazy-loaded module"
    ],
    "correctIndex": 1,
    "explanation": "Besides \"root\" (the application environment injector), Angular supports \"platform\" for the platform-level injector shared across applications on the page, and \"any\" which creates one instance per application instance, useful for platform-scoped services that must not be duplicated. \"root\" services are also tree-shakable when unused.",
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
    "question": "Given this reactive form setup:\n\n```\nconst control = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\ncontrol.setValue(\"ab\");\n```\n\nWhat is control.status and control.errors?.[\"minlength\"]?.requiredLength?",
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
    "question": "Given this validator and control:\n\n```\nfunction noSpaces(control: AbstractControl) {\n  return String(control.value).includes(\" \") ? { spaces: true } : null;\n}\nconst c = new FormControl(\"two words\", [noSpaces]);\n```\n\nWhat does c.errors contain?",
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
    "question": "Given this route config and navigation:\n\n```\nconst routes: Routes = [\n  { path: \"\", pathMatch: \"full\", component: HomeComponent },\n  { path: \"docs\", component: DocsComponent }\n];\nrouter.navigateByUrl(\"/docs\");\n```\n\nWhich component is activated by RouterOutlet?",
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
    "question": "Given this config:\n\n```\nconst routes: Routes = [\n  { path: \"old\", redirectTo: \"new\", pathMatch: \"full\" },\n  { path: \"new\", component: NewComponent }\n];\nrouter.navigateByUrl(\"/old\");\n```\n\nWhat URL and component result?",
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
    "question": "Given this guard and route:\n\n```\nconst authGuard: CanActivateFn = () => inject(Router).parseUrl(\"/login\");\nconst routes: Routes = [{ path: \"admin\", component: AdminComponent, canActivate: [authGuard] }];\nrouter.navigateByUrl(\"/admin\");\n```\n\nWhat happens?",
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
    "question": "Given this config:\n\n```\nconst canLoadAdmin: CanMatchFn = () => false;\nconst routes: Routes = [\n  { path: \"admin\", component: AdminComponent, canMatch: [canLoadAdmin] },\n  { path: \"admin\", component: BackupComponent }\n];\nrouter.navigateByUrl(\"/admin\");\n```\n\nWhich component is activated?",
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
    "question": "Given this route:\n\n```\nconst routes: Routes = [\n  { path: \"settings\", loadComponent: () => import(\"./settings/settings.component\").then(m => m.SettingsComponent) }\n];\n```\n\nWhen is the SettingsComponent chunk requested?",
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
    "question": "Given this route:\n\n```\nconst routes: Routes = [\n  { path: \"admin\", loadChildren: () => import(\"./admin/admin.routes\").then(m => m.ADMIN_ROUTES) }\n];\n```\n\nWhat must ADMIN_ROUTES contain?",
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
    "question": "Given this interceptor and setup:\n\n```\nconst logInterceptor: HttpInterceptorFn = (req, next) => {\n  console.log(\"before\");\n  return next(req).pipe(tap(() => console.log(\"after\")));\n};\nbootstrapApplication(AppComponent, { providers: [provideHttpClient(withInterceptors([logInterceptor]))] });\n```\n\nWhat is the log order for a successful GET?",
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
    "question": "Given this interceptor:\n\n```\nconst authInterceptor: HttpInterceptorFn = (req, next) => {\n  const copy = req.clone({ setHeaders: { Authorization: \"Bearer token\" } });\n  return next(copy);\n};\n```\n\nWhat does the server receive?",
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
    "question": "Given this code:\n\n```\nhttp.get<{ name: string }>(\"/api/user\").subscribe(user => console.log(user.name));\n```\n\nWhat does HttpClient assume and emit by default?",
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
    "question": "Given this code:\n\n```\nlet params = new HttpParams().set(\"page\", \"1\");\nparams = params.set(\"page\", \"2\");\nhttp.get(\"/api/items\", { params }).subscribe();\n```\n\nWhich query string is sent?",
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
    "question": "A CLI generated main.ts contains:\n\n```\nimport { bootstrapApplication } from \"@angular/platform-browser\";\n\nbootstrapApplication(AppComponent)\n  .catch(err => console.error(err));\n```\n\nWhat does this code do?",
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
    "question": "Given this TestBed setup for a standalone component:\n\n```\nawait TestBed.configureTestingModule({\n  imports: [CounterComponent]\n}).compileComponents();\nconst fixture = TestBed.createComponent(CounterComponent);\n```\n\nWhy is CounterComponent in imports?",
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
    "question": "Given this spec code:\n\n```\nservice.load().subscribe(value => results.push(value));\nconst req = httpMock.expectOne(\"/api/items\");\nreq.flush([1, 2]);\n```\n\nWhat is in results after flush?",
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
    "question": "Given this state helper:\n\n```\nconst count = signal(0);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nWhat does doubled() return?\n```",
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
    "question": "Given this component state code:\n\n```\nconst todos = signal([{ id: 1, done: false }]);\ntodos.update(items => items.map(item => item.id === 1 ? { ...item, done: true } : item));\nWhat is todos()[0].done?\n```",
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
    "question": "Given this NgRx reducer:\n\n```\nconst initial = { count: 0 };\nconst reducer = createReducer(\n  initial,\n  on(increment, state => ({ count: state.count + 1 }))\n);\nWhat does reducer({ count: 5 }, increment()) return?\n```",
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
    "question": "Given this selector:\n\n```\nexport const selectTotal = createSelector(\n  selectItems,\n  items => items.reduce((sum, item) => sum + item.price, 0)\n);\n```\n\nWhen does the projection rerun?",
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
    "question": "Given this animation and binding:\n\n```\nconst fade = trigger(\"fade\", [\n  transition(\":enter\", [style({ opacity: 0 }), animate(300, style({ opacity: 1 }))])\n]);\n@Component({ animations: [fade], template: \"<div [@fade]></div>\" })\nclass CardComponent {}\n```\n\nWhen does the animation run?",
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
    "question": "Given this template binding:\n\n```\n<div [@slide]=\"state\"></div>\n<button (click)=\"state = state === 1 ? 2 : 1\">Toggle</button>\n```\n\nWhat is required for this binding to work?",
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
    "question": "Given this component code:\n\n```\n@Component({\n  template: \"@if (browser) { <span>client</span> } @else { <span>server</span> }\"\n})\nexport class DemoComponent {\n  readonly browser = isPlatformBrowser(inject(PLATFORM_ID));\n}\n```\n\nWhat does the server render?",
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
    "question": "Given this callback in a component:\n\n```\nconstructor() {\n  afterNextRender(() => console.log(\"rendered\"));\n}\n```\n\nWhat happens during server-side rendering?",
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
    "question": "Given this component template:\n\n```\n@Component({\n  template: \"@for (name of names; track name) { <p>{{ name }}</p> }\"\n})\nclass NamesComponent { names = [\"Ada\", \"Lin\"]; }\n```\n\nWhat is rendered?",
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
    "question": "Given this template:\n\n```\n@if (score >= 90) {\n  <span>A</span>\n} @else if (score >= 80) {\n  <span>B</span>\n} @else {\n  <span>C</span>\n}\n```\n\nWhat renders when score is 85?",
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
    "question": "Given this component:\n\n```\n@Component({\n  selector: \"app-demo\",\n  template: \"{{ count() }}\"\n})\nexport class DemoComponent { readonly count = signal(2); }\n```\n\nWhich Angular DevTools view can inspect the component input, signal value, and source?",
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
    "question": "In the browser console with Angular DevTools installed:\n\n```\nconst el = document.querySelector(\"app-demo\");\nconst instance = ng.getComponent(el);\n```\n\nWhat does instance represent?",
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
    "question": "Given this bootstrap call:\n\n```\nbootstrapApplication(AppComponent, {\n  providers: [provideRouter(routes)]\n});\n```\n\nWhat is required for AppComponent by default in Angular 19 and later?",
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
    "question": "Given this code:\n\n```\nconst count = signal(1);\ncount.update(value => value + 2);\nconsole.log(count());\n```\n\nWhat is logged?",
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
    "question": "Given this code:\n\n```\nconst price = signal(10);\nconst total = computed(() => price() * 2);\nprice.set(12);\nconsole.log(total());\n```\n\nWhat is logged?",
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
    "question": "Given this effect:\n\n```\nconst user = signal(\"Ada\");\nconst debug = signal(true);\neffect(() => {\n  console.log(user(), untracked(() => debug()));\n});\n```\n\nWhich signal changes schedule the effect again?",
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
    "question": "Given this stream:\n\n```\nof(1, 2)\n  .pipe(switchMap(value => of(value * 10)))\n  .subscribe(console.log);\n```\n\nWhat is logged?",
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
    "question": "Given this code:\n\n```\nconst subject = new BehaviorSubject(1);\nsubject.next(2);\nsubject.subscribe(value => console.log(value));\n```\n\nWhat is logged at subscription time?",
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
    "question": "Given this form model:\n\n```\nconst form = new FormGroup({\n  name: new FormControl(\"Ada\")\n});\nconsole.log(form.get(\"name\")?.value);\n```\n\nWhat is logged?",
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
    "question": "Given this template inside a form:\n\n```\n<input name=\"email\" [(ngModel)]=\"email\" required>\n```\n\nWhat happens when name is removed?",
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
    "question": "Given this pure pipe usage:\n\n```\n@Pipe({ name: \"first\" })\nclass FirstPipe implements PipeTransform {\n  transform(values: string[]) { return values[0]; }\n}\nTemplate: \"{{ items | first }}\"\nAfter items.push(\"new\"), what happens?\n```",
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
    "question": "Given this directive:\n\n```\n@Directive({\n  selector: \"[appHighlight]\",\n  host: { \"[class.highlight]\": \"true\" }\n})\nexport class HighlightDirective {}\n```\n\nWhat happens to elements with appHighlight?",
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
    "question": "Given this template:\n\n```\n<ul>\n  <li *ngFor=\"let item of items; index as i\">{{ i }}: {{ item }}</li>\n</ul>\n```\n\nIf items is [\"a\", \"b\"], what is rendered?",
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
    "question": "Given this binding:\n\n```\n<div [ngClass]=\"{ active: isActive, disabled: isDisabled }\"></div>\n```\n\nIf isActive is true and isDisabled is false, which classes are applied?",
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
    "question": "Given this component code:\n\n```\n@Component({\n  template: \"{{ name }}\"\n})\nclass DemoComponent {\n  name: string | null = null;\n}\n```\n\nWhat text is rendered?",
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
    "question": "Given this template:\n\n```\n@Component({ template: '<button (click)=\"save($event)\">Save</button>' })\nclass DemoComponent {\n  save(event: Event) { console.log(event.type); }\n}\n```\n\nWhat is logged after a click?",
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
    "question": "Given this template:\n\n```\n<app-profile></app-profile>\n@Component({\n  selector: \"app-profile\",\n  template: \"{{ user }}\"\n})\nclass ProfileComponent {\n  @Input({ required: true }) user = \"\";\n}\n```\n\nWhat happens during template compilation?",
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
    "question": "Given this component:\n\n```\nclass DemoComponent implements OnInit, OnDestroy {\n  ngOnInit() { console.log(\"init\"); }\n  ngOnDestroy() { console.log(\"destroy\"); }\n}\n```\n\nWhich logs occur when the component is created and later removed?",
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
    "question": "Given this service:\n\n```\n@Injectable({ providedIn: \"root\" })\nexport class CacheService {\n  hits = 0;\n}\n```\n\nTwo standalone components inject CacheService. What do they receive?",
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
    "question": "Given this NgModule:\n\n```\n@NgModule({\n  imports: [CommonModule],\n  exports: [CommonModule, CardComponent],\n  declarations: [CardComponent]\n})\nexport class SharedModule {}\n```\n\nWhat can a module importing SharedModule use?",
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
    "question": "Given this component:\n\n```\n@Component({ template: \"<p #message>Hi</p>\" })\nclass DemoComponent {\n  message = viewChild.required<ElementRef>(\"message\");\n}\nWhen can message() first be read safely?\n```",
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
    "question": "Given this directive:\n\n```\n@Directive({\n  selector: \"[appActive]\",\n  host: { \"[class.active]\": \"isActive\" }\n})\nclass ActiveDirective { isActive = true; }\n```\n\nWhat class is applied to the host?",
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
    "question": "Given this input and template:\n\n```\nclass ToggleComponent {\n  @Input({ transform: booleanAttribute }) enabled = false;\n}\n@Component({ template: \"<app-toggle enabled></app-toggle>\" })\nclass HostComponent {}\n```\n\nWhat is the value of enabled in ToggleComponent?",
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
    "question": "Given this bootstrap provider:\n\n```\nbootstrapApplication(AppComponent, {\n  providers: [provideZoneChangeDetection({ eventCoalescing: true })]\n});\n```\n\nWhat does eventCoalescing change?",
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
    "question": "Given this child component:\n\n```\n@Component({ template: '<button (click)=\"save.emit(1)\">Save</button>' })\nclass ChildComponent { @Output() save = new EventEmitter<number>(); }\nParent template: <app-child (save)=\"total += $event\"></app-child>\n```\n\nIf total starts at 0 and the button is clicked, what is total?",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "What does ViewEncapsulation.ShadowDom do for a component's styles?",
    "options": [
      "It disables all component styles until they are added to index.html",
      "It copies the component styles into a shared global stylesheet",
      "It scopes styles inside the component's shadow DOM tree, so they do not leak out to other components",
      "It makes the component's styles apply to every element in the document"
    ],
    "correctIndex": 2,
    "explanation": "ShadowDom encapsulation attaches styles to the component's shadow boundary. Unlike the emulated default, matching selectors outside that shadow tree are not affected, and global styles do not simply flow in.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "What is a template reference variable such as #box in a template?",
    "options": [
      "A component property automatically created from the element's text",
      "A named handle to an element or directive instance usable elsewhere in the same template",
      "A CSS class that Angular applies to the element",
      "A route parameter available to every child component"
    ],
    "correctIndex": 1,
    "explanation": "A template reference variable is declared with #name and can be passed to event handlers or property bindings in that template. Its value is the element itself unless a directive exports a different value with exportAs.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "When should attribute binding such as [attr.aria-label] be used instead of property binding?",
    "options": [
      "Whenever a value comes from a component property",
      "When setting an HTML attribute that has no corresponding DOM property, or when the attribute value must be a string",
      "Only inside forms managed by NgModel",
      "Only for attributes on the component host element"
    ],
    "correctIndex": 1,
    "explanation": "Property binding sets a DOM property; attribute binding sets the literal HTML attribute. Attributes without a matching property, or aria/data attributes that must be rendered as strings, need [attr.name].",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "What does the unit suffix in a style binding such as [style.width.px] do?",
    "options": [
      "It converts the value from pixels to a percentage",
      "It repeats the style for each pixel of width",
      "It binds the width property instead of the CSS style",
      "It appends the unit px to a numeric value before applying it to the style"
    ],
    "correctIndex": 3,
    "explanation": "The .unit suffix in [style.prop.unit] makes Angular append that unit when the bound value is numeric. Without it, a number has no unit and the browser may ignore the declaration.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "What does the two-way binding [(value)] desugar to?",
    "options": [
      "A property binding [value] plus an event binding for the matching (valueChange) output",
      "An ngModel directive plus a form control named value",
      "A structural directive that shows or hides the element",
      "Two property bindings, one for reading and one for writing"
    ],
    "correctIndex": 0,
    "explanation": "Banana-in-a-box syntax combines [value] property binding with (valueChange) event binding. Custom two-way bindings therefore require an input and a corresponding output named <input>Change.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "inputs-outputs"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "For ngTemplateOutlet, what does the optional context object provide?",
    "options": [
      "The route parameters for the outlet's component",
      "A new dependency-injection scope for the template",
      "Values exposed to the template through let- variables declared in the ng-template",
      "The DOM element the template is inserted before"
    ],
    "correctIndex": 2,
    "explanation": "ngTemplateOutlet instantiates the referenced template and passes a context object. The template declares a let- variable for each context entry it wants to receive.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "What happens to the content of an ng-template that is never instantiated?",
    "options": [
      "It is rendered as a visible comment in the page",
      "Angular throws an error because the template is unused",
      "It is parsed but not rendered into the DOM",
      "It replaces the element that declares the template"
    ],
    "correctIndex": 2,
    "explanation": "ng-template defines a reusable template fragment only. Nothing appears in the DOM until a structural directive or ngTemplateOutlet creates an embedded view from it.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "In microsyntax such as *ngFor with let i = index, what does that declaration bind?",
    "options": [
      "A component field named i that persists between renders",
      "A pipe named index applied to items",
      "A local template variable i bound to the index context value of the embedded view",
      "A route index used by the router"
    ],
    "correctIndex": 2,
    "explanation": "Structural-directive microsyntax expands let-x = y into a local variable bound to the y entry of the embedded view context. Other context values such as first, last, even and odd can be bound the same way.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "What must a custom structural directive class inject to create embedded views from its template?",
    "options": [
      "HttpClient and Router so it can fetch the view",
      "ChangeDetectorRef and NgZone only",
      "TemplateRef for the host template and ViewContainerRef for the insertion point",
      "ElementRef and Renderer2 only"
    ],
    "correctIndex": 2,
    "explanation": "A structural directive receives the template via TemplateRef and the container via ViewContainerRef. It then calls createEmbeddedView on the container to render copies of the template.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "What does the legacy trackBy function in *ngFor do, as a track expression does in @for?",
    "options": [
      "It sorts the items before rendering them",
      "It gives Angular a stable identity for each item so existing DOM and view state can be reused",
      "It limits how many items are rendered at once",
      "It removes duplicate items from the collection"
    ],
    "correctIndex": 1,
    "explanation": "trackBy (and @for's track) identifies items across updates by a key rather than by position. Reordering then moves existing views instead of recreating them, preserving focus and internal state.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "control-flow"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What does [ngStyle] accept and apply to its host element?",
    "options": [
      "A comma-separated list of class names",
      "A URL to an external stylesheet",
      "An object (or null) mapping CSS properties to values, updating styles as the object changes",
      "Only the single style property named color"
    ],
    "correctIndex": 2,
    "explanation": "NgStyle applies each key/value pair as an inline style and updates the element when the bound object changes. Keys may include a unit suffix such as width.px, and null clears previously set styles.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "data-binding"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "What are colon-separated arguments in a pipe expression such as value | slice:1:3?",
    "options": [
      "Additional arguments passed to the pipe's transform method after the input value",
      "Named options matched against the pipe name",
      "Route parameters consumed by the pipe",
      "CSS pseudo-classes applied to the output"
    ],
    "correctIndex": 0,
    "explanation": "Arguments after the pipe name are separated by colons and forwarded, in order, after the piped value to transform(value, ...args). They are template expressions, so they can reference component state.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "When is an impure pipe (pure: false) useful despite running on every change-detection pass?",
    "options": [
      "To make a pipe run only once at startup",
      "To prevent Angular from checking the component",
      "To override the pipe's name in templates",
      "For time- or stream-based values that must refresh even though their input reference never changes"
    ],
    "correctIndex": 3,
    "explanation": "A pure pipe reruns only when its input reference changes, which suits immutable data. An impure pipe is re-evaluated every change-detection cycle, useful for values like the current time or async pipe results, at a performance cost.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "What does the digitsInfo argument of number pipes such as currency look like, for example '1.2-2'?",
    "options": [
      "A date pattern for formatting timestamps",
      "Minimum integer digits . minimum fraction digits - maximum fraction digits",
      "The number of HTTP retries for a request",
      "A range of values the pipe accepts"
    ],
    "correctIndex": 1,
    "explanation": "digitsInfo has the form minIntegerDigits.minFractionDigits-maxFractionDigits. For example '1.2-2' shows at least one integer digit and exactly two fraction digits after rounding.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "What does the titlecase pipe do to a string such as 'the quick brown'?",
    "options": [
      "Uppercases every letter in the string",
      "Capitalizes the first letter of each word and lowercases the remaining letters",
      "Capitalizes only the very first word",
      "Reverses the order of the words"
    ],
    "correctIndex": 1,
    "explanation": "TitleCasePipe title-cases each word using the locale word boundaries. It lowercases the rest of each word, unlike a capitalize-first-letter transform.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "What is the difference between providedIn: 'root' and providedIn: 'any' for a lazily loaded service?",
    "options": [
      "'any' creates a new instance on every injection",
      "'root' is scoped to a single component",
      "'any' registers the service in whichever injector loads it first, while 'root' always uses the root injector",
      "'any' disables dependency injection for the service"
    ],
    "correctIndex": 2,
    "explanation": "providedIn: 'any' behaves like 'root' but is registered in the first injector that loads the service, including a lazy feature injector. That can create a separate instance per lazy context instead of one application-wide singleton.",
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
    "question": "Where can the inject() function be called outside a constructor?",
    "options": [
      "Only inside class methods after construction",
      "Only inside constructors, never anywhere else",
      "In a field initializer or within a function running in an injection context, such as a route guard",
      "Only in templates"
    ],
    "correctIndex": 2,
    "explanation": "inject() resolves dependencies when called in an injection context: a constructor, field initializer, or framework callback such as a guard, interceptor or effect. Calling it later, outside that context, throws.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "When is an InjectionToken useful for providing a dependency?",
    "options": [
      "To replace routes in the router configuration",
      "To mark a service as providedIn root",
      "To declare a component input",
      "When the dependency has no class to use as its token, such as a configuration value or an interface"
    ],
    "correctIndex": 3,
    "explanation": "An InjectionToken<T> is a runtime token for values that lack a class constructor, such as plain objects or interface-typed configuration. Providers register values under the token and consumers inject the token.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "What does the optional: true option in inject(Token, { optional: true }) do when no provider exists?",
    "options": [
      "It returns null instead of throwing an error",
      "It creates a new instance automatically",
      "It makes the dependency a singleton",
      "It marks the provider as lazy-loaded"
    ],
    "correctIndex": 0,
    "explanation": "With optional: true, inject returns null if no provider is found rather than throwing a NullInjectorError. This mirrors the legacy @Optional() decorator for dependencies that may not be registered.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "decorators"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "What does a provider such as { provide: Logger, useFactory: () => createLogger() } register?",
    "options": [
      "A class that Angular instantiates with no arguments",
      "An existing instance reused from another token",
      "A factory function whose return value supplies the Logger dependency",
      "A lazy-loaded module containing Logger"
    ],
    "correctIndex": 2,
    "explanation": "useFactory registers a function; Angular calls it (in an injection context, so it can inject other tokens) and uses the returned value as the dependency. Use useClass for a class to instantiate and useValue for an existing value.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What does { provide: NewToken, useExisting: OldToken } do in a providers array?",
    "options": [
      "It registers NewToken as an alias that resolves to the same instance as OldToken",
      "It copies OldToken's value when the app starts",
      "It replaces OldToken everywhere in the app",
      "It lazy-loads OldToken on first use"
    ],
    "correctIndex": 0,
    "explanation": "useExisting makes one token an alias for another provider. Both tokens resolve to the identical instance, which is handy when a library expects a token your app already provides.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "What does multi: true on providers for the same token accomplish?",
    "options": [
      "It creates separate child injectors per provider",
      "It restricts the token to lazy-loaded routes",
      "It collects all registered values into one array injected as a single dependency",
      "It makes the last registration override the earlier ones"
    ],
    "correctIndex": 2,
    "explanation": "With multi: true, several providers for one token combine into an array. Interceptors are commonly registered this way, so many interceptors can coexist under HTTP_INTERCEPTORS.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "interceptors"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "If a component lists a service in its own providers array instead of providedIn: 'root', what changes?",
    "options": [
      "That component and its descendants get their own instance, shadowing the root one",
      "The service becomes unavailable to child components",
      "Angular creates a new instance on every render",
      "The service is registered globally for the whole app"
    ],
    "correctIndex": 0,
    "explanation": "Providers on a component create an instance in that component's injector scope. Descendants share it, but siblings each receiving the component-scoped provider get separate instances rather than the root singleton.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "What is @ContentChild used to query?",
    "options": [
      "Elements inside the component's own template only",
      "Projected content from the parent that matches the query, available earlier in the lifecycle than view content",
      "Route components managed by the router",
      "DOM nodes created by structural directives"
    ],
    "correctIndex": 1,
    "explanation": "@ContentChild (and the contentChild signal query) finds nodes projected between the component's tags by its parent. Because that content comes from the parent, it is available by ngAfterContentInit, before the view is fully initialized.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "content-projection"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "What does ngAfterContentInit run after, and what is it used for?",
    "options": [
      "The view's children finish rendering; used for DOM reads",
      "Angular initializes projected content; hooks there can read @ContentChild results",
      "The component is being destroyed; used for cleanup",
      "It runs before the constructor"
    ],
    "correctIndex": 1,
    "explanation": "Projected (content) children are initialized before ngAfterContentInit, so it is the first safe point to read @ContentChild queries reliably.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "content-projection"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "When should ngDoCheck be implemented instead of relying on ngOnChanges?",
    "options": [
      "For every input on every component",
      "Only to replace ngOnInit",
      "When detecting changes in a mutable collection or other state Angular cannot see by reference",
      "When the component uses signals exclusively"
    ],
    "correctIndex": 2,
    "explanation": "ngOnChanges fires only when input references change. ngDoCheck runs on every change-detection cycle and, combined with an IterableDiffer, lets a component detect in-place mutations such as array pushes.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "What does the SimpleChanges object passed to ngOnChanges contain for each changed input?",
    "options": [
      "Only the new value and the input's DOM element",
      "A list of route parameters that changed",
      "The component's full template HTML",
      "Previous and current values, plus a firstChange flag for the initial binding"
    ],
    "correctIndex": 3,
    "explanation": "ngOnChanges receives a SimpleChange per changed input with previousValue, currentValue and firstChange === true on the first assignment. It does not fire again until an input reference changes.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Why is writing to bound state in ngAfterViewChecked risky?",
    "options": [
      "Angular forbids all side effects in lifecycle hooks",
      "It prevents ngOnInit from ever running",
      "It can schedule another check and trigger ExpressionChangedAfterItHasBeenChecked errors or loops",
      "It deletes the component's template"
    ],
    "correctIndex": 2,
    "explanation": "Mutating bindings during a check can make the rendered value differ from what the just-finished check saw. Angular detects this in dev mode and throws ExpressionChangedAfterItHasBeenCheckedError.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "change-detection"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "What does DestroyRef.onDestroy(callback) guarantee compared with implementing ngOnDestroy?",
    "options": [
      "It runs before the component constructor",
      "It runs on every change-detection pass",
      "The callback runs when the associated injector or component is destroyed, without implementing an interface",
      "It replaces the need to unsubscribe from streams"
    ],
    "correctIndex": 2,
    "explanation": "Registering with DestroyRef is the functional, composition-friendly equivalent of teardown logic. takeUntilDestroyed builds on it, and callbacks run when the injection context is destroyed.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "dependency-injection"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "What must a function used as an input transform (for example booleanAttribute) satisfy?",
    "options": [
      "It returns an Observable of the input value",
      "It must be a method on the component class",
      "It accepts the bound string value and returns the transformed input type before assignment",
      "It runs after ngOnInit on every check"
    ],
    "correctIndex": 2,
    "explanation": "Input transforms are pure functions applied to the incoming value before it is stored on the input. booleanAttribute converts a bare attribute (empty string) to true and the literal string 'false' to false, imitating HTML boolean attributes.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "What extra output does a model() signal declare automatically?",
    "options": [
      "An automatically generated form control",
      "A new route for the component",
      "A ChangeDetectorRef for the host element",
      "A <name>Change output emitted whenever the model value is set from inside the component"
    ],
    "correctIndex": 3,
    "explanation": "model() creates a writable signal input plus a companion output named after the input plus Change (for value, valueChange). That pairing is what makes [(value)] two-way binding work with signals.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "What does the correct lifecycle order for a component with bound inputs begin with?",
    "options": [
      "Constructor, then ngOnChanges, then ngOnInit, then ngDoCheck",
      "ngOnInit, then constructor, then ngOnChanges",
      "ngAfterViewInit, then ngOnInit, then ngOnChanges",
      "ngOnDestroy, then ngDoCheck, then ngOnInit"
    ],
    "correctIndex": 0,
    "explanation": "Angular constructs the instance, applies the first input bindings (firing ngOnChanges), calls ngOnInit, then runs ngDoCheck on every pass before content and view hooks.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "For an OnPush component, why does mutating an @Input object's property without changing its reference fail to update the view?",
    "options": [
      "Angular deep-freezes all input objects",
      "OnPush components never re-render",
      "The child must call ngOnChanges manually",
      "OnPush compares input references; the same reference is treated as unchanged"
    ],
    "correctIndex": 3,
    "explanation": "OnPush assumes immutable inputs: if the reference is identical, Angular skips checking that subtree. Producing a new object reference (or marking for check) is required for the update to render.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "inputs-outputs"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What does ChangeDetectorRef.detach() do?",
    "options": [
      "It detaches the component from the DOM permanently",
      "It unsubscribes all Observables in the component",
      "It switches the component to Default strategy",
      "It removes the component subtree from automatic change detection until reattach() is called"
    ],
    "correctIndex": 3,
    "explanation": "detach() excludes the subtree from change-detection traversals, while detectChanges() can still run it manually and synchronously. reattach() resumes automatic checking of the subtree.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "In a zoned app, what does NgZone's onStable event notify about?",
    "options": [
      "Signals no longer changing anywhere in the app",
      "The router finishing a navigation",
      "HTTP requests returning status 200",
      "The Angular zone becoming stable: no pending microtasks, timers or pending tasks remain"
    ],
    "correctIndex": 3,
    "explanation": "onStable emits when the zone's task counters drain and Angular is idle. Tests and libraries use it to know asynchronous work inside the zone has finished.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "What does a custom equality function passed to signal(initial, { equal }) control?",
    "options": [
      "How the signal is serialized to JSON",
      "Whether the signal can be read in templates",
      "The initial value used on the server",
      "Whether setting a value counts as a change and notifies consumers"
    ],
    "correctIndex": 3,
    "explanation": "By default signals compare with Object.is. A custom equal function can suppress notifications when a new value is considered equivalent, preventing downstream computed and effect reruns.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "What does linkedSignal add over a plain writable signal?",
    "options": [
      "A writable signal whose value resets from a source expression whenever that source changes",
      "A signal that can only be read in effects",
      "Automatic synchronization with the URL",
      "A signal backed by localStorage"
    ],
    "correctIndex": 0,
    "explanation": "linkedSignal(source, computation) stays writable locally but recomputes from the source whenever the source value changes — useful for editable state derived from an input. Plain signals never resync on their own.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "What does toObservable(signalRef) return, and when does it emit?",
    "options": [
      "A Promise resolving to the signal's initial value",
      "An Observable emitting only when subscribed manually",
      "An Observable that emits only once when the signal completes",
      "An Observable that emits the signal's value whenever the signal changes"
    ],
    "correctIndex": 3,
    "explanation": "toObservable bridges writable/readable signals into RxJS streams inside an injection context. It emits the current value on subscription and again on each change, and completes when the context is destroyed.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "How does afterRenderEffect differ from effect()?",
    "options": [
      "It runs its callback after the current component has rendered to the DOM",
      "It runs before constructors during bootstrap",
      "It replaces change detection entirely",
      "It runs on the server during SSR"
    ],
    "correctIndex": 0,
    "explanation": "afterRenderEffect schedules work to run after rendering, making it safe for DOM reads and writes that depend on the finished view. Plain effect() runs outside rendering and is not guaranteed to see updated DOM.",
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
    "question": "What does an RxJS defer operator do differently from of(...) for its producer?",
    "options": [
      "It delays all emissions by one tick",
      "It invokes the Observable factory fresh for every subscription",
      "It shares one subscription among all observers",
      "It completes without emitting any value"
    ],
    "correctIndex": 1,
    "explanation": "defer calls its factory per subscriber, so each subscription gets independent creation logic — handy when the producer depends on state at subscription time rather than at creation time.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "In shareReplay({ bufferSize: 1, refCount: true }), what does refCount: true change?",
    "options": [
      "It limits the replay to one second of values",
      "It guarantees exactly one subscriber at a time",
      "When the subscriber count drops to zero, the source unsubscribes and the replay buffer resets",
      "It disables replay for late subscribers"
    ],
    "correctIndex": 2,
    "explanation": "With refCount, the shared source connects on the first subscriber and disconnects when the last one leaves, clearing buffered values. Without it, the source stays subscribed forever after the first subscriber arrives.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "What does an AsyncSubject emit to its subscribers?",
    "options": [
      "Every value immediately, like a Subject",
      "Only the last value before completion, and only once it completes",
      "The initial value plus all subsequent values",
      "Nothing until it errors, then the error"
    ],
    "correctIndex": 1,
    "explanation": "AsyncSubject buffers just the latest value and emits it solely when complete() is called. Subscribers to an already-completed AsyncSubject still receive that final value.",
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
    "question": "What does exhaustMap do with new source values while an inner Observable is active?",
    "options": [
      "It ignores them until the current inner Observable completes",
      "It cancels the current inner Observable",
      "It queues them and runs them in order",
      "It merges them concurrently"
    ],
    "correctIndex": 0,
    "explanation": "exhaustMap drops source emissions while busy, unlike switchMap (cancel current) or concatMap (queue). It suits actions such as login clicks where repeats during an ongoing request should be ignored.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "What does the QueryList returned by @ViewChildren expose beyond the matched items?",
    "options": [
      "The parent component instance for each child",
      "Route data for every matched element",
      "The injector that created each child",
      "A changes Observable that emits whenever the set of matching views changes"
    ],
    "correctIndex": 3,
    "explanation": "QueryList is an iterable of matched view instances/directives with a changes stream. Subscribing to changes notifies you when children are added or removed dynamically, not just at query time.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "How does @HostListener('window:resize') differ from a plain 'resize' host listener?",
    "options": [
      "It fires during server-side rendering only",
      "It automatically triggers change detection twice",
      "It listens on the window object instead of the host element",
      "It removes the listener after the first resize"
    ],
    "correctIndex": 2,
    "explanation": "HostListener targets can be prefixed with window: or document: to listen outside the host element. Plain names listen on the element the directive is applied to.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "directives"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "What does track $index in @for cause when items are removed from the middle of a list?",
    "options": [
      "Angular throws a duplicate-key error",
      "The removed view's local state moves to the next item",
      "Views are matched by position, so surviving views are reused with shifted item values",
      "Angular recreates every view on each pass"
    ],
    "correctIndex": 2,
    "explanation": "Tracking by $index keys views to their position, not identity. Removing an element in the middle reuses views by index, so per-view local state stays with the slot rather than with the item.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "What is a key benefit of the default emulated encapsulation over global CSS for component styles?",
    "options": [
      "Component styles are scoped by generated attributes, so they apply only within that component's view",
      "Styles are stored in shadow DOM and completely isolated from document styles",
      "Styles are compiled into TypeScript classes",
      "Styles are inlined into the template HTML"
    ],
    "correctIndex": 0,
    "explanation": "Emulated encapsulation rewrites selectors with unique attributes and puts styles in the document head. It prevents most unintended leaking while keeping normal CSS inheritance and tooling behaviour.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "What does a component-level styles array do differently from styleUrl/styles in @Component?",
    "options": [
      "Styles in the array are global to the whole app",
      "Style arrays cannot use preprocessor files",
      "Nothing functional — all three attach CSS to that component; the choice is organizational",
      "Styles in the array apply only on the server"
    ],
    "correctIndex": 2,
    "explanation": "styles, styleUrl and styleUrls all define the scoped styles for one component. styleUrl is the modern shorthand for a single external stylesheet; the array form suits inline blocks.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "What does inject(DestroyRef) inside a service let the service do?",
    "options": [
      "Register cleanup that runs when the service's injector scope is destroyed",
      "Subscribe to route changes automatically",
      "Provide the service in the root injector",
      "Cache HTTP responses until destroy"
    ],
    "correctIndex": 0,
    "explanation": "DestroyRef is available in any injection context, including services. Services use onDestroy callbacks to unsubscribe or release resources when their injector is torn down.",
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
    "question": "Why can reading an untracked plain property inside effect() miss updates?",
    "options": [
      "Because effects track only signal reads; plain properties create no reactive dependency",
      "Effects run only once per component",
      "Angular forbids plain properties in effects",
      "Effects only track properties set with update()"
    ],
    "correctIndex": 0,
    "explanation": "Reactivity comes from reading signals (or calling signal inputs). Plain fields do not notify effects or computed values, so an effect reading them will not rerun when they change.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Given this reactive form:\n\n```\nconst form = new FormGroup({ name: new FormControl('Ada'), age: new FormControl(36) });\nform.patchValue({ age: 37 });\n```\n\nWhat is form.value?",
    "options": [
      "{ name: 'Ada', age: 36 }",
      "{ age: 37 }",
      "An error because patchValue was given only one key",
      "{ name: 'Ada', age: 37 }"
    ],
    "correctIndex": 3,
    "explanation": "patchValue sets only the supplied keys and leaves the other controls unchanged. Unlike setValue, it does not require a value for every control in the group.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Given this FormArray:\n\n```\nconst tags = new FormArray([new FormControl('a')]);\ntags.push(new FormControl('b'));\ntags.removeAt(0);\n```\n\nWhat does tags.value contain?",
    "options": [
      "['a']",
      "['a', 'b']",
      "[]",
      "['b']"
    ],
    "correctIndex": 3,
    "explanation": "push appends a control and removeAt(0) removes the first control. Only the formerly second value, 'b', remains.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Given this control:\n\n```\nconst code = new FormControl('AB12', [Validators.pattern(/^[A-Z]{2}[0-9]{2}$/)]);\n```\n\nWhat is code.valid?",
    "options": [
      "false, with a pattern error",
      "false, with a required error",
      "An exception because pattern needs a string",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "The value 'AB12' matches two uppercase letters followed by two digits, so the pattern validator passes. It would report a { pattern: ... } error for a non-matching value.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Given a FormControl whose only validator is an async validator that has not resolved yet, what is control.status while the check is pending?",
    "options": [
      "PENDING",
      "VALID",
      "INVALID",
      "DISABLED"
    ],
    "correctIndex": 0,
    "explanation": "While asynchronous validators run, the control status is PENDING. It becomes VALID or INVALID when they resolve with null or with errors.",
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
    "question": "Given a template-driven form:\n\n```\n<form #f=\"ngForm\" (ngSubmit)=\"save(f)\">\n  <input name=\"city\" [(ngModel)]=\"city\" required>\n  <button>Save</button>\n</form>\n```\n\nIf city is 'Paris' and the user submits, what does save receive for f.valid and f.value?",
    "options": [
      "false and {}",
      "true and { ngModel: 'Paris' }",
      "true and { city: 'Paris' }",
      "undefined because ngModel needs a FormGroup"
    ],
    "correctIndex": 2,
    "explanation": "ngForm aggregates named ngModel controls into its value object, keyed by each input's name. With a non-empty required city, the form is valid and its value is { city: 'Paris' }.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Given this reactive form:\n\n```\nconst form = new FormGroup({ a: new FormControl('x'), b: new FormControl('y') });\nform.get('b')?.disable();\n```\n\nWhat is form.value?",
    "options": [
      "{ a: 'x', b: 'y' }",
      "{ a: 'x' }",
      "{ b: 'y' }",
      "An error because disabled controls cannot be in a group"
    ],
    "correctIndex": 1,
    "explanation": "Disabled controls are excluded from FormGroup.value (but remain available via getRawValue()). The value therefore contains only the enabled control a.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Given this FormGroup:\n\n```\nconst form = new FormGroup({ name: new FormControl(''), city: new FormControl('') });\nWhat happens when form.setValue({ name: 'Ada' }) is called?\n```",
    "options": [
      "It throws an error because a value for city is missing",
      "It sets name and silently leaves city unchanged",
      "It sets both controls to 'Ada'",
      "It marks the whole form as disabled"
    ],
    "correctIndex": 0,
    "explanation": "setValue requires a value for every control; missing keys throw an error. patchValue is the lenient alternative that allows partial objects.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Given this nested reactive form:\n\n```\nconst form = new FormGroup({ address: new FormGroup({ city: new FormControl('Rome') }) });\nWhat does form.get('address.city')?.value return?\n```",
    "options": [
      "'address.city'",
      "{ city: 'Rome' }",
      "'Rome'",
      "undefined because get only works at the top level"
    ],
    "correctIndex": 2,
    "explanation": "get() accepts a dotted path through nested groups and arrays and returns the control at that path. Here it reaches the city control inside the address group.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Given a routed component activated for the URL /user/42 and this code:\n\n```\nconstructor(private route: ActivatedRoute) {}\nthis.route.paramMap.subscribe(p => console.log(p.get('id')));\n```\n\nWhat is logged?",
    "options": [
      "42 as a number",
      "'user'",
      "'42'",
      "undefined because paramMap only gives query params"
    ],
    "correctIndex": 2,
    "explanation": "Route parameters from the path are exposed as strings through ActivatedRoute.paramMap. For /user/42, the id parameter is the string '42'; convert with Number() if arithmetic is needed.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Given navigation to /search?q=angular&page=2 and this code:\n\n```\nthis.route.queryParamMap.subscribe(p => console.log(p.get('q')));\n```\n\nWhat is logged?",
    "options": [
      "'q=angular'",
      "2",
      "undefined because query params need HttpParams",
      "'angular'"
    ],
    "correctIndex": 3,
    "explanation": "ActivatedRoute.queryParamMap exposes the query string after '?' as a ParamMap of strings. The q parameter therefore yields 'angular'.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Given this route and activated component:\n\n```\n{ path: 'user/:id', component: UserComponent, data: { title: 'Profile' } }\nthis.route.data.subscribe(d => console.log(d['title']));\n```\n\nWhat is logged?",
    "options": [
      "The UserComponent instance",
      "'Profile'",
      "'user/:id'",
      "undefined because data must come from a resolver"
    ],
    "correctIndex": 1,
    "explanation": "Static data declared on the route is delivered through ActivatedRoute.data together with any resolved values. Here the title entry is the string 'Profile'.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "guards"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Given these routes in order:\n\n```\nconst routes: Routes = [\n  { path: 'home', component: HomeComponent },\n  { path: '**', redirectTo: 'home' }\n];\n```\n\nThe user navigates to /no/such/page. What happens?",
    "options": [
      "It shows an error because no route matched",
      "It matches HomeComponent directly without redirecting",
      "It stays on the original browser URL",
      "It redirects to /home"
    ],
    "correctIndex": 3,
    "explanation": "The '**' wildcard path matches any URL not matched earlier, so unknown URLs are redirected to 'home'. It is conventionally placed last.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Given this guard setup:\n\n```\n{ path: 'admin', canActivateChild: [isAdmin], children: [{ path: 'settings', component: SettingsComponent }] }\n```\n\nA logged-in non-admin navigates to /admin/settings. What happens?",
    "options": [
      "The admin shell shows but settings is replaced by a blank page",
      "Navigation succeeds because canActivateChild only runs on the parent",
      "Navigation to settings is blocked by the guard",
      "The router throws because canActivateChild needs canActivate too"
    ],
    "correctIndex": 2,
    "explanation": "canActivateChild guards every child activation under the parent route. Returning false cancels the navigation to settings for a non-admin.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Given this route with a resolver:\n\n```\nconst userResolver: ResolveFn<User> = (route) => inject(UserService).getById(route.paramMap.get('id')!);\n{ path: 'user/:id', component: UserComponent, resolve: { user: userResolver } }\n```\n\nWhen does UserComponent become active?",
    "options": [
      "After the resolver emits its User value",
      "Immediately, before the HTTP request starts",
      "Only after the user clicks something in the template",
      "When the route guard returns true, regardless of the resolver"
    ],
    "correctIndex": 0,
    "explanation": "Values from resolve are awaited before activation completes, and are then available via ActivatedRoute.data. The component is not activated until the resolver emits.",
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
    "question": "Given this code:\n\n```\nlet headers = new HttpHeaders({ 'X-Old': '1' });\nheaders = headers.append('X-New', '2');\n```\n\nWhat are the headers on the resulting object?",
    "options": [
      "Only X-New: 2, because append replaces the object",
      "Both X-Old: 1 and X-New: 2",
      "X-Old: 1 with value '12'",
      "Neither, because HttpHeaders is read-only after creation"
    ],
    "correctIndex": 1,
    "explanation": "HttpHeaders is immutable: append returns a new HttpHeaders containing the previous entries plus the appended one, so the reassignment keeps both headers. The intermediate value is unchanged.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "interceptors"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Given this code:\n\n```\nthis.http.get('/api/report', { responseType: 'text' }).subscribe(text => console.log(typeof text));\n```\n\nThe server returns plain text. What is logged?",
    "options": [
      "'object'",
      "The parsed JSON object",
      "'string'",
      "'undefined' because HttpClient always returns JSON"
    ],
    "correctIndex": 2,
    "explanation": "responseType: 'text' tells HttpClient not to parse the body as JSON and to emit the raw string. Without it, the default responseType is 'json'.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Given this interceptor:\n\n```\nexport const errorInterceptor: HttpInterceptorFn = (req, next) =>\n  next(req).pipe(catchError(err => { console.log('failed'); throw err; }));\n```\n\nThe request fails with status 500. What is logged, and what does the subscriber receive?",
    "options": [
      "'failed', then a successful empty value",
      "Nothing, because catchError swallows errors",
      "The request object, then the error",
      "'failed', then the original error"
    ],
    "correctIndex": 3,
    "explanation": "catchError runs its handler for the failed request; rethrowing with throw err keeps the error flowing so the subscriber's error callback receives it. Swallowing would require returning a replacement Observable instead.",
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
    "question": "Given these interceptors registered as withInterceptors([first, second]) and a successful request traced with tap operators logging 'first-in'/'first-out' before and after next(req):\nWhat order is logged?",
    "options": [
      "first-in, second-in, second-out, first-out",
      "second-in, first-in, first-out, second-out",
      "first-in, second-in, first-out, second-out",
      "first-out, second-out, first-in, second-in"
    ],
    "correctIndex": 0,
    "explanation": "Interceptors form a chain: the first registered sees the request first and the response last, like nested wrappers around next. The second interceptor runs inside the first.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Given this route:\n\n```\n{ path: 'report', loadComponent: () => import('./report.component').then(m => m.ReportCmp) }\n```\n\nBut report.component.ts exports ReportComponent, not ReportCmp. What happens when the user navigates to /report?",
    "options": [
      "The route renders ReportComponent anyway",
      "The router falls back to a full page reload",
      "Angular silently uses the default export",
      "Navigation fails because the named export ReportCmp is undefined"
    ],
    "correctIndex": 3,
    "explanation": "loadComponent resolves the import's named export; a missing export yields undefined and navigation cannot activate a component, so it fails with an error. The .then mapping must name an export that exists.",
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
    "question": "Given this standalone component:\n\n```\n@Component({ standalone: true, imports: [DatePipe], template: '{{ today | date }}' })\n```\n\nWhat must be true for the template to compile?",
    "options": [
      "DatePipe must be imported in the component's imports array",
      "DatePipe must be declared in an NgModule",
      "The template must use *ngIf instead",
      "today must be a signal"
    ],
    "correctIndex": 0,
    "explanation": "Standalone components expose directives and pipes only through their imports array. DatePipe is imported there, so the date pipe is available in this template.",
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
    "question": "Given this declaration:\n\n```\nconst routes: Routes = [{ path: '', component: AppComponent }];\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });\n```\n\nWhat does providing provideRouter configure?",
    "options": [
      "An NgModule that declares AppComponent",
      "Server-side rendering for the app",
      "The HTTP interceptors for the app",
      "The Router service and router state for the app, without an NgModule"
    ],
    "correctIndex": 3,
    "explanation": "provideRouter registers the router providers (Router, ActivatedRoute and related tokens) directly in the application environment providers. It is the functional replacement for RouterModule.forRoot.",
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
    "question": "You run: ng generate service data/cache\nWhat does the Angular CLI create by default in a modern project?",
    "options": [
      "A component with a template and styles",
      "An NgModule named DataModule",
      "A cache.service.ts file with an @Injectable class providedIn 'root'",
      "A route entry in app.routes.ts"
    ],
    "correctIndex": 2,
    "explanation": "ng generate service scaffolds a service class in a <name>.service.ts file, decorated with @Injectable({ providedIn: 'root' }) by default. It does not create components, modules or routes.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "services"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "You run: ng build --configuration production\nWhat is the main effect of the production configuration?",
    "options": [
      "It starts the development server with watch mode",
      "It builds an optimized bundle (ahead-of-time compiled, minified) intended for deployment",
      "It runs the unit tests",
      "It generates a new application scaffold"
    ],
    "correctIndex": 1,
    "explanation": "The production configuration applies build optimizations such as AOT compilation and minification and writes deployable output to dist. Development serving is handled by ng serve instead.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Given this test using fakeAsync:\n\n```\nfixture.detectChanges();\nconst button = fixture.nativeElement.querySelector('button');\nbutton.click();\ntick(1000);\nexpect(component.message).toBe('Saved');\nWhy is tick(1000) needed before the expectation?\n```",
    "options": [
      "tick clicks the button a second time",
      "detectChanges already ran the timer",
      "The click handler uses a setTimeout that only fires when virtual time advances",
      "expect requires a full second to pass in real time"
    ],
    "correctIndex": 2,
    "explanation": "fakeAsync replaces real timers with a virtual clock. tick(1000) advances that clock so the 1000 ms setTimeout callback runs synchronously before the assertion.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Given this test setup:\n\n```\nconst fixture = TestBed.createComponent(CounterComponent);\nconst el = fixture.debugElement.query(By.css('.count'));\n```\n\nWhat does el.nativeElement contain after detectChanges with count 3?",
    "options": [
      "The CounterComponent instance",
      "The string '.count'",
      "The DOM element whose class is count, rendering 3",
      "A QueryList of all button elements"
    ],
    "correctIndex": 2,
    "explanation": "By.css('.count') is a DebugElement predicate matching elements with the count class. Its nativeElement is the rendered DOM node, whose text shows the interpolated value 3.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Given this code:\n\n```\nconst a = signal(1);\nconst b = signal(10);\nconst total = computed(() => a() + untracked(() => b()));\nconsole.log(total());\nb.set(20);\nconsole.log(total());\n```\n\nWhat is logged?",
    "options": [
      "11 then 11",
      "11 then 21",
      "21 then 21",
      "11 then an error"
    ],
    "correctIndex": 0,
    "explanation": "untracked reads b without creating a dependency, so changing b alone does not invalidate the computed value. total stays at 1 + 10 = 11 even after b.set(20), until a changes.",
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
    "question": "Given this component state:\n\n```\nitems = signal([{ id: 1, done: false }]);\nitems.update(list => list.map(item => item.id === 1 ? { ...item, done: true } : item));\nWhat does items()[0].done become, and is it a new array?\n```",
    "options": [
      "true, in the same array mutated in place",
      "true, in a new array",
      "false, because update cannot change nested objects",
      "An error because update only works on numbers"
    ],
    "correctIndex": 1,
    "explanation": "update replaces the signal value with the returned array. map creates a new array and a new object for the toggled item, so items()[0].done is true in a different array reference.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Given this code from a component with an input:\n\n```\nconst source = signal('server');\nconst draft = linkedSignal(() => source());\ndraft.set('typed');\nsource.set('server-2');\nWhat is draft() afterwards?\n```",
    "options": [
      "'typed'",
      "'server'",
      "'server-2'",
      "An error because linkedSignal is read-only"
    ],
    "correctIndex": 2,
    "explanation": "linkedSignal is writable locally, but whenever its source changes it recomputes from the source expression. Changing source after the local edit therefore resets draft to 'server-2'.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Given this interop code:\n\n```\nconst clicks$ = new Subject<number>();\nconst last = toSignal(clicks$, { initialValue: 0 });\nconsole.log(last());\nclicks$.next(7);\nconsole.log(last());\n```\n\nWhat is logged?",
    "options": [
      "undefined then 7",
      "0 then 7",
      "7 then 7",
      "0 then undefined because Subjects are not supported"
    ],
    "correctIndex": 1,
    "explanation": "toSignal converts an Observable to a signal; initialValue supplies the value before the first emission. It reads 0 initially and 7 after the Subject emits.",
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
    "question": "Given this code:\n\n```\nconst count = signal(1);\nconst count$ = toObservable(count);\ncount$.subscribe(v => console.log(v));\ncount.set(2);\ncount.set(2);\n```\n\nWhat is logged?",
    "options": [
      "1 then 2",
      "1, 2, then 2 again",
      "2 only",
      "Nothing until count is read in a template"
    ],
    "correctIndex": 0,
    "explanation": "toObservable emits the current value on subscription and again whenever the signal changes to a different value. Setting the same value 2 twice produces no second notification (Object.is equality by default).",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Given this effect inside a component:\n\n```\nconst value = signal('initial');\nconst log: string[] = [];\neffect(() => { log.push('run ' + value()); });\nvalue.set('a');\nvalue.set('b');\n```\n\nAssuming effects flush after each set, what is in log?",
    "options": [
      "['run b']",
      "['run a', 'run b']",
      "[] because effects never run synchronously",
      "['run initial', 'run a', 'run b']"
    ],
    "correctIndex": 3,
    "explanation": "An effect runs once when created and re-runs each time a tracked signal it read changes. With a flush after every set, the initial value and both updates are logged in order.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Given this component code:\n\n```\nprivate destroyRef = inject(DestroyRef);\ninterval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.ticks++);\n```\n\nThe component is destroyed. What happens to ticks?",
    "options": [
      "It stops increasing because the subscription completes",
      "It keeps increasing forever",
      "It increases twice as fast",
      "It resets to zero automatically"
    ],
    "correctIndex": 0,
    "explanation": "takeUntilDestroyed completes the stream when the DestroyRef's context is destroyed, unsubscribing from interval. No further emissions reach the ticks increment.",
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
    "question": "Given this template and initial items ['a', 'b', 'c']:\n\n```\n@for (item of items; track $index) { <span>{{ item }}</span> }\n```\n\nitems then becomes ['a', 'c']. What is rendered, and which views are reused?",
    "options": [
      "a, c — views follow each item's identity",
      "a, b — the middle view is kept",
      "a, c — the old second view is reused for c by position",
      "Nothing, because $index tracks are invalid after removal"
    ],
    "correctIndex": 2,
    "explanation": "Tracking by $index keys views to position, not item identity. The second slot's view is reused and now displays c, so per-view local state stays with the position rather than moving with an item.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Given this template:\n\n```\n@defer (on viewport) { <app-heavy /> }\n<button>Top</button>\n```\n\nWhen is app-heavy loaded?",
    "options": [
      "When the deferred block's placeholder scrolls into the viewport",
      "Immediately on first render",
      "After 1000 ms regardless of scrolling",
      "Only when the button is clicked"
    ],
    "correctIndex": 0,
    "explanation": "@defer (on viewport) delays loading the block until its placeholder enters the viewport. Until then only the placeholder (or nothing) is shown.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "lazy-loading"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Given this template with status = 'loading':\n\n```\n@switch (status) {\n  @case ('ready') { <p>Done</p> }\n  @case ('loading') { <p>Wait</p> }\n  @default { <p>Unknown</p> }\n}\n```\n\nWhat renders?",
    "options": [
      "<p>Wait</p>",
      "<p>Done</p>",
      "<p>Unknown</p>",
      "All three paragraphs"
    ],
    "correctIndex": 0,
    "explanation": "@switch compares the expression with each @case using strict equality (===) and renders the first matching block. 'loading' matches the second case, so only <p>Wait</p> renders.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Given isActive = true and level = 'hot':\n\n```\n<div [ngClass]=\"['base', isActive ? 'on' : 'off', level]\"></div>\n```\n\nWhich classes does the div receive?",
    "options": [
      "base, off, hot",
      "base only",
      "base, on, hot",
      "base, on, isActive"
    ],
    "correctIndex": 2,
    "explanation": "ngClass accepts an array of class-name strings; ternary branches contribute only the selected string. The result is base, on and hot.",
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
    "question": "Given width = 42:\n\n```\n<div [ngStyle]=\"{ width: width + 'px', opacity: 0.5 }\"></div>\n```\n\nWhat inline styles are applied?",
    "options": [
      "width: 42 and opacity: '0.5px'",
      "width: 42px and opacity: 0.5",
      "width: '42px' only, opacity is ignored",
      "width: 42px, opacity: 0.5px"
    ],
    "correctIndex": 1,
    "explanation": "ngStyle applies each object entry as an inline style. width already carries the px suffix string '42px', and opacity takes the unitless number 0.5.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "data-binding"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Given this directive used as <button appConfirm>Save</button>:\n\n```\n@Directive({ selector: '[appConfirm]', standalone: true })\nexport class ConfirmDirective {\n  @HostListener('click')\n  onClick() { this.confirmed = true; }\n}\n```\n\nWhat happens when the button is clicked?",
    "options": [
      "onClick runs and confirmed becomes true",
      "A new button is created in the DOM",
      "The directive is removed from the element",
      "Angular throws because HostListener needs ngModel"
    ],
    "correctIndex": 0,
    "explanation": "@HostListener('click') registers a listener on the host element (the button). Clicking it invokes onClick, which sets confirmed to true.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "host-binding"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Given a card component template:\n\n```\n<section><header><ng-content select=\"[title]\"></ng-content></header><ng-content></ng-content></section>\nAnd usage:\n<app-card><h1 title>Hi</h1><p>Body</p></app-card>\n```\n\nWhat renders in the header?",
    "options": [
      "<p>Body</p>",
      "Both h1 and p",
      "An empty header because select needs an ng-container",
      "<h1 title>Hi</h1>"
    ],
    "correctIndex": 3,
    "explanation": "The ng-content with select=\"[title]\" projects only light-DOM nodes matching [title] into the header. The remaining <p> goes to the bare ng-content slot.",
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
    "question": "Given this component:\n\n```\n@Component({ template: '<p #msg>Hi</p>' })\nexport class DemoComponent {\n  msg = viewChild.required<ElementRef>('msg');\n  ngAfterViewInit() { console.log(this.msg().nativeElement.textContent); }\n}\n```\n\nWhat is logged?",
    "options": [
      "'Hi'",
      "undefined because required queries never resolve",
      "An error because viewChild cannot be used in ngAfterViewInit",
      "The DemoComponent instance"
    ],
    "correctIndex": 0,
    "explanation": "viewChild.required resolves to the #msg element once the view exists, so in ngAfterViewInit its nativeElement text is 'Hi'. required queries throw if the element is absent at that point.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Given this child:\n\n```\n@Component({ selector: 'app-user', template: '{{ id() }}' })\nexport class UserComponent { id = input.required<number>(); }\nAnd this parent template: <app-user></app-user>\n```\n\nWhat happens at build time?",
    "options": [
      "The child renders with id undefined",
      "The child renders 0 as the default",
      "A runtime error only when id() is called",
      "A compile error because the required input id is not provided"
    ],
    "correctIndex": 3,
    "explanation": "input.required makes the input mandatory; the compiler reports an error when a template instantiates the component without binding that input, instead of leaving it undefined.",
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
    "question": "Given this parent and child:\n\n```\n@Component({ selector: 'app-meter', template: '<button (click)=\"changed.emit(5)\">Set</button>' })\nexport class MeterComponent { changed = output<number>(); }\nParent: <app-meter (changed)=\"level = $event\"></app-meter>\n```\n\nlevel starts at 0. After one click, what is level?",
    "options": [
      "0, because output() is read-only",
      "The MeterComponent instance",
      "An error because output needs EventEmitter",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "The child emits the number 5 from its changed output; the parent binding assigns $event (5) to level. output() creates an OutputEmitterRef whose emit() sends values to listeners.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Given an OnPush child with @Input() user, and parent code:\n\n```\nthis.user.name = 'Grace';\nthis.cdr.markForCheck();\n```\n\nWhat happens on the next check?",
    "options": [
      "Nothing renders because OnPush ignores markForCheck",
      "The child renders Grace because markForCheck schedules it despite the same reference",
      "The child renders the old name until the reference changes",
      "Angular throws because inputs must be signals"
    ],
    "correctIndex": 1,
    "explanation": "markForCheck marks the OnPush subtree dirty so it is checked on the next pass even though the input reference is unchanged. The mutated name Grace is then rendered.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "inputs-outputs"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Given an OnPush component whose button handler runs inside setTimeout:\n\n```\nsetTimeout(() => { this.message = 'Done'; this.cdr.markForCheck(); }, 500);\n```\n\nWhat renders after the timeout fires?",
    "options": [
      "Done, because markForCheck schedules a check",
      "The old message, because timers never trigger checks",
      "An error because OnPush forbids setTimeout",
      "Done only if detectChanges is called instead"
    ],
    "correctIndex": 0,
    "explanation": "Outside the zone/async pipeline, changing the property alone does not schedule a check for OnPush. markForCheck flags the component so the next change-detection pass renders 'Done'.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\nGiven a zoneless app (provideZonelessChangeDetection) and a button handler that calls count.update(v => v + 1) on a signal displayed in the template:\n```\n\nWhat updates the view after the click?",
    "options": [
      "Zone.js patches the click event to trigger detection",
      "The handler must manually call detectChanges",
      "Nothing updates until a route navigation occurs",
      "The signal change notifies Angular and schedules the component check"
    ],
    "correctIndex": 3,
    "explanation": "In zoneless apps, signal writes notify the scheduler directly. Updating the count signal therefore marks consumers dirty and re-renders the new value without Zone.js.",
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
    "question": "Given this server-rendered component code:\n\n```\nconstructor() { this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID)); }\nTemplate: @if (isBrowser) { <span>client</span> } @else { <span>server</span> }\n```\n\nWhat renders during server-side rendering?",
    "options": [
      "<span>client</span>",
      "<span>server</span>",
      "Both spans",
      "A hydration error because @if is unsupported on the server"
    ],
    "correctIndex": 1,
    "explanation": "PLATFORM_ID is 'server' during SSR, so isPlatformBrowser returns false and the @else branch renders. The same component renders the client branch in the browser.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "control-flow"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Given a test that calls TestBed.createComponent and then reads fixture.componentInstance.title BEFORE fixture.detectChanges():\nThe template is '<h1>{{ title }}</h1>' and title = 'Hello'.\nWhat does fixture.nativeElement.textContent contain at that point?",
    "options": [
      "'Hello', because createComponent renders immediately",
      "'{{ title }}' as literal text",
      "An error because componentInstance is unavailable before detectChanges",
      "'' (empty), because the template has not been rendered yet"
    ],
    "correctIndex": 3,
    "explanation": "createComponent instantiates the component but does not render its template. Calling detectChanges() runs change detection so the h1 shows 'Hello'.",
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
    "question": "In the browser console with Angular DevTools installed:\n\n```\nconst el = document.querySelector('[appHighlight]');\nng.getDirective(el);\n```\n\nWhat does this return?",
    "options": [
      "The root component instance",
      "A list of all routes",
      "The NgZone instance",
      "The HighlightDirective instance attached to that element"
    ],
    "correctIndex": 3,
    "explanation": "ng.getDirective returns the directive instance created on the given element, or null if none matches. It is a DevTools debugging helper for inspecting directive state.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "directives"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Given this animation:\n\n```\ntrigger('shrink', [\n  state('small', style({ transform: 'scale(1)' })),\n  state('big', style({ transform: 'scale(2)' })),\n  transition('small <=> big', animate('200ms'))\n])\n```\n\nThe bound state changes from 'small' to 'big'. What happens?",
    "options": [
      "The element is removed from the DOM",
      "The state names are added as CSS classes",
      "An error because states cannot share transitions",
      "The element animates its transform from scale(1) to scale(2) over 200ms"
    ],
    "correctIndex": 3,
    "explanation": "The '<=>' transition matches changes in either direction between small and big. Changing the bound value to 'big' animates the transform between the two declared styles over 200ms.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Given this NgRx code:\n\n```\nexport const addTodo = createAction('[Todos] Add', props<{ text: string }>());\nconst reducer = createReducer(initialState, on(addTodo, (state, { text }) => ({ todos: [...state.todos, text] })));\nstore.dispatch(addTodo({ text: 'milk' }));\n```\n\nWhat is the new state's todos?",
    "options": [
      "The previous todos plus 'milk' appended",
      "['milk'] regardless of previous state",
      "Unchanged, because reducers cannot read action props",
      "An error because createAction needs a reducer"
    ],
    "correctIndex": 0,
    "explanation": "dispatch sends the addTodo action with its text prop; the matching on() handler in the reducer returns a new state whose todos spread the old array plus 'milk'.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "What happens if a component with standalone: false is declared in an NgModule that never imports it anywhere?",
    "options": [
      "It is simply not usable in templates, because declaration alone does not expose it to other modules",
      "Angular automatically bootstraps it as the root component",
      "It becomes a standalone component implicitly",
      "It is added to the router's route table automatically"
    ],
    "correctIndex": 0,
    "explanation": "Declaring a component in an NgModule makes it available for bootstrap or for that module's templates. Unless the module exports it and another module imports it, consuming templates cannot use its selector.",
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
    "question": "What is the purpose of the forRoot() pattern on a library NgModule?",
    "options": [
      "To store the library's route definitions",
      "To mark the module as lazy-loaded",
      "To register library providers once, typically in the root module or environment providers, so services are configured application-wide",
      "To declare every component in the library at once"
    ],
    "correctIndex": 2,
    "explanation": "forRoot() returns module metadata with providers intended for the root injector. It is how libraries like RouterModule configure singleton services exactly once for the whole application.",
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
    "question": "Why must a shared component be listed in an NgModule's exports for another module to use it?",
    "options": [
      "Exports are the module's public API; imports alone do not make its declarations visible to importers",
      "Because unexported components are deleted at build time",
      "Because imports only register routes",
      "Because Angular requires alphabetical export order"
    ],
    "correctIndex": 0,
    "explanation": "A module's declarations are private by default. Only exported declarations become visible to modules that import this module, which keeps module boundaries explicit.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "How does a lazily loaded NgModule affect service scoping for services it provides?",
    "options": [
      "All its providers are forced into the root injector",
      "Its services cannot be injected anywhere",
      "It creates a child environment injector, so its providers can be separate instances from the root ones",
      "It disables dependency injection for the whole app"
    ],
    "correctIndex": 2,
    "explanation": "Lazy loading loads the feature's injector on demand. Providers registered there are scoped to that injector, which is why a lazy feature can get its own instance of a providedIn: 'any' service.",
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
    "question": "What is an EnvironmentProviders object, as returned by provideRouter or provideHttpClient?",
    "options": [
      "A list of component selectors",
      "A set of providers registered at the application environment level rather than inside a component tree",
      "A server-side rendering configuration",
      "A route guard that runs before bootstrap"
    ],
    "correctIndex": 1,
    "explanation": "EnvironmentProviders are providers for EnvironmentInjector scopes — the application root or a lazy feature — rather than ElementInjector (component) scopes. Functional provide* APIs return them.",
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
    "question": "What does ViewEncapsulation.None do to a component's styles?",
    "options": [
      "It puts the styles in shadow DOM",
      "It disables component styles entirely",
      "It leaves the styles global, applying them across the whole document wherever selectors match",
      "It scopes styles with generated attributes like the default"
    ],
    "correctIndex": 2,
    "explanation": "With encapsulation None, component CSS is not rewritten or scoped and behaves like global CSS. It is useful for intentionally global styles but risks leaking into other components.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "What is a host directive, declared via hostDirectives in @Component or @Directive metadata?",
    "options": [
      "A directive that runs only on the server",
      "A directive with no template of its own that must wrap children",
      "An existing directive composed onto the host so the host component or directive gains its behavior and inputs or outputs",
      "A host element binding written in CSS"
    ],
    "correctIndex": 2,
    "explanation": "hostDirectives composes other directives onto the same host element and can expose selected inputs and outputs through the host. It reuses directive behavior without subclassing.",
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
    "question": "Can a directive declare a signal input with input() just like a component?",
    "options": [
      "No, directives must use @Input decorators only",
      "Yes, directives support the same signal-based input() and output() APIs in their class",
      "Yes, but only inside ngOnInit",
      "No, inputs are a component-only feature"
    ],
    "correctIndex": 1,
    "explanation": "Standalone directives and components share the signal input/output APIs. A directive class can declare input() signals and read them reactively, like a component.",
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
    "question": "What does fallback content inside <ng-content>fallback</ng-content> do in content projection?",
    "options": [
      "It renders always, above the projected content",
      "It projects content into nested child components",
      "It renders only when the parent projects no nodes into that slot",
      "It deletes projected content that fails the select query"
    ],
    "correctIndex": 2,
    "explanation": "Content between the ng-content tags is default (fallback) content shown when no light-DOM nodes are assigned to that slot. Once nodes are projected, the fallback is replaced by them.",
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
    "question": "How do you create a component instance programmatically outside a template in modern Angular?",
    "options": [
      "Inject ComponentFactoryResolver alternatives such as createComponent via Injector/ViewContainerRef, or use ApplicationRef bootstrap helpers for dynamic rendering",
      "Add it to the routes array",
      "Declare it in index.html",
      "Call new MyComponent() and Angular adopts it"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic components are created through an injector-backed API (for example ViewContainerRef.createComponent) so Angular wires inputs, change detection and destruction. Directly new-ing a component class bypasses framework lifecycle.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "dependency-injection"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "What does exportAs in a directive's @Directive metadata enable?",
    "options": [
      "Template reference variables can refer to the directive instance by that exported name, e.g. #menu=\"matMenu\"",
      "It exports the directive from an NgModule",
      "It makes the directive standalone",
      "It renames the directive's selector"
    ],
    "correctIndex": 0,
    "explanation": "exportAs names the value a template reference variable should receive when the variable is placed on an element carrying that directive. Without it, the variable is the DOM element.",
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
    "question": "What does the safe navigation operator ?. do in an interpolation such as {{ user?.address?.city }} when user is null?",
    "options": [
      "It renders empty text and short-circuits the rest of the chain instead of throwing",
      "It throws a TypeError like plain property access",
      "It renders the string 'null'",
      "It stops change detection for the template"
    ],
    "correctIndex": 0,
    "explanation": "The ?. operator returns null/undefined for the whole chain when the left side is nullish, which interpolation renders as empty text. Remaining property accesses in that chain are skipped.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "In a template expression, how does the pipe operator bind relative to a ternary expression?",
    "options": [
      "Pipes bind tighter than everything, always applying to the entire ternary",
      "Ternary binds tighter than pipes in all cases",
      "A pipe applies to the whole preceding expression, so a ? b : c | pipe pipes only the c branch unless parentheses are used",
      "Pipes cannot be used near ternaries"
    ],
    "correctIndex": 2,
    "explanation": "Template pipes have low precedence: value | pipe applies after evaluating value. To pipe a ternary result, wrap it: (a ? b : c) | pipe.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "pipes"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "How does the async pipe interact with an OnPush component when the underlying Observable emits?",
    "options": [
      "AsyncPipe marks the view for check on emission, so OnPush templates using it update",
      "AsyncPipe does nothing for OnPush; manual detectChanges is required",
      "OnPush components cannot use the async pipe",
      "The Observable must be a Subject for async pipe to work"
    ],
    "correctIndex": 0,
    "explanation": "When the async pipe receives a new value it calls markForCheck on its host view. That is why {{ value$ | async }} updates correctly inside OnPush components.",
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
    "question": "What does the display argument of the currency pipe control?",
    "options": [
      "Whether the output shows the currency code, its symbol, or a custom string such as 'EUR '",
      "The number of fraction digits",
      "The locale used for formatting",
      "Whether the value is rounded"
    ],
    "correctIndex": 0,
    "explanation": "currency accepts a code and a display argument ('code', 'symbol', 'narrowSymbol' or a custom string). digitsInfo separately controls integer and fraction digits.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "What does the timezone argument of the date pipe do for a timestamp value?",
    "options": [
      "It changes the calendar system",
      "It converts the instant into that time zone before formatting, e.g. 'UTC' or 'America/New_York'",
      "It adds a fixed offset in hours as a number",
      "It makes the pipe impure"
    ],
    "correctIndex": 1,
    "explanation": "The date pipe's third argument is a time zone identifier (or offset). Supplying 'UTC' formats the instant in UTC; without it, the local zone of the runtime is used.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "What does i18nPlural (the plural pipe) do with a numeric value and a mapping object?",
    "options": [
      "It converts the number to its plural word form in English",
      "It repeats the text value times",
      "It selects the template string whose key matches the value, falling back to 'other'",
      "It validates that the number is greater than one"
    ],
    "correctIndex": 2,
    "explanation": "i18nPlural takes a count and a mapping such as { zero: 'none', one: 'one item', other: '# items' }. The '#' placeholder is replaced by the number, and 'other' is required as the fallback.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Why does a standalone pipe not work in a component template until it is imported?",
    "options": [
      "Pipes must always be declared in an NgModule",
      "Angular only allows built-in pipes in templates",
      "The pipe needs to be listed in providers",
      "Standalone pipes are exposed to a template only through the component's imports array"
    ],
    "correctIndex": 3,
    "explanation": "Like standalone directives, a standalone pipe becomes available in a given component's template only when that component imports it. There is no global pipe registry for standalone components.",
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
    "question": "What does providedIn: 'platform' mean for an injectable service?",
    "options": [
      "It is available only during server-side rendering",
      "It is created once per component",
      "It cannot be injected into services",
      "The service is provided in the platform injector, shared across applications bootstrapped on the same platform"
    ],
    "correctIndex": 3,
    "explanation": "Platform-scoped providers are singletons above the application root injector. They are rare and mainly used by Angular's own platform services.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "What is APP_INITIALIZER used for?",
    "options": [
      "A route guard for the root route",
      "Registering multi-provider functions that run before the application bootstraps, typically to load configuration",
      "An HTTP interceptor that runs first",
      "A lifecycle hook that replaces ngOnInit"
    ],
    "correctIndex": 1,
    "explanation": "APP_INITIALIZER accepts functions returning void, Promise or Observable; bootstrap waits for them (including async initializers) before rendering the root component. Deps can be injected into the factory.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "What does @SkipSelf do in a constructor dependency declaration?",
    "options": [
      "It skips the dependency entirely, injecting undefined",
      "It registers the service in the root injector",
      "It makes the injector look for the dependency starting from the parent injector instead of the current one",
      "It makes the dependency optional"
    ],
    "correctIndex": 2,
    "explanation": "@SkipSelf (or { skipSelf: true } in inject()) bypasses the local injector's provider and resolves from ancestors. It is used to reach a parent-scoped provider with the same token.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "decorators"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What is the difference between an ElementInjector and an EnvironmentInjector?",
    "options": [
      "ElementInjector is only for tests",
      "ElementInjector scopes providers to a component tree node and its descendants; EnvironmentInjector scopes providers to an application or lazy feature environment",
      "EnvironmentInjector is only for SSR",
      "They are the same injector under two names"
    ],
    "correctIndex": 1,
    "explanation": "Component and directive providers live in element injectors tied to the component tree, while environment providers (provideRouter, root services) live in environment injectors. Visibility flows from environment to element injectors, not the reverse.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "When is the @Inject(token) constructor decorator needed instead of a plain typed parameter?",
    "options": [
      "Whenever a service is providedIn root",
      "Only for services used by directives",
      "Only in tests",
      "When the dependency token is not the parameter's class type, for example an InjectionToken, string token or abstract class"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript emits the class type as the token for normal parameters. @Inject overrides that token, which is required for InjectionToken values, interfaces (which have no runtime class) and abstract tokens.",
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
    "question": "What does a route's pathMatch: 'prefix' (the default) mean for matching?",
    "options": [
      "The route matches only whole URLs exactly",
      "The route matches when the URL starts with its path, allowing remaining segments to be consumed by child routes",
      "The route matches when any segment contains the path text",
      "Prefix routes cannot have children"
    ],
    "correctIndex": 1,
    "explanation": "With prefix matching, /admin/settings matches path 'admin' and leaves 'settings' for children. Empty-path routes therefore usually need pathMatch: 'full' to avoid swallowing every URL.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "What do Angular route parameters in a URL such as /user/:id become at runtime?",
    "options": [
      "Number-typed properties on the component",
      "Query parameters merged into the path",
      "Part of the route's data object only",
      "Entry values (strings) in the ActivatedRoute snapshot's paramMap and the paramMap Observable"
    ],
    "correctIndex": 3,
    "explanation": "Path parameters are captured by segment name and exposed as strings through ActivatedRoute.paramMap (and snapshot.paramMap). They are distinct from queryParamMap and from static route data.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "What does a CanDeactivate guard protect?",
    "options": [
      "Entering a lazy-loaded module",
      "Matching a route segment at all",
      "Leaving a route or component, based on a check such as unsaved form changes",
      "HTTP responses"
    ],
    "correctIndex": 2,
    "explanation": "CanDeactivate is consulted before the router leaves the current component; returning false cancels navigation away. It typically asks a component whether it may discard its state.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Why can a functional guard simply call inject() without a class-based guard?",
    "options": [
      "Guards run before DI is initialized, so inject is mocked",
      "inject() works anywhere without a context",
      "Functional guards execute in an injection context provided by the router",
      "Only class guards can use DI"
    ],
    "correctIndex": 2,
    "explanation": "CanActivateFn and friends are invoked by the router within an injection context, so inject(AuthService) resolves normally inside them. This replaced boilerplate class guards with plain functions.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "dependency-injection"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "What does a custom route reuse strategy (RouteReuseStrategy) control?",
    "options": [
      "Which lazy chunks are preloaded",
      "The order of route guards",
      "HTTP cache headers",
      "Whether navigating away detaches and later reattaches a routed component view instead of destroying and recreating it"
    ],
    "correctIndex": 3,
    "explanation": "RouteReuseStrategy decides whether a route's component subtree is detached (cached) on leave and reattached on return, preserving its state. The default strategy always destroys and recreates.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "standalone"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "What does HttpClient's observe: 'response' option change?",
    "options": [
      "It makes the request synchronous",
      "It disables interceptors for that request",
      "It returns a Promise instead of an Observable",
      "The Observable emits the full HttpResponse with status, headers and body instead of only the body"
    ],
    "correctIndex": 3,
    "explanation": "By default HttpClient emits just the parsed body. observe: 'response' emits the full HttpResponse object; observe: 'events' emits HttpEvent progress events as well.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Why must an interceptor clone a request before modifying its headers?",
    "options": [
      "Cloning enables server-side rendering of the request",
      "HttpRequest objects are frozen by the browser",
      "HttpRequest is immutable, so modifications require req.clone({...}) returning a new request",
      "Interceptors cannot receive the original request"
    ],
    "correctIndex": 2,
    "explanation": "HttpRequest treats its fields (including headers and params) as immutable. clone() creates a modified copy that is passed to next.handle(); mutating the original would have no effect.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "What does provideHttpClient(withFetch()) change about the backend used by HttpClient?",
    "options": [
      "It uses the browser's fetch API instead of the default XMLHttpRequest backend",
      "It disables interceptors",
      "It makes requests return Promises",
      "It only works during SSR"
    ],
    "correctIndex": 0,
    "explanation": "withFetch() swaps the XHR backend for an HttpBackend implemented with fetch. Interceptors and the Observable API behave the same.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "standalone"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "What happens to an in-flight HttpClient request when its subscription is unsubscribed?",
    "options": [
      "The request is cancelled and no further values are delivered to that subscriber",
      "The request continues and its response is cached automatically",
      "Angular retries it three times",
      "An error is thrown in the component"
    ],
    "correctIndex": 0,
    "explanation": "HttpClient Observables are cold and tied to the subscription. Unsubscribing aborts the underlying XHR/fetch and completes the stream, which is why takeUntilDestroyed prevents stray callbacks after destroy.",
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
    "question": "What does the Angular CLI schematic system do when you run a generate command?",
    "options": [
      "It runs a schematic: a program that creates or modifies project files according to templates and options",
      "It compiles the application for production",
      "It starts the dev server",
      "It generates the route table from components"
    ],
    "correctIndex": 0,
    "explanation": "Schematics are reusable file-transformation programs. ng generate component runs the component schematic, applying templates and CLI options to scaffold files.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "What does ng generate module feature --route feature do differently from plain ng generate module feature?",
    "options": [
      "It makes the module standalone automatically",
      "It also creates a routing module for the feature and registers a lazy route for it in the app routes",
      "It generates a component named FeatureComponent",
      "It adds the module to index.html"
    ],
    "correctIndex": 1,
    "explanation": "Passing --route scaffolds a feature routing module and wires a lazy loadChildren entry in the application routes. Without the flag, only the plain NgModule shell is created.",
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
    "question": "In Angular's workspace configuration, what do the projects and targets sections of angular.json describe?",
    "options": [
      "Only UI theme colors",
      "The list of installed npm packages",
      "HTTP proxy routes",
      "Projects are the applications/libraries in the workspace; targets are commands (build, serve, test) with their builders and options"
    ],
    "correctIndex": 3,
    "explanation": "angular.json declares each project and its architect targets such as build and serve, each pointing at a builder with options and configurations like production.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "standalone"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "What does enabling autoDetectChanges in a TestBed test do?",
    "options": [
      "It makes TestBed run change detection automatically after async work stabilizes, instead of manual detectChanges() calls",
      "It renders the component without TestBed configuration",
      "It replaces the need for assertions",
      "It enables SSR in tests"
    ],
    "correctIndex": 0,
    "explanation": "With autoDetectChanges enabled, TestBed triggers change detection after zone tasks stabilize, so tests do not need explicit fixture.detectChanges() at every step. Manual calls still work.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "change-detection"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "What is the main difference between fakeAsync (virtual time) and waiting for real async completion in tests?",
    "options": [
      "fakeAsync replaces timers and microtasks with a virtual clock that tick() advances synchronously",
      "fakeAsync runs code on the server",
      "Real async tests cannot use HttpClient",
      "fakeAsync disables change detection"
    ],
    "correctIndex": 0,
    "explanation": "fakeAsync patches setTimeout and interval into a mock scheduler; tick(ms) runs due callbacks immediately without real waiting. Tests for debounce timers typically need this control.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "rxjs"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "What does HttpTestingController.verify() assert at the end of a test?",
    "options": [
      "That no HTTP requests were made that the test did not expect or flush",
      "That every expected request used a specific header",
      "That the service returned an Observable",
      "That the TestBed was configured with imports"
    ],
    "correctIndex": 0,
    "explanation": "verify() fails the test if there are outstanding mock requests that were never matched with expectOne, expectNone or match. It catches requests leaking past the end of a spec.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Why should NgRx actions carry plain serializable payloads?",
    "options": [
      "Because reducers can only receive primitives",
      "Actions are recorded and replayed by DevTools; functions or class instances break time-travel and serialization",
      "Because createAction requires JSON",
      "Because effects cannot handle objects"
    ],
    "correctIndex": 1,
    "explanation": "NgRx treats actions as serializable events in the store history. Keeping payloads as plain data enables Redux DevTools time-travel and avoids stale references to mutable objects.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "What does a memoized selector in NgRx (createSelector) guarantee?",
    "options": [
      "It caches actions in localStorage",
      "Its projector function re-runs only when one of its input selector results changes",
      "It runs the reducer for every action",
      "It subscribes to the store for you"
    ],
    "correctIndex": 1,
    "explanation": "createSelector memoizes on its inputs: if the selected slices are unchanged by reference, the previous result is returned without re-running the projector. This keeps derived data cheap and referentially stable.",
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
    "question": "What is the role of a [@trigger] binding value in a template element?",
    "options": [
      "It disables the animation for that element",
      "It adds a CSS class with the trigger name",
      "It binds a form control to the animation",
      "It names the animation trigger state that the element's transitions are matched against"
    ],
    "correctIndex": 3,
    "explanation": "Writing [@fade]=\"state\" connects the element to the fade trigger; the expression value selects which state() and transition() definitions apply.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "What do query() and stagger() inside an Angular animation control?",
    "options": [
      "query() selects child elements for keyframes, and stagger() offsets their animation delays sequentially",
      "They preload lazy components",
      "They order route guards",
      "They batch HTTP requests"
    ],
    "correctIndex": 0,
    "explanation": "query(':enter') collects entering child elements and applies the following steps to each; wrapping them in stagger('50ms', ...) delays each successive element's animation by 50ms.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "What is hydration mismatch risk in SSR, and how do developers usually avoid it?",
    "options": [
      "Mismatch is impossible because SSR disables change detection",
      "If server-rendered DOM differs from the client's initial render, hydration can fail; guard browser-only code with isPlatformBrowser checks",
      "Developers must render everything twice manually",
      "Hydration only mismatches routes, not templates"
    ],
    "correctIndex": 1,
    "explanation": "Hydration reuses server DOM and expects the client's first render to produce the same structure. Using PLATFORM_ID and isPlatformBrowser for browser-only APIs keeps the initial client render aligned with the server HTML.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "What does TransferState do in a server-rendered Angular application?",
    "options": [
      "It transfers routes between server and client routers",
      "It carries data fetched on the server (for example HTTP responses) over to the client so it is not refetched during hydration",
      "It stores form state in cookies",
      "It synchronizes WebSocket messages"
    ],
    "correctIndex": 1,
    "explanation": "During SSR, HttpClient can store eligible responses in TransferState; on the client the same requests are served from that cache instead of hitting the network again during hydration.",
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
    "question": "What does the Angular DevTools profiler record?",
    "options": [
      "HTTP request timings only",
      "The router's navigation history",
      "Change-detection runs per component: how often each component was checked and how long frames took",
      "Compiled template sizes"
    ],
    "correctIndex": 2,
    "explanation": "The profiler captures change-detection execution over a recording session, highlighting components checked frequently or expensively — useful for spotting OnPush misses and unnecessary checks.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "change-detection"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "How can Angular DevTools help when a directive does not seem to apply?",
    "options": [
      "It automatically adds the directive to the element",
      "Its directive inspector shows directives present on the selected element with their inputs and state",
      "It compiles templates in the browser",
      "It lists all CSS classes in the app"
    ],
    "correctIndex": 1,
    "explanation": "Selecting an element in DevTools lists the component and directives Angular created for it, with expandable properties. If your directive is absent from that list, the selector or import wiring is wrong.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "directives"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "In template-driven forms, when does an NgModel control become touched or dirty?",
    "options": [
      "Touched after the user blurs the field or it is marked; dirty after the user edits the value",
      "Touched only on submit",
      "Dirty when the component property changes from code",
      "Both are set when the form is reset"
    ],
    "correctIndex": 0,
    "explanation": "Template-driven controls track interaction like reactive ones: user typing sets dirty, leaving the field sets touched. Programmatically changing the backing property updates the value but not dirty.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "What does a non-nullable FormControl change about reactive form value types?",
    "options": [
      "It forces all validators to run synchronously",
      "Its value type excludes null, and reset() requires or reuses an initial value instead of accepting null",
      "It makes every control required",
      "It disables patchValue on the group"
    ],
    "correctIndex": 1,
    "explanation": "A non-nullable FormControl<T> reports value: T instead of T | null, so expressions get precise types. reset() then needs a value (or falls back to the initial value) rather than accepting null.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "What does Validators.compose([v1, v2]) produce?",
    "options": [
      "A validator that passes if any child passes",
      "A single validator that runs both and merges their error objects, returning null if both pass",
      "An async validator",
      "A FormGroup containing two controls"
    ],
    "correctIndex": 1,
    "explanation": "compose combines validator functions into one; errors from all failing validators are merged into a single ValidationErrors object.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "When are async validators on a FormControl executed relative to synchronous validators?",
    "options": [
      "Async validators always run first",
      "Only after synchronous validators pass; if sync validation already fails, async validators are skipped",
      "Async validators run only on submit",
      "They run in parallel in a random order"
    ],
    "correctIndex": 1,
    "explanation": "Angular runs sync validators first; if they produce errors, the control is INVALID and async validators do not run. When sync passes, async validators run and the status becomes PENDING until they resolve.",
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
    "question": "Given items = [{ id: 2, name: 'b' }, { id: 1, name: 'a' }] and this template:\n\n```\n@for (item of items; track item.id) { <span>{{ item.name }}</span> }\n```\n\nWhat renders?",
    "options": [
      "a then b",
      "An error because ids must be sorted",
      "b then a",
      "1 then 2"
    ],
    "correctIndex": 2,
    "explanation": "@for iterates in array order and uses track item.id only to identity-match views across updates. The rendered order follows the array: b first, then a.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Given this template with user = { name: 'Ada' }:\n\n```\n@let displayName = user.name.toUpperCase();\n<p>{{ displayName }}</p><p>{{ displayName }}</p>\n```\n\nWhat renders in both paragraphs?",
    "options": [
      "Ada in the first and ADA in the second",
      "An error because @let must wrap elements",
      "The literal text displayName",
      "ADA"
    ],
    "correctIndex": 3,
    "explanation": "@let declares a template-local alias for an expression, evaluated in the current view. displayName is 'ADA' everywhere it is referenced in that scope.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "templates",
      "control-flow"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Given message = 'Hello World' and this template:\n\n```\n{{ message | lowercase | slice:0:5 }}\n```\n\nWhat renders?",
    "options": [
      "Hello",
      " hello",
      "HELLO",
      "hello"
    ],
    "correctIndex": 3,
    "explanation": "Pipes chain left to right: lowercase produces 'hello world', then slice:0:5 keeps the first five characters 'hello'.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Given this template renders in the en-US locale:\n\n```\n{{ '2026-06-15T23:30:00Z' | date:'yyyy-MM-dd HH:mm':'UTC' }}\n```\n\nWhat text appears?",
    "options": [
      "2026-06-15 19:30",
      "2026-06-16 23:30",
      "2026-06-15 23:30",
      "An error because date needs a Date object"
    ],
    "correctIndex": 2,
    "explanation": "The date pipe accepts ISO strings and converts the instant to the given UTC time zone before formatting with the pattern. 23:30 UTC on 15 June formats exactly as shown.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Given amount = 7.5 and this template:\n\n```\n{{ amount | currency:'USD':'symbol':'1.0-0' }}\n```\n\nWhat renders in en-US?",
    "options": [
      "$8",
      "$7.50",
      "USD7",
      "$7"
    ],
    "correctIndex": 0,
    "explanation": "digitsInfo '1.0-0' means at least one integer digit and zero fraction digits. 7.5 rounds to 8, shown with the $ symbol and no decimals.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Given this code and template:\n\n```\nconst status$ = new Subject<string>();\nTemplate: {{ status$ | async }}\nstatus$.next('Ready');\n```\n\nWhat does the template show after the emission?",
    "options": [
      "Ready",
      "Nothing until the Subject completes",
      "The text 'undefined'",
      "An error because async needs BehaviorSubject"
    ],
    "correctIndex": 0,
    "explanation": "The async pipe subscribes and renders each emission; 'Ready' is shown as soon as the Subject emits it. It does not require a BehaviorSubject or completion.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Given grade = 'B' and this template:\n\n```\n<div [ngSwitch]=\"grade\">\n  <span *ngSwitchCase=\"'A'\">Excellent</span>\n  <span *ngSwitchCase=\"'B'\">Good</span>\n  <span *ngSwitchDefault>Other</span>\n</div>\n```\n\nWhat renders?",
    "options": [
      "Excellent",
      "Other",
      "All three spans",
      "Good"
    ],
    "correctIndex": 3,
    "explanation": "ngSwitch renders the *ngSwitchCase whose value strictly equals the switch expression. 'B' matches the second case, so only Good appears.",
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
    "question": "Given this template:\n\n```\n<ng-template #row let-value=\"val\">{{ value }}</ng-template>\n<ng-container *ngTemplateOutlet=\"row; context: { val: 'loaded' }\"></ng-container>\n```\n\nWhat renders?",
    "options": [
      "An empty outlet because context needs let- on the host",
      "loaded",
      "The literal text val",
      "An error because ngTemplateOutlet cannot pass strings"
    ],
    "correctIndex": 1,
    "explanation": "ngTemplateOutlet instantiates #row with the given context object. The template's let-value=\"val\" binds the context's val entry, so 'loaded' renders.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Given this custom structural directive host:\n\n```\n<ng-template appRepeat [appRepeatTimes]=\"2\"><li>Item</li></ng-template>\nAnd the directive calls viewContainer.createEmbeddedView(templateRef) twice in ngOnChanges first-time setup. How many <li> elements appear?\n```",
    "options": [
      "1, because embedded views share one copy",
      "2",
      "0, because createEmbeddedView needs ng-content",
      "An error because structural directives cannot repeat templates"
    ],
    "correctIndex": 1,
    "explanation": "Each createEmbeddedView call from the same TemplateRef creates an independent embedded view. Two calls render two copies of the <li>.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Given this template:\n\n```\n<ng-container *ngIf=\"isLoading; else readyTemplate\">Loading</ng-container>\n<ng-template #readyTemplate>Ready</ng-template>\nWith isLoading = false, what renders?\n```",
    "options": [
      "Loading (the ng-container text is not itself rendered)",
      "Both Loading and Ready",
      "An error because else needs *ngIf on a real element",
      "Ready"
    ],
    "correctIndex": 3,
    "explanation": "ng-container renders no DOM element of its own; its content shows only when the condition is true. With false, the else template #readyTemplate is instantiated and shows Ready.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "structural-directives"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Given this FormBuilder setup:\n\n```\nconst form = fb.group({ email: fb.control('', [Validators.required]), age: fb.control(0) });\n```\n\nWhat is form.valid initially?",
    "options": [
      "true, because fb.control defaults to valid",
      "An exception because fb.control needs nonNullable",
      "false, because the required email control is empty",
      "true until email is touched"
    ],
    "correctIndex": 2,
    "explanation": "The required email control starts empty, so it is invalid and the group is invalid. Builder helpers do not change validator semantics.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Given a required control that is untouched and invalid, with this template logic:\n\n```\n@if (control.touched && control.invalid) { <p>Required</p> }\n```\n\nWhat renders before any interaction?",
    "options": [
      "Nothing",
      "Required",
      "The control's value",
      "An error because touched is read-only"
    ],
    "correctIndex": 0,
    "explanation": "The @if condition requires touched to be true. A pristine untouched invalid control therefore shows no error message yet.",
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
    "question": "Given this nested array setup:\n\n```\nconst order = new FormGroup({ lines: new FormArray([new FormControl('pen')]) });\n(order.get('lines') as FormArray).push(new FormControl('book'));\n```\n\nWhat is order.value?",
    "options": [
      "{ lines: ['pen'] }",
      "['pen', 'book']",
      "{ lines: ['pen', 'book'] }",
      "{ lines: 'penbook' }"
    ],
    "correctIndex": 2,
    "explanation": "pushing a control into the lines FormArray appends it to the nested group value. The group's value is an object whose lines array is ['pen', 'book'].",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Given this template-driven input:\n\n```\n<input name=\"query\" [(ngModel)]=\"query\" (ngModelChange)=\"query = $event.trim()\">\nThe user types '  hi  ' (with spaces). What is query afterwards?\n```",
    "options": [
      "'hi'",
      "'  hi  ' unchanged",
      "undefined because ngModelChange is read-only",
      "An error because two handlers cannot share ngModel"
    ],
    "correctIndex": 0,
    "explanation": "ngModelChange emits on every keystroke-level update, and the handler trims the emitted string into query. Two-way ngModel plus an explicit ngModelChange handler is a supported combination.",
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
    "question": "Given this template:\n\n```\n<a [routerLink]=\"['/search']\" [queryParams]=\"{ q: term, page: 1 }\">Go</a>\nWith term = 'angular', what href does the link produce?\n```",
    "options": [
      "/search/angular?page=1",
      "/search (queryParams are ignored)",
      "angular*q=1",
      "/search?q=angular&page=1"
    ],
    "correctIndex": 3,
    "explanation": "routerLink builds the path from the array, and queryParams appends encoded query-string entries. The resulting URL is /search?q=angular&page=1.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Given a component activated at /product/9 and this code in ngOnInit:\n\n```\nconst id = this.route.snapshot.paramMap.get('id');\n```\n\nWhat is id?",
    "options": [
      "9 (a number)",
      "'9' (a string)",
      "undefined until paramMap emits",
      "The whole snapshot"
    ],
    "correctIndex": 1,
    "explanation": "snapshot.paramMap gives the current route parameters synchronously as strings. It is a point-in-time read, unlike the paramMap Observable that emits on later navigations.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Given this guard:\n\n```\nexport const checkoutGuard: CanActivateFn = () => inject(AuthService).user$.pipe(map(user => user ? true : inject(Router).parseUrl('/login')));\n```\n\nFor a logged-out user, what happens?",
    "options": [
      "Navigation is blocked with no redirect",
      "Navigation is redirected to /login when the auth stream emits null user",
      "Navigation succeeds after the stream completes",
      "The guard function throws an injection error"
    ],
    "correctIndex": 1,
    "explanation": "Returning a UrlTree from a guard redirects instead of cancelling. Here map turns a null user into parseUrl('/login'), so the router navigates there; a logged-in user yields true and activation proceeds.",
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
    "question": "Given this code:\n\n```\nthis.http.post<{ id: number }>('/api/users', { name: 'Ada' }).subscribe(res => console.log(res.id));\nThe server responds 201 with JSON body { \"id\": 5 }. What is logged, and what body was sent?\n```",
    "options": [
      "201, with no body sent",
      "{ id: 5 } object printed, and query string name=Ada",
      "An error because post needs HttpHeaders",
      "5, with request body { name: 'Ada' } as JSON"
    ],
    "correctIndex": 3,
    "explanation": "post sends the object serialized as JSON by default and emits the parsed response body. res.id is therefore 5.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Given this interceptor:\n\n```\nexport const tenantInterceptor: HttpInterceptorFn = (req, next) =>\n  next(req.clone({ url: req.url + '?tenant=acme' }));\nA service calls http.get('/api/items'). What URL is requested?\n```",
    "options": [
      "/api/items?tenant=acme&tenant=acme",
      "/api/items (url is read-only)",
      "An error because clone cannot change url",
      "/api/items?tenant=acme"
    ],
    "correctIndex": 3,
    "explanation": "clone() can replace the url (or add params via HttpParams). The cloned request with the tenant query appended is what reaches the backend.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Given this code:\n\n```\nthis.http.get('/api/flaky').pipe(retry(2)).subscribe({ next: v => console.log('ok'), error: () => console.log('failed') });\n```\n\nThe server fails twice with 500, then succeeds. What is logged?",
    "options": [
      "ok",
      "failed",
      "ok, ok",
      "Nothing, because retry needs catchError first"
    ],
    "correctIndex": 0,
    "explanation": "retry(2) resubscribes to the cold HttpClient Observable up to two more times after errors. The third attempt succeeds, so next logs 'ok' once and no error reaches the subscriber.",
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
    "question": "Given a root-provided CounterService and this parent component:\n\n```\n@Component({ standalone: true, providers: [CounterService], template: '<app-child></app-child><app-child></app-child>' })\n```\n\nBoth children inject CounterService. How many instances do they share?",
    "options": [
      "One instance scoped to that parent component (shared by both children)",
      "Two instances, one per child",
      "Zero, because providers shadow root entirely",
      "One global root instance shared app-wide"
    ],
    "correctIndex": 0,
    "explanation": "A provider listed on a component creates an instance in that component's injector scope. Descendant children share that scoped instance, distinct from the root singleton used elsewhere.",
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
    "question": "Given this child input:\n\n```\nwidth = input(0, { transform: numberAttribute });\nAnd parent template: <app-box width=\"42px\"></app-box>\nWhat is width() inside the child?\n```",
    "options": [
      "42",
      "'42px'",
      "An error because numberAttribute needs a binding",
      "NaN"
    ],
    "correctIndex": 3,
    "explanation": "numberAttribute converts the incoming value with Number(value). Number('42px') is NaN because the whole string must be numeric, so width() is NaN; a plain width=\"42\" would give 42.",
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
    "question": "Given this child:\n\n```\nprice = input.required<number>();\ntotal = computed(() => this.price() * 2);\nAnd the parent binds [price]=\"10\", then later changes it to 15. What does total() return after the change?\n```",
    "options": [
      "20, because computed only runs once",
      "undefined, because inputs cannot feed computed",
      "10",
      "30"
    ],
    "correctIndex": 3,
    "explanation": "Computed signals track the input signals they read. When price changes to 15, total recomputes and returns 30.",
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
    "question": "Given this code:\n\n```\nconst theme = signal('light');\nconst log: string[] = [];\neffect(() => { log.push(theme()); untracked(() => log.push('seen')); });\nAssuming an initial flush, then theme.set('dark') and another flush, what is log?\n```",
    "options": [
      "['light', 'seen']",
      "['light', 'seen', 'dark', 'seen']",
      "['dark', 'seen']",
      "['light', 'dark']"
    ],
    "correctIndex": 1,
    "explanation": "Reading theme() tracks it, so the effect runs initially and again after set('dark'). The untracked push does not add a dependency but still executes each run, giving both entries per run.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Given a child component with a projected badge:\nParent: <app-card><span #badge>New</span></app-card>\n\n```\nChild: badge = contentChild<ElementRef>('badge');\nIn ngAfterContentInit, console.log(this.badge()?.nativeElement.textContent);\n```\n\nWhat is logged?",
    "options": [
      "undefined, because projected content is not queryable",
      "'New'",
      "The element's HTML tag name 'span'",
      "An error because contentChild needs @ContentChild"
    ],
    "correctIndex": 1,
    "explanation": "contentChild queries projected light-DOM content and resolves before ngAfterContentInit. The #badge span was projected by the parent, so its textContent 'New' is logged.",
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
    "question": "Given a component class that logs in its constructor and in ngOnChanges, ngOnInit and ngDoCheck, created by a parent binding [title] on first render:\nWhat order is logged for the first render?",
    "options": [
      "ngOnInit, constructor, ngDoCheck, ngOnChanges",
      "ngDoCheck, ngOnInit, constructor, ngOnChanges",
      "constructor, ngOnChanges, ngOnInit, ngDoCheck",
      "constructor, ngOnInit, ngDoCheck, ngOnChanges"
    ],
    "correctIndex": 2,
    "explanation": "The instance is constructed first, then the initial input binding fires ngOnChanges, then ngOnInit runs once, and ngDoCheck runs on the same first check pass.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Given this code in a component:\n\n```\nngAfterViewChecked() { this.label = 'changed during check'; }\nTemplate: {{ label }}\n```\n\nWhat is likely to happen in development mode?",
    "options": [
      "Nothing, because ngAfterViewChecked runs after rendering safely",
      "The view updates silently every frame",
      "ExpressionChangedAfterItHasBeenCheckedError, because the binding changed after it was checked",
      "ngOnInit runs again to reset label"
    ],
    "correctIndex": 2,
    "explanation": "Writing a bound property in ngAfterViewChecked can make the rendered value differ from what the just-completed check saw. Angular's dev-mode check detects this and throws ExpressionChangedAfterItHasBeenCheckedError.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "change-detection"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Given this code:\n\n```\nconst subject = new ReplaySubject<number>(2);\nsubject.next(1); subject.next(2); subject.next(3);\nsubject.subscribe(v => console.log(v));\n```\n\nWhat is logged?",
    "options": [
      "1, 2, then 3",
      "2 then 3",
      "3 only",
      "Nothing, because ReplaySubject needs a completion first"
    ],
    "correctIndex": 1,
    "explanation": "ReplaySubject(2) buffers the last two emissions. A late subscriber immediately receives the buffered 2 and 3, in order.",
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
    "question": "Given this code:\n\n```\nconst subject = new AsyncSubject<string>();\nsubject.subscribe(v => console.log('got', v));\nsubject.next('draft');\nsubject.next('final');\nconsole.log('before complete');\nsubject.complete();\n```\n\nWhat is logged, in order?",
    "options": [
      "got draft, got final",
      "before complete, then got final",
      "before complete only",
      "got final, before complete"
    ],
    "correctIndex": 1,
    "explanation": "AsyncSubject emits nothing until complete(), and then only its last value. The synchronous 'before complete' therefore logs first, followed by 'got final'.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Given this stream:\n\n```\nconst searches$ = new Subject<string>();\nsearches$.pipe(switchMap(q => of('results for ' + q))).subscribe(v => console.log(v));\nsearches$.next('a');\nsearches$.next('ab');\n```\n\nWhat is logged?",
    "options": [
      "results for ab only",
      "results for a, results for ab, results for a",
      "Nothing, because of() is synchronous in switchMap",
      "results for a, then results for ab"
    ],
    "correctIndex": 3,
    "explanation": "With synchronous inner Observables, each switchMap subscription completes before the next outer value arrives, so both results log. With async inners the first would be cancelled.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Given combineLatest sources a$ emitting 1 then 2, and b$ emitting 'x' then 'y', subscribed before any emission:\nWhat combinations are emitted once both have emitted at least once?",
    "options": [
      "Only one array at the very end when both complete",
      "Every value as a flat merged stream",
      "Nothing until both complete, then one array",
      "Each new emission from either source re-emits the latest pair: [1,'x'], then [2,'x'] or [1,'y'] depending on order (plus a final pair with the newest of each)"
    ],
    "correctIndex": 3,
    "explanation": "combineLatest waits for every source to emit once, then emits a fresh array whenever any source emits, pairing it with the latest values of the others.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Given this code:\n\n```\nforkJoin([of(1), of(2), of(3)]).subscribe(vals => console.log(vals));\n```\n\nWhat is logged?",
    "options": [
      "1, 2, 3 as three separate emissions",
      "[1, 2, 3] as a single array",
      "An error because forkJoin needs HttpClient",
      "42 (the sum)"
    ],
    "correctIndex": 1,
    "explanation": "forkJoin emits one array of the last values when all sources complete. With of(1), of(2), of(3) the single emission is [1, 2, 3].",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Given a search input wired as:\n\n```\nthis.search.valueChanges.pipe(debounceTime(300), distinctUntilChanged()).subscribe(q => this.load(q));\n```\n\nThe user types 'a', then 'an', then 'ang' quickly, pauses, deletes one character, then retypes it after another pause.\nWhen does load run?",
    "options": [
      "On every keystroke immediately",
      "Only after the form is submitted",
      "Never, because valueChanges needs a button",
      "Once after the typing pause for 'ang', and again later if the debounced distinct value changes"
    ],
    "correctIndex": 3,
    "explanation": "debounceTime collapses rapid keystrokes into one emission after 300 ms of quiet, and distinctUntilChanged suppresses a later emission equal to the previous debounced value.",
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
    "question": "Given this pure pipe and template:\n\n```\n@Pipe({ name: 'summary', standalone: true })\nexport class SummaryPipe { transform(items: string[]) { return items.join(','); } }\nTemplate: {{ items | summary }}\nitems.push('c') runs with no reassignment, then change detection runs again. What does the template show?\n```",
    "options": [
      "The new joined string including c",
      "An error because pipes are impure by default",
      "An empty string because push mutates the pipe input",
      "The old joined string, because a pure pipe is not re-run for the same array reference"
    ],
    "correctIndex": 3,
    "explanation": "Pure pipes re-run only when the input reference changes. Pushing into the same array keeps the reference, so the previously computed string stays on screen; assigning items = [...items, 'c'] would refresh it.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Given an OnPush component field message = 'before' displayed in its template, and this code:\n\n```\nthis.cdr.detach();\nthis.message = 'after';\nthis.cdr.detectChanges();\n```\n\nWhat does the template show?",
    "options": [
      "after, because detectChanges runs the detached subtree manually",
      "before, because detach disables all rendering",
      "An error because detectChanges needs reattach first",
      "Nothing, because detach removes the component from the DOM"
    ],
    "correctIndex": 0,
    "explanation": "detach() removes the subtree from automatic change-detection traversals, but a manual detectChanges() still checks it synchronously. The updated message therefore renders.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Given this code in a zoned app:\n\n```\nthis.ngZone.runOutsideAngular(() => {\n  setInterval(() => { this.outsideTicks++; }, 1000);\n});\n```\n\nthis.outsideTicks is displayed in the template but never marked. What happens to the displayed value?",
    "options": [
      "It updates every second automatically",
      "Angular throws because runOutsideAngular forbids timers",
      "It stays stale, because work outside the zone does not trigger change detection",
      "The component is destroyed after one second"
    ],
    "correctIndex": 2,
    "explanation": "runOutsideAngular keeps the timer from scheduling zone callbacks, so no check is triggered. Mutating outsideTicks changes the field but the view does not refresh until something marks it for check.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Given SSR with HttpClient transfer cache enabled and a service that GETs /api/config on both server and client:\nWhat does the client do for that GET during hydration?",
    "options": [
      "It always refetches and replaces the server value",
      "It receives the server-cached response from TransferState without a second network request",
      "It shows an error because HTTP is client-only",
      "It posts the cached response back to the server"
    ],
    "correctIndex": 1,
    "explanation": "Eligible GET responses are serialized into TransferState during server rendering. On the client, the same URL is answered from that cache during hydration instead of repeating the request.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "http-client"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Given this animation inside a list:\n\n```\ntransition('* => *', [\n  query(':enter', style({ opacity: 0 }), { optional: true }),\n  stagger(80, [animate('300ms', style({ opacity: 1 }))])\n])\n```\n\nThree items enter at once. What happens visually?",
    "options": [
      "All items animate together with no stagger",
      "The entering items fade in one after another, delayed by 80ms each",
      "The list is removed and re-entered",
      "An error because query needs a trigger name"
    ],
    "correctIndex": 1,
    "explanation": "query(':enter') selects the entering elements, and stagger offsets each child's animation by 80ms, producing a cascading fade-in.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Given this NgRx effect:\n\n```\nload$ = createEffect(() =>\n  this.actions$.pipe(\n    ofType('[Users] Load'),\n    switchMap(() => this.userService.getAll().pipe(map(users => ({ type: '[Users] Load Success', users })), catchError(() => of({ type: '[Users] Load Fail' }))))\n  ));\nWhat does dispatching('[Users] Load') cause?\n```",
    "options": [
      "Only a console log, because effects cannot dispatch",
      "A call to getAll(), followed by a Success or Fail action dispatched back to the store",
      "The reducer runs synchronously with the users",
      "An HTTP request made by the reducer"
    ],
    "correctIndex": 1,
    "explanation": "The effect listens for the Load action, switches to the HTTP Observable, and maps its result into a new action. dispatch: true by default sends Success/Fail actions back through the store.",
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
    "question": "You run: ng generate pipe pipes/percent\nWhat files does the CLI create in a modern standalone project?",
    "options": [
      "A percent.component.ts with a template",
      "A percent.pipe.ts with a standalone @Pipe class named 'percent'",
      "A route for /percent",
      "An NgModule declaring PercentPipe in declarations"
    ],
    "correctIndex": 1,
    "explanation": "ng generate pipe scaffolds a PipeTransform class in a <name>.pipe.ts file, standalone by default in current CLI versions, ready to import into a component.",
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
    "question": "Given this test:\n\n```\nconst service = TestBed.inject(DataService);\nconst spy = vi.spyOn(service, 'load').mockReturnValue(of('mocked'));\ncomponent.ngOnInit();\nexpect(spy).toHaveBeenCalled();\n```\n\nWhat does the spy assertion verify?",
    "options": [
      "That ngOnInit called DataService.load (on the injected singleton instance)",
      "That the HTTP backend received a request",
      "That load is a pure function",
      "That TestBed created two service instances"
    ],
    "correctIndex": 0,
    "explanation": "TestBed.inject returns the instance from the test environment injector — the same singleton the component receives. Spying on it therefore intercepts the component's call and the expectation confirms ngOnInit invoked it.",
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
    "question": "Given this standalone component:\n\n```\n@Component({ standalone: true, imports: [CommonModule], template: '<p *ngIf=\"ready\">Ready</p>' })\nWith ready = true, what renders?\n```",
    "options": [
      "A compile error because *ngIf is banned in standalone components",
      "Ready",
      "Nothing, because CommonModule is legacy",
      "The literal text *ngIf"
    ],
    "correctIndex": 1,
    "explanation": "Standalone components can import NgModule classes such as CommonModule to gain their directives. *ngIf from CommonModule then works in this template, and ready = true shows Ready.",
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
    "question": "Given this component:\n\n```\n@Component({ selector: 'app-editor', template: '<p>Editing</p>', host: { '(keydown.enter)': 'save()' } })\nexport class EditorComponent { save() { this.saved = true; } }\n```\n\nThe user presses Enter while focused anywhere inside the component host. What happens?",
    "options": [
      "Enter is typed into the paragraph text",
      "The component is destroyed",
      "An error because host events need @HostListener only",
      "save() runs and saved becomes true"
    ],
    "correctIndex": 3,
    "explanation": "The host metadata key '(keydown.enter)' registers an event binding on the host element with an Enter key filter. Pressing Enter bubbles to the host and invokes save().",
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
    "question": "Given this service:\n\n```\n@Injectable({ providedIn: 'root' })\nexport class PollerService {\n  private intervalId = setInterval(() => this.tick(), 1000);\n  private destroyRef = inject(DestroyRef);\n  constructor() { this.destroyRef.onDestroy(() => clearInterval(this.intervalId)); }\n}\n```\n\nThe root injector is destroyed. What happens?",
    "options": [
      "The service is recreated automatically",
      "The interval callback is cleared on destroy",
      "The interval runs one final time during SSR",
      "An error because DestroyRef is component-only"
    ],
    "correctIndex": 1,
    "explanation": "DestroyRef.onDestroy registers teardown for the service's injector scope. When that scope is destroyed, the callback clears the interval, so tick() stops.",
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
    "question": "Given this code:\n\n```\nconst threshold = signal(10, { equal: (a, b) => Math.abs(a - b) < 2 });\nconst seen: number[] = [];\neffect(() => seen.push(threshold()));\nAssuming effects flush, threshold.set(11) runs, then threshold.set(20). What is seen?\n```",
    "options": [
      "[10, 11, 20]",
      "[10, 20]",
      "[10]",
      "[11, 20]"
    ],
    "correctIndex": 1,
    "explanation": "The custom equal function treats 11 as equal to 10 (difference < 2), so consumers are not notified and the effect does not re-run. Setting 20 differs, updating the signal and re-running the effect.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Given this parent-child pair:\n\n```\nChild: value = model<string>('');\nParent template: <app-editor [(value)]=\"draft\"></app-editor>, draft = 'start'\nInside the child, value.set('typed') runs. What is draft in the parent afterwards?\n```",
    "options": [
      "'start', because parents cannot be written from children",
      "The model signal object itself",
      "'typed'",
      "undefined, because model needs @Output"
    ],
    "correctIndex": 2,
    "explanation": "A model() input is writable and automatically emits a valueChange output when set from inside. Two-way binding [(value)] assigns that emitted 'typed' back to the parent's draft.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Given this code:\n\n```\nconst control = new FormControl('');\nconst values: string[] = [];\ncontrol.valueChanges.subscribe(v => values.push(v));\ncontrol.setValue('a');\ncontrol.setValue('a');\ncontrol.setValue('b');\n```\n\nWhat is values?",
    "options": [
      "['a', 'b']",
      "['a', 'a', 'b']",
      "['a', 'b', 'b']",
      "[] because valueChanges needs markAsDirty"
    ],
    "correctIndex": 1,
    "explanation": "valueChanges emits on every setValue call with the default emitEvent: true, even when the new primitive equals the current one. Suppressing duplicates like the second 'a' requires an operator such as distinctUntilChanged().",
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
    "question": "Given this template:\n\n```\n@for (user of users; track user.id) {\n  <app-row [user]=\"user\" />\n}\n```\n\nusers is replaced by a new array with the same ids in reverse order, and each app-row is OnPush. What happens to the row components?",
    "options": [
      "Every row is destroyed and recreated",
      "Rows keep their old positions because track is ignored after first render",
      "Existing row instances are reused and reordered to match the new sequence",
      "Angular throws a duplicate-key error"
    ],
    "correctIndex": 2,
    "explanation": "Tracking by user.id keys embedded views by identity. Reversing the array reorders the existing row views (whose OnPush inputs receive the same object references) instead of recreating them.",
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
    "question": "Given this standalone component:\n\n```\n@Component({ standalone: true, imports: [UpperCasePipe], template: '{{ name | uppercase }}' })\nAnd name = 'ada'. What renders, and what happens if UpperCasePipe is removed from imports?\n```",
    "options": [
      "Nothing renders now because pipes need NgModule declarations",
      "Removing the import only logs a warning",
      "ada renders unchanged without the pipe",
      "ADA renders now; removing the import makes the template fail to compile"
    ],
    "correctIndex": 3,
    "explanation": "Importing the standalone UpperCasePipe makes the uppercase pipe available in this template, so 'ada' renders as 'ADA'. Without the import, the unknown pipe is a compile-time error.",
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
    "question": "Given an application bootstrapped with provideHttpClient(withInterceptors([authInterceptor, loggingInterceptor])) and a component that calls http.get('/api/me') without subscribing:\nWhat actually happens?",
    "options": [
      "Nothing is sent until something subscribes, because HttpClient returns a cold Observable",
      "The request is sent immediately during bootstrap",
      "authInterceptor runs once at startup",
      "The GET is cached and replayed to future subscribers"
    ],
    "correctIndex": 0,
    "explanation": "HttpClient requests are cold: creating the Observable does nothing. The interceptors and backend only run when subscribe() (or async pipe/toSignal) activates the stream.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "interceptors",
      "observables"
    ]
  }
];
