// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "什么是 Angular 组件？",
    "options": [
      "只存储配置数据的模块",
      "附加到路由的 CSS 文件",
      "带元数据、模板和行为、定义一个 UI 块的类",
      "总是返回 Observable 的函数"
    ],
    "correctIndex": 2,
    "explanation": "Angular 组件是一种带有自身模板和样式的指令，用 @Component 元数据声明。它封装了可复用的用户界面部分。",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "哪种模板语法将组件属性值渲染为文本？",
    "options": [
      "{{ value }}",
      "[[ value ]]",
      "#value",
      "<value></value>"
    ],
    "correctIndex": 0,
    "explanation": "插值使用双花括号求值模板表达式，并将其字符串表示插入 DOM。",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "像 [disabled]=isDisabled 这样的属性绑定有什么作用？",
    "options": [
      "只设置静态 HTML 属性值",
      "创建双向表单绑定",
      "注册 DOM 事件监听器",
      "根据模板表达式设置 DOM 属性"
    ],
    "correctIndex": 3,
    "explanation": "方括号将 DOM 或指令属性绑定到模板表达式。当表达式值变化时，Angular 会更新目标属性。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "什么是 Angular 指令？",
    "options": [
      "为元素添加行为或特性的类",
      "独立的 HTML 文件",
      "特殊的路由配置对象",
      "只执行 HTTP 调用的服务"
    ],
    "correctIndex": 0,
    "explanation": "指令是带有 @Directive 元数据的类，可以改变 DOM 元素的外观、行为或结构。组件是带有模板的指令。",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "decorators"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "关于结构型指令，哪项说法正确？",
    "options": [
      "它们只改变 CSS 颜色",
      "它们只能应用于表单控件",
      "它们通过添加、删除或重复 DOM 元素来改变布局",
      "它们总是创建新的服务实例"
    ],
    "correctIndex": 2,
    "explanation": "结构型指令通过创建或销毁嵌入视图来塑造 DOM。常见示例包括 NgIf、NgForOf 和 NgSwitch。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "属性型指令通常做什么？",
    "options": [
      "改变现有元素的外观或行为",
      "声明懒加载路由",
      "创建新的组件模板",
      "将 Promise 转换为 signal"
    ],
    "correctIndex": 0,
    "explanation": "属性型指令作为属性或属性绑定应用，并修改现有元素。NgClass、NgStyle 和自定义高亮指令是典型示例。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "纯管道通常何时重新计算其值？",
    "options": [
      "每次浏览器事件都计算，即使输入相同",
      "仅当其输入值变化时",
      "仅在应用启动时",
      "第一次渲染后永不再计算"
    ],
    "correctIndex": 1,
    "explanation": "当 Angular 检测到输入值变化时，会再次调用纯管道。这种缓存行为让变更检测期间的转换保持高效。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Angular 中的服务主要用于做什么？",
    "options": [
      "为组件定义 CSS 选择器",
      "直接渲染路由模板",
      "替代 Angular 编译器",
      "共享与单个视图无关的数据或逻辑"
    ],
    "correctIndex": 3,
    "explanation": "服务保存可复用的业务逻辑、数据访问或共享状态。它们是普通类，可通过依赖注入提供。",
    "docUrl": "https://angular.dev/guide/services",
    "topics": [
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "依赖注入如何为组件提供服务？",
    "options": [
      "把服务代码复制到模板中",
      "把服务作为 CSS 模块导入",
      "根据其令牌从注入器给组件一个实例",
      "把每个服务都变成全局变量"
    ],
    "correctIndex": 2,
    "explanation": "Angular 注入器使用提供者令牌创建和提供依赖。组件通过构造函数参数或 inject 调用接收匹配的实例。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "@Component 元数据提供了什么？",
    "options": [
      "选择器、模板、样式和变更检测策略等配置",
      "仅模块导入列表",
      "HttpClient 的实现",
      "路由守卫的返回值"
    ],
    "correctIndex": 0,
    "explanation": "@Component 装饰器将类标记为组件，并提供 Angular 创建和渲染它所需的元数据。它是应用于类的 TypeScript 装饰器。",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "什么是独立组件？",
    "options": [
      "不能有输入的组件",
      "必须在两个 NgModule 中声明的组件",
      "只能在测试中使用的组件",
      "无需在 NgModule 中声明即可使用的组件"
    ],
    "correctIndex": 3,
    "explanation": "独立组件在自己的 imports 数组中声明其依赖。它们可以直接启动，也可被其他独立组件和 NgModule 导入。",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "NgModule 的主要用途是什么？",
    "options": [
      "只执行服务器端渲染代码",
      "把声明、导入、提供者和导出组织为一个编译单元",
      "为每个路由参数存储一个模板",
      "替代 TypeScript 装饰器"
    ],
    "correctIndex": 1,
    "explanation": "NgModule 组织相关声明并配置提供者与导入。尽管独立 API 现在很常见，但 NgModule 仍受支持。",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "哪个生命周期钩子在 Angular 首次设置输入属性后运行一次？",
    "options": [
      "ngAfterViewInit",
      "ngOnDestroy",
      "ngOnInit",
      "ngDoCheck"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit 在第一次变更检查设置可用输入后运行。它通常用于依赖输入的初始化逻辑。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "父组件如何监听子组件的输出事件？",
    "options": [
      "用括号绑定父方法，例如 (saved)=onSaved($event)",
      "用 @ViewChild 在父类中声明字段",
      "在子组件宿主元素上设置 CSS 类",
      "把子组件选择器加入 NgModule 的 providers"
    ],
    "correctIndex": 0,
    "explanation": "输出会发出值，父组件通过括号事件绑定接收这些值。发出的值在父模板表达式中可通过 $event 获取。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "templates"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "ng-content 在组件模板中做什么？",
    "options": [
      "创建新的 HTTP 请求",
      "把父组件提供的内容投影到模板中的插槽",
      "只运行一次管道",
      "定义路由出口"
    ],
    "correctIndex": 1,
    "explanation": "内容投影让组件接受父组件传来的标记，并把它们放在 ng-content 位置。这使得包裹任意内容的包装组件成为可能。",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "ViewChild 查询检索什么？",
    "options": [
      "路由配置对象",
      "全局 NgModule 提供者",
      "仅组件视图之外的文本节点",
      "视图中匹配的元素、指令或组件"
    ],
    "correctIndex": 3,
    "explanation": "ViewChild 在组件视图中查询模板引用、指令或子组件。基于 signal 的 viewChild 返回一个读取当前结果的函数。",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "@HostBinding 通常做什么？",
    "options": [
      "把类的属性绑定到宿主元素的属性、类、样式或特性",
      "创建新的 NgModule 声明",
      "覆盖路由器 base href",
      "把管道改成非纯管道"
    ],
    "correctIndex": 0,
    "explanation": "HostBinding 把组件或指令状态连接到宿主元素。它可更新宿主上的类、样式、特性和 DOM 属性。",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "decorators"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "默认变更检测策略检查什么？",
    "options": [
      "变更检测触发时自根向下检查各组件",
      "仅检查基于 signal 的模板",
      "仅检查带动画的组件",
      "在调用 markForCheck 前不检查任何内容"
    ],
    "correctIndex": 0,
    "explanation": "默认策略下，事件、异步回调或显式触发启动变更检测时，Angular 从根检查组件树。OnPush 则缩小要检查的组件范围。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Zone.js 在经典 Angular 应用中起什么作用？",
    "options": [
      "把模板编译成 JavaScript 包",
      "补丁异步 API，以便通知 Angular 运行变更检测",
      "用信号取代路由器",
      "把组件样式存储到本地存储"
    ],
    "correctIndex": 1,
    "explanation": "Zone.js 跟踪定时器和 Promise 等异步工作。Angular 利用该通知在相关任务完成后安排变更检测。",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "signal(initialValue) 返回什么？",
    "options": [
      "只解析一次的 Promise",
      "NgModule 提供者令牌",
      "以函数调用读取的响应式值包装器",
      "路由守卫函数"
    ],
    "correctIndex": 2,
    "explanation": "signal 保存一个值，并跟踪它被读取的位置。使用者以函数形式调用 signal 来读取当前值并成为响应式依赖方。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "computed() 创建什么？",
    "options": [
      "派生信号，其值在依赖变化前被缓存",
      "作用域限定在组件的服务提供者",
      "模板引用变量",
      "永远保持非纯的管道"
    ],
    "correctIndex": 1,
    "explanation": "computed 从其他响应式值创建只读信号。依赖变化时它惰性重算，并在两次读取之间缓存结果。",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "effect() 的用途是什么？",
    "options": [
      "定义组件模板",
      "注册路由守卫",
      "创建表单验证器",
      "当其中读取的信号变化时运行副作用"
    ],
    "correctIndex": 3,
    "explanation": "effect 跟踪信号读取，并在这些信号变化时重跑。它用于同步类副作用，而不是派生新状态。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "什么是 Observable？",
    "options": [
      "可随时间递送零到多个值的惰性流",
      "用于响应式布局的 CSS 工具",
      "永不变化的同步数组",
      "只适用于服务的装饰器"
    ],
    "correctIndex": 0,
    "explanation": "Observable 表示值的流，只有订阅后才开始产生值。RxJS 提供许多操作符来组合和转换此类流。",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "map 和 filter 这样的 RxJS 操作符是什么？",
    "options": [
      "路由组件的生命周期钩子",
      "组件样式使用的 CSS 选择器",
      "转换可观察流的纯函数",
      "注册提供者的装饰器"
    ],
    "correctIndex": 2,
    "explanation": "操作符是可组合的函数，用于可观察流水线。它们返回新的 Observable，而不是修改源流。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "RxJS 中的 Subject 是什么？",
    "options": [
      "组件生命周期接口",
      "既是 Observable 又是观察者、向订阅者多播值的类型",
      "特殊的表单控件验证器",
      "静态路由路径匹配器"
    ],
    "correctIndex": 1,
    "explanation": "Subject 可通过 next 接收值，并发送给所有当前订阅者。订阅者加入前发出的值普通 Subject 不会重播。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "哪种 Angular 表单方式在 TypeScript 中以对象模型构建控件？",
    "options": [
      "仅使用 ngModel 的模板驱动表单",
      "纯 CSS 表单",
      "路由参数表单",
      "使用 FormControl 和 FormGroup 的响应式表单"
    ],
    "correctIndex": 3,
    "explanation": "响应式表单在代码中定义 FormControl、FormGroup 和 FormArray 对象。模板绑定这些对象并反映它们的值与有效性。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "模板驱动表单主要依赖什么？",
    "options": [
      "仅 FormBuilder",
      "模板中的 ngModel 等 Angular 指令",
      "每个控件都使用 RxJS Subject",
      "仅懒加载模块"
    ],
    "correctIndex": 1,
    "explanation": "模板驱动表单从模板中的指令创建控件。ngModel、name 特性和 FormsModule 支持双向绑定与验证。",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "FormGroup 表示什么？",
    "options": [
      "一组相关控件，带有汇总值与有效性",
      "一组 CSS 类",
      "一组路由守卫",
      "一组 NgModule"
    ],
    "correctIndex": 0,
    "explanation": "FormGroup 跟踪一组命名的子控件。它的值与有效性由所包含的控件推导而来。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Validators.required 对控件做什么？",
    "options": [
      "使控件只读",
      "当控件值为空时使其无效",
      "自动提交表单",
      "把值转换为数字"
    ],
    "correctIndex": 1,
    "explanation": "Validators.required 检查非空值，缺值时返回验证错误。它适用于响应式表单和模板驱动表单。",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "forms"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "RouterOutlet 在模板中做什么？",
    "options": [
      "创建新的 HttpClient 实例",
      "注册全局管道",
      "渲染当前路由匹配的组件",
      "投影任意父内容"
    ],
    "correctIndex": 2,
    "explanation": "RouterOutlet 是标记路由器应展示已激活路由组件位置的指令。嵌套出口支持更复杂的路由布局。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "函数式 CanActivate 守卫可返回什么来阻止或重定向导航？",
    "options": [
      "false 或 UrlTree",
      "仅 ComponentType",
      "仅字符串选择器",
      "FormGroup 的 Promise"
    ],
    "correctIndex": 0,
    "explanation": "CanActivateFn 可返回 true、false、UrlTree，或它们之一的 Observable 或 Promise。false 取消导航，UrlTree 启动重定向。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "带 loadComponent 的路由提供什么？",
    "options": [
      "仅测试时使用的组件",
      "默认在每条路由渲染的组件",
      "不能导入其他组件的组件",
      "该路由激活时懒加载的独立组件"
    ],
    "correctIndex": 3,
    "explanation": "loadComponent 指向解析为独立组件的动态导入。代码只在需要激活该路由时加载。",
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
    "question": "什么是 HTTP 拦截器？",
    "options": [
      "检查 HTTP URL 的路由守卫",
      "可检查或转换请求与响应的处理器",
      "格式化 HTTP 日期的管道",
      "表单控件的装饰器"
    ],
    "correctIndex": 1,
    "explanation": "拦截器位于 HttpClient 请求流水线中。它们可添加头部、处理错误、记录请求，或在放行前以其他方式转换流量。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "HttpClient.get 通常返回什么？",
    "options": [
      "同步返回的 DOM 元素",
      "FormGroup 实例",
      "默认返回响应体的 Observable",
      "CSS 类名"
    ],
    "correctIndex": 2,
    "explanation": "HttpClient 方法返回冷 Observable，订阅时才发出请求。默认发出的值是解析后的响应体。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "ng generate component 通常做什么？",
    "options": [
      "创建组件文件并接线声明或独立组件用法",
      "仅删除 Angular 编译器缓存",
      "创建没有文件的新 Angular 工作区",
      "仅运行生产测试"
    ],
    "correctIndex": 0,
    "explanation": "Angular CLI 原理图创建组件源代码、模板、样式和测试文件。它还会更新声明，或遵循项目所选的独立组件设置。",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "components"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "TestBed 用于什么？",
    "options": [
      "发布生产包",
      "配置 Angular 测试模块并创建测试夹具",
      "生成路由守卫",
      "仅渲染服务器 HTML"
    ],
    "correctIndex": 1,
    "explanation": "TestBed 为单元测试提供动态测试模块。它配置导入与提供者，然后创建用于检测和查询的组件夹具。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "在 Redux 风格的状态管理中，reducer 起什么作用？",
    "options": [
      "直接执行 HTTP 请求",
      "声明组件模板",
      "渲染路由出口",
      "根据当前状态和动作返回新状态"
    ],
    "correctIndex": 3,
    "explanation": "reducer 是纯函数，把状态加动作映射为下一状态。这使状态转换可预测、可测试。",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "NgRx Store 提供什么？",
    "options": [
      "组件样式的 CSS 预处理器",
      "仅生成 HTML 的 CLI",
      "包含动作、reducer 与选择器的 Redux 模式实现",
      "TypeScript 装饰器的替代品"
    ],
    "correctIndex": 2,
    "explanation": "NgRx Store 通过分发的动作和纯 reducer 管理应用状态。选择器提供该状态的派生、备忘化视图。",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Angular 动画触发器连接什么？",
    "options": [
      "把命名的动画连接到元素的状态或过渡事件",
      "把服务连接到路由器出口",
      "把表单控件连接到验证器",
      "把管道连接到 HTTP 拦截器"
    ],
    "correctIndex": 0,
    "explanation": "动画触发器从模板引用，定义命名状态或通配事件之间的过渡。它控制元素随状态变化时的动画方式。",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "服务器端渲染对 Angular 应用做什么？",
    "options": [
      "使组件不必要",
      "只在构建时生成所有客户端 JavaScript",
      "只在浏览器中运行所有逻辑",
      "在到达浏览器前于服务器渲染初始 HTML"
    ],
    "correctIndex": 3,
    "explanation": "服务器端渲染在服务器上为所请求的页面生成初始 HTML。这能改善首次绘制，并帮助爬虫在客户端 JavaScript 运行前看到内容。",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "内置 @for 为什么使用 track 表达式？",
    "options": [
      "自动为每项设置样式",
      "按字母顺序排序",
      "标识每一项，以便 Angular 高效复用 DOM 节点",
      "把每项转换为字符串"
    ],
    "correctIndex": 2,
    "explanation": "track 表达式为每个重复视图赋予稳定身份。Angular 利用该身份在更新间匹配条目并最小化 DOM 变化。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Angular DevTools 可帮助检查什么？",
    "options": [
      "仅 npm 包版本",
      "仅 angular.json 的内容",
      "仅磁盘上的 CSS 文件",
      "组件树、输入、状态和变更检测活动"
    ],
    "correctIndex": 3,
    "explanation": "Angular DevTools 显示实时组件树，并让你检查指令与组件状态。其分析器可帮助识别过多的变更检测工作。",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "change-detection"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "独立组件可以导入 NgModule 吗？",
    "options": [
      "可以，它可在 imports 数组中列出 NgModule",
      "不可以，独立组件只能导入管道",
      "不可以，只有 NgModule 能导入组件",
      "可以，但只能在服务器端渲染期间"
    ],
    "correctIndex": 0,
    "explanation": "独立组件可导入其他独立组件、指令、管道和 NgModule。这支持从基于 NgModule 的应用渐进迁移。",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "modules"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "模拟视图封装默认做什么？",
    "options": [
      "把每个组件样式全局应用",
      "限定组件样式范围，使其主要影响该组件视图",
      "禁用模板中的所有 CSS",
      "要求每个浏览器启用 Shadow DOM"
    ],
    "correctIndex": 1,
    "explanation": "模拟封装会重写样式并添加特性，使组件 CSS 限定在其自身视图内。它不要求原生 Shadow DOM 支持。",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "*ngIf 微语法在幕后展开为什么？",
    "options": [
      "普通 CSS 类切换",
      "父元素上的 HostListener",
      "应用了结构型指令的 ng-template",
      "返回布尔值的管道"
    ],
    "correctIndex": 2,
    "explanation": "Angular 把结构型指令微语法降糖为嵌入式 ng-template。指令控制是否以及如何实例化该模板。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "服务的 providedIn: root 是什么意思？",
    "options": [
      "该服务可从根注入器获得且可被树摇",
      "该服务为每个模板表达式重建",
      "该服务只能在 AppComponent 中使用",
      "该服务必须声明在每个 NgModule 的 exports 数组中"
    ],
    "correctIndex": 0,
    "explanation": "providedIn root 把服务注册到应用根注入器。若服务从未被注入，编译器可摇掉它的提供者。",
    "docUrl": "https://angular.dev/guide/services",
    "topics": [
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "async 管道在模板中对 Observable 做什么？",
    "options": [
      "把它转换为 CSS 类",
      "以最新模板值调用 next",
      "把它变成路由守卫",
      "订阅、返回最新值，销毁时退订"
    ],
    "correctIndex": 3,
    "explanation": "async 管道管理 Observable 和 Promise 的订阅生命周期。它渲染最新发出的值，视图销毁时清理。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "基于信号的 input() 函数声明什么？",
    "options": [
      "组件或指令上的响应式输入值",
      "全局服务提供者",
      "新的路由出口",
      "CSS 自定义属性"
    ],
    "correctIndex": 1,
    "explanation": "input 创建基于信号的输入，父组件从模板绑定它。input.required 标记父组件必须提供的值。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "signals"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "ngOnInit 如何与信号输入交互？",
    "options": [
      "把它替换为局部变量",
      "自动把输入转换为 Observable",
      "在第一次输入值设置后运行一次，并可读取该信号",
      "禁止在视图初始化前读取输入"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit 在第一次输入绑定可用后的初始化期间运行一次。信号输入可在那里读取，后续更新以响应式方式跟踪。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "signals"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "@Component 元数据中的 selector 属性定义什么？",
    "options": [
      "与模板中组件元素匹配的 CSS 选择器",
      "组件 TypeScript 文件的名称",
      "所有 HTTP 请求的基础路径",
      "生命周期钩子的顺序"
    ],
    "correctIndex": 0,
    "explanation": "selector 告诉 Angular 父模板中哪个元素应实例化该组件。它使用元素、特性或类的普通 CSS 选择器语法。",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "当 show 为 false 时，此模板渲染什么？\n\n```\n@if (show) {\n  <p>Visible</p>\n} @else {\n  <p>Hidden</p>\n}\n```",
    "options": [
      "Visible",
      "什么都不渲染",
      "Hidden",
      "编译错误，因为 @else 需要条件"
    ],
    "correctIndex": 2,
    "explanation": "@if 条件为 false，因此渲染 @else 块。内置 @else 不接受另一个条件。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "当 items 是空数组时，此模板渲染什么？\n\n```\n@for (item of items; track item) {\n  <li>{{ item }}</li>\n} @empty {\n  <li>None</li>\n}\n```",
    "options": [
      "完全没有列表项",
      "文本为 None 的列表项",
      "文本为 undefined 的列表项",
      "运行时错误，因为 track 不能为空"
    ],
    "correctIndex": 1,
    "explanation": "集合没有条目时渲染 @empty 块。空集合时 track 表达式仍有效。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "此代码运行后记录什么？\n\n```\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nconsole.log(doubled());\n```",
    "options": [
      "4",
      "6",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "读取 doubled 前 count 已设为 3。计算信号读取当前值并返回 6。",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "name 变为 Grace 后，此 effect 可记录哪些值？\n\n```\nconst name = signal('Ada');\neffect(() => console.log(name()));\nname.set('Grace');\n```",
    "options": [
      "仅 Grace",
      "仅 Ada",
      "先 Ada，后 Grace",
      "没有输出，因为 effect 是同步的"
    ],
    "correctIndex": 2,
    "explanation": "effect 至少运行一次，跟踪的信号变化时再运行。该 effect 记录初始值 Ada，之后记录更新值 Grace。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "在默认 en US 区域设置下，此模板渲染什么？\n\n```\n{{ '2026-01-02T12:00:00Z' | date : 'yyyy-MM-dd' : 'UTC' }}\n```",
    "options": [
      "2026-01-02",
      "Jan 2, 2026",
      "01/02/2026",
      "2026-01-02T12:00:00Z"
    ],
    "correctIndex": 0,
    "explanation": "自定义格式要求 DatePipe 输出四位年份、两位月份和两位日期。UTC 时区避免本地时区偏移。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "在默认 en US 区域设置下，此模板渲染什么？\n\n```\n{{ 1234.5 | currency : 'USD' }}\n```",
    "options": [
      "1234.5 USD",
      "$1,234.5",
      "$1,234.50",
      "USD 1,234.50"
    ],
    "correctIndex": 2,
    "explanation": "CurrencyPipe 在 en US 中使用 USD 的默认货币格式。该格式包含美元符号、分组分隔符和两位小数。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "父组件必须为此组件提供什么？\n\n```\n@Component({ selector: 'app-child', standalone: true, template: '<p>{{ label() }}</p>' })\nexport class ChildComponent {\n  label = input.required<string>();\n}\n```",
    "options": [
      "名为 label 的必需服务提供者",
      "必需的 [label] 输入绑定",
      "必需的 (label) 输出绑定",
      "名为 label 的 CSS 类"
    ],
    "correctIndex": 1,
    "explanation": "input.required 声明必需的输入信号。父组件必须用 [label] 绑定值，否则 Angular 会报告必需输入错误。",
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
    "question": "哪个父模板绑定接收发出的值？\n\n```\n@Component({ selector: 'app-child', standalone: true, template: '' })\nexport class ChildComponent {\n  saved = output<string>();\n  save() { this.saved.emit('ok'); }\n}\n```",
    "options": [
      "[saved]=onSaved($event)",
      "(saved)=onSaved($event)",
      "#saved=onSaved($event)",
      "*saved=onSaved($event)"
    ],
    "correctIndex": 1,
    "explanation": "输出在父模板中用括号监听。发出的字符串作为 $event 传给父处理器。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "当 isActive 为 true 时渲染什么？\n\n```\n<div [class.active]='isActive'>Panel</div>\n```",
    "options": [
      "<div class='active'>Panel</div>",
      "<div active>Panel</div>",
      "<div class='isActive'>Panel</div>",
      "<div>No panel</div>"
    ],
    "correctIndex": 0,
    "explanation": "表达式为真值时，类绑定添加 active 类。div 及其原始文本保留在 DOM 中。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "当 color 为 red 时，段落有什么样式？\n\n```\n<p [style.color]='color'>Hi</p>\n```",
    "options": [
      "color: blue",
      "color: red",
      "background: red",
      "没有应用样式绑定"
    ],
    "correctIndex": 1,
    "explanation": "样式绑定根据表达式值设置 CSS color 属性。color 等于 red 时，段落文本为红色。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "count 从 0 开始，点击一次后按钮文本是什么？\n\n```\n<button (click)='count = count + 1'>{{ count }}</button>\n```",
    "options": [
      "0",
      "表达式源代码 count = count + 1",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "事件绑定在点击时运行赋值。插值随后渲染更新后的 count 值，即 1。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "当 items 等于 a 和 b 时，此重复模板渲染什么？\n\n```\n@for (item of items; track $index) {\n  <span>{{ item }}</span>\n}\n```",
    "options": [
      "一个包含 a,b 的 span",
      "两个分别包含 a 和 b 的 span",
      "一个仅包含 b 的 span",
      "没有输出，因为 track 需要对象"
    ],
    "correctIndex": 1,
    "explanation": "@for 块为每项创建一个嵌入视图。$index 值是有效的 track 表达式，所以两个字符串各创建一个 span。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "段落应用了哪些类？\n\n```\n<p [ngClass]='{ warm: true, cool: false }'>Hi</p>\n```",
    "options": [
      "warm",
      "cool",
      "warm 和 cool",
      "没有类"
    ],
    "correctIndex": 0,
    "explanation": "NgClass 添加值为真值的键，省略值为假值的键。仅应用 warm。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "此指令应用到元素时做什么？\n\n```\n@Directive({ selector: '[appHighlight]', standalone: true, host: { '[style.background]': 'background' } })\nexport class HighlightDirective {\n  background = 'yellow';\n}\n```",
    "options": [
      "为宿主元素添加黄色背景",
      "创建黄色子 div",
      "把宿主标签名改为 yellow",
      "为模板添加 background 管道"
    ],
    "correctIndex": 0,
    "explanation": "宿主元数据把 background 属性绑定到宿主样式。指令字段初始化为 yellow，所以宿主背景变为黄色。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "decorators"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "此组件渲染什么？\n\n```\n@Injectable({ providedIn: 'root' })\nexport class CounterService { value = 0; }\n@Component({ selector: 'app-demo', standalone: true, template: '{{ counter.value }}' })\nexport class DemoComponent {\n  constructor(public counter: CounterService) {}\n}\n```",
    "options": [
      "undefined",
      "0",
      "服务错误，因为 CounterService 没有 providers 数组",
      "服务类的源代码"
    ],
    "correctIndex": 1,
    "explanation": "providedIn root 使 CounterService 无需组件 providers 数组即可注入。模板读取公共服务字段 value，其初始值为 0。",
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
    "question": "如果 DataService.load 返回 data，此组件初始化时记录什么？\n\n```\nexport class DemoComponent implements OnInit {\n  private service = inject(DataService);\n  ngOnInit() { console.log(this.service.load()); }\n}\n```",
    "options": [
      "undefined",
      "DataService",
      "data",
      "没有输出，因为字段中不能使用 inject"
    ],
    "correctIndex": 2,
    "explanation": "inject 可在组件字段初始化器等注入上下文中调用。ngOnInit 随后记录 load 返回的字符串。",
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
    "question": "此组件中何时记录 init？\n\n```\nexport class DemoComponent implements OnInit {\n  ngOnInit() { console.log('init'); }\n}\n```",
    "options": [
      "组件类构造前",
      "仅组件销毁时",
      "第一次输入绑定设置后、视图初始化前",
      "每次变更检测周期后"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit 在第一次变更检查设置输入后运行一次。它在 ngAfterViewInit 完成前执行。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "此生命周期方法的主要作用是什么？\n\n```\nexport class DemoComponent implements OnDestroy {\n  private sub = interval(1000).subscribe(() => console.log('tick'));\n  ngOnDestroy() { this.sub.unsubscribe(); }\n}\n```",
    "options": [
      "销毁后才开始记录",
      "组件销毁时停止 interval 订阅",
      "每次销毁时创建新订阅",
      "阻止组件被创建"
    ],
    "correctIndex": 1,
    "explanation": "Angular 移除组件时调用 ngOnDestroy。在那里退订可阻止 interval 继续使用组件资源。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "rxjs"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "ngAfterViewInit 中记录什么？\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '<input #box>' })\nexport class DemoComponent {\n  box = viewChild<ElementRef<HTMLInputElement>>('box');\n  ngAfterViewInit() { console.log(this.box()?.nativeElement.tagName); }\n}\n```",
    "options": [
      "undefined",
      "INPUT",
      "box",
      "编译错误，因为 viewChild 需要服务令牌"
    ],
    "correctIndex": 1,
    "explanation": "模板引用变量 box 匹配 input 元素。视图初始化后信号视图查询返回其 ElementRef，所以 tagName 为 INPUT。",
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
    "question": "投影到此卡片组件的内容是什么？\n\n```\n@Component({ selector: 'app-card', standalone: true, template: '<section><ng-content></ng-content></section>' })\nexport class CardComponent {}\n用法：\n<app-card><b>Hi</b></app-card>\n```",
    "options": [
      "<section><app-card><b>Hi</b></app-card></section>",
      "<section>Hi</section>，且粗体元素被移除",
      "<section><b>Hi</b></section>",
      "没有输出，因为 ng-content 需要选择器"
    ],
    "correctIndex": 2,
    "explanation": "父组件提供的 b 元素被投影到 ng-content 位置。section 包装仍属于卡片组件模板的一部分。",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "当 loading 为 true 时生成哪些宿主特性？\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '', host: { '[attr.aria-busy]': 'loading', class: 'panel' } })\nexport class DemoComponent {\n  loading = true;\n}\n```",
    "options": [
      "class='panel' 和 aria-busy='true'",
      "仅 class='loading'",
      "仅 aria-busy='loading'",
      "没有添加宿主特性"
    ],
    "correctIndex": 0,
    "explanation": "静态宿主元数据添加 panel 类。特性绑定把布尔 true 转为字符串 true 用于 aria-busy。",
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
    "question": "关于此组件，哪项说法正确？\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '<p>Hi</p>' })\nexport class DemoComponent {}\n```",
    "options": [
      "使用前必须在 NgModule 中声明",
      "不能被其他独立组件导入",
      "无需 NgModule 声明即可使用",
      "需要 imports 数组包含自身"
    ],
    "correctIndex": 2,
    "explanation": "standalone true 表示 DemoComponent 管理自己的编译范围。它可被其他独立组件直接导入，或作为应用根组件启动。",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "此模块中 exports 提供什么？\n\n```\n@NgModule({ declarations: [DemoComponent], imports: [CommonModule], exports: [DemoComponent] })\nexport class DemoModule {}\n```",
    "options": [
      "使导入 DemoModule 的模块可使用 DemoComponent",
      "使 CommonModule 对 DemoModule 隐藏",
      "阻止编译 DemoComponent",
      "把 DemoComponent 变为服务"
    ],
    "correctIndex": 0,
    "explanation": "NgModule exports 列出导入模块可在其模板中使用的声明。DemoComponent 仍由 DemoModule 声明。",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "此管道记录什么？\n\n```\n@Pipe({ name: 'shout', standalone: true })\nexport class ShoutPipe implements PipeTransform {\n  transform(value: string) { return value.toUpperCase(); }\n}\nconsole.log(new ShoutPipe().transform('hi'));\n```",
    "options": [
      "hi",
      "Hi",
      "HI",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "transform 方法把输入字符串转为大写。以 hi 直接调用返回 HI。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "decorators"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "当 value$ 发出 Ready 后，async 管道渲染什么？\n\n```\nvalue$ = of('Ready');\n模板：\n{{ value$ | async }}\n```",
    "options": [
      "[object Object]",
      "Ready",
      "undefined",
      "组件销毁前不渲染"
    ],
    "correctIndex": 1,
    "explanation": "async 管道订阅 value$ 并渲染最新发出的值。of 发出 Ready 时，文本 Ready 出现。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "未触及的必需邮箱控件，此模板渲染什么？\n\n```\nform = new FormGroup({ email: new FormControl('', [Validators.required]) });\n模板：\n{{ form.get('email')?.valid }}\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "required"
    ],
    "correctIndex": 1,
    "explanation": "空值不满足 Validators.required，所以邮箱控件无效。它的 valid 属性为 false。",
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
    "question": "用户输入 a@b.com 后，段落中显示什么？\n\n```\n<input name='email' [(ngModel)]='email' required>\n<p>{{ email }}</p>\n```",
    "options": [
      "空字符串",
      "字面文本 ngModel",
      "a@b.com",
      "required"
    ],
    "correctIndex": 2,
    "explanation": "双向 ngModel 绑定在输入变化时更新组件字段。插值随后显示当前邮箱值。",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "data-binding"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "当前 URL 为 /orders 时应用哪个类？\n\n```\n<a routerLink='/orders' routerLinkActive='active'>Orders</a>\n```",
    "options": [
      "active",
      "routerLink",
      "orders",
      "没有类"
    ],
    "correctIndex": 0,
    "explanation": "RouterLinkActive 在链接路由激活时添加其配置的类。URL 为 /orders，所以应用 active 类。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "当 isLoggedIn 返回 false 时发生什么？\n\n```\nexport const canOpen: CanActivateFn = () => inject(AuthService).isLoggedIn();\n```",
    "options": [
      "导航被取消",
      "守卫自动返回 UrlTree",
      "路由组件以有限权限渲染",
      "AuthService 从未实例化"
    ],
    "correctIndex": 0,
    "explanation": "返回 false 的 CanActivateFn 会取消当前导航。守卫注入 AuthService 来决定结果。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "dependency-injection"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "此路由何时加载 AdminComponent 代码？\n\n```\n{ path: 'admin', loadComponent: () => import('./admin.component').then(m => m.AdminComponent) }\n```",
    "options": [
      "仅单元测试期间",
      "每种情况下都在应用启动时",
      "admin 路由激活时",
      "仅应用销毁后"
    ],
    "correctIndex": 2,
    "explanation": "loadComponent 使用动态导入，路由器匹配该路由时调用它。懒加载适用时，这使 AdminComponent 不进入初始包。",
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
    "question": "如果 API 返回三项数组，记录什么？\n\n```\nthis.http.get<string[]>('/api/items').subscribe(items => console.log(items.length));\n```",
    "options": [
      "0",
      "1",
      "3",
      "URL 字符串"
    ],
    "correctIndex": 2,
    "explanation": "HttpClient 发出解析后的响应体。对于三项数组，items.length 为 3，记录该数字。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "此函数式拦截器传给下一处理器什么？\n\n```\nexport const interceptor: HttpInterceptorFn = (req, next) => {\n  return next(req.clone({ setHeaders: { 'X-Test': '1' } }));\n};\n```",
    "options": [
      "未更改的原始请求",
      "带 X-Test 头的克隆请求",
      "响应体字符串",
      "新的 HttpClient 实例"
    ],
    "correctIndex": 1,
    "explanation": "HttpRequest 不可变，所以 clone 创建已修改请求。setHeaders 在 next 处理请求前添加值 1 的 X-Test。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "update 从普通 setTimeout 运行且不调用 markForCheck 时，可观察到什么？\n\n```\n@Component({ standalone: true, template: '{{ value }}', changeDetection: ChangeDetectionStrategy.OnPush })\nexport class DemoComponent {\n  value = 'A';\n  update() { this.value = 'B'; }\n}\n```",
    "options": [
      "不做任何检查视图也会立即显示 B",
      "视图可能仍显示 A，直到组件被标记检查",
      "Angular 在 setTimeout 中改字段时报错",
      "OnPush 把字段改回 A"
    ],
    "correctIndex": 1,
    "explanation": "OnPush 组件在输入、事件或显式标记使其 dirty 时检查。未标记路径的字段变化在调用 markForCheck 前可能不更新视图。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "此 zone 用法的作用是什么？\n\n```\nthis.ngZone.runOutsideAngular(() => {\n  interval(1000).subscribe(() => console.log('tick'));\n});\n```",
    "options": [
      "interval 记录 tick，但本身不通过 Zone.js 安排 Angular 变更检测",
      "interval 从不运行",
      "每次 tick 都通过 Zone.js 强制全应用检查",
      "NgZone 实例被销毁"
    ],
    "correctIndex": 0,
    "explanation": "runOutsideAngular 在 Angular zone 之外执行代码。定时器仍运行，但其异步回调不会自动触发基于 zone 的变更检测。",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "此 Subject 示例记录什么？\n\n```\nconst s = new Subject<number>();\ns.subscribe(v => console.log('A', v));\ns.next(1);\ns.subscribe(v => console.log('B', v));\ns.next(2);\n```",
    "options": [
      "A 1, A 2, B 2",
      "A 1, B 1, A 2, B 2",
      "A 1, A 2, B 1, B 2",
      "只有 A 2 和 B 2"
    ],
    "correctIndex": 0,
    "explanation": "普通 Subject 不重播过去的值，所以订阅者 B 错过 1。两个订阅者都收到后来的值 2。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "此 BehaviorSubject 示例记录什么？\n\n```\nconst s = new BehaviorSubject(0);\ns.next(1);\ns.subscribe(v => console.log(v));\n```",
    "options": [
      "0",
      "1",
      "先 0，后 1",
      "没有输出"
    ],
    "correctIndex": 1,
    "explanation": "BehaviorSubject 保存最新值，并立即向新订阅者发出。因为订阅前 next 把值设为 1，所以记录 1。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "observables"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "此组件中这些装饰器声明了什么？\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '' })\nexport class DemoComponent {\n  @Input() label = '';\n  @Output() changed = new EventEmitter<string>();\n}\n```",
    "options": [
      "必需路由和管道",
      "输入属性和输出事件发射器",
      "服务提供者和 HTTP 拦截器",
      "宿主元素和样式规则"
    ],
    "correctIndex": 1,
    "explanation": "Input 把 label 标记为可从父模板绑定。Output 把 changed 标记为父组件可监听的事件发射器。",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "点击宿主元素时发生什么？\n\n```\n@Directive({ selector: '[appClick]', standalone: true })\nexport class ClickDirective {\n  @HostListener('click') onClick() { console.log('clicked'); }\n}\n```",
    "options": [
      "指令记录 clicked",
      "创建新组件",
      "点击被重定向到路由器",
      "没有反应，因为 HostListener 只适用于组件"
    ],
    "correctIndex": 0,
    "explanation": "HostListener 订阅宿主元素上的 DOM 事件。点击运行 onClick 并记录 clicked。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "decorators"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "导入 SharedModule 的模块能做什么？\n\n```\n@NgModule({ declarations: [SharedComponent], exports: [SharedComponent] })\nexport class SharedModule {}\n```",
    "options": [
      "在其模板中使用 SharedComponent",
      "以不同名称重新声明 SharedComponent",
      "自动删除 SharedComponent 声明",
      "仅把 SharedComponent 用作服务令牌"
    ],
    "correctIndex": 0,
    "explanation": "导出的声明可供导入该导出模块的模块使用。SharedComponent 不应在导入模块中再次声明。",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "此启动调用做什么？\n\n```\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });\n```",
    "options": [
      "创建一个包裹 AppComponent 的新 NgModule",
      "以路由器提供者启动独立根组件",
      "禁用应用路由",
      "把 AppComponent 注册为 HTTP 拦截器"
    ],
    "correctIndex": 1,
    "explanation": "bootstrapApplication 是独立组件启动 API。providers 数组让路由器服务可用于应用注入器。",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "routing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "当 user 为 null 时，插值渲染什么？\n{{ user?.name }}",
    "options": [
      "单词 null",
      "undefined",
      "空字符串",
      "运行时错误"
    ],
    "correctIndex": 2,
    "explanation": "安全导航可防止对 null 或 undefined 访问属性。插值把 null 结果转换为为空字符串。",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "相同输入重复变更检测时，transform 调用多少次？\n\n```\n@Pipe({ name: 'tmp', pure: true })\nexport class TmpPipe implements PipeTransform {\n  transform(value: string) { console.log(value); return value; }\n}\n模板：\n{{ 'a' | tmp }}\n```",
    "options": [
      "输入变化前只调用一次",
      "每个变更检测周期调用一次",
      "零次",
      "每次渲染调用两次"
    ],
    "correctIndex": 0,
    "explanation": "纯管道为未变输入缓存结果。只有输入引用或原始值变化时 Angular 才再次调用 transform。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "此指令选择器匹配哪个元素？\n\n```\n@Directive({ selector: 'button[appSave]', standalone: true })\nexport class SaveDirective {}\n```",
    "options": [
      "带 appSave 类的任意元素",
      "带 appSave 特性的任意按钮",
      "表单内的任意按钮",
      "名为 button 的任意指令"
    ],
    "correctIndex": 1,
    "explanation": "复合选择器要求两部分都匹配。元素必须是按钮且带有 appSave 特性。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "directives",
      "attribute-directives"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "当 user 为真值时，别名 u 指什么？\n\n```\n<div *ngIf='user as u'>{{ u.name }}</div>\n```",
    "options": [
      "ng-template 元素",
      "管道实例",
      "user 的值",
      "组件类"
    ],
    "correctIndex": 2,
    "explanation": "NgIf 微语法支持用 as 为真值设别名。内部模板随后可读取 u.name 而不重复 user。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "此信号更新后记录什么？\n\n```\nconst n = signal(1);\nn.update(v => v + 2);\nconsole.log(n());\n```",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update 根据当前值计算下一值。从 1 加 2 后新值为 3。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "set 调用后记录什么？\n\n```\nconst a = signal(1);\nconst b = signal(10);\nconst sum = computed(() => a() + b());\na.set(2);\nconsole.log(sum());\n```",
    "options": [
      "11",
      "12",
      "10",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "计算信号惰性读取 a 和 b。a 变为 2 后，和为 2 加 10，即 12。",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "此 effect 中清理回调何时运行？\n\n```\neffect(onCleanup => {\n  const id = setInterval(() => {}, 1000);\n  onCleanup(() => clearInterval(id));\n});\n```",
    "options": [
      "仅页面关闭时",
      "effect 再次运行前或销毁时",
      "注册后立即",
      "每次 interval 跳动后"
    ],
    "correctIndex": 1,
    "explanation": "effect 清理在 effect 下一次运行前和 effect 销毁时运行。它是清除上次运行所创建资源之处。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "此测试为何需要 detectChanges？\n\n```\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.detectChanges();\n```",
    "options": [
      "把组件注册为服务",
      "运行变更检测，使模板渲染以便查询",
      "为生产编译应用",
      "退订所有 Observable"
    ],
    "correctIndex": 1,
    "explanation": "createComponent 实例化夹具，但不会自动运行第一次变更检测。detectChanges 求值绑定并渲染模板。",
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
    "question": "此提供者在浏览器应用中启用什么？\n\n```\nbootstrapApplication(AppComponent, { providers: [provideClientHydration()] });\n```",
    "options": [
      "禁用所有客户端渲染",
      "把组件转换为 NgModule",
      "在客户端水合服务器渲染的 HTML",
      "强制每个请求走 SSR"
    ],
    "correctIndex": 2,
    "explanation": "provideClientHydration 让 Angular 复用服务器渲染的 DOM 而非替换它。这在附加客户端行为时保留初始 HTML。",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "standalone"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "这两次信号修改后记录什么？\n\n```\nconst items = signal<string[]>([]);\nitems.update(v => [...v, 'A']);\nitems.mutate(v => v.push('B'));\nconsole.log(items().join(','));\n```",
    "options": [
      "A",
      "B",
      "A,B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update 用含 A 的数组替换原数组，mutate 向当前数组推入 B。拼接后的信号值为 A,B。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "哪项说法最准确地描述现代 Angular 中的独立组件？",
    "options": [
      "使用前必须在 NgModule 中声明。",
      "只能在无区域应用中使用。",
      "通过 imports 声明自身依赖，并可直接启动。",
      "以普通函数取代组件且不能有模板。"
    ],
    "correctIndex": 2,
    "explanation": "独立组件设置 standalone true，并在 imports 中列出依赖。它可用 bootstrapApplication 启动，无需在 NgModule 中声明。",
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
    "question": "在模板或 TypeScript 表达式中以 count() 调用信号会做什么？",
    "options": [
      "返回当前值，并把读取者登记为依赖。",
      "订阅 Observable。",
      "返回在下一次变更检测时解析的 Promise。",
      "自增而修改值。"
    ],
    "correctIndex": 0,
    "explanation": "信号是无参 getter 函数。读取它返回当前值，并跟踪消费者，让 Angular 知道何时更新它。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "change-detection"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "哪项特性最能描述计算信号？",
    "options": [
      "每次浏览器事件都急切重算。",
      "即使依赖不变也总是返回新数组。",
      "备忘其值，跟踪的依赖变化时惰性重算。",
      "能调用 next 向订阅者推送值。"
    ],
    "correctIndex": 2,
    "explanation": "计算信号缓存结果，依赖变化时标记为 dirty。下一次读取时计算新值。",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Angular effect 默认何时运行？",
    "options": [
      "每次点击事件在监听器执行前运行一次。",
      "仅 Observable 同步发出时运行。",
      "变更检测期间，在跟踪的信号依赖变化后运行。",
      "在构造函数中、输入设置前立即运行。"
    ],
    "correctIndex": 2,
    "explanation": "其跟踪信号变化时，effect 作为 Angular 变更检测的一部分异步运行。它们用于同步副作用，而非普通模板状态派生。",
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
    "question": "ChangeDetectionStrategy.OnPush 主要改变什么？",
    "options": [
      "禁用所有模板绑定。",
      "取消对 async 管道的需要。",
      "强制整棵组件树在每个微任务都检查。",
      "主要仅在输入变化、发生事件或信号与 Observable 标记 dirty 时检查组件。"
    ],
    "correctIndex": 3,
    "explanation": "OnPush 跳过输入与跟踪异步状态未变的组件，避免冗余检查。事件和显式标记仍可安排检查。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Zone.js 在 Angular 中传统上起什么作用？",
    "options": [
      "把模板编译为 JavaScript。",
      "实现路由懒加载。",
      "在信号中存储组件状态。",
      "补丁异步 API，以便任务完成后 Angular 可运行变更检测。"
    ],
    "correctIndex": 3,
    "explanation": "Zone.js 跟踪定时器与 Promise 等异步工作，在 zone 稳定时通知 Angular。Angular 随后可自动运行变更检测。",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "在无区域 Angular 应用中，是什么最直接通知 Angular UI 状态已变？",
    "options": [
      "仅全局窗口 resize 事件。",
      "信号更新、模板事件监听器和显式变更检测 API。",
      "仅 NgZone 微任务计数器。",
      "每次 RxJS 订阅，无论是否发出。"
    ],
    "correctIndex": 1,
    "explanation": "没有 Zone.js 时，Angular 依赖框架感知通知，如信号写入和用户事件。状态在这些路径外变化时，开发者也可调用 markForCheck 或 detectChanges。",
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
    "question": "组件模板中不带 select 的 ng-content 元素做什么？",
    "options": [
      "为每个文本节点创建新子组件。",
      "把子级样式复制到父文档。",
      "把所有未匹配的父内容投影到该插入点。",
      "仅渲染第一个元素子级并丢弃文本。"
    ],
    "correctIndex": 2,
    "explanation": "无选 ng-content 是默认投影插槽。未被 select 特性认领的父节点插入此处。",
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
    "question": "组件如何为标题和正文提供独立投影插槽？",
    "options": [
      "使用两个带不同 select 特性的 ng-content 元素。",
      "声明两个同名模板引用。",
      "对一个 ng-content 调用两次 ViewChild。",
      "改用 ng-container 而非 ng-content。"
    ],
    "correctIndex": 0,
    "explanation": "多个 ng-content 可在 select 中用 CSS 选择器，把匹配的投影内容路由到不同插槽。未匹配内容可进入默认 ng-content 插槽。",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "使用 @ViewChild(\"panel\", { static: false }) 时，查询结果何时可用？",
    "options": [
      "构造函数运行前。",
      "仅查询指向投影元素时。",
      "仅组件销毁后。",
      "视图创建后，通常在 ngAfterViewInit 中。"
    ],
    "correctIndex": 3,
    "explanation": "static false 视图查询在 Angular 创建视图和动态节点后解析。ngAfterViewInit 是结果可用的第一个标准钩子。",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "@ViewChildren 查询通常返回什么类型？",
    "options": [
      "单个 ElementRef。",
      "只发出一次组件实例的 Subject。",
      "包含匹配控件的 FormGroup。",
      "视图变化时更新的 QueryList。"
    ],
    "correctIndex": 3,
    "explanation": "@ViewChildren 返回所有匹配元素或指令的 QueryList。该列表是活的，可用其 changes Observable 观察。",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "observables"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "哪个 Angular 特性把组件属性或信号直接绑定到其宿主元素上的特性、类或样式？",
    "options": [
      "通过宿主元数据或 @HostBinding 的宿主绑定。",
      "通过 ng-content 的内容投影。",
      "模板中声明的纯管道。",
      "注入器中的路由解析器。"
    ],
    "correctIndex": 0,
    "explanation": "宿主绑定让组件或指令控制自身宿主元素。它们可在宿主元数据映射中声明，也可用 @HostBinding 装饰器声明。",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "components"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "宿主元数据键 \"(keydown.enter)\": \"submit()\" 声明什么？",
    "options": [
      "命名的内容投影插槽。",
      "宿主元素上的监听器，Enter 键事件时调用 submit。",
      "首次渲染后自移除的一次性绑定。",
      "键盘导航的路由守卫。"
    ],
    "correctIndex": 1,
    "explanation": "括号宿主元数据键声明事件监听器。其值是该宿主事件触发时求值的组件或指令表达式。",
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
    "question": "哪对内置块取代现代 Angular 模板中的常见 NgIf 与 NgFor 用法？",
    "options": [
      "@if 和 @for",
      "仅 @let 和 @defer",
      "*ngSwitch 和 *ngTemplateOutlet",
      "ng-container 和 ng-content"
    ],
    "correctIndex": 0,
    "explanation": "Angular 内置控制流提供 @if、@for 和 @switch 块。它们编译为高效模板指令，不需要 CommonModule 指令。",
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
    "question": "@for 为何要求 track 表达式？",
    "options": [
      "按跟踪键自动排序条目。",
      "为每个重复元素赋 CSS 类。",
      "标识条目，以便更新时 Angular 正确复用 DOM 节点。",
      "把每项转换为信号。"
    ],
    "correctIndex": 2,
    "explanation": "track 表达式为每行赋予稳定身份。Angular 用该身份以最少 DOM 抖动移动、创建或销毁视图。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "哪项说法准确对比 Angular 中的信号与 Observable？",
    "options": [
      "信号总是递送多个值，而 Observable 保存一个值。",
      "Observable 只能在模板读取，信号只能在服务读取。",
      "信号是带依赖跟踪的同步值容器，Observable 则以运算符建模推式流。",
      "信号像 Observable 一样需要订阅和退订。"
    ],
    "correctIndex": 2,
    "explanation": "信号通过调用同步读取，并自动跟踪消费者。Observable 是向订阅者递送值并可用 RxJS 操作符组合的流抽象。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "信号 a 在计算信号 c 被读取前变多次，c 重算多少次？",
    "options": [
      "a 每次 set 重算一次。",
      "仅应用销毁时重算。",
      "依赖标记 dirty 后的下一次读取重算一次。",
      "从不重算，因为计算信号忽略后续更新。"
    ],
    "correctIndex": 2,
    "explanation": "计算信号是惰性且备忘的。多次依赖变化合并为 dirty 状态，需要时在下一次读取重算。",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "不显式传注入器时，Angular effect 可在哪里创建？",
    "options": [
      "仅模板表达式内。",
      "Angular 创建任何注入器前的静态类块中。",
      "第一次值之后纯管道的 transform 内。",
      "组件构造函数或字段初始化器等注入上下文中。"
    ],
    "correctIndex": 3,
    "explanation": "effect 函数默认使用当前注入上下文。组件构造函数、字段初始化器和工厂函数提供这种上下文。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "dependency-injection"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "传给 effect 的 onCleanup 回调用途是什么？",
    "options": [
      "取消应用中所有将来信号写入。",
      "effect 重跑前和 effect 销毁时运行工作。",
      "把 effect 变成纯管道。",
      "延至浏览器空闲时才创建模板。"
    ],
    "correctIndex": 1,
    "explanation": "清理函数释放上次 effect 运行的资源，如定时器或订阅。Angular 在重跑 effect 前及所属注入器销毁时运行清理。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "以 of 或 from 创建的冷 Observable 有何特性？",
    "options": [
      "生产者为每次订阅分别启动。",
      "所有订阅者默认共享同一底层生产者。",
      "调用 complete 才发出。",
      "永不能取消。"
    ],
    "correctIndex": 0,
    "explanation": "冷 Observable 订阅时创建生产者。每次订阅得到自己的执行与发出。",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "哪种 RxJS 类型既命令式发出值，又向当前订阅者多播值？",
    "options": [
      "Promise",
      "Subject",
      "FormControl",
      "NgModule"
    ],
    "correctIndex": 1,
    "explanation": "Subject 既是 Observable 又是 Observer。调用 next 把值发送给当时正监听的所有订阅者。",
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
    "question": "BehaviorSubject 与普通 Subject 有何不同？",
    "options": [
      "它从不完成。",
      "它只能发出数字。",
      "它只向已完成订阅者重播每个值。",
      "它保存当前值并立即向新订阅者发出。"
    ],
    "correctIndex": 3,
    "explanation": "BehaviorSubject 需要初始值并保留最新值。新订阅者立即收到已保存值。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "哪种 Subject 变体最适合向迟到订阅者重播有限数量的过往发出？",
    "options": [
      "AsyncSubject",
      "ReplaySubject",
      "缓冲区大小为零时的 BehaviorSubject",
      "匿名 Subject"
    ],
    "correctIndex": 1,
    "explanation": "ReplaySubject 缓冲可配置数量的先前值并向新订阅者重播。AsyncSubject 只在完成时发出最终值。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "map 这样的可管道 RxJS 操作符做什么？",
    "options": [
      "就地改变源 Observable。",
      "返回由源构建并应用该操作符的新 Observable。",
      "在操作符创建时启动 HTTP 请求。",
      "自动把 Observable 转换为信号。"
    ],
    "correctIndex": 1,
    "explanation": "可管道操作符是纯函数，接收 Observable 并返回另一个 Observable。返回 Observable 被订阅前不做任何工作。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "@angular/core/rxjs-interop 的 takeUntilDestroyed 有助于防什么？",
    "options": [
      "重复的模板声明。",
      "注入上下文销毁时泄漏的订阅。",
      "独立组件缺失 NgModule 导入。",
      "不必要的计算信号重算。"
    ],
    "correctIndex": 1,
    "explanation": "takeUntilDestroyed 在关联 DestroyRef 销毁时完成订阅。许多组件场景下无需手动退订。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "哪个指令是 Angular 模板驱动表单的核心？",
    "options": [
      "FormBuilder",
      "FormArray",
      "NgModel",
      "HttpClient"
    ],
    "correctIndex": 2,
    "explanation": "模板驱动表单依赖 NgModel 和 ngForm 等指令从模板构建表单模型。响应式表单则在 TypeScript 中构建模型。",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "响应式表单中，哪个对象表示单个表单值及其验证状态？",
    "options": [
      "NgModel",
      "ActivatedRoute",
      "仅 NgForm",
      "FormControl"
    ],
    "correctIndex": 3,
    "explanation": "FormControl 包装一个值、其验证器，以及 touched、dirty 和 valid 等状态。FormGroup 与 FormArray 把控件组成为更大结构。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "现代 Angular 引入的类型化响应式表单有何益处？",
    "options": [
      "取消对验证器的需要。",
      "推断控件值，在读取 form.value 时减少强制转换。",
      "自动创建 HTTP 端点。",
      "让表单仅在无区域模式工作。"
    ],
    "correctIndex": 1,
    "explanation": "类型化表单为 FormControl、FormGroup 和 FormArray 提供泛型值类型。这提升编译期安全性，减少对表单值的无类型访问。",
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
    "question": "带 Validators.required 且值为空字符串的控件会发生什么？",
    "options": [
      "控件被禁用。",
      "其 errors 对象含 required 为 true，且 valid 为 false。",
      "Angular 自动把空字符串替换为 null。",
      "验证器抛错。"
    ],
    "correctIndex": 1,
    "explanation": "约束失败时内置验证器返回验证错误对象。空值不满足 Validators.required，所以控件带 required 错误而无效。",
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
    "question": "FormControl 上的异步验证器何时运行？",
    "options": [
      "仅模板解析期间。",
      "同步验证通过且值更新后。",
      "表单提交两次后才运行。",
      "独立控件从不运行。"
    ],
    "correctIndex": 1,
    "explanation": "Angular 在同步验证成功后运行异步验证器。所有异步验证完成前控件保持 PENDING。",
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
    "question": "@Injectable({ providedIn: \"root\" }) 是什么意思？",
    "options": [
      "该服务仅为每个组件元素注入器创建一次。",
      "该服务只能注入其他服务。",
      "该服务为每个 HTTP 请求实例化。",
      "该服务可从根环境注入器获得，未使用时可树摇。"
    ],
    "correctIndex": 3,
    "explanation": "providedIn root 把服务注册到根环境注入器。若无代码注入该服务，Angular 可将其摇掉。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "对多数 Angular 应用而言，哪个注入器层级正确？",
    "options": [
      "元素注入器可嵌于环境注入器之下，并可覆盖提供者。",
      "每个应用只有一个注入器，且提供者不可覆盖。",
      "NgModule 总为每个组件创建新元素注入器。",
      "信号存储在元素注入器中。"
    ],
    "correctIndex": 0,
    "explanation": "Angular 同时使用环境注入器与元素注入器。组件元素上的提供者可遮蔽更高注入器的提供者。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "独立组件如何使用另一个独立组件或指令文件中声明的指令？",
    "options": [
      "仅把两者声明在同一 NgModule 中。",
      "把该独立指令或组件加入其 imports 数组。",
      "调用 provideZoneChangeDetection。",
      "仅在根组件使用 viewProviders。"
    ],
    "correctIndex": 1,
    "explanation": "独立组件在 imports 中直接列出其模板依赖，包括独立组件、指令与管道。",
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
    "question": "现代 Angular 中 input 信号 API 提供什么？",
    "options": [
      "以调用该输入函数读取的响应式输入值。",
      "替代依赖注入令牌的机制。",
      "总是创建投影节点的指令。",
      "销毁后才发出的 Observable。"
    ],
    "correctIndex": 0,
    "explanation": "信号输入通过 getter 函数读取父绑定值。它们可设为必需、可设别名、可转换，并参与 Angular 跟踪。",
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
    "question": "哪种 API 是 Angular 声明组件输出的现代方式？",
    "options": [
      "仅服务内的 EventEmitter。",
      "read 设为 OutputRef 的 ViewChild。",
      "带 select 特性的 ng-content。",
      "@angular/core 的 output。"
    ],
    "correctIndex": 3,
    "explanation": "output 函数创建子组件可发出的 OutputRef。父组件用标准事件绑定语法绑定它。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Angular 中模型信号的主要用途是什么？",
    "options": [
      "仅为 HTTP 响应类型建模。",
      "以可写的类信号输入输出对支持双向绑定。",
      "备忘非纯管道结果。",
      "强制组件使用 OnPush。"
    ],
    "correctIndex": 1,
    "explanation": "模型信号创建可写的双向绑定 API。父组件可用香蕉盒语法，子组件可更新同一状态。",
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
    "question": "哪个钩子适合做依赖绑定输入的初始化工作？",
    "options": [
      "constructor",
      "ngOnDestroy",
      "ngOnInit",
      "ngAfterViewChecked"
    ],
    "correctIndex": 2,
    "explanation": "输入在 ngOnInit 运行前已设置，所以它是做依赖输入设置的好地方。构造函数通常应限于简单注入与字段设置。",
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
    "question": "ChangeDetectorRef.markForCheck 对 OnPush 组件做什么？",
    "options": [
      "立即同步运行变更检测。",
      "把组件及其祖先标记为需要将来检查。",
      "销毁组件视图。",
      "永久把组件转为默认变更检测。"
    ],
    "correctIndex": 1,
    "explanation": "markForCheck 安排 OnPush 视图在下一次变更检测通过时检查。它本身不立即运行变更检测。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "detectChanges 与 markForCheck 有何区别？",
    "options": [
      "detectChanges 立即为视图运行变更检测，markForCheck 仅标记它。",
      "detectChanges 仅标记祖先，markForCheck 总是立即运行。",
      "它们是相同别名。",
      "detectChanges 只能在服务中使用。"
    ],
    "correctIndex": 0,
    "explanation": "ChangeDetectorRef.detectChanges 立即检查视图。markForCheck 只标记视图，等待已安排的变更检测通过。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "testing"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Angular 水合在服务器端渲染期间解决什么问题？",
    "options": [
      "更快把 TypeScript 编译为 JavaScript。",
      "复用服务器渲染的 DOM，而不是丢弃并在客户端重建。",
      "取消对浏览器事件监听器的所有需要。",
      "让 HTTP 请求变同步。"
    ],
    "correctIndex": 1,
    "explanation": "水合把 Angular 运行时状态附加到服务器生成的 DOM。这保留初始标记，避免可见的重渲染闪烁。",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "change-detection"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Angular 路由定义中的 loadComponent 做什么？",
    "options": [
      "首次导航到该路由时惰性创建组件。",
      "每次导航创建新模块。",
      "启动时急切加载所有路由。",
      "禁用该路由的变更检测。"
    ],
    "correctIndex": 0,
    "explanation": "loadComponent 在路由激活时动态导入独立组件。无需 NgModule 包装即可实现路由级代码分割。",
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
    "question": "函数式 CanActivateFn 应返回什么来允许导航？",
    "options": [
      "undefined 总是允许导航。",
      "true 或 UrlTree 或它们之一的 Promise 或 Observable。",
      "描述目标路由的字符串。",
      "ComponentRef 实例。"
    ],
    "correctIndex": 1,
    "explanation": "函数式路由守卫返回布尔或 UrlTree，可选包裹在 Promise 或 Observable 中。UrlTree 使导航重定向。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "HttpInterceptorFn 起什么作用？",
    "options": [
      "编译前转换模板。",
      "仅在所有订阅完成后运行。",
      "用信号替代 HttpClient。",
      "可在委派给下一处理器前检查或转换 HttpRequest。"
    ],
    "correctIndex": 3,
    "explanation": "函数式拦截器接收请求和 next 函数。它们可克隆请求、检查响应、处理错误或短路链条。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "HttpClient 请求何时真正发送？",
    "options": [
      "HttpClient 被注入时。",
      "返回的 Observable 被订阅时。",
      "服务类声明时。",
      "仅应用完成水合时。"
    ],
    "correctIndex": 1,
    "explanation": "HttpClient 方法返回冷 Observable。请求在订阅时启动，每次新订阅创建新请求。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "纯 Angular 管道默认有何特性？",
    "options": [
      "输入未变时每个变更检测周期都重算。",
      "总是返回 Promise。",
      "只能注入路由守卫。",
      "仅其输入引用或原始值变化时重算。"
    ],
    "correctIndex": 3,
    "explanation": "纯管道被 Angular 缓存，仅当输入值按引用或原始比较变化时重跑。原地修改同一对象不会触发纯管道。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "定制现有元素的属性型指令，哪种选择器典型？",
    "options": [
      "app-root",
      "[appHighlight]",
      "ng-content",
      "@defer"
    ],
    "correctIndex": 1,
    "explanation": "属性型指令在方括号中用特性选择器。它们无需添加新的模板元素即可修改宿主元素。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "ngIf 等结构型指令在幕后做什么？",
    "options": [
      "仅为宿主元素添加 CSS 类。",
      "从模板创建或销毁嵌入视图。",
      "把所有内容投影插槽替换为注释。",
      "在 window 上注册全局事件监听器。"
    ],
    "correctIndex": 1,
    "explanation": "结构型指令接收 TemplateRef 与 ViewContainerRef。它们根据条件实例化或移除嵌入视图。",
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
    "question": "哪个 Angular DevTools 功能有助于检查组件树与变更检测工作？",
    "options": [
      "组件检查器与分析器。",
      "NgModule 编译器缓存查看器。",
      "仅 CLI 工作区生成器。",
      "HttpClient 请求重写器。"
    ],
    "correctIndex": 0,
    "explanation": "Angular DevTools 包含组件树检查器与变更检测分析器。分析器记录模板检查，帮助找出昂贵组件。",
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
    "question": "无完整外部仓库时，现代 Angular 中小本地状态的惯用方式是哪种？",
    "options": [
      "信号加计算值与 effect。",
      "仅直接操作 DOM。",
      "无提供者的 NgModule。",
      "仅模板中创建的 BehaviorSubject 实例。"
    ],
    "correctIndex": 0,
    "explanation": "信号提供可读的响应式状态，计算值从它派生，effect 同步副作用。更大应用仍可用 NgRx 等状态库。",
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
    "question": "TestBed.createComponent 返回什么？",
    "options": [
      "整个应用的 ModuleRef。",
      "公开组件实例与原生元素的 ComponentFixture。",
      "仅 NgZone 实例。",
      "已编译模板字符串。"
    ],
    "correctIndex": 1,
    "explanation": "TestBed.createComponent 为已配置组件创建 ComponentFixture。夹具公开 componentInstance、nativeElement 和 detectChanges。",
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
    "question": "Angular 创建该组件后，段落中会渲染什么？\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent {\n  count = signal(1);\n  constructor() { this.count.update(v => v + 2); this.count.update(v => v + 2); }\n}\n```",
    "options": [
      "<p>5</p>",
      "<p>3</p>",
      "<p>7</p>",
      "读取 signal 时出现运行时错误。"
    ],
    "correctIndex": 0,
    "explanation": "每次 update 都在当前值上加 2，因此 1 先变为 3，然后变为 5。插值会调用该 signal 并渲染其当前值。",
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
    "question": "会记录什么输出？\n\n```\nimport { computed, signal } from \"@angular/core\";\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\nconsole.log(doubled());\ncount.set(4);\nconsole.log(doubled());\n```",
    "options": [
      "2 然后 4",
      "4 然后 4",
      "4 然后 8",
      "undefined 然后 8"
    ],
    "correctIndex": 2,
    "explanation": "该 computed signal 两次读取 count。它先记住结果 4，然后在 count 被设为 4 后变为脏状态，并在下次读取时重新计算为 8。",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "effect 已经运行一次后再次调用 update()，会发生什么？\n\n```\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  value = signal(0);\n  constructor() { effect((onCleanup) => { this.value(); const id = setInterval(() => console.log(\"tick\"), 1000); onCleanup(() => clearInterval(id)); }); }\n  update() { this.value.set(this.value() + 1); }\n}\n```",
    "options": [
      "第二个 interval 启动，第一个继续运行。",
      "effect 再次运行前，会先清除上一个 interval。",
      "Angular 抛出错误，因为 effect 不能使用定时器。",
      "effect 在一次 signal 读取后永久停止。"
    ],
    "correctIndex": 1,
    "explanation": "该 effect 跟踪 value。Angular 会在重新运行 effect 前执行已注册的清理函数，因此上一个 interval 会被清除，并创建一个新的 interval。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "宿主组件会渲染什么？\n\n```\nimport { Component } from \"@angular/core\";\n@Component({ selector: \"app-card\", standalone: true, template: \"<section><ng-content></ng-content></section>\" })\nexport class CardComponent {}\n@Component({ selector: \"app-host\", standalone: true, imports: [CardComponent], template: \"<app-card><b>Hi</b></app-card>\" })\nexport class HostComponent {}\n```",
    "options": [
      "<section><b>Hi</b></section>",
      "<app-card><b>Hi</b></app-card>",
      "<section><ng-content><b>Hi</b></ng-content></section>",
      "报错，因为 ng-content 需要 select 属性。"
    ],
    "correctIndex": 0,
    "explanation": "b 元素会投影到 CardComponent 的 ng-content 插入点。ng-content 本身不会作为 DOM 元素渲染。",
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
    "question": "ngAfterViewInit 中会记录什么输出？\n\n```\nimport { AfterViewInit, Component, ElementRef, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #name value='Ada'>\" })\nexport class DemoComponent implements AfterViewInit {\n  @ViewChild('name') name?: ElementRef<HTMLInputElement>;\n  ngAfterViewInit() { console.log(this.name?.nativeElement.value); }\n}\n```",
    "options": [
      "Ada",
      "undefined",
      "空字符串",
      "编译错误，因为 #name 不是有效的查询目标。"
    ],
    "correctIndex": 0,
    "explanation": "模板引用变量是有效的 ViewChild 目标。该查询在 ngAfterViewInit 时已解析，input 的 value 属性为 Ada。",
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
    "question": "哪个 class 会被应用到组件的宿主元素？\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"[class.active]\": \"isActive()\" }, template: \"\" })\nexport class DemoComponent { isActive = signal(true); }\n```",
    "options": [
      "不应用任何 class。",
      "isActive",
      "active",
      "ng-host-active"
    ],
    "correctIndex": 2,
    "explanation": "宿主 class 绑定求值 isActive()，当结果为真时应用 active class。该 signal 当前返回 true。",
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
    "question": "段落中会渲染什么？\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (user(); as u) { <p>{{ u }}</p> } @else { <p>None</p> }\" })\nexport class DemoComponent { user = signal(\"\"); }\n```",
    "options": [
      "<p></p>",
      "<p>u</p>",
      "编译错误，因为 user 是一个 signal。",
      "<p>None</p>"
    ],
    "correctIndex": 3,
    "explanation": "空字符串为假值，因此会渲染 @else 分支。只有当条件为真时，别名 u 才会被赋予该值。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "模板会渲染什么？\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@for (item of items(); track item.id) { <span>{{ item.name }}</span> }\" })\nexport class DemoComponent {\n  items = signal([{ id: 1, name: \"A\" }, { id: 2, name: \"B\" }]);\n}\n```",
    "options": [
      "<span>A</span><span>B</span>",
      "<span>1</span><span>2</span>",
      "什么都不渲染，因为 track 必须使用字符串值。",
      "一个包含对象描述的 span。"
    ],
    "correctIndex": 0,
    "explanation": "@for 块为每个 item 创建一个 span，并插值渲染 item.name。track 表达式仅使用 id 来标识视图，不会被渲染出来。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { FormControl, FormGroup } from \"@angular/forms\";\nconst form = new FormGroup({ name: new FormControl(\"Ada\") });\nconsole.log(form.value);\nform.controls.name.setValue(\"Grace\");\nconsole.log(form.getRawValue());\n```",
    "options": [
      "{ name: \"Ada\" } 然后 { name: \"Ada\" }",
      "{ name: null } 然后 { name: \"Grace\" }",
      "{ name: \"Ada\" } 然后 { name: \"Grace\" }",
      "编译错误，因为 FormGroup 需要 FormBuilder。"
    ],
    "correctIndex": 2,
    "explanation": "FormGroup.value 反映控件的初始值。setValue 更新了 FormControl，getRawValue 返回当前分组的值。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "用户在输入框中输入 milk 后，query 的值是什么？\n\n```\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ standalone: true, imports: [FormsModule], template: \"<input name='q' [(ngModel)]='query'>\" })\nexport class DemoComponent { query = \"tea\"; }\n```",
    "options": [
      "tea",
      "一个 FormGroup 实例",
      "undefined",
      "milk"
    ],
    "correctIndex": 3,
    "explanation": "双向 ngModel 绑定将用户输入写回 query 属性。其初始值为 tea，但输入会将其替换为 milk。",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { FormControl, Validators } from \"@angular/forms\";\nconst c = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\nconsole.log(c.errors);\n```",
    "options": [
      "null",
      "{ required: true }",
      "{ required: true, minlength: { requiredLength: 3, actualLength: 0 } }",
      "{ minlength: { requiredLength: 3, actualLength: 0 } }"
    ],
    "correctIndex": 2,
    "explanation": "空字符串同时未通过两个验证器。Angular 将它们的结果合并为一个 errors 对象，其中包含 required 和 minlength 条目。",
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
    "question": "会记录什么输出？\n\n```\nimport { Observable } from \"rxjs\";\nconst obs$ = new Observable<number>(sub => { console.log(\"run\"); sub.next(1); sub.complete(); });\nobs$.subscribe(v => console.log(v));\nobs$.subscribe(v => console.log(v));\n```",
    "options": [
      "run, 1, run, 1",
      "run, 1",
      "run, 1, 1",
      "什么都不输出，因为 Observable 在订阅前就完成了。"
    ],
    "correctIndex": 0,
    "explanation": "这是冷 Observable，因此每次订阅都会创建新的生产者。两次订阅都会先记录 run，然后记录 1。",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nsubject.subscribe(v => console.log(\"A\", v));\nsubject.next(1);\nsubject.subscribe(v => console.log(\"B\", v));\nsubject.next(2);\n```",
    "options": [
      "A 1, B 1, A 2, B 2",
      "A 2, B 2",
      "A 1, B 2",
      "A 1, A 2, B 2"
    ],
    "correctIndex": 3,
    "explanation": "普通 Subject 不会重放过去的值。订阅者 A 接收 1 和 2，而订阅者 B 只在订阅后接收 2。",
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
    "question": "会记录什么输出？\n\n```\nimport { BehaviorSubject } from \"rxjs\";\nconst subject = new BehaviorSubject<number>(0);\nsubject.subscribe(v => console.log(v));\nsubject.next(2);\n```",
    "options": [
      "只有 2",
      "只有 0",
      "调用 complete 前没有输出",
      "0 然后 2"
    ],
    "correctIndex": 3,
    "explanation": "BehaviorSubject 会立即向新订阅者发送其当前值。订阅者先接收 0，然后接收下一个值 2。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "observables"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { ReplaySubject } from \"rxjs\";\nconst subject = new ReplaySubject<number>(1);\nsubject.next(1);\nsubject.next(2);\nsubject.subscribe(v => console.log(v));\n```",
    "options": [
      "1 然后 2",
      "什么都不输出",
      "2",
      "编译错误，因为缓冲区大小必须为零。"
    ],
    "correctIndex": 2,
    "explanation": "缓冲区大小为 1 的 ReplaySubject 只存储最近的值。迟到的订阅者接收 2，不会接收 1。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { of } from \"rxjs\";\nimport { filter, map } from \"rxjs/operators\";\nof(1, 2, 3, 4).pipe(filter(n => n % 2 === 0), map(n => n * 10)).subscribe(v => console.log(v));\n```",
    "options": [
      "20 然后 40",
      "10 然后 20 然后 30 然后 40",
      "2 然后 4",
      "什么都不输出，因为 filter 在订阅完成后运行。"
    ],
    "correctIndex": 0,
    "explanation": "值按顺序流经各个操作符。filter 保留 2 和 4，然后 map 将它们乘以 10，得到 20 和 40。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "组件销毁后会发生什么？\n\n```\nimport { Component, DestroyRef, inject } from \"@angular/core\";\nimport { takeUntilDestroyed } from \"@angular/core/rxjs-interop\";\nimport { interval } from \"rxjs\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  private destroyRef = inject(DestroyRef);\n  constructor() { interval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => console.log(\"tick\")); }\n}\n```",
    "options": [
      "interval 会一直持续到浏览器标签页关闭。",
      "订阅完成，不再记录后续的 tick。",
      "Angular 在销毁期间抛出错误。",
      "interval 的速度加倍。"
    ],
    "correctIndex": 1,
    "explanation": "takeUntilDestroyed 使用所提供的 DestroyRef，在组件销毁时完成订阅。后续的 interval 发射不会再到达订阅者。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "哪个注入器向 DemoComponent 提供 LoggerService？\n\n```\nimport { Component, Injectable } from \"@angular/core\";\n@Injectable({ providedIn: \"root\" })\nexport class LoggerService {}\n@Component({ standalone: true, providers: [LoggerService], template: \"\" })\nexport class DemoComponent { constructor(readonly logger: LoggerService) {} }\n```",
    "options": [
      "根注入器，因为 providedIn root 始终优先。",
      "没有注入器，因为独立组件不能有 providers。",
      "由 providers 数组创建的组件元素注入器。",
      "只有 HttpClient 注入器。"
    ],
    "correctIndex": 2,
    "explanation": "组件的 providers 数组将 LoggerService 注册在组件元素注入器上。该提供者会覆盖该组件及其子组件的根注册。",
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
    "question": "段落中会渲染什么？\n\n```\nimport { Component } from \"@angular/core\";\nimport { NgIf } from \"@angular/common\";\n@Component({ standalone: true, imports: [NgIf], template: \"<p *ngIf='true'>OK</p>\" })\nexport class DemoComponent {}\n```",
    "options": [
      "什么都不渲染，因为独立组件不能导入 NgIf。",
      "编译错误，因为 *ngIf 需要一个变量。",
      "<p *ngIf=\"true\">OK</p>",
      "<p>OK</p>"
    ],
    "correctIndex": 3,
    "explanation": "NgIf 已被导入，字面量 true 条件会创建嵌入视图。该结构型指令本身不会出现在渲染后的 DOM 中。",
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
    "question": "当父组件使用 <app-child label=\"Hello\"></app-child> 时，子组件会渲染什么？\n\n```\nimport { Component, input } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<p>{{ label() }}</p>\" })\nexport class ChildComponent { label = input(\"default\"); }\n```",
    "options": [
      "<p>Hello</p>",
      "<p>default</p>",
      "编译错误，因为 input 没有 setter。",
      "<p>label</p>"
    ],
    "correctIndex": 0,
    "explanation": "父组件属性将 label 输入绑定为 Hello。在模板中调用 label() 可读取当前输入值。",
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
    "question": "点击按钮时会发出什么载荷？\n\n```\nimport { Component, output } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<button (click)='save.emit(1)'>Save</button>\" })\nexport class ChildComponent { save = output<number>(); }\n```",
    "options": [
      "undefined",
      "DOM 点击事件",
      "1",
      "编译错误，因为 output 需要 EventEmitter。"
    ],
    "correctIndex": 2,
    "explanation": "模板显式调用 save.emit 并传入数字 1。output 返回一个带类型的 OutputRef，可在不手动创建 EventEmitter 的情况下支持 emit。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "如果父组件绑定 [(value)]=\"name\"，且子组件调用 this.value.set(\"Ada\")，name 会变成什么？\n\n```\nimport { Component, model } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ selector: \"app-child\", standalone: true, imports: [FormsModule], template: \"<input [(ngModel)]='value'>\" })\nexport class ChildComponent { value = model(\"\"); }\n```",
    "options": [
      "空字符串",
      "Ada",
      "undefined",
      "字符串 [object Object]"
    ],
    "correctIndex": 1,
    "explanation": "model signal 通过一个输入和一个输出实现双向绑定。调用 set 会发出新值，从而将父组件属性更新为 Ada。",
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
    "question": "ngAfterViewInit 中会记录什么输出？\n\n```\nimport { AfterViewInit, Component, ElementRef, signal, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (show()) { <p #p>Hi</p> }\" })\nexport class DemoComponent implements AfterViewInit {\n  show = signal(true);\n  @ViewChild('p') p?: ElementRef<HTMLElement>;\n  ngAfterViewInit() { console.log(this.p?.nativeElement.textContent); }\n}\n```",
    "options": [
      "undefined",
      "空字符串",
      "编译错误，因为 #p 位于 @if 内部。",
      "Hi"
    ],
    "correctIndex": 3,
    "explanation": "视图初始化时条件为真，因此 p 元素存在，静态 false 查询可以解析到它。其文本内容为 Hi。",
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
    "question": "定时器触发并经过一次变更检测后，段落包含什么？\n\n```\nimport { ChangeDetectionStrategy, ChangeDetectorRef, Component } from \"@angular/core\";\n@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: \"<p>{{ value }}</p>\" })\nexport class DemoComponent {\n  value = \"A\";\n  constructor(cd: ChangeDetectorRef) { setTimeout(() => { this.value = \"B\"; cd.markForCheck(); }, 0); }\n}\n```",
    "options": [
      "<p>B</p>",
      "<p>A</p>",
      "错误，因为 OnPush 禁止使用 setTimeout。",
      "不渲染任何段落。"
    ],
    "correctIndex": 0,
    "explanation": "setTimeout 回调更改了 value，并通过 markForCheck 将 OnPush 视图标记为脏。下一次变更检测会渲染 B。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "没有 Zone.js 时会渲染什么？\n\n```\nimport { bootstrapApplication, Component, provideExperimentalZonelessChangeDetection, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class AppComponent { count = signal(0); constructor() { this.count.set(7); } }\nbootstrapApplication(AppComponent, { providers: [provideExperimentalZonelessChangeDetection()] });\n```",
    "options": [
      "<p>0</p>",
      "不渲染段落，因为无区域模式会忽略 signal。",
      "<p>7</p>",
      "运行时错误，因为启动需要 Zone.js。"
    ],
    "correctIndex": 2,
    "explanation": "即使在无区域模式下，signal 写入也会通知 Angular。构造函数中的 set 在初始渲染前将值从 0 改为 7。",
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
    "question": "GET 请求何时发送？\n\n```\nimport { HttpClient } from \"@angular/common/http\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  constructor(private http: HttpClient) { this.http.get<unknown[]>(\"/api/users\").subscribe(users => console.log(users.length)); }\n}\n```",
    "options": [
      "声明 DemoComponent 时。",
      "编译应用时。",
      "在构造函数中调用 subscribe 时。",
      "仅在组件销毁时。"
    ],
    "correctIndex": 2,
    "explanation": "HttpClient.get 返回冷 Observable。只有调用 subscribe 时请求才会开始，这里是在构造函数中调用的。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "下一个处理函数会接收到什么？\n\n```\nimport { HttpInterceptorFn } from \"@angular/common/http\";\nexport const authInterceptor: HttpInterceptorFn = (req, next) => next(req.clone({ setHeaders: { Authorization: \"Bearer t\" } }));\n```",
    "options": [
      "没有 Authorization 头部的原始请求。",
      "Promise，而不是 Observable。",
      "带有 Authorization 头部的克隆请求。",
      "在发送任何请求之前的响应对象。"
    ],
    "correctIndex": 2,
    "explanation": "HttpRequest 是不可变的，因此 clone 会创建一个修改后的副本。setHeaders 在请求传给下一个处理函数前添加 Authorization 头。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "该守卫返回 false 时会发生什么？\n\n```\nimport { CanDeactivateFn } from \"@angular/router\";\nexport const canLeave: CanDeactivateFn<{ canLeave(): boolean }> = (component) => component.canLeave();\n```",
    "options": [
      "导航被取消。",
      "导航自动继续到上一个路由。",
      "Angular 重新加载应用。",
      "组件立即被销毁。"
    ],
    "correctIndex": 0,
    "explanation": "CanDeactivateFn 返回 false 会阻止离开当前路由。返回 true 则允许导航继续。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "./admin.component 何时获取？\n\n```\nexport const routes = [{ path: \"admin\", loadComponent: () => import(\"./admin.component\").then(m => m.AdminComponent) }];\n```",
    "options": [
      "每个应用启动时。",
      "仅在 TypeScript 编译期间。",
      "首次导航到 admin 路由时。",
      "仅在用户退出登录后。"
    ],
    "correctIndex": 2,
    "explanation": "loadComponent 会推迟动态导入，直到该路由被激活。这会为独立的 AdminComponent 创建一个懒加载块。",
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
    "question": "给定 title = \"Hi\"，<p>{{ title | exclaim }}</p> 会渲染什么？\n\n```\nimport { Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"exclaim\", standalone: true })\nexport class ExclaimPipe implements PipeTransform { transform(value: string) { return value + \"!\"; } }\n```",
    "options": [
      "<p>Hi</p>",
      "<p>Hi!</p>",
      "编译错误，因为独立管道不能用于模板。",
      "<p>value + !</p>"
    ],
    "correctIndex": 1,
    "explanation": "管道的 transform 接收 Hi 并追加一个感叹号。插值将转换后的字符串渲染到段落中。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "点击时执行 push() 且没有重新赋值数组，纯管道的 transform 会在变更检测时再次运行吗？\n\n```\nimport { Component, Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"join\", standalone: true })\nexport class JoinPipe implements PipeTransform { transform(value: string[]) { console.log(\"run\"); return value.join(\",\"); } }\n@Component({ standalone: true, imports: [JoinPipe], template: \"{{ items | join }}\" })\nexport class DemoComponent { items = [\"A\"]; push() { this.items.push(\"B\"); } }\n```",
    "options": [
      "会，因为变更检测总是重新运行纯管道。",
      "会，因为数组按内容比较。",
      "不会，但渲染文本会自动变为 A,B。",
      "不会，因为输入数组引用没有变化。"
    ],
    "correctIndex": 3,
    "explanation": "纯管道仅在输入引用或原始值变化时重新计算。向同一数组 push 不会改变引用，因此 Angular 会重用缓存的结果。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "段落会获得什么内联样式？\n\n```\nimport { Directive } from \"@angular/core\";\n@Directive({ selector: \"[highlight]\", standalone: true, host: { \"[style.background]\": \"color\" } })\nexport class HighlightDirective { color = \"yellow\"; }\ntemplate: \"<p highlight>Hi</p>\"\n```",
    "options": [
      "background: yellow",
      "background: color",
      "class: highlight",
      "没有样式，因为宿主绑定需要组件。"
    ],
    "correctIndex": 0,
    "explanation": "属性选择器匹配 p 元素。宿主样式绑定读取 color 字段，并将 yellow 应用为背景。",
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
    "question": "模板会渲染什么？\n\n```\nimport { Directive, TemplateRef, ViewContainerRef } from \"@angular/core\";\n@Directive({ selector: \"[appIf]\", standalone: true })\nexport class AppIfDirective {\n  constructor(vc: ViewContainerRef, tpl: TemplateRef<unknown>) { vc.createEmbeddedView(tpl); }\n}\ntemplate: \"<p *appIf>Shown</p>\"\n```",
    "options": [
      "什么都不渲染，因为没有提供条件。",
      "编译错误，因为 *appIf 需要一个值。",
      "Shown",
      "文本 TemplateRef"
    ],
    "correctIndex": 2,
    "explanation": "星号语法会解糖为一个嵌入模板，指令以 TemplateRef 形式接收它。指令创建了嵌入视图，因此段落渲染出 Shown。",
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
    "question": "在组件宿主元素上点击两次后会渲染什么？\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"(click)\": \"count.set(count() + 1)\" }, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(0); }\n```",
    "options": [
      "<p>0</p>",
      "编译错误，因为 host 不能监听 click。",
      "<p>1</p>",
      "<p>2</p>"
    ],
    "correctIndex": 3,
    "explanation": "每次宿主点击都将 signal 加一。两次点击后 signal 为 2，插值渲染更新后的值。",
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
    "question": "会记录什么输出？\n\n```\nimport { computed, signal } from \"@angular/core\";\nconst a = signal(1);\nconst b = signal(2);\nconst sum = computed(() => a() + b());\na.set(5);\nconsole.log(sum());\n```",
    "options": [
      "3",
      "6",
      "8",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "该 computed signal 读取 a 和 b。a 变为 5 后，下次读取会重新计算 5 + 2，并记录 7。",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "假设 effect 已在初始阶段刷新，调用 update() 并再次刷新后会记录什么输出？\n\n```\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  a = signal(1);\n  b = signal(10);\n  constructor() { effect(() => console.log(this.a() + this.b())); }\n  update() { this.b.set(2); }\n}\n```",
    "options": [
      "11 然后 3",
      "11 然后 11",
      "只有 3",
      "没有输出，因为 effect 不能读取两个 signal。"
    ],
    "correctIndex": 0,
    "explanation": "该 effect 跟踪 a 和 b。初始和为 11，将 b 改为 2 后会安排重新运行并记录 3。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { signal } from \"@angular/core\";\nconst items = signal([\"A\"]);\nitems.update(list => [...list, \"B\"]);\nconsole.log(items().length, items().join(\"\"));\n```",
    "options": [
      "1 A",
      "编译错误，因为 signal 不能保存数组。",
      "2 A,B",
      "2 AB"
    ],
    "correctIndex": 3,
    "explanation": "update 接收当前数组并返回一个在末尾追加 B 的新数组。signal 随后保存两个条目，无分隔符的 join 得到 AB。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { toSignal } from \"@angular/core/rxjs-interop\";\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nconst value = toSignal(subject, { initialValue: 0 });\nconsole.log(value()); subject.next(3); console.log(value());\n```",
    "options": [
      "undefined 然后 3",
      "编译错误，因为 toSignal 需要 EffectRef。",
      "0 然后 0",
      "0 然后 3"
    ],
    "correctIndex": 3,
    "explanation": "toSignal 将流的最新值公开为 signal。设置 initialValue 为 0 后，在发出任何值前读取返回 0，在 next(3) 后读取返回 3。",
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
    "question": "会记录什么输出？\n\n```\nimport { of } from \"rxjs\";\nimport { switchMap } from \"rxjs/operators\";\nof(1, 2).pipe(switchMap(n => of(n * 10))).subscribe(v => console.log(v));\n```",
    "options": [
      "10",
      "1 然后 2",
      "只有 20",
      "10 然后 20"
    ],
    "correctIndex": 3,
    "explanation": "switchMap 将每个源值投影为 of(n * 10)。每个内部 Observable 同步完成，因此两个投影值 10 和 20 都会被记录。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { of } from \"rxjs\";\nimport { concatMap } from \"rxjs/operators\";\nof(1, 2).pipe(concatMap(n => of(n, n + 1))).subscribe(v => console.log(v));\n```",
    "options": [
      "1, 2, 2, 3",
      "1, 2",
      "2, 3",
      "1, 3, 2, 4"
    ],
    "correctIndex": 0,
    "explanation": "concatMap 依次订阅内部 Observable。第一个发出 1 和 2，然后第二个发出 2 和 3。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { of } from \"rxjs\";\nimport { shareReplay } from \"rxjs/operators\";\nconst src$ = of(1).pipe(shareReplay(1));\nsrc$.subscribe(v => console.log(\"A\", v));\nsrc$.subscribe(v => console.log(\"B\", v));\n```",
    "options": [
      "只有 A 1",
      "A 1 然后 B 1 然后 A 1",
      "A 1 然后 B 1",
      "什么都不输出，因为 of 已经是共享的。"
    ],
    "correctIndex": 2,
    "explanation": "第一次订阅激活源并记录 A 1。shareReplay 缓冲了该值，因此第二次订阅接收 B 1 而不会重新运行源。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "五秒后会记录什么输出？\n\n```\nimport { interval } from \"rxjs\";\nconst sub = interval(1000).subscribe(v => console.log(v));\nsub.unsubscribe();\n```",
    "options": [
      "0, 1, 2, 3, 4",
      "没有输出",
      "只有 0",
      "错误，因为 interval 不能取消订阅。"
    ],
    "correctIndex": 1,
    "explanation": "unsubscribe 会立即断开订阅者。由于断开之前没有发生 interval 发射，因此不会记录任何值。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"\");\nconsole.log(c.valid, c.invalid);\n```",
    "options": [
      "true false",
      "true true",
      "undefined undefined",
      "false true"
    ],
    "correctIndex": 3,
    "explanation": "空字符串仍是一个值，且没有配置验证器。由于可能会添加验证器，没有验证器的控件 valid 为 false、invalid 为 true。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nconsole.log(c.pristine);\nc.markAsDirty();\nconsole.log(c.dirty);\n```",
    "options": [
      "先 true 后 true",
      "先 false 后 true",
      "先 true 后 false",
      "先 false 后 false"
    ],
    "correctIndex": 0,
    "explanation": "新控件是 pristine，因为用户尚未更改它。markAsDirty 将 dirty 设为 true，并使 pristine 保持为 false。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nc.markAsTouched();\nconsole.log(c.touched, c.untouched);\n```",
    "options": [
      "false true",
      "false false",
      "true false",
      "true true"
    ],
    "correctIndex": 2,
    "explanation": "markAsTouched 将 touched 设为 true。untouched 标志是其反值，因此变为 false。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\", { nonNullable: true });\nc.reset(\"B\");\nconsole.log(c.value);\n```",
    "options": [
      "null",
      "A",
      "B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "reset 接受显式的表单状态。传入 B 会将 nonNullable 控件的值重置为 B，而不是 null。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "会记录什么输出？\n\n```\nimport { FormArray, FormControl } from \"@angular/forms\";\nconst fa = new FormArray([new FormControl(\"A\", { nonNullable: true })]);\nfa.push(new FormControl(\"B\", { nonNullable: true }));\nconsole.log(fa.length, fa.getRawValue().join(\"\"));\n```",
    "options": [
      "1 A",
      "2 AB",
      "1 AB",
      "2 A,B"
    ],
    "correctIndex": 1,
    "explanation": "push 向 FormArray 添加了第二个控件。getRawValue 返回两个字符串值，无分隔符的 join 得到 AB。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "点击 Go 后会记录什么输出？\n\n```\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #box value='Hi'> <button (click)='log(box.value)'>Go</button>\" })\nexport class DemoComponent { log(value: string) { console.log(value); } }\n```",
    "options": [
      "Hi",
      "undefined",
      "box",
      "编译错误，因为不能将本地引用传给方法。"
    ],
    "correctIndex": 0,
    "explanation": "#box 引用指向 input 元素。点击处理函数传入 box.value，其 value 属性为 Hi。",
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
    "question": "段落会渲染什么？\n\n```\nimport { NgClass } from \"@angular/common\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, imports: [NgClass], template: \"<p [ngClass]='{ active: isActive }'>Hi</p>\" })\nexport class DemoComponent { isActive = true; }\n```",
    "options": [
      "<p>Hi</p>",
      "<p class=\"isActive\">Hi</p>",
      "<p class=\"active\">Hi</p>",
      "编译错误，因为 NgClass 需要数组。"
    ],
    "correctIndex": 2,
    "explanation": "NgClass 接受一个对象，其中为真的键会成为类名。isActive 为 true，因此 active class 会应用到该段落。",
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
    "question": "detectChanges 后会记录什么输出？\n\n```\nimport { Component, signal } from \"@angular/core\";\nimport { TestBed } from \"@angular/core/testing\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(1); }\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.componentInstance.count.set(2);\nfixture.detectChanges();\nconsole.log(fixture.nativeElement.textContent.trim());\n```",
    "options": [
      "1",
      "错误，因为独立组件不能导入到 TestBed。",
      "{{ count() }}",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "fixture 创建了该组件，测试在检查视图前更新了 signal。detectChanges 将当前值 2 渲染到段落中。",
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
    "question": "响应式表单中，对于值 abc，Validators.minLength(4) 会报告什么？",
    "options": [
      "控件有效，因为该值不为空",
      "键为 minlength 且 requiredLength 为 4 的错误",
      "缺少必填项的错误，因为该值太短",
      "异常，因为验证器不能接受参数"
    ],
    "correctIndex": 1,
    "explanation": "当值长度低于配置的最小值时，MinLengthValidator 会失败。Angular 在键 minlength（不是 minLength）下报告该错误，并包含 requiredLength 和 actualLength。",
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
    "question": "同步 Angular 表单验证器在控件有效时必须返回什么？",
    "options": [
      "null",
      "undefined",
      "空的 ValidationErrors 对象",
      "true"
    ],
    "correctIndex": 0,
    "explanation": "同步验证器在验证通过时返回 null。验证失败时返回一个 ValidationErrors 对象。",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "RouterOutlet 在 Angular 模板中做什么？",
    "options": [
      "为该路由创建一个 HttpClient 实例。",
      "为导航注册全局错误处理函数。",
      "充当占位符，Angular 在此处渲染被激活的路由组件。",
      "将路由参数转换为表单控件。"
    ],
    "correctIndex": 2,
    "explanation": "RouterOutlet 是一个指令，用于标记路由器渲染当前已激活路由对应组件的位置。嵌套的 outlet 支持子路由。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "components"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "为什么空路径重定向通常使用 pathMatch full？",
    "options": [
      "使重定向变为异步。",
      "禁用该重定向的路由守卫。",
      "强制仅当整个剩余 URL 为空时才匹配重定向。",
      "允许重定向匹配每个子路径段。"
    ],
    "correctIndex": 2,
    "explanation": "如果不使用 pathMatch full，空路径路由可能匹配更长 URL 的前缀。设置 pathMatch full 后，该重定向仅适用于空 URL。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "CanActivateFn 守卫返回 UrlTree 时会发生什么？",
    "options": [
      "当前导航被取消，Angular 导航到该 URL。",
      "该守卫被视为抛出错误。",
      "路由被激活，UrlTree 被渲染到 RouterOutlet 中。",
      "Angular 重试同一导航，直到守卫返回 true。"
    ],
    "correctIndex": 1,
    "explanation": "返回 UrlTree 会取消当前导航并开始到该树目标的新导航。返回 false 只是取消导航。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "哪个守卫可以阻止某条路由被匹配，从而允许另一条路由匹配？",
    "options": [
      "CanDeactivateFn",
      "CanMatchFn",
      "ResolveFn",
      "CanActivateChildFn"
    ],
    "correctIndex": 1,
    "explanation": "CanMatchFn 控制路由器在匹配期间是否考虑某条路由。返回 false 会跳过该路由，以便评估后面的路由。",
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
    "question": "哪个守卫会在父路由的任何子路由被激活之前运行？",
    "options": [
      "canActivateChild",
      "canDeactivate",
      "resolve",
      "canLoad"
    ],
    "correctIndex": 0,
    "explanation": "canActivateChild 守卫检查父路由下每个子路由的激活。它适用于整个路由区域的权限检查。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "路由配置中 loadComponent 与 loadChildren 的主要区别是什么？",
    "options": [
      "loadComponent 仅适用于 NgModule，而 loadChildren 仅适用于独立组件。",
      "loadComponent 运行守卫，而 loadChildren 跳过守卫。",
      "loadComponent 仅用于懒加载 CSS 文件，而 loadChildren 加载模板。",
      "loadComponent 懒加载单个独立组件，而 loadChildren 懒加载一组路由定义。"
    ],
    "correctIndex": 3,
    "explanation": "loadComponent 返回独立组件类的 Promise。loadChildren 返回路由定义的 Promise，路由器将其加入配置。",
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
    "question": "Angular 路由中的 PreloadAllModules 策略做什么？",
    "options": [
      "禁用所有懒加载。",
      "在 index.html 之前下载应用的每个资源。",
      "在初始导航后在后台获取懒加载的路由块。",
      "在构建时将懒加载路由转换为急切的 NgModule 导入。"
    ],
    "correctIndex": 2,
    "explanation": "PreloadAllModules 在初始导航完成后预加载懒加载路由块。这可在不阻塞首屏渲染的情况下加快后续导航。",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "哪种签名描述了现代 Angular 中的函数式 HTTP 拦截器？",
    "options": [
      "接收 HttpRequest 和 HttpHandlerFn 并返回 HttpEvent 的 Observable 的函数。",
      "仅接收 HttpResponse 并返回 void 的函数。",
      "必须实现 OnDestroy 并提供 HttpClient 的类。",
      "接收 Injector 和 HttpHandler 并返回 Promise 的函数。"
    ],
    "correctIndex": 0,
    "explanation": "函数式 HttpInterceptorFn 接收传出请求和下一个处理函数。它返回 Observable，因此可以转换请求、响应或错误。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "使用 provideHttpClient(withInterceptors([a, b])) 时，成功请求时拦截器的顺序是什么？",
    "options": [
      "a 运行在响应上，b 运行在请求上。",
      "只有 b 运行，因为后面的拦截器会替换前面的。",
      "Angular 对请求和响应都按注册的逆序运行两者。",
      "a 先看到传出请求，然后是 b；响应先经过 b 再经过 a。"
    ],
    "correctIndex": 3,
    "explanation": "注册的拦截器按给定的顺序形成链。请求按 a 然后 b 流过，响应按 b 然后 a 返回。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "HttpClient.get 默认向订阅者返回什么？",
    "options": [
      "原始 XMLHttpRequest 对象。",
      "会发出已解析响应体的 Observable。",
      "解析为完整 HttpResponse 的 Promise。",
      "包含请求头的 BehaviorSubject。"
    ],
    "correctIndex": 1,
    "explanation": "HttpClient.get 发送 GET 请求并返回 Observable。默认情况下 Angular 假定为 JSON，并发出已解析的响应体。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "如何使用 HttpParams 添加查询参数？",
    "options": [
      "在调用 get 之前直接赋值 params.page = 2。",
      "向 HttpClient 传入普通字符串如 params: \"page=2\"。",
      "调用 params.set 并赋值返回的 HttpParams，因为 HttpParams 是不可变的。",
      "在调用 get 之前将 params 对象包装在 BehaviorSubject 中。"
    ],
    "correctIndex": 2,
    "explanation": "HttpParams 方法返回新的不可变实例。在将结果传给请求之前，先赋值 set 或 append 的结果。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "在现代 Angular 项目中，ng generate component card --standalone 会创建什么？",
    "options": [
      "独立组件类、模板、样式表和 spec 文件。",
      "仅声明该组件的 NgModule。",
      "名为 card 的路由守卫。",
      "仅一个懒加载路由文件。"
    ],
    "correctIndex": 0,
    "explanation": "组件 schematics 在请求时会使用独立元数据创建组件文件。除非跳过，它还会创建一个 spec 文件。",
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
    "question": "哪个 Angular CLI 命令构建优化的生产包？",
    "options": [
      "ng serve --open",
      "ng test --watch=false",
      "ng lint --fix",
      "ng build --configuration production"
    ],
    "correctIndex": 3,
    "explanation": "ng build 编译应用，production 配置会应用打包和压缩等优化。",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "独立组件应如何提供给 TestBed？",
    "options": [
      "在 declarations 中列出它。",
      "将它添加到 providers。",
      "在 imports 中导入它。",
      "不带参数调用 TestBed.overrideComponent。"
    ],
    "correctIndex": 2,
    "explanation": "独立组件因声明了自身依赖而被导入测试模块。它们不会声明在 TestBed 的 declarations 中。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "standalone"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "HttpTestingController.expectOne 做什么？",
    "options": [
      "向网络发送真实请求。",
      "断言恰好发出一个匹配请求，并返回 TestRequest。",
      "创建一个新的 HttpClient 实例。",
      "仅模拟变更检测。"
    ],
    "correctIndex": 1,
    "explanation": "expectOne 检查打开的请求，除非恰好有一个与期望匹配，否则测试失败。返回的 TestRequest 可以被 flush 或报错。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Angular 中集中状态存储的主要优势是什么？",
    "options": [
      "通过显式更新实现单一可预测的状态容器。",
      "为每个组件自动作用域 CSS。",
      "默认缓存 HTTP 响应。",
      "提前编译模板。"
    ],
    "correctIndex": 0,
    "explanation": "存储将应用状态集中起来，并通过显式动作或更新函数改变状态。这使数据流更易观察和测试。",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "哪项说法最准确地描述 NgRx reducer？",
    "options": [
      "为每个动作调用 HTTP 端点。",
      "存储组件模板。",
      "自动从模板分发动作。",
      "接收状态和动作并返回状态的纯函数。"
    ],
    "correctIndex": 3,
    "explanation": "NgRx reducers 是纯函数。它们为动作返回新状态，不产生副作用，也不修改先前的状态。",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "NgRx 中的 createSelector 提供什么？",
    "options": [
      "执行副作用的服务。",
      "会修改状态的 reducer 别名。",
      "从存储状态派生数据的记忆化函数。",
      "组件生命周期钩子。"
    ],
    "correctIndex": 2,
    "explanation": "选择器从存储状态派生视图数据，并对上一次结果进行记忆化。只有当其输入选择器产生改变的值时，投影函数才会重新运行。",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "哪个 Angular 动画构造为模板元素声明命名状态和过渡？",
    "options": [
      "style",
      "trigger",
      "bootstrapApplication",
      "NgForm"
    ],
    "correctIndex": 1,
    "explanation": "trigger 在一个名称下组织状态和过渡，该名称可在模板中绑定。style 和 transition 函数定义该触发器内部的变化内容。",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "从 void 到 * 的过渡针对哪些元素？",
    "options": [
      "进入视图的元素。",
      "离开视图的元素。",
      "输入未变化的元素。",
      "仅路由组件。"
    ],
    "correctIndex": 0,
    "explanation": "void 状态表示元素不属于视图。当元素进入时，void 到通配符的过渡会运行。",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Angular 服务器渲染应用中的客户端水合是什么？",
    "options": [
      "禁用客户端 JavaScript。",
      "在浏览器中重新编译服务器包。",
      "在显示前移除所有服务器渲染的文本。",
      "重用服务器渲染的 DOM 并附加客户端行为。"
    ],
    "correctIndex": 3,
    "explanation": "水合会使现有的服务器 DOM 可交互，而不是销毁并重建它。这可保留渲染内容并避免可见闪烁。",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "哪个提供者在使用 SSR 的浏览器 Angular 应用中启用客户端水合？",
    "options": [
      "provideRouter([])",
      "provideHttpClient()",
      "provideClientHydration()",
      "provideZoneChangeDetection({ eventCoalescing: true })"
    ],
    "correctIndex": 2,
    "explanation": "provideClientHydration 会配置浏览器应用水合服务器产生的标记。它与其他应用提供者一起添加。",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "为什么 @for 控制流块中需要 track 表达式？",
    "options": [
      "按字母顺序对条目排序。",
      "为每一行提供稳定的标识供 Angular 使用。",
      "禁用列表的变更检测。",
      "使列表变为只读。"
    ],
    "correctIndex": 1,
    "explanation": "Angular 使用 track 表达式在更新时将条目与 DOM 节点关联起来。稳定的键使 Angular 能高效重用行。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "@defer (on viewport) 何时开始加载其块？",
    "options": [
      "占位符进入视口时。",
      "仅在点击事件之后。",
      "启动时立即加载。",
      "仅当浏览器离线时。"
    ],
    "correctIndex": 0,
    "explanation": "视口触发器使用交叉观察，当占位符变为可见时加载延迟块。占位符可在加载前预留空间。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "lazy-loading"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Angular DevTools 的哪个视图显示组件树以及输入和状态？",
    "options": [
      "网络限速菜单。",
      "覆盖率报告。",
      "终端输出。",
      "组件检查器。"
    ],
    "correctIndex": 3,
    "explanation": "组件检查器显示 Angular 组件层级，并可检查组件数据。性能分析器是独立的，专注于变更检测时机。",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Angular 19 及更高版本中，省略组件装饰器中的 standalone 会发生什么？",
    "options": [
      "默认为 false，组件必须在 NgModule 中声明。",
      "自动成为路由组件。",
      "默认为 true。",
      "组件不能有模板。"
    ],
    "correctIndex": 2,
    "explanation": "Angular 19 将默认值改为 standalone true。显式设置 standalone false 会使组件加入 NgModule 声明。",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "signal.update 做什么？",
    "options": [
      "将该 signal 替换为 computed signal。",
      "根据当前值计算新值并存储。",
      "订阅该 signal。",
      "将该 signal 重置为 undefined。"
    ],
    "correctIndex": 1,
    "explanation": "update 调用一个投影函数并传入当前 signal 值，然后写入返回的值。当新值不依赖旧值时使用 set。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "如果 computed signal 重新计算后返回相同的值，其使用者会发生什么？",
    "options": [
      "由于值未变化，Angular 跳过通知它们。",
      "Angular 对相等的值总是抛出错误。",
      "依赖被永久移除。",
      "该 computed signal 变为可写。"
    ],
    "correctIndex": 0,
    "explanation": "computed signal 在重新计算后比较值。当值相等时，Angular 可以避免向使用者传播变化。",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "如何在 effect 中读取一个值，而不使该 effect 依赖于它？",
    "options": [
      "每个 effect 都跟踪应用中的每个 signal。",
      "markForCheck 会禁用跟踪。",
      "computed 会禁用所有跟踪。",
      "将读取包装在 untracked 中。"
    ],
    "correctIndex": 3,
    "explanation": "untracked 辅助函数执行读取，但不会将其加入当前响应式使用者。只有 effect 中正常读取的 signal 才会被跟踪。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "哪个 RxJS 操作符在新源值到达时取消上一个内部 Observable？",
    "options": [
      "concatMap",
      "mergeMap",
      "switchMap",
      "exhaustMap"
    ],
    "correctIndex": 2,
    "explanation": "switchMap 在订阅新的内部 Observable 前，会取消订阅上一个内部 Observable。这适用于输入提示和其他已被取代的请求。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "BehaviorSubject 与普通 Subject 有何区别？",
    "options": [
      "仅在完成后才发出值。",
      "保存最新值，并立即向新订阅者发出。",
      "从没有当前值。",
      "与普通 Observable 完全相同。"
    ],
    "correctIndex": 1,
    "explanation": "BehaviorSubject 需要初始值并保存当前值。新订阅者会立即收到该已存值。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "哪种 Angular 表单方法主要在 TypeScript 中定义控件结构？",
    "options": [
      "响应式表单",
      "使用 ngModel 的模板驱动表单",
      "NgClass",
      "RouterOutlet"
    ],
    "correctIndex": 0,
    "explanation": "响应式表单在 TypeScript 中构建 FormGroup 和 FormControl 模型，并将其绑定到模板。模板驱动表单从模板中的指令推断模型。",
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
    "question": "为什么表单内的 ngModel 输入应有 name 属性？",
    "options": [
      "设置输入的默认值。",
      "使该输入只读。",
      "自动注册验证器。",
      "将控件注册到父表单。"
    ],
    "correctIndex": 3,
    "explanation": "NgForm 使用 name 属性注册每个 ngModel 控件。如果没有它，表单内的控件会触发 Angular 错误。",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "纯管道的 transform 何时再次运行？",
    "options": [
      "仅在应用启动时。",
      "应用中任意地方每次按键时。",
      "当纯输入引用或原始值变化时。",
      "首次渲染后再也不运行。"
    ],
    "correctIndex": 2,
    "explanation": "当 Angular 根据纯相等检测到输入变化时，会重新计算纯管道。对于数组和对象，必须替换引用。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "指令输入上的别名做什么？",
    "options": [
      "重命名组件类。",
      "以不同的模板名称公开该输入。",
      "将该输入转变为输出。",
      "将该输入标记为必填。"
    ],
    "correctIndex": 1,
    "explanation": "输入别名会改变模板中使用的公开绑定名称，而类属性保持其 TypeScript 名称。",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "inputs-outputs"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "哪个宿主元数据根据组件属性切换 CSS class？",
    "options": [
      "host: { \"[class.active]\": \"isActive\" }",
      "providers: [isActive]",
      "exports: [\"active\"]",
      "template: \"<span active></span>\""
    ],
    "correctIndex": 0,
    "explanation": "宿主元数据中的 class 绑定将宿主 CSS class 映射到一个表达式。表达式为真时，Angular 会添加该 class。",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "components"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "哪个 API 最适合与注入上下文关联的清理？",
    "options": [
      "ngOnChanges",
      "DoCheck",
      "ChangeDetectorRef.detach",
      "DestroyRef.onDestroy"
    ],
    "correctIndex": 3,
    "explanation": "DestroyRef.onDestroy 注册一个在注入器销毁时运行的回调。它适用于服务和其他注入上下文，而不仅是组件。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "dependency-injection"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "除了 'root'，@Injectable 的 providedIn 还能取哪些值，各自作用域是什么？",
    "options": [
      "'platform' 无效，只有 'root'",
      "'platform' 把服务限定在平台注入器，'any' 限定为每个应用一个实例",
      "'any' 每次注入都新建一个实例",
      "'platform' 把服务限定在每个懒加载模块"
    ],
    "correctIndex": 1,
    "explanation": "除了 'root'（应用环境注入器）之外，Angular 还支持 'platform'，即页面上多个应用共享的平台级注入器；以及 'any'，为每个应用实例创建一个实例，适合不应重复的平台级服务。未被注入的 'root' 服务也可以被摇除。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "NgModule 的 exports 数组做什么？",
    "options": [
      "为导出的组件创建提供者。",
      "使选定的声明和模块可供导入模块使用。",
      "向所有其他模块隐藏声明。",
      "懒加载该模块。"
    ],
    "correctIndex": 1,
    "explanation": "只有 exports 中列出的声明才对导入此 NgModule 的模块可见。导出的模块也会被重新导出。",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "@switch 使用什么比较来选择 @case 块？",
    "options": [
      "严格相等",
      "宽松相等",
      "对象深度相等",
      "正则表达式匹配"
    ],
    "correctIndex": 0,
    "explanation": "内置的 @switch 控制流使用严格相等匹配各个 case。会渲染第一个匹配的 case。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Angular 事件绑定中 $event 包含什么？",
    "options": [
      "始终是组件实例。",
      "包含模板源代码的字符串。",
      "始终为 undefined。",
      "DOM 事件或发出输出的载荷。"
    ],
    "correctIndex": 3,
    "explanation": "对于原生 DOM 事件，$event 是浏览器事件对象。对于组件输出，它是 EventEmitter 发出的值。",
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
    "question": "对于 OnPush 组件，什么最直接地安排一次检查？",
    "options": [
      "仅窗口 resize 事件。",
      "仅直接修改 DOM。",
      "变化的输入引用、组件事件、异步管道发射，或显式标记。",
      "应用中的每个微任务。"
    ],
    "correctIndex": 2,
    "explanation": "当输入和被跟踪的异步状态未变化时，OnPush 会跳过检查。事件、新的输入引用、signal 读取和 markForCheck 仍可安排检查。",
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
    "question": "非必填 viewChild signal 查询在解析前返回什么？",
    "options": [
      "始终同步返回该元素。",
      "在查询解析前返回 undefined。",
      "返回 QueryList 的 Observable。",
      "返回 FormGroup。"
    ],
    "correctIndex": 1,
    "explanation": "基于 signal 的视图查询在视图可用前返回 undefined，除非使用了 required 选项。解析后，调用该 signal 会返回结果。",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "哪个内置指令根据表达式添加或移除 CSS class？",
    "options": [
      "NgClass",
      "NgIf",
      "NgSwitch",
      "AsyncPipe"
    ],
    "correctIndex": 0,
    "explanation": "NgClass 从字符串、数组或对象绑定类名。Angular 应用表达式值为真的那些 class。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "在 *ngFor 微语法中，index as i 提供什么？",
    "options": [
      "数组本身的别名。",
      "trackBy 函数的别名。",
      "父元素的别名。",
      "从零开始的条目索引的别名。"
    ],
    "correctIndex": 3,
    "explanation": "index 局部变量可以取别名以便在模板中使用。其值是当前条目从零开始的位置。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "AsyncPipe 在模板中如何处理 Observable？",
    "options": [
      "将 Observable 转换为 Promise。",
      "阻止所有变更检测。",
      "自动订阅，并在视图销毁时取消订阅。",
      "仅适用于 signal。"
    ],
    "correctIndex": 2,
    "explanation": "AsyncPipe 在视图创建时订阅，并在销毁时清理订阅。当新值到达时，它还会标记组件进行检查。",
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
    "question": "provideZoneChangeDetection 中的 eventCoalescing 做什么？",
    "options": [
      "禁用 Zone.js 补丁。",
      "将多个事件合并为一次变更检测运行。",
      "每个事件运行两次变更检测。",
      "将事件转换为 signal。"
    ],
    "correctIndex": 1,
    "explanation": "事件合并将相近时间内发生的多个事件分组，使 Angular 只执行一次变更检测。这可以减少冗余工作。",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "@Input({ required: true }) 强制要求什么？",
    "options": [
      "如果缺少输入绑定，Angular 会报告编译时错误。",
      "在运行时将该输入设为 undefined。",
      "使该输入变为私有。",
      "自动创建双向绑定。"
    ],
    "correctIndex": 0,
    "explanation": "必填输入必须由使用该组件或指令的每个模板提供。Angular 在模板编译期间报告缺失的绑定。",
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
    "question": "给定以下响应式表单设置：\n\n```\nconst control = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\ncontrol.setValue(\"ab\");\n```\n\ncontrol.status 和 control.errors?.[\"minlength\"]?.requiredLength 分别是什么？",
    "options": [
      "VALID 和 3",
      "INVALID 和 3",
      "INVALID 和 2",
      "PENDING 和 undefined"
    ],
    "correctIndex": 1,
    "explanation": "该值不为空，因此 required 通过。MinLengthValidator 失败，并报告 requiredLength 为 3、actualLength 为 2。",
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
    "question": "给定以下验证器和控件：\n\n```\nfunction noSpaces(control: AbstractControl) {\n  return String(control.value).includes(\" \") ? { spaces: true } : null;\n}\nconst c = new FormControl(\"two words\", [noSpaces]);\n```\n\nc.errors 包含什么？",
    "options": [
      "{ spaces: true }",
      "null",
      "{ required: true }",
      "异常，因为验证器必须返回 ValidationErrors"
    ],
    "correctIndex": 0,
    "explanation": "该值包含空格，因此验证器返回自定义错误对象。Angular 将该对象保存在控件的 errors 属性上。",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "给定以下路由配置和导航：\n\n```\nconst routes: Routes = [\n  { path: \"\", pathMatch: \"full\", component: HomeComponent },\n  { path: \"docs\", component: DocsComponent }\n];\nrouter.navigateByUrl(\"/docs\");\n```\n\nRouterOutlet 会激活哪个组件？",
    "options": [
      "HomeComponent，因为空路径列在前面",
      "都不激活，因为空路径会阻塞后面的所有路由",
      "依次激活两个组件",
      "DocsComponent，因为 docs 路径匹配"
    ],
    "correctIndex": 3,
    "explanation": "空路由设置了 pathMatch full，因此仅匹配空 URL。docs 路由匹配 /docs 并激活 DocsComponent。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "components"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "给定以下配置：\n\n```\nconst routes: Routes = [\n  { path: \"old\", redirectTo: \"new\", pathMatch: \"full\" },\n  { path: \"new\", component: NewComponent }\n];\nrouter.navigateByUrl(\"/old\");\n```\n\n结果的 URL 和组件是什么？",
    "options": [
      "/new 保持不变并激活 NewComponent",
      "/old 保持不变并激活 NewComponent",
      "导航失败，因为 redirectTo 不能是相对路径",
      "/old 保持不变且不激活任何组件"
    ],
    "correctIndex": 0,
    "explanation": "相对的 redirectTo 会按路由配置解析。导航到 /old 会重定向到 /new 并激活 NewComponent。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "给定以下守卫和路由：\n\n```\nconst authGuard: CanActivateFn = () => inject(Router).parseUrl(\"/login\");\nconst routes: Routes = [{ path: \"admin\", component: AdminComponent, canActivate: [authGuard] }];\nrouter.navigateByUrl(\"/admin\");\n会发生什么？\n```",
    "options": [
      "AdminComponent 被激活，URL 保持 /admin",
      "守卫抛出错误，因为不允许 UrlTree",
      "导航被取消，URL 变为 /login",
      "AdminComponent 被激活，然后 URL 变为 /login"
    ],
    "correctIndex": 2,
    "explanation": "从 CanActivateFn 返回 UrlTree 会取消当前导航并导航到该 URL。admin 组件不会被激活。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "给定以下配置：\n\n```\nconst canLoadAdmin: CanMatchFn = () => false;\nconst routes: Routes = [\n  { path: \"admin\", component: AdminComponent, canMatch: [canLoadAdmin] },\n  { path: \"admin\", component: BackupComponent }\n];\nrouter.navigateByUrl(\"/admin\");\n哪个组件被激活？\n```",
    "options": [
      "BackupComponent",
      "AdminComponent",
      "没有路由匹配，导航失败",
      "守卫重试后，第一条路由被激活"
    ],
    "correctIndex": 0,
    "explanation": "CanMatchFn 返回 false 会使该路由不被考虑。路由器继续匹配，并选择后面的 admin 路由。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "给定以下路由：\n\n```\nconst routes: Routes = [\n  { path: \"settings\", loadComponent: () => import(\"./settings/settings.component\").then(m => m.SettingsComponent) }\n];\n```\n\nSettingsComponent 代码块何时请求？",
    "options": [
      "应用启动期间",
      "每次 HTTP 响应时",
      "仅在 SettingsComponent 被销毁之后",
      "导航首次匹配 settings 路由时"
    ],
    "correctIndex": 3,
    "explanation": "动态导入在路由器需要实例化懒加载路由时运行。此后导航到同一路由会重用已加载的组件。",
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
    "question": "给定以下路由：\n\n```\nconst routes: Routes = [\n  { path: \"admin\", loadChildren: () => import(\"./admin/admin.routes\").then(m => m.ADMIN_ROUTES) }\n];\n```\n\nADMIN_ROUTES 必须包含什么？",
    "options": [
      "单个独立组件类",
      "admin 功能的 Route 对象数组",
      "FormGroup 实例",
      "已编译的 ComponentFactory"
    ],
    "correctIndex": 1,
    "explanation": "loadChildren 解析为子路由定义。路由器将这些路由添加到 admin 路径之下。",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "给定以下拦截器和设置：\n\n```\nconst logInterceptor: HttpInterceptorFn = (req, next) => {\n  console.log(\"before\");\n  return next(req).pipe(tap(() => console.log(\"after\")));\n};\nbootstrapApplication(AppComponent, { providers: [provideHttpClient(withInterceptors([logInterceptor]))] });\n```\n\n成功 GET 请求时的日志顺序是什么？",
    "options": [
      "after，然后 before",
      "只有 after",
      "before，然后 after",
      "没有日志，因为函数式拦截器需要 NgModule"
    ],
    "correctIndex": 2,
    "explanation": "该函数在调用 next 前运行，因此先记录 before。响应 Observable 发出时，tap 回调记录 after。",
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
    "question": "给定以下拦截器：\n\n```\nconst authInterceptor: HttpInterceptorFn = (req, next) => {\n  const copy = req.clone({ setHeaders: { Authorization: \"Bearer token\" } });\n  return next(copy);\n};\n服务器接收到什么？\n```",
    "options": [
      "带有 Authorization 头部的原始 URL",
      "包含令牌的新 URL",
      "被头部替换的请求体",
      "没有请求，因为 clone 是不可变的"
    ],
    "correctIndex": 0,
    "explanation": "HttpRequest 是不可变的，clone 创建修改后的请求。克隆后的请求带着 Authorization 头向下传递，而原始请求保持不变。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nhttp.get<{ name: string }>(\"/api/user\").subscribe(user => console.log(user.name));\n```\n\nHttpClient 默认假定什么并发出什么？",
    "options": [
      "发出原始 XMLHttpRequest，从不解析 JSON。",
      "省略 observe 时发出 HttpResponse。",
      "返回解析为文本的 Promise。",
      "发送 GET，默认期望 JSON，并发出已解析的响应体。"
    ],
    "correctIndex": 3,
    "explanation": "默认 responseType 为 json，默认 observe 为 body。因此订阅者收到按泛型参数定型的已解析响应体。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nlet params = new HttpParams().set(\"page\", \"1\");\nparams = params.set(\"page\", \"2\");\nhttp.get(\"/api/items\", { params }).subscribe();\n```\n\n发送哪个查询字符串？",
    "options": [
      "?page=1&page=2",
      "?page=2",
      "?page=1",
      "没有查询字符串，因为 params 必须是字符串"
    ],
    "correctIndex": 1,
    "explanation": "HttpParams 是不可变的，set 会替换同一键的已有值。请求使用已重新赋值的 params，其中 page 为 2。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "CLI 生成的 main.ts 包含：\n\n```\nimport { bootstrapApplication } from \"@angular/platform-browser\";\n\nbootstrapApplication(AppComponent)\n  .catch(err => console.error(err));\n这段代码做什么？\n```",
    "options": [
      "在 AppModule 中声明 AppComponent",
      "以 JIT 模式在运行时编译模板",
      "启动独立根组件并记录启动错误",
      "启动 Angular CLI 开发服务器"
    ],
    "correctIndex": 2,
    "explanation": "bootstrapApplication 创建根应用注入器并渲染独立根组件。catch 处理函数报告启动失败。",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "standalone"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "给定以下独立组件的 TestBed 设置：\n\n```\nawait TestBed.configureTestingModule({\n  imports: [CounterComponent]\n}).compileComponents();\nconst fixture = TestBed.createComponent(CounterComponent);\n```\n\n为什么 CounterComponent 在 imports 中？",
    "options": [
      "因为独立组件通过 imports 声明依赖",
      "因为每个被测试组件都必须在 TestBed 中声明",
      "因为 imports 替代了 createComponent",
      "因为 spec 文件不能声明组件"
    ],
    "correctIndex": 0,
    "explanation": "独立组件不会声明在 NgModule 或 TestBed 的 declarations 中。导入它会让 TestBed 获得该组件及其依赖元数据。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "standalone"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "给定以下 spec 代码：\n\n```\nservice.load().subscribe(value => results.push(value));\nconst req = httpMock.expectOne(\"/api/items\");\nreq.flush([1, 2]);\n```\n\nflush 后 results 中是什么？",
    "options": [
      "[]，因为 subscribe 只在 flush 后运行",
      "HttpErrorResponse",
      "两个独立数组",
      "[1, 2]"
    ],
    "correctIndex": 3,
    "explanation": "调用 flush 前订阅已经处于活动状态。刷新 TestRequest 会向订阅者发出所提供的响应体。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "给定以下状态辅助代码：\n\n```\nconst count = signal(0);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\ndoubled() 返回什么？\n```",
    "options": [
      "0",
      "6",
      "3",
      "在 effect 运行前为 undefined"
    ],
    "correctIndex": 1,
    "explanation": "将 count 设为 3 会使 computed signal 变为脏。读取 doubled 会将其重新计算为 3 乘以 2。",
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
    "question": "给定以下组件状态代码：\n\n```\nconst todos = signal([{ id: 1, done: false }]);\ntodos.update(items => items.map(item => item.id === 1 ? { ...item, done: true } : item));\ntodos()[0].done 是什么？\n```",
    "options": [
      "false，因为 signal 是不可变的",
      "undefined",
      "true",
      "数组引用未变，但对象被修改了"
    ],
    "correctIndex": 2,
    "explanation": "update 函数为匹配项创建新数组和新对象。因此 signal 中存储的值包含 done true。",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management",
      "signals"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "给定以下 NgRx reducer：\n\n```\nconst initial = { count: 0 };\nconst reducer = createReducer(\n  initial,\n  on(increment, state => ({ count: state.count + 1 }))\n);\nreducer({ count: 5 }, increment()) 返回什么？\n```",
    "options": [
      "{ count: 6 }",
      "{ count: 5 }",
      "{ count: 1 }",
      "被修改为 count 6 的同一状态对象"
    ],
    "correctIndex": 0,
    "explanation": "increment 的 on 处理函数接收所提供的状态，并返回 count 为 6 的新对象。reducers 不得修改先前的状态。",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "给定以下选择器：\n\n```\nexport const selectTotal = createSelector(\n  selectItems,\n  items => items.reduce((sum, item) => sum + item.price, 0)\n);\n```\n\n投影函数何时重新运行？",
    "options": [
      "每个 Angular 变更检测周期",
      "仅在创建存储时",
      "首次读取后永不重新运行",
      "当 selectItems 发出与上一个不同的值时"
    ],
    "correctIndex": 3,
    "explanation": "createSelector 会对输入结果和最终投影进行记忆化。当某个输入选择器的结果变化时，投影函数会再次运行。",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "给定以下动画和绑定：\n\n```\nconst fade = trigger(\"fade\", [\n  transition(\":enter\", [style({ opacity: 0 }), animate(300, style({ opacity: 1 }))])\n]);\n@Component({ animations: [fade], template: \"<div [@fade]></div>\" })\nclass CardComponent {}\n动画何时运行？\n```",
    "options": [
      "组件类被构造时",
      "div 进入视图时",
      "鼠标每次在 div 上移动时",
      "仅在组件销毁时"
    ],
    "correctIndex": 1,
    "explanation": ":enter 别名匹配 void 到通配符的过渡。div 进入视图时，Angular 将其动画从 opacity 0 变为 opacity 1。",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "components"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "给定以下模板绑定：\n\n```\n<div [@slide]=\"state\"></div>\n<button (click)=\"state = state === 1 ? 2 : 1\">Toggle</button>\n```\n\n该绑定生效需要什么？",
    "options": [
      "仅需在任意位置导入 BrowserAnimationsModule",
      "名为 slide 的 CSS class",
      "在组件 animations 元数据中声明名为 slide 的 trigger",
      "名为 state 的 FormControl"
    ],
    "correctIndex": 2,
    "explanation": "[@slide] 左侧的绑定名称必须与动画 trigger 名称匹配。Angular 会在组件的 animations 元数据中查找该 trigger。",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "给定以下组件代码：\n\n```\n@Component({\n  template: \"@if (browser) { <span>client</span> } @else { <span>server</span> }\"\n})\nexport class DemoComponent {\n  readonly browser = isPlatformBrowser(inject(PLATFORM_ID));\n}\n服务器渲染什么？\n```",
    "options": [
      "server",
      "client",
      "两个 span",
      "水合前什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "组件在服务器上运行时，isPlatformBrowser 返回 false。@else 分支渲染包含 server 文本的 span。",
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
    "question": "给定组件中的以下回调：\n\n```\nconstructor() {\n  afterNextRender(() => console.log(\"rendered\"));\n}\n```\n\n服务器端渲染期间会发生什么？",
    "options": [
      "该回调仅在服务器上运行一次",
      "该回调在服务器上运行两次",
      "Angular 抛出错误，因为 afterNextRender 仅限浏览器",
      "该回调不在服务器上运行"
    ],
    "correctIndex": 3,
    "explanation": "afterNextRender 回调仅限浏览器。Angular 在服务器上跳过它们，并在下一次浏览器渲染后运行。",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "给定以下组件模板：\n\n```\n@Component({\n  template: \"@for (name of names; track name) { <p>{{ name }}</p> }\"\n})\nclass NamesComponent { names = [\"Ada\", \"Lin\"]; }\n会渲染什么？\n```",
    "options": [
      "一个空的 p 元素",
      "<p>Ada</p><p>Lin</p>",
      "编译错误，因为 @for 需要 ngFor",
      "<p>Ada, Lin</p>"
    ],
    "correctIndex": 1,
    "explanation": "@for 块为每个条目重复其内容一次。插值将每个名称渲染到各自的段落中。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "给定以下模板：\n\n```\n@if (score >= 90) {\n  <span>A</span>\n} @else if (score >= 80) {\n  <span>B</span>\n} @else {\n  <span>C</span>\n}\n```\n\n当 score 为 85 时渲染什么？",
    "options": [
      "A",
      "C",
      "B",
      "什么都不渲染"
    ],
    "correctIndex": 2,
    "explanation": "第一个条件为假，因为 85 小于 90。else if 条件为真，因此渲染包含 B 的 span。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "给定以下组件：\n\n```\n@Component({\n  selector: \"app-demo\",\n  template: \"{{ count() }}\"\n})\nexport class DemoComponent { readonly count = signal(2); }\n```\n\nAngular DevTools 的哪个视图可以检查组件输入、signal 值和源代码？",
    "options": [
      "Elements 面板中的组件检查器",
      "Network 面板",
      "Sources 断点面板",
      "Lighthouse 面板"
    ],
    "correctIndex": 0,
    "explanation": "Angular DevTools 添加了组件检查器，可显示所选组件及其数据。性能分析器则用于变更检测时机。",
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
    "question": "在已安装 Angular DevTools 的浏览器控制台中：\n\n```\nconst el = document.querySelector(\"app-demo\");\nconst instance = ng.getComponent(el);\n```\n\ninstance 代表什么？",
    "options": [
      "仅 HTML 元素",
      "已编译的 CSS 样式表",
      "NgModule 工厂",
      "与该元素关联的组件实例"
    ],
    "correctIndex": 3,
    "explanation": "ng.getComponent 返回附加在宿主元素上的 Angular 组件实例。它是调试 API，不是应用代码。",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "给定以下启动调用：\n\n```\nbootstrapApplication(AppComponent, {\n  providers: [provideRouter(routes)]\n});\n```\n\nAngular 19 及更高版本中，AppComponent 默认需要什么？",
    "options": [
      "必须在 AppModule 中声明",
      "必须是独立的",
      "必须仅使用 NgModule providers",
      "必须继承 RouterOutlet"
    ],
    "correctIndex": 1,
    "explanation": "bootstrapApplication 启动独立组件。在 Angular 19 及更高版本中，独立是组件的默认值。",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "routing"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nconst count = signal(1);\ncount.update(value => value + 2);\nconsole.log(count());\n会记录什么输出？\n```",
    "options": [
      "1",
      "2",
      "3",
      "返回 signal 函数而不是数字"
    ],
    "correctIndex": 2,
    "explanation": "调用 signal 会读取其当前值。update 将 1 加上 2，因此读取结果为 3。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nconst price = signal(10);\nconst total = computed(() => price() * 2);\nprice.set(12);\nconsole.log(total());\n会记录什么输出？\n```",
    "options": [
      "24",
      "20",
      "12",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "读取 total 前已将 price 设为 12。computed signal 在读取时重新计算并返回 24。",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "给定以下 effect：\n\n```\nconst user = signal(\"Ada\");\nconst debug = signal(true);\neffect(() => {\n  console.log(user(), untracked(() => debug()));\n});\n```\n\n哪个 signal 的变化会再次触发该 effect？",
    "options": [
      "只有 debug",
      "user 和 debug 两者",
      "两个都不会",
      "只有 user"
    ],
    "correctIndex": 3,
    "explanation": "user signal 被正常读取并成为依赖。debug signal 在 untracked 内部读取，因此不会被跟踪。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "给定以下流：\n\n```\nof(1, 2)\n  .pipe(switchMap(value => of(value * 10)))\n  .subscribe(console.log);\n会记录什么输出？\n```",
    "options": [
      "只有 10",
      "先 10 后 20",
      "只有 20",
      "作为一个数组的 [10, 20]"
    ],
    "correctIndex": 1,
    "explanation": "switchMap 为每个源值订阅内部 Observable。两个同步内部 Observable 都完成，因此会发出 10 和 20。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nconst subject = new BehaviorSubject(1);\nsubject.next(2);\nsubject.subscribe(value => console.log(value));\n```\n\n订阅时记录什么输出？",
    "options": [
      "什么都不输出",
      "1",
      "2",
      "1 然后 2"
    ],
    "correctIndex": 2,
    "explanation": "BehaviorSubject 保存最近发出的值。最新值为 2，因此新订阅者立即接收 2。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "给定以下表单模型：\n\n```\nconst form = new FormGroup({\n  name: new FormControl(\"Ada\")\n});\nconsole.log(form.get(\"name\")?.value);\n会记录什么输出？\n```",
    "options": [
      "Ada",
      "undefined",
      "null",
      "FormControl"
    ],
    "correctIndex": 0,
    "explanation": "form.get 返回命名的 FormControl，value 读取其当前值。该控件创建时值为 Ada。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "给定表单内的以下模板：\n\n```\n<input name=\"email\" [(ngModel)]=\"email\" required>\n```\n\n移除 name 后会发生什么？",
    "options": [
      "绑定仍然有效，因为 ngModel 是独立的",
      "Angular 自动创建 FormGroup",
      "该输入变为响应式控件",
      "Angular 抛出错误，因为表单内的 ngModel 需要 name"
    ],
    "correctIndex": 3,
    "explanation": "NgForm 按名称注册 ngModel 控件。在父表单内移除 name 会导致模板错误。",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "给定以下纯管道用法：\n\n```\n@Pipe({ name: \"first\" })\nclass FirstPipe implements PipeTransform {\n  transform(values: string[]) { return values[0]; }\n}\nTemplate: \"{{ items | first }}\"\n执行 items.push(\"new\") 后会发生什么？\n```",
    "options": [
      "文本立即更新，因为数组是可变的",
      "文本保持不变，直到 items 被赋予新数组引用",
      "管道抛出错误，因为它是非纯的",
      "Angular 禁用该管道"
    ],
    "correctIndex": 1,
    "explanation": "纯管道检查输入引用。向同一数组 push 不会改变引用，因此不会再次调用该管道。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "给定以下指令：\n\n```\n@Directive({\n  selector: \"[appHighlight]\",\n  host: { \"[class.highlight]\": \"true\" }\n})\nexport class HighlightDirective {}\n```\n\n带有 appHighlight 的元素会发生什么？",
    "options": [
      "它们获得点击监听器",
      "它们从 DOM 中被移除",
      "它们接收 highlight CSS class",
      "它们变为表单控件"
    ],
    "correctIndex": 2,
    "explanation": "宿主 class 绑定求值为 true。Angular 将 highlight class 添加到每个匹配该指令选择器的宿主元素上。",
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
    "question": "给定以下模板：\n\n```\n<ul>\n  <li *ngFor=\"let item of items; index as i\">{{ i }}: {{ item }}</li>\n</ul>\n```\n\n如果 items 为 [\"a\", \"b\"]，会渲染什么？",
    "options": [
      "<li>0: a</li><li>1: b</li>",
      "<li>a</li><li>b</li>",
      "<li>1: a</li><li>2: b</li>",
      "编译错误，因为 index 不能取别名"
    ],
    "correctIndex": 0,
    "explanation": "index 别名 i 接收每个条目从零开始的位置。模板渲染索引、冒号，然后是条目。",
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
    "question": "给定以下绑定：\n\n```\n<div [ngClass]=\"{ active: isActive, disabled: isDisabled }\"></div>\n```\n\n如果 isActive 为 true、isDisabled 为 false，会应用哪些 class？",
    "options": [
      "仅 disabled",
      "active 和 disabled",
      "没有 class",
      "仅 active"
    ],
    "correctIndex": 3,
    "explanation": "NgClass 应用值为真的键。所提供的对象中只有 active 为 true。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "templates"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "给定以下组件代码：\n\n```\n@Component({\n  template: \"{{ name }}\"\n})\nclass DemoComponent {\n  name: string | null = null;\n}\n会渲染什么文本？\n```",
    "options": [
      "null",
      "空文本",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Angular 插值将 null 和 undefined 转换为为空字符串。对于 null 绑定不会抛出错误。",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "给定以下模板：\n\n```\n@Component({ template: '<button (click)=\"save($event)\">Save</button>' })\nclass DemoComponent {\n  save(event: Event) { console.log(event.type); }\n}\n```\n\n点击后会记录什么输出？",
    "options": [
      "undefined",
      "Save",
      "click",
      "MouseEvent 对象不能传给方法"
    ],
    "correctIndex": 2,
    "explanation": "$event 变量对于原生点击监听器是 DOM 事件对象。其 type 属性为字符串 click。",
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
    "question": "给定以下模板：\n\n```\n<app-profile></app-profile>\n@Component({\n  selector: \"app-profile\",\n  template: \"{{ user }}\"\n})\nclass ProfileComponent {\n  @Input({ required: true }) user = \"\";\n}\n```\n\n模板编译期间会发生什么？",
    "options": [
      "Angular 报告缺少必填输入 user",
      "Angular 因 user 有默认值而渲染空文本",
      "Angular 创建没有输入的默认 ProfileComponent",
      "模板编译成功但在运行时抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "必填输入必须在每个使用该组件的模板中绑定。app-profile 元素省略了 user，因此 Angular 报告缺少该输入。",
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
    "question": "给定以下组件：\n\n```\nclass DemoComponent implements OnInit, OnDestroy {\n  ngOnInit() { console.log(\"init\"); }\n  ngOnDestroy() { console.log(\"destroy\"); }\n}\n```\n\n创建并随后移除该组件时，会记录哪些日志？",
    "options": [
      "仅 destroy",
      "每次变更检测都记录 init，并记录一次 destroy",
      "没有 Zone.js 时没有日志",
      "输入设置后记录一次 init，然后移除时记录 destroy"
    ],
    "correctIndex": 3,
    "explanation": "ngOnInit 在 Angular 初始化组件输入后运行一次。ngOnDestroy 在 Angular 移除组件时运行。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "components"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "给定以下服务：\n\n```\n@Injectable({ providedIn: \"root\" })\nexport class CacheService {\n  hits = 0;\n}\n```\n\n两个独立组件注入 CacheService。它们会得到什么？",
    "options": [
      "两个无关的实例",
      "同一根注入器实例",
      "错误，因为根服务不能注入到组件",
      "每个变更检测周期一个新实例"
    ],
    "correctIndex": 1,
    "explanation": "providedIn root 将该服务注册到根注入器。同一应用中的所有使用者共享该实例。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "给定以下 NgModule：\n\n```\n@NgModule({\n  imports: [CommonModule],\n  exports: [CommonModule, CardComponent],\n  declarations: [CardComponent]\n})\nexport class SharedModule {}\n```\n\n导入 SharedModule 的模块可以使用什么？",
    "options": [
      "仅 CardComponent，不能使用 CommonModule 指令",
      "除非也导入 CommonModule，否则什么都不能用",
      "CardComponent 和 CommonModule 中的指令",
      "仅 SharedModule 的提供者列表"
    ],
    "correctIndex": 2,
    "explanation": "exports 数组使 CardComponent 和导入的 CommonModule 都可供导入者使用。导入的模块除非列在 exports 中，否则不会自动被重新导出。",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "给定以下组件：\n\n```\n@Component({ template: \"<p #message>Hi</p>\" })\nclass DemoComponent {\n  message = viewChild.required<ElementRef>(\"message\");\n}\n何时可以安全地首次读取 message()？\n```",
    "options": [
      "视图已初始化之后",
      "构造函数中",
      "Angular 创建组件之前",
      "仅在组件被销毁之后"
    ],
    "correctIndex": 0,
    "explanation": "视图查询在 Angular 创建组件视图后解析。如果在结果存在前读取必填查询，它会抛出错误。",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "给定以下指令：\n\n```\n@Directive({\n  selector: \"[appActive]\",\n  host: { \"[class.active]\": \"isActive\" }\n})\nclass ActiveDirective { isActive = true; }\n```\n\n宿主会应用什么 class？",
    "options": [
      "没有 class，因为宿主绑定需要 signal",
      "点击后才应用 active",
      "disabled",
      "active"
    ],
    "correctIndex": 3,
    "explanation": "宿主绑定表达式 isActive 为 true。因此 Angular 将 active class 添加到宿主元素上。",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "directives"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "给定以下输入和模板：\n\n```\nclass ToggleComponent {\n  @Input({ transform: booleanAttribute }) enabled = false;\n}\n@Component({ template: \"<app-toggle enabled></app-toggle>\" })\nclass HostComponent {}\n```\n\nToggleComponent 中 enabled 的值是什么？",
    "options": [
      "false",
      "true",
      "空字符串",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "booleanAttribute 转换函数将空的静态属性转换为 true。因此 enabled 输入接收 true。",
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
    "question": "给定以下启动提供者：\n\n```\nbootstrapApplication(AppComponent, {\n  providers: [provideZoneChangeDetection({ eventCoalescing: true })]\n});\n```\n\neventCoalescing 改变了什么？",
    "options": [
      "禁用所有变更检测。",
      "强制每个 DOM 事件进行一次变更检测。",
      "将多个事件合并为一次变更检测运行。",
      "消除对 OnPush 组件的需要。"
    ],
    "correctIndex": 2,
    "explanation": "Zone.js 合并会将多个相近事件组合为一次 Angular 变更检测。这减少了重复检查。",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "给定以下子组件：\n\n```\n@Component({ template: '<button (click)=\"save.emit(1)\">Save</button>' })\nclass ChildComponent { @Output() save = new EventEmitter<number>(); }\n父模板：<app-child (save)=\"total += $event\"></app-child>\n```\n\n如果 total 初始为 0 且按钮被点击，total 是什么？",
    "options": [
      "1",
      "0",
      "EventEmitter 对象",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "子组件通过 save 输出发出数字 1。父组件的处理函数将发出的值加到 total 上。",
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
    "question": "ViewEncapsulation.ShadowDom 对组件样式有什么作用？",
    "options": [
      "禁用所有组件样式，直到它们被添加到 index.html",
      "将组件样式复制到共享的全局样式表",
      "在组件的 shadow DOM 树内部限定样式的作用域，使样式不会泄漏到其他组件",
      "使组件样式应用于文档中的每个元素"
    ],
    "correctIndex": 2,
    "explanation": "ShadowDom 封装将样式附加到组件的 shadow 边界。与模拟的默认封装不同，shadow 树外部的选择器不会受其影响，全局样式也不会简单地流入其中。",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "模板中的模板引用变量（例如 #box）是什么？",
    "options": [
      "根据元素的文本自动创建的组件属性",
      "指向元素或指令实例的命名句柄，可在同一模板的其他位置使用",
      "Angular 应用于该元素的 CSS 类",
      "每个子组件都可用的路由参数"
    ],
    "correctIndex": 1,
    "explanation": "模板引用变量使用 #name 声明，可在该模板中传递给事件处理函数或属性绑定。除非指令用 exportAs 导出了不同值，否则其值就是该元素本身。",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "什么时候应使用 [attr.aria-label] 这样的属性绑定，而不是属性绑定（property binding）？",
    "options": [
      "每当值来自组件属性时",
      "当设置没有对应 DOM 属性的 HTML 属性时，或属性值必须为字符串时",
      "仅在由 NgModel 管理的表单内",
      "仅用于组件宿主元素上的属性"
    ],
    "correctIndex": 1,
    "explanation": "属性绑定设置 DOM 属性；属性（attribute）绑定设置字面 HTML 属性。没有匹配属性的属性，或必须渲染为字符串的 aria/data 属性，需要使用 [attr.name]。",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "[style.width.px] 这样的样式绑定中的单位后缀有什么作用？",
    "options": [
      "将值从像素转换为百分比",
      "按宽度像素数重复该样式",
      "绑定 width 属性，而不是 CSS 样式",
      "在将数值应用于样式之前，为其追加单位 px"
    ],
    "correctIndex": 3,
    "explanation": "[style.prop.unit] 中的 .unit 后缀使 Angular 在绑定值为数值时追加该单位。没有它，数字没有单位，浏览器可能会忽略该声明。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "双向绑定 [(value)] 会解糖（desugar）为什么？",
    "options": [
      "属性绑定 [value] 加上与之匹配的 (valueChange) 输出的事件绑定",
      "一个 ngModel 指令加一个名为 value 的表单控件",
      "一个显示或隐藏该元素的结构型指令",
      "两个属性绑定，一个用于读取，一个用于写入"
    ],
    "correctIndex": 0,
    "explanation": "香蕉盒（banana-in-a-box）语法将 [value] 属性绑定与 (valueChange) 事件绑定组合起来。因此自定义双向绑定需要一个输入和一个名为 <input>Change 的对应输出。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "inputs-outputs"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "对于 ngTemplateOutlet，可选的上下文对象提供什么？",
    "options": [
      "outlet 组件的路由参数",
      "模板的新依赖注入作用域",
      "通过 ng-template 中声明的 let- 变量暴露给模板的值",
      "模板插入位置之前的 DOM 元素"
    ],
    "correctIndex": 2,
    "explanation": "ngTemplateOutlet 会实例化所引用的模板并传入一个上下文对象。模板为每个希望接收的上下文条目声明一个 let- 变量。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "从未被实例化的 ng-template 的内容会怎样？",
    "options": [
      "它会作为可见注释渲染在页面中",
      "由于模板未被使用，Angular 会抛出错误",
      "它会被解析，但不会渲染到 DOM 中",
      "它会替换声明该模板的元素"
    ],
    "correctIndex": 2,
    "explanation": "ng-template 只定义一个可复用的模板片段。在结构型指令或 ngTemplateOutlet 基于它创建嵌入视图之前，DOM 中不会出现任何内容。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "在 *ngFor 搭配 let i = index 这类微语法中，该声明绑定什么？",
    "options": [
      "一个在多次渲染之间保持不变的名为 i 的组件字段",
      "应用于 items 的名为 index 的管道",
      "绑定到嵌入视图上下文值 index 的本地模板变量 i",
      "路由器使用的路由索引"
    ],
    "correctIndex": 2,
    "explanation": "结构型指令微语法将 let-x = y 展开为绑定到嵌入视图上下文中 y 条目的本地变量。first、last、even 和 odd 等其他上下文值也可以同样绑定。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "自定义结构型指令类必须注入什么，才能基于其模板创建嵌入视图？",
    "options": [
      "HttpClient 和 Router，以便获取视图",
      "仅 ChangeDetectorRef 和 NgZone",
      "宿主模板的 TemplateRef 和插入点所在的 ViewContainerRef",
      "仅 ElementRef 和 Renderer2"
    ],
    "correctIndex": 2,
    "explanation": "结构型指令通过 TemplateRef 接收模板，通过 ViewContainerRef 接收容器。然后它调用容器上的 createEmbeddedView 来渲染模板副本。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "*ngFor 中旧版 trackBy 函数的作用是什么，@for 中的 track 表达式又有什么作用？",
    "options": [
      "在渲染前对条目排序",
      "为每个条目提供稳定标识，使现有 DOM 和视图状态可以复用",
      "限制一次渲染的条目数量",
      "从集合中移除重复条目"
    ],
    "correctIndex": 1,
    "explanation": "trackBy（以及 @for 的 track）按键而不是按位置标识更新过程中的条目。因此重排时会移动现有视图而不是重新创建，从而保留焦点和内部状态。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "control-flow"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "[ngStyle] 接受什么并应用到其宿主元素？",
    "options": [
      "逗号分隔的类名列表",
      "外部样式表的 URL",
      "将 CSS 属性映射到值的对象（或 null），随对象变化更新样式",
      "仅名为 color 的单个样式属性"
    ],
    "correctIndex": 2,
    "explanation": "NgStyle 将每个键/值对作为内联样式应用，并随绑定对象变化更新元素。键可包含 width.px 这样的单位后缀，null 会清除先前设置的样式。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "data-binding"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "value | slice:1:3 这样的管道表达式中冒号分隔的参数是什么？",
    "options": [
      "在输入值之后传递给管道 transform 方法的其他参数",
      "与管道名匹配的命名选项",
      "管道消费的路由参数",
      "应用于输出的 CSS 伪类"
    ],
    "correctIndex": 0,
    "explanation": "管道名之后的参数用冒号分隔，并按顺序在管道值之后传递给 transform(value, ...args)。它们是模板表达式，因此可以引用组件状态。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "非纯管道（pure: false）尽管每次变更检测都要运行，何时有用？",
    "options": [
      "让管道只在启动时运行一次",
      "阻止 Angular 检查该组件",
      "在模板中覆盖管道名称",
      "用于输入引用从不变、却必须刷新的时间或流值"
    ],
    "correctIndex": 3,
    "explanation": "纯管道仅在其输入引用变化时重新运行，适合不可变数据。非纯管道在每个变更检测周期都会被重新求值，适合当前时间或 async 管道结果等值，但有性能代价。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "currency 等数字管道的 digitsInfo 参数（如 '1.2-2'）是什么形式？",
    "options": [
      "用于格式化时间戳的日期模式",
      "最小整数位数 . 最小小数位数 - 最大小数位数",
      "请求的 HTTP 重试次数",
      "管道接受的值的范围"
    ],
    "correctIndex": 1,
    "explanation": "digitsInfo 的形式为 minIntegerDigits.minFractionDigits-maxFractionDigits。例如 '1.2-2' 表示至少一位整数位，四舍五入后恰好两位小数。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "titlecase 管道对 'the quick brown' 这样的字符串做什么？",
    "options": [
      "将字符串中的每个字母大写",
      "将每个单词的首字母大写，并将其余字母小写",
      "只将第一个单词大写",
      "颠倒单词顺序"
    ],
    "correctIndex": 1,
    "explanation": "TitleCasePipe 按区域设置的单词边界对每个单词做标题式大小写。它将每个单词的其余部分小写，不同于只大写首字母的转换。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "对于懒加载服务，providedIn: 'root' 与 providedIn: 'any' 有什么区别？",
    "options": [
      "'any' 每次注入都新建一个实例",
      "'root' 限定作用域为单个组件",
      "'any' 在最先加载它的注入器中注册该服务，而 'root' 始终使用根注入器",
      "'any' 为该服务禁用依赖注入"
    ],
    "correctIndex": 2,
    "explanation": "providedIn: 'any' 行为类似 'root'，但注册在第一个加载该服务的注入器中，包括懒加载特性注入器。因此它可能每个懒加载上下文创建一个独立实例，而不是应用范围的单一单例。",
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
    "question": "inject() 函数可以在构造函数之外哪里调用？",
    "options": [
      "仅在构造之后类的方法内",
      "仅在构造函数内，任何其他地方都不行",
      "在字段初始化器中，或在注入上下文中运行的函数内，例如路由守卫",
      "仅在模板中"
    ],
    "correctIndex": 2,
    "explanation": "inject() 在注入上下文中调用时解析依赖：构造函数、字段初始化器，或守卫、拦截器、effect 等框架回调。之后在该上下文之外调用会抛出错误。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "什么时候用 InjectionToken 来提供依赖很有用？",
    "options": [
      "替换路由配置中的路由",
      "将服务标记为 providedIn root",
      "声明组件输入",
      "依赖没有可当作令牌的类时，例如配置值或接口"
    ],
    "correctIndex": 3,
    "explanation": "InjectionToken<T> 是用于没有类构造函数的运行时令牌，如普通对象或接口类型的配置。提供者将值注册到该令牌下，消费者注入该令牌。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "inject(Token, { optional: true }) 中的 optional: true 选项在无提供者时会做什么？",
    "options": [
      "返回 null 而不抛出错误",
      "自动创建一个新实例",
      "将依赖设为单例",
      "将提供者标记为懒加载"
    ],
    "correctIndex": 0,
    "explanation": "设置 optional: true 后，若找不到提供者，inject 返回 null，而不是抛出 NullInjectorError。这对应于可选依赖的旧版 @Optional() 装饰器。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "decorators"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "{ provide: Logger, useFactory: () => createLogger() } 这样的提供者注册了什么？",
    "options": [
      "Angular 无参数实例化的类",
      "从另一个令牌复用的现有实例",
      "返回函数其返回值作为 Logger 依赖的工厂函数",
      "包含 Logger 的懒加载模块"
    ],
    "correctIndex": 2,
    "explanation": "useFactory 注册一个函数；Angular 调用它（在注入上下文中，因此可注入其他令牌），并将返回值作为依赖。要实例化类用 useClass，要提供现有值用 useValue。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "providers 数组中的 { provide: NewToken, useExisting: OldToken } 做什么？",
    "options": [
      "将 NewToken 注册为解析到与 OldToken 相同实例的别名",
      "在应用启动时复制 OldToken 的值",
      "在应用各处替换 OldToken",
      "首次使用时懒加载 OldToken"
    ],
    "correctIndex": 0,
    "explanation": "useExisting 将一个令牌设为另一提供者的别名。两个令牌都解析到完全相同的实例，当类库期望的令牌已被你的应用提供时很方便。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "对同一令牌的提供者设置 multi: true 有什么作用？",
    "options": [
      "为每个提供者创建独立的子注入器",
      "将令牌限于懒加载路由",
      "将所有注册值收集为注入为单个依赖的一个数组",
      "使最后的注册覆盖较早的注册"
    ],
    "correctIndex": 2,
    "explanation": "设置 multi: true 后，同一令牌的多个提供者会合并为一个数组。拦截器通常这样注册，因此多个拦截器可以共存于 HTTP_INTERCEPTORS 之下。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "interceptors"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "若组件在其自身 providers 数组中列出某服务，而不是使用 providedIn: 'root'，会有什么变化？",
    "options": [
      "该组件及其后代获得自有实例，遮盖根实例",
      "该服务对子组件不可用",
      "Angular 每次渲染都新建实例",
      "该服务被全局注册到整个应用"
    ],
    "correctIndex": 0,
    "explanation": "组件上的提供者会在该组件的注入器作用域中创建实例。后代共享它，但每个接收组件作用域提供者的兄弟组件得到独立实例，而不是根单例。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "@ContentChild 用于查询什么？",
    "options": [
      "仅组件自身模板内的元素",
      "父组件投影的、匹配查询的内容，其可用时机早于视图内容",
      "路由器管理的路由组件",
      "结构型指令创建的 DOM 节点"
    ],
    "correctIndex": 1,
    "explanation": "@ContentChild（以及 contentChild signal 查询）查找父组件投影到组件标签之间的节点。由于该内容来自父组件，在 ngAfterContentInit 时即可用，早于视图完全初始化。",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "content-projection"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "ngAfterContentInit 在什么之后运行，用途是什么？",
    "options": [
      "视图子元素渲染完成后；用于读取 DOM",
      "Angular 初始化投影内容之后；钩子中可读取 @ContentChild 结果",
      "组件正在被销毁时；用于清理",
      "在构造函数之前运行"
    ],
    "correctIndex": 1,
    "explanation": "投影（内容）子元素在 ngAfterContentInit 之前初始化，因此此处是可靠读取 @ContentChild 查询的第一个安全点。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "content-projection"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "什么时候应实现 ngDoCheck，而不是依赖 ngOnChanges？",
    "options": [
      "每个组件的每个输入都应如此",
      "仅用于替代 ngOnInit",
      "当需要检测可变集合或其他 Angular 无法通过引用察觉的变化时",
      "当组件仅使用 signal 时"
    ],
    "correctIndex": 2,
    "explanation": "ngOnChanges 仅在输入引用变化时触发。ngDoCheck 在每个变更检测周期运行，结合 IterableDiffer 可检测数组 push 等就地变异。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "传入 ngOnChanges 的 SimpleChanges 对象对每个变化的输入包含什么？",
    "options": [
      "仅新值和输入的 DOM 元素",
      "变化的路由参数列表",
      "组件的完整模板 HTML",
      "先前值和当前值，以及初始绑定时的 firstChange 标志"
    ],
    "correctIndex": 3,
    "explanation": "ngOnChanges 为每个变化的输入接收一个 SimpleChange，包含 previousValue、currentValue，且首次赋值时 firstChange === true。输入引用不变时它不会再次触发。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "为什么在 ngAfterViewChecked 中写入绑定状态有风险？",
    "options": [
      "Angular 禁止生命周期钩子中的一切副作用",
      "它使 ngOnInit 永远无法运行",
      "它可能安排另一次检查并触发 ExpressionChangedAfterItHasBeenChecked 错误或循环",
      "它删除组件模板"
    ],
    "correctIndex": 2,
    "explanation": "检查期间变异绑定会使渲染值与刚结束的检查所见的值不同。Angular 在开发模式下检测到这一点并抛出 ExpressionChangedAfterItHasBeenCheckedError。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "change-detection"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "与实现 ngOnDestroy 相比，DestroyRef.onDestroy(callback) 保证什么？",
    "options": [
      "它在组件构造函数之前运行",
      "它在每次变更检测时运行",
      "回调在关联注入器或组件被销毁时运行，无需实现接口",
      "它替代了取消订阅流的需要"
    ],
    "correctIndex": 2,
    "explanation": "向 DestroyRef 注册是编写清理逻辑的函数式、易组合等价方式。takeUntilDestroyed 建立在此之上，回调在注入上下文被销毁时运行。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "dependency-injection"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "用作输入转换（如 booleanAttribute）的函数必须满足什么？",
    "options": [
      "它返回输入值的 Observable",
      "它必须是组件类上的方法",
      "它接受绑定的字符串值，在赋值前返回转换后的输入类型",
      "它在每次检查时于 ngOnInit 之后运行"
    ],
    "correctIndex": 2,
    "explanation": "输入转换是纯函数，在传入值存入输入前对其应用。booleanAttribute 将裸属性（空字符串）转换为 true，将字面字符串 'false' 转换为 false，模拟 HTML 布尔属性。",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "model() signal 自动声明了什么额外输出？",
    "options": [
      "自动生成的表单控件",
      "组件的新路由",
      "宿主元素的 ChangeDetectorRef",
      "每当在组件内部设置 model 值时发出的 <name>Change 输出"
    ],
    "correctIndex": 3,
    "explanation": "model() 创建可写 signal 输入，外加一个以输入名加 Change 命名的配套输出（例如 value 与 valueChange）。这种配对使 [(value)] 能与 signal 一起用于双向绑定。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "带绑定输入的组件，正确生命周期顺序以什么开始？",
    "options": [
      "构造函数，然后 ngOnChanges，然后 ngOnInit，然后 ngDoCheck",
      "ngOnInit，然后构造函数，然后 ngOnChanges",
      "ngAfterViewInit，然后 ngOnInit，然后 ngOnChanges",
      "ngOnDestroy，然后 ngDoCheck，然后 ngOnInit"
    ],
    "correctIndex": 0,
    "explanation": "Angular 构造实例，应用首批输入绑定（触发 ngOnChanges），调用 ngOnInit，然后在内容和视图钩子之前的每次检查都运行 ngDoCheck。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "对于 OnPush 组件，为什么不改变引用的情况下变异 @Input 对象的属性无法更新视图？",
    "options": [
      "Angular 深度冻结所有输入对象",
      "OnPush 组件从不重新渲染",
      "子组件必须手动调用 ngOnChanges",
      "OnPush 比较输入引用；相同引用被视为未变化"
    ],
    "correctIndex": 3,
    "explanation": "OnPush 假定输入不可变：引用相同时，Angular 跳过对该子树检查。更新要渲染，必须产生新对象引用（或标记为检查）。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "inputs-outputs"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "ChangeDetectorRef.detach() 做什么？",
    "options": [
      "将组件永久从 DOM 分离",
      "取消组件中所有 Observable 的订阅",
      "将组件切换为 Default 策略",
      "将组件子树从自动变更检测中移除，直到调用 reattach()"
    ],
    "correctIndex": 3,
    "explanation": "detach() 将子树排除在变更检测遍历之外，但 detectChanges() 仍可手动同步运行它。reattach() 恢复子树自动检查。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "在启用 Zone 的应用中，NgZone 的 onStable 事件通知什么？",
    "options": [
      "signal 不再在应用任何位置变化",
      "路由器完成一次导航",
      "HTTP 请求返回状态 200",
      "Angular zone 变为稳定：没有待处理的微任务、定时器或任务剩余"
    ],
    "correctIndex": 3,
    "explanation": "onStable 在 zone 的任务计数排空、Angular 空闲时发出。测试和类库用它得知 zone 内的异步工作已完成。",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "传给 signal(initial, { equal }) 的自定义相等函数控制什么？",
    "options": [
      "signal 如何序列化为 JSON",
      "signal 是否可在模板中读取",
      "服务器使用的初始值",
      "设置值是否算一次变化并通知消费者"
    ],
    "correctIndex": 3,
    "explanation": "默认 signal 用 Object.is 比较。自定义 equal 函数可在新值被视为等价时抑制通知，防止下游 computed 和 effect 重新运行。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "linkedSignal 比普通可写 signal 多了什么？",
    "options": [
      "一个可写 signal，其值在源变化时根据源表达式重置",
      "只能在 effect 中读取的 signal",
      "与 URL 的自动同步",
      "由 localStorage 支持的 signal"
    ],
    "correctIndex": 0,
    "explanation": "linkedSignal(source, computation) 可在本地写入，但源值变化时根据源重新计算，适用于从输入派生的可编辑状态。普通 signal 从不自行重新同步。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "toObservable(signalRef) 返回什么，什么时候发出值？",
    "options": [
      "解析为 signal 初始值的 Promise",
      "仅在手动订阅时发出值的 Observable",
      "仅发出一次、signal 完成时发出的 Observable",
      "signal 变化时发出其值的 Observable"
    ],
    "correctIndex": 3,
    "explanation": "toObservable 在注入上下文中将可写/只读 signal 桥接到 RxJS 流。它在订阅时发出当前值，每次变化再发出，并在上下文销毁时完成。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "afterRenderEffect 与 effect() 有何不同？",
    "options": [
      "它的回调在当前组件渲染到 DOM 后运行",
      "它在引导期间于构造函数之前运行",
      "它完全替代变更检测",
      "它在 SSR 期间于服务器运行"
    ],
    "correctIndex": 0,
    "explanation": "afterRenderEffect 安排工作在渲染后运行，因此可安全地进行依赖已完成视图的 DOM 读取和写入。普通 effect() 在渲染外运行，不保证看到更新后的 DOM。",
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
    "question": "RxJS defer 操作符对生产者的处理与 of(...) 有什么不同？",
    "options": [
      "它将所有发出延迟一个 tick",
      "它为每次订阅重新调用 Observable 工厂",
      "它在所有观察者之间共享一次订阅",
      "它不发出任何值就完成"
    ],
    "correctIndex": 1,
    "explanation": "defer 为每个订阅者调用工厂，因此每次订阅都获得独立的创建逻辑，适用于生产者依赖订阅时刻而非创建时刻状态的情形。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "shareReplay({ bufferSize: 1, refCount: true }) 中 refCount: true 改变什么？",
    "options": [
      "将回放限制为一秒的值",
      "保证任意时刻恰好只有一个订阅者",
      "订阅者数降为零时源取消订阅并重置回放缓冲",
      "禁用迟到订阅者的回放"
    ],
    "correctIndex": 2,
    "explanation": "设置 refCount 后，共享源在第一个订阅者到达时连接，最后一个离开时断开并清空缓冲值。不设置时，第一个订阅者到达后源会永久保持订阅。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "AsyncSubject 向订阅者发出什么？",
    "options": [
      "像 Subject 一样立即发出每个值",
      "仅在完成时发出完成前的最后一个值，且只发出一次",
      "初始值加上其后的所有值",
      "出错前什么都不发，出错时发错误"
    ],
    "correctIndex": 1,
    "explanation": "AsyncSubject 只缓冲最新值，仅在调用 complete() 时发出。订阅已完成的 AsyncSubject 仍能收到该最终值。",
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
    "question": "内层 Observable 活跃时，exhaustMap 如何处理新的源值？",
    "options": [
      "在当前内层 Observable 完成前忽略它们",
      "取消当前内层 Observable",
      "排队并按顺序运行",
      "并发合并它们"
    ],
    "correctIndex": 0,
    "explanation": "exhaustMap 在忙时丢弃源发出，与 switchMap（取消当前）、concatMap（排队）不同。它适合登录点击等情形：请求进行期间的重复点击应被忽略。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "@ViewChildren 返回的 QueryList 除匹配条目外还暴露什么？",
    "options": [
      "每个子元素对应的父组件实例",
      "每个匹配元素的路由数据",
      "创建每个子元素的注入器",
      "匹配视图集合变化时发出的 changes Observable"
    ],
    "correctIndex": 3,
    "explanation": "QueryList 是匹配视图实例/指令的可迭代对象，并带有 changes 流。订阅 changes 可在子元素被动态添加或删除时得到通知，而不仅仅在查询时。",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "@HostListener('window:resize') 与普通 'resize' 宿主监听器有何不同？",
    "options": [
      "仅在服务器端渲染时触发",
      "自动触发两次变更检测",
      "监听 window 对象而不是宿主元素",
      "第一次 resize 后移除监听器"
    ],
    "correctIndex": 2,
    "explanation": "HostListener 目标可加 window: 或 document: 前缀，以便在宿主元素之外监听。普通名称监听指令应用到的元素。",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "directives"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "在 @for 中 track $index 时，从列表中间移除条目会怎样？",
    "options": [
      "Angular 抛出重复键错误",
      "被移除视图的本地状态移动到下一个条目",
      "视图按位置匹配，幸存视图以移位后的条目值复用",
      "Angular 每次检查都重建所有视图"
    ],
    "correctIndex": 2,
    "explanation": "按 $index 跟踪将视图绑定到位置而非身份。移除中间元素后视图按索引复用，因此每个视图的本地状态留在槽位上而非条目上。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "默认模拟（emulated）封装相对于全局 CSS 在组件样式上有何关键好处？",
    "options": [
      "组件样式按生成的属性限定作用域，只应用于该组件视图内",
      "样式存于 shadow DOM，与文档样式完全隔离",
      "样式被编译为 TypeScript 类",
      "样式被内联到模板 HTML"
    ],
    "correctIndex": 0,
    "explanation": "模拟封装用唯一属性重写选择器，并将样式放入文档 head。它防止大多数意外泄漏，同时保留正常 CSS 继承和工具行为。",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "组件级 styles 数组与 @Component 中的 styleUrl/styles 有什么不同？",
    "options": [
      "数组中的样式是整个应用范围的全局样式",
      "样式数组不能使用预处理器文件",
      "功能上没有区别——三者都是为该组件附加 CSS；选择只关乎组织方式",
      "数组中的样式仅在服务器上应用"
    ],
    "correctIndex": 2,
    "explanation": "styles、styleUrl 和 styleUrls 都定义单个组件的作用域样式。styleUrl 是单个外部样式表的现代简写；数组形式适合内联样式块。",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "在服务中 inject(DestroyRef) 能让该服务做什么？",
    "options": [
      "注册在服务注入器作用域销毁时运行的清理",
      "自动订阅路由变化",
      "在根注入器中提供该服务",
      "将 HTTP 响应缓存至销毁"
    ],
    "correctIndex": 0,
    "explanation": "DestroyRef 在任意注入上下文中可用，包括服务。服务使用 onDestroy 回调在其注入器销毁时取消订阅或释放资源。",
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
    "question": "为什么在 effect() 中读取未被追踪的普通属性可能错过更新？",
    "options": [
      "因为 effect 只追踪 signal 读取；普通属性不创建响应式依赖",
      "effect 每组件只运行一次",
      "Angular 禁止 effect 中使用普通属性",
      "effect 只追踪用 update() 设置的属性"
    ],
    "correctIndex": 0,
    "explanation": "响应性来自读取 signal（或调用 signal 输入）。普通字段不会通知 effect 或 computed 值，因此读取它们的 effect 在其变化时不会重新运行。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "给定以下响应式表单：\n\n```\nconst form = new FormGroup({ name: new FormControl('Ada'), age: new FormControl(36) });\nform.patchValue({ age: 37 });\n```\n\nform.value 是什么？",
    "options": [
      "{ name: 'Ada', age: 36 }",
      "{ age: 37 }",
      "错误，因为 patchValue 只给了一个键",
      "{ name: 'Ada', age: 37 }"
    ],
    "correctIndex": 3,
    "explanation": "patchValue 只设置提供的键，其余控件保持不变。与 setValue 不同，它不要求组内每个控件都有值。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "给定以下 FormArray：\n\n```\nconst tags = new FormArray([new FormControl('a')]);\ntags.push(new FormControl('b'));\ntags.removeAt(0);\n```\n\ntags.value 包含什么？",
    "options": [
      "['a']",
      "['a', 'b']",
      "[]",
      "['b']"
    ],
    "correctIndex": 3,
    "explanation": "push 追加一个控件，removeAt(0) 移除第一个控件。只剩下原先第二个值 'b'。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "给定以下控件：\n\n```\nconst code = new FormControl('AB12', [Validators.pattern(/^[A-Z]{2}[0-9]{2}$/)]);\n```\n\ncode.valid 是什么？",
    "options": [
      "false，带有 pattern 错误",
      "false，带有 required 错误",
      "抛出异常，因为 pattern 需要字符串",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "值 'AB12' 匹配两个大写字母后跟两个数字，因此 pattern 验证器通过。对于不匹配的值，它会报告 { pattern: ... } 错误。",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "给定一个仅有异步验证器且尚未解析完成的 FormControl，检查进行中 control.status 是什么？",
    "options": [
      "PENDING",
      "VALID",
      "INVALID",
      "DISABLED"
    ],
    "correctIndex": 0,
    "explanation": "异步验证器运行期间，控件状态为 PENDING。它们以 null 或错误解析后，状态变为 VALID 或 INVALID。",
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
    "question": "给定以下模板驱动表单：\n\n```\n<form #f=\"ngForm\" (ngSubmit)=\"save(f)\">\n  <input name=\"city\" [(ngModel)]=\"city\" required>\n  <button>Save</button>\n</form>\n```\n\ncity 为 'Paris' 且用户提交时，save 接收的 f.valid 和 f.value 是什么？",
    "options": [
      "false 和 {}",
      "true 和 { ngModel: 'Paris' }",
      "true 和 { city: 'Paris' }",
      "undefined，因为 ngModel 需要 FormGroup"
    ],
    "correctIndex": 2,
    "explanation": "ngForm 将带名称的 ngModel 控件按每个输入的名称归入其值对象。required 的 city 非空时表单有效，其值为 { city: 'Paris' }。",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "给定以下响应式表单：\n\n```\nconst form = new FormGroup({ a: new FormControl('x'), b: new FormControl('y') });\nform.get('b')?.disable();\n```\n\nform.value 是什么？",
    "options": [
      "{ a: 'x', b: 'y' }",
      "{ a: 'x' }",
      "{ b: 'y' }",
      "错误，因为禁用的控件不能位于组中"
    ],
    "correctIndex": 1,
    "explanation": "禁用的控件被排除在 FormGroup.value 之外（但仍可通过 getRawValue() 得到）。因此值只包含启用的控件 a。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "给定以下 FormGroup：\n\n```\nconst form = new FormGroup({ name: new FormControl(''), city: new FormControl('') });\n调用 form.setValue({ name: 'Ada' }) 会发生什么？\n```",
    "options": [
      "抛出错误，因为缺少 city 的值",
      "设置 name 并静默保持 city 不变",
      "将两个控件都设置为 'Ada'",
      "将整个表单标记为禁用"
    ],
    "correctIndex": 0,
    "explanation": "setValue 要求每个控件都有值；缺少键会抛错。patchValue 是允许部分对象的宽容替代。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "给定以下嵌套响应式表单：\n\n```\nconst form = new FormGroup({ address: new FormGroup({ city: new FormControl('Rome') }) });\nform.get('address.city')?.value 返回什么？\n```",
    "options": [
      "'address.city'",
      "{ city: 'Rome' }",
      "'Rome'",
      "undefined，因为 get 只能在顶层工作"
    ],
    "correctIndex": 2,
    "explanation": "get() 接受穿过嵌套组和数组的点路径，并返回该路径处的控件。此处它到达 address 组内的 city 控件。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "给定 URL /user/42 激活的路由组件和以下代码：\n\n```\nconstructor(private route: ActivatedRoute) {}\nthis.route.paramMap.subscribe(p => console.log(p.get('id')));\n会记录什么？\n```",
    "options": [
      "作为数字的 42",
      "'user'",
      "'42'",
      "undefined，因为 paramMap 只提供查询参数"
    ],
    "correctIndex": 2,
    "explanation": "路径中的路由参数通过 ActivatedRoute.paramMap 以字符串形式暴露。对于 /user/42，id 参数是字符串 '42'；需要运算时用 Number() 转换。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "给定导航到 /search?q=angular&page=2 和以下代码：\n\n```\nthis.route.queryParamMap.subscribe(p => console.log(p.get('q')));\n会记录什么？\n```",
    "options": [
      "'q=angular'",
      "2",
      "undefined，因为查询参数需要 HttpParams",
      "'angular'"
    ],
    "correctIndex": 3,
    "explanation": "ActivatedRoute.queryParamMap 将 '?' 后的查询字符串暴露为字符串的 ParamMap。因此 q 参数得到 'angular'。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "给定以下路由和已激活组件：\n\n```\n{ path: 'user/:id', component: UserComponent, data: { title: 'Profile' } }\nthis.route.data.subscribe(d => console.log(d['title']));\n会记录什么？\n```",
    "options": [
      "UserComponent 实例",
      "'Profile'",
      "'user/:id'",
      "undefined，因为 data 必须来自 resolver"
    ],
    "correctIndex": 1,
    "explanation": "路由上声明的静态数据与任何已解析值一起通过 ActivatedRoute.data 传递。此处 title 条目是字符串 'Profile'。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "guards"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "给定按顺序的以下路由：\n\n```\nconst routes: Routes = [\n  { path: 'home', component: HomeComponent },\n  { path: '**', redirectTo: 'home' }\n];\n```\n\n用户导航到 /no/such/page。会发生什么？",
    "options": [
      "显示错误，因为没有路由匹配",
      "直接匹配 HomeComponent 而不重定向",
      "停留在原始浏览器 URL",
      "重定向到 /home"
    ],
    "correctIndex": 3,
    "explanation": "'**' 通配路径匹配任何先前未匹配的 URL，因此未知 URL 会重定向到 'home'。按惯例它放在最后。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "给定以下守卫设置：\n\n```\n{ path: 'admin', canActivateChild: [isAdmin], children: [{ path: 'settings', component: SettingsComponent }] }\n```\n\n已登录的非管理员导航到 /admin/settings。会发生什么？",
    "options": [
      "admin 外壳显示，但 settings 被空白页替换",
      "导航成功，因为 canActivateChild 只在父级运行",
      "导航到 settings 被守卫阻止",
      "路由器抛错，因为 canActivateChild 还需要 canActivate"
    ],
    "correctIndex": 2,
    "explanation": "canActivateChild 守护父路由下每个子级的激活。返回 false 会为非管理员取消到 settings 的导航。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "给定带 resolver 的以下路由：\n\n```\nconst userResolver: ResolveFn<User> = (route) => inject(UserService).getById(route.paramMap.get('id')!);\n{ path: 'user/:id', component: UserComponent, resolve: { user: userResolver } }\n```\n\nUserComponent 何时变为活动状态？",
    "options": [
      "resolver 发出其 User 值之后",
      "立即，在 HTTP 请求开始之前",
      "仅在用户点击模板中的某物之后",
      "当路由守卫返回 true 时，与 resolver 无关"
    ],
    "correctIndex": 0,
    "explanation": "resolve 的值在激活完成前被等待，之后可通过 ActivatedRoute.data 得到。在 resolver 发出之前不会激活组件。",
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
    "question": "给定以下代码：\n\n```\nlet headers = new HttpHeaders({ 'X-Old': '1' });\nheaders = headers.append('X-New', '2');\n```\n\n结果对象上有哪些请求头？",
    "options": [
      "仅 X-New: 2，因为 append 替换了对象",
      "X-Old: 1 和 X-New: 2",
      "X-Old: 1，值为 '12'",
      "两者都没有，因为 HttpHeaders 创建后只读"
    ],
    "correctIndex": 1,
    "explanation": "HttpHeaders 不可变：append 返回包含先前条目加上追加条目的新 HttpHeaders，因此重新赋值保留了两个请求头。中间值不变。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "interceptors"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nthis.http.get('/api/report', { responseType: 'text' }).subscribe(text => console.log(typeof text));\n```\n\n服务器返回纯文本。会记录什么？",
    "options": [
      "'object'",
      "解析后的 JSON 对象",
      "'string'",
      "'undefined'，因为 HttpClient 总是返回 JSON"
    ],
    "correctIndex": 2,
    "explanation": "responseType: 'text' 告诉 HttpClient 不要把响应体解析为 JSON，而是发出原始字符串。不设置时默认 responseType 为 'json'。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "给定以下拦截器：\n\n```\nexport const errorInterceptor: HttpInterceptorFn = (req, next) =>\n  next(req).pipe(catchError(err => { console.log('failed'); throw err; }));\n```\n\n请求以状态 500 失败。会记录什么，订阅者收到什么？",
    "options": [
      "'failed'，然后是成功的空值",
      "什么都不记录，因为 catchError 吞掉了错误",
      "请求对象，然后是错误",
      "'failed'，然后是原始错误"
    ],
    "correctIndex": 3,
    "explanation": "catchError 为失败的请求运行处理函数；用 throw err 重新抛出可保持错误流动，订阅者的错误回调会收到它。要吞掉错误需返回替代 Observable。",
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
    "question": "给定按 withInterceptors([first, second]) 注册的以下拦截器，请求成功且 tap 操作符在 next(req) 前后记录 'first-in'/'first-out'：\n会记录什么顺序？",
    "options": [
      "first-in, second-in, second-out, first-out",
      "second-in, first-in, first-out, second-out",
      "first-in, second-in, first-out, second-out",
      "first-out, second-out, first-in, second-in"
    ],
    "correctIndex": 0,
    "explanation": "拦截器形成链：先注册的先看到请求，最后看到响应，就像围绕 next 的嵌套包装。第二个拦截器运行在第一个内部。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "给定以下路由：\n\n```\n{ path: 'report', loadComponent: () => import('./report.component').then(m => m.ReportCmp) }\n```\n\n但 report.component.ts 导出的是 ReportComponent 而非 ReportCmp。用户导航到 /report 时会发生什么？",
    "options": [
      "路由仍渲染 ReportComponent",
      "路由器回退为整页重载",
      "Angular 静默使用默认导出",
      "导航失败，因为命名导出 ReportCmp 为 undefined"
    ],
    "correctIndex": 3,
    "explanation": "loadComponent 解析导入的命名导出；缺失的导出为 undefined，导航无法激活组件，因而报错。 .then 映射必须命名一个存在的导出。",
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
    "question": "给定以下独立组件：\n\n```\n@Component({ standalone: true, imports: [DatePipe], template: '{{ today | date }}' })\n```\n\n模板要编译必须满足什么？",
    "options": [
      "DatePipe 必须导入到组件的 imports 数组中",
      "DatePipe 必须在 NgModule 中声明",
      "模板必须改用 *ngIf",
      "today 必须是 signal"
    ],
    "correctIndex": 0,
    "explanation": "独立组件仅通过其 imports 数组暴露指令和管道。DatePipe 已导入于此，因此该模板中可用 date 管道。",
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
    "question": "给定以下声明：\n\n```\nconst routes: Routes = [{ path: '', component: AppComponent }];\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });\n```\n\n提供 provideRouter 配置了什么？",
    "options": [
      "声明 AppComponent 的 NgModule",
      "应用的服务器端渲染",
      "应用的 HTTP 拦截器",
      "应用的 Router 服务和路由器状态，无需 NgModule"
    ],
    "correctIndex": 3,
    "explanation": "provideRouter 将路由器提供者（Router、ActivatedRoute 及相关令牌）直接注册到应用环境提供者中。它是 RouterModule.forRoot 的函数式替代。",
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
    "question": "你运行：ng generate service data/cache\nAngular CLI 在现代项目中默认创建什么？",
    "options": [
      "带模板和样式的组件",
      "名为 DataModule 的 NgModule",
      "带 @Injectable 类、providedIn 'root' 的 cache.service.ts 文件",
      "app.routes.ts 中的路由条目"
    ],
    "correctIndex": 2,
    "explanation": "ng generate service 在 <name>.service.ts 文件中脚手架出一个服务类，默认用 @Injectable({ providedIn: 'root' }) 装饰。它不创建组件、模块或路由。",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "services"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "你运行：ng build --configuration production\nproduction 配置的主要作用是什么？",
    "options": [
      "以监视模式启动开发服务器",
      "构建优化包（提前编译、压缩），供部署使用",
      "运行单元测试",
      "生成新的应用脚手架"
    ],
    "correctIndex": 1,
    "explanation": "production 配置应用构建优化，如 AOT 编译和压缩，并将可部署的输出写入 dist。开发服务由 ng serve 负责。",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "给定以下使用 fakeAsync 的测试：\n\n```\nfixture.detectChanges();\nconst button = fixture.nativeElement.querySelector('button');\nbutton.click();\ntick(1000);\nexpect(component.message).toBe('Saved');\n为什么断言前需要 tick(1000)？\n```",
    "options": [
      "tick 第二次点击了按钮",
      "detectChanges 已运行了该定时器",
      "点击处理函数使用了 setTimeout，只有虚拟时间推进时才触发",
      "expect 需要真实时间过去一整秒"
    ],
    "correctIndex": 2,
    "explanation": "fakeAsync 用虚拟时钟替换真实定时器。tick(1000) 推进时钟，使 1000 毫秒的 setTimeout 回调在断言前同步运行。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "给定以下测试设置：\n\n```\nconst fixture = TestBed.createComponent(CounterComponent);\nconst el = fixture.debugElement.query(By.css('.count'));\n```\n\ncount 为 3 时 detectChanges 后 el.nativeElement 包含什么？",
    "options": [
      "CounterComponent 实例",
      "字符串 '.count'",
      "类为 count 的 DOM 元素，渲染了 3",
      "所有 button 元素的 QueryList"
    ],
    "correctIndex": 2,
    "explanation": "By.css('.count') 是匹配带 count 类元素的 DebugElement 谓词。其 nativeElement 是渲染的 DOM 节点，文本显示插值后的值 3。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nconst a = signal(1);\nconst b = signal(10);\nconst total = computed(() => a() + untracked(() => b()));\nconsole.log(total());\nb.set(20);\nconsole.log(total());\n会记录什么？\n```",
    "options": [
      "11 然后 11",
      "11 然后 21",
      "21 然后 21",
      "11 然后报错"
    ],
    "correctIndex": 0,
    "explanation": "untracked 读取 b 时不创建依赖，因此仅改变 b 不会使 computed 值失效。即使 b.set(20)，total 仍为 1 + 10 = 11，直到 a 改变。",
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
    "question": "给定以下组件状态：\n\n```\nitems = signal([{ id: 1, done: false }]);\nitems.update(list => list.map(item => item.id === 1 ? { ...item, done: true } : item));\nitems()[0].done 变为什么，是否为新数组？\n```",
    "options": [
      "true，在原地变异的同一数组中",
      "true，在新数组中",
      "false，因为 update 不能改变嵌套对象",
      "报错，因为 update 只能用于数字"
    ],
    "correctIndex": 1,
    "explanation": "update 用返回数组替换 signal 值。map 为被切换的条目创建新数组和新对象，因此 items()[0].done 为 true，且数组引用不同。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "给定带输入的组件中的互操作代码：\n\n```\nconst source = signal('server');\nconst draft = linkedSignal(() => source());\ndraft.set('typed');\nsource.set('server-2');\n之后 draft() 是什么？\n```",
    "options": [
      "'typed'",
      "'server'",
      "'server-2'",
      "报错，因为 linkedSignal 只读"
    ],
    "correctIndex": 2,
    "explanation": "linkedSignal 可在本地写入，但源变化时它根据源表达式重新计算。因此本地编辑后改变 source 会将 draft 重置为 'server-2'。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "给定以下互操作代码：\n\n```\nconst clicks$ = new Subject<number>();\nconst last = toSignal(clicks$, { initialValue: 0 });\nconsole.log(last());\nclicks$.next(7);\nconsole.log(last());\n会记录什么？\n```",
    "options": [
      "undefined 然后 7",
      "0 然后 7",
      "7 然后 7",
      "0 然后 undefined，因为不支持 Subject"
    ],
    "correctIndex": 1,
    "explanation": "toSignal 将 Observable 转换为 signal；initialValue 提供首次发出前的值。初始读取为 0，Subject 发出后为 7。",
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
    "question": "给定以下代码：\n\n```\nconst count = signal(1);\nconst count$ = toObservable(count);\ncount$.subscribe(v => console.log(v));\ncount.set(2);\ncount.set(2);\n会记录什么？\n```",
    "options": [
      "1 然后 2",
      "1、2，然后再次 2",
      "仅 2",
      "在模板读取 count 之前什么都不记录"
    ],
    "correctIndex": 0,
    "explanation": "toObservable 在订阅时发出当前值，signal 变为不同值时再次发出。两次设置相同值 2 不产生第二次通知（默认 Object.is 相等）。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "给定组件内的以下 effect：\n\n```\nconst value = signal('initial');\nconst log: string[] = [];\neffect(() => { log.push('run ' + value()); });\nvalue.set('a');\nvalue.set('b');\n```\n\n假定每次 set 后 effect 都刷新，log 中有什么？",
    "options": [
      "['run b']",
      "['run a', 'run b']",
      "[]，因为 effect 从不同步运行",
      "['run initial', 'run a', 'run b']"
    ],
    "correctIndex": 3,
    "explanation": "effect 创建时运行一次，其读取的被追踪 signal 每次变化时重新运行。每次 set 后都刷新时，初始值和两次更新按顺序记录。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "给定以下组件代码：\n\n```\nprivate destroyRef = inject(DestroyRef);\ninterval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.ticks++);\n```\n\n组件被销毁。ticks 会怎样？",
    "options": [
      "停止增长，因为订阅完成",
      "一直增长",
      "以两倍速度增长",
      "自动重置为零"
    ],
    "correctIndex": 0,
    "explanation": "takeUntilDestroyed 在 DestroyRef 上下文被销毁时完成流，取消 interval 的订阅。之后不再有发出到达 ticks 的递增。",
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
    "question": "给定以下模板和初始 items ['a', 'b', 'c']：\n\n```\n@for (item of items; track $index) { <span>{{ item }}</span> }\n```\n\n之后 items 变为 ['a', 'c']。渲染什么，哪些视图被复用？",
    "options": [
      "a、c——视图跟随每个条目的身份",
      "a、b——保留中间视图",
      "a、c——原先第二个视图按位置复用为 c",
      "什么都没有，因为移除后 $index 跟踪无效"
    ],
    "correctIndex": 2,
    "explanation": "按 $index 跟踪将视图绑定到位置而非条目身份。第二个槽位的视图被复用并改为显示 c，因此每个视图的本地状态留在位置上，而非随条目移动。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "给定以下模板：\n\n```\n@defer (on viewport) { <app-heavy /> }\n<button>Top</button>\n```\n\napp-heavy 何时加载？",
    "options": [
      "当延迟块的占位符滚动进入视口时",
      "首次渲染时立即",
      "滚动与否，1000 毫秒后",
      "仅当按钮被点击时"
    ],
    "correctIndex": 0,
    "explanation": "@defer (on viewport) 将块的加载延迟到其占位符进入视口时。此前仅显示占位符（或不显示）。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "lazy-loading"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "给定 status = 'loading' 的以下模板：\n\n```\n@switch (status) {\n  @case ('ready') { <p>Done</p> }\n  @case ('loading') { <p>Wait</p> }\n  @default { <p>Unknown</p> }\n}\n渲染什么？\n```",
    "options": [
      "<p>Wait</p>",
      "<p>Done</p>",
      "<p>Unknown</p>",
      "三个段落全部"
    ],
    "correctIndex": 0,
    "explanation": "@switch 用严格相等（===）将表达式与每个 @case 比较，渲染第一个匹配的块。'loading' 匹配第二个 case，因此仅渲染 <p>Wait</p>。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "给定 isActive = true、level = 'hot'：\n\n```\n<div [ngClass]=\"['base', isActive ? 'on' : 'off', level]\"></div>\n```\n\ndiv 获得哪些类？",
    "options": [
      "base, off, hot",
      "仅 base",
      "base, on, hot",
      "base, on, isActive"
    ],
    "correctIndex": 2,
    "explanation": "ngClass 接受类名字符串数组；三元表达式只贡献选中的字符串。结果是 base、on 和 hot。",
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
    "question": "给定 width = 42：\n\n```\n<div [ngStyle]=\"{ width: width + 'px', opacity: 0.5 }\"></div>\n应用哪些内联样式？\n```",
    "options": [
      "width: 42 和 opacity: '0.5px'",
      "width: 42px 和 opacity: 0.5",
      "仅 width: '42px'，opacity 被忽略",
      "width: 42px, opacity: 0.5px"
    ],
    "correctIndex": 1,
    "explanation": "ngStyle 将每个对象条目作为内联样式应用。width 已带 px 后缀字符串 '42px'，opacity 取无单位数字 0.5。",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "data-binding"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "给定用作 <button appConfirm>Save</button> 的以下指令：\n\n```\n@Directive({ selector: '[appConfirm]', standalone: true })\nexport class ConfirmDirective {\n  @HostListener('click')\n  onClick() { this.confirmed = true; }\n}\n```\n\n点击按钮会发生什么？",
    "options": [
      "onClick 运行，confirmed 变为 true",
      "DOM 中创建新按钮",
      "指令从元素上移除",
      "Angular 抛错，因为 HostListener 需要 ngModel"
    ],
    "correctIndex": 0,
    "explanation": "@HostListener('click') 在宿主元素（按钮）上注册监听器。点击它会调用 onClick 将 confirmed 设为 true。",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "host-binding"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "给定以下卡片组件模板：\n\n```\n<section><header><ng-content select=\"[title]\"></ng-content></header><ng-content></ng-content></section>\n和用法：\n<app-card><h1 title>Hi</h1><p>Body</p></app-card>\n```\n\nheader 中渲染什么？",
    "options": [
      "<p>Body</p>",
      "h1 和 p 两者",
      "空 header，因为 select 需要 ng-container",
      "<h1 title>Hi</h1>"
    ],
    "correctIndex": 3,
    "explanation": "select=\"[title]\" 的 ng-content 只将匹配 [title] 的浅层 DOM 节点投影到 header。其余 <p> 进入无选择的 ng-content 插槽。",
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
    "question": "给定以下组件：\n\n```\n@Component({ template: '<p #msg>Hi</p>' })\nexport class DemoComponent {\n  msg = viewChild.required<ElementRef>('msg');\n  ngAfterViewInit() { console.log(this.msg().nativeElement.textContent); }\n}\n会记录什么？\n```",
    "options": [
      "'Hi'",
      "undefined，因为 required 查询永不解析",
      "报错，因为 viewChild 不能在 ngAfterViewInit 中用",
      "DemoComponent 实例"
    ],
    "correctIndex": 0,
    "explanation": "viewChild.required 在视图存在后解析为 #msg 元素，因此在 ngAfterViewInit 中其 nativeElement 文本为 'Hi'。若该点缺少元素，required 查询会抛错。",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "给定以下子组件：\n\n```\n@Component({ selector: 'app-user', template: '{{ id() }}' })\nexport class UserComponent { id = input.required<number>(); }\n和父模板：<app-user></app-user>\n构建时发生什么？\n```",
    "options": [
      "子组件以 id undefined 渲染",
      "子组件以默认 0 渲染",
      "仅调用 id() 时运行时报错",
      "编译错误，因为未提供必填输入 id"
    ],
    "correctIndex": 3,
    "explanation": "input.required 使输入必填；模板实例化组件时未绑定该输入，编译器会报错，而不是留为 undefined。",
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
    "question": "给定以下父组件和子组件：\n\n```\n@Component({ selector: 'app-meter', template: '<button (click)=\"changed.emit(5)\">Set</button>' })\nexport class MeterComponent { changed = output<number>(); }\n父组件：<app-meter (changed)=\"level = $event\"></app-meter>\n```\n\nlevel 初始为 0。点击一次后 level 是什么？",
    "options": [
      "0，因为 output() 只读",
      "MeterComponent 实例",
      "报错，因为 output 需要 EventEmitter",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "子组件从其 changed 输出发出数字 5；父绑定将 $event（5）赋给 level。output() 创建一个 OutputEmitterRef，其 emit() 将值发送给监听者。",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "给定带 @Input() user 的 OnPush 子组件和父代码：\n\n```\nthis.user.name = 'Grace';\nthis.cdr.markForCheck();\n```\n\n下一次检查会发生什么？",
    "options": [
      "OnPush 忽略 markForCheck，什么都不渲染",
      "子组件渲染 Grace，因为尽管引用相同，markForCheck 也安排了检查",
      "引用变化前子组件渲染旧名称",
      "Angular 抛错，因为输入必须是 signal"
    ],
    "correctIndex": 1,
    "explanation": "markForCheck 将 OnPush 子树标记为脏，使其在下一次检查时被检查，即使输入引用未变。变异后的名称 Grace 随即渲染。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "inputs-outputs"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "给定按钮处理函数运行在 setTimeout 内的 OnPush 组件：\n\n```\nsetTimeout(() => { this.message = 'Done'; this.cdr.markForCheck(); }, 500);\n```\n\n超时触发后渲染什么？",
    "options": [
      "Done，因为 markForCheck 安排了检查",
      "旧消息，因为定时器永不触发检查",
      "报错，因为 OnPush 禁止 setTimeout",
      "仅当改用 detectChanges 时才渲染 Done"
    ],
    "correctIndex": 0,
    "explanation": "在 zone/异步管道之外，仅改变属性不会为 OnPush 安排检查。markForCheck 标记组件，使下一次变更检测渲染 'Done'。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\n给定无 Zone 应用（provideZonelessChangeDetection）和点击时对模板中显示的 signal 调用 count.update(v => v + 1) 的按钮处理函数：\n```\n\n点击后什么更新了视图？",
    "options": [
      "Zone.js 修补了点击事件以触发检测",
      "处理函数必须手动调用 detectChanges",
      "路由导航发生前什么都不更新",
      "signal 变化通知 Angular 并安排组件检查"
    ],
    "correctIndex": 3,
    "explanation": "无 Zone 应用中，signal 写入直接通知调度器。因此更新 count signal 会将消费者标记为脏，无需 Zone.js 重新渲染新值。",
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
    "question": "给定以下服务器渲染组件代码：\n\n```\nconstructor() { this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID)); }\n模板：@if (isBrowser) { <span>client</span> } @else { <span>server</span> }\n```\n\n服务器端渲染期间渲染什么？",
    "options": [
      "<span>client</span>",
      "<span>server</span>",
      "两个 span",
      "注水错误，因为服务器不支持 @if"
    ],
    "correctIndex": 1,
    "explanation": "SSR 期间 PLATFORM_ID 为 'server'，故 isPlatformBrowser 返回 false，渲染 @else 分支。同一组件在浏览器渲染客户端分支。",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "control-flow"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "测试调用 TestBed.createComponent 后，在 fixture.detectChanges() 之前读取 fixture.componentInstance.title：\n模板为 '<h1>{{ title }}</h1>'，title = 'Hello'。\n该点 fixture.nativeElement.textContent 包含什么？",
    "options": [
      "'Hello'，因为 createComponent 立即渲染",
      "'{{ title }}' 字面文本",
      "报错，因为 detectChanges 前 componentInstance 不可用",
      "''（空），因为模板尚未渲染"
    ],
    "correctIndex": 3,
    "explanation": "createComponent 实例化组件，但不渲染其模板。调用 detectChanges() 运行变更检测后 h1 显示 'Hello'。",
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
    "question": "在已安装 Angular DevTools 的浏览器控制台中：\n\n```\nconst el = document.querySelector('[appHighlight]');\nng.getDirective(el);\n这返回什么？\n```",
    "options": [
      "根组件实例",
      "所有路由列表",
      "NgZone 实例",
      "附加在该元素上的 HighlightDirective 实例"
    ],
    "correctIndex": 3,
    "explanation": "ng.getDirective 返回在给定元素上创建的指令实例，若无匹配则为 null。它是用于检查指令状态的 DevTools 调试助手。",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "directives"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "给定以下动画：\n\n```\ntrigger('shrink', [\n  state('small', style({ transform: 'scale(1)' })),\n  state('big', style({ transform: 'scale(2)' })),\n  transition('small <=> big', animate('200ms'))\n])\n```\n\n绑定状态从 'small' 变为 'big'。会发生什么？",
    "options": [
      "元素从 DOM 中移除",
      "状态名被添加为 CSS 类",
      "报错，因为状态不能共享过渡",
      "元素在 200ms 内将 transform 从 scale(1) 动画到 scale(2)"
    ],
    "correctIndex": 3,
    "explanation": "'<=>' 过渡匹配 small 与 big 之间任一方向的变化。将绑定值改为 'big' 后，元素在 200ms 内在两种声明样式之间动画 transform。",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "给定以下 NgRx 代码：\n\n```\nexport const addTodo = createAction('[Todos] Add', props<{ text: string }>());\nconst reducer = createReducer(initialState, on(addTodo, (state, { text }) => ({ todos: [...state.todos, text] })));\nstore.dispatch(addTodo({ text: 'milk' }));\n```\n\n新状态的 todos 是什么？",
    "options": [
      "先前的 todos 加上追加的 'milk'",
      "['milk']，与先前状态无关",
      "不变，因为 reducer 不能读取 action props",
      "报错，因为 createAction 需要 reducer"
    ],
    "correctIndex": 0,
    "explanation": "dispatch 发送带有 text prop 的 addTodo action；reducer 中匹配的 on() 处理函数返回新状态，其 todos 展开旧数组并加上 'milk'。",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "若 standalone: false 的组件在从未被任何地方导入的 NgModule 中声明，会怎样？",
    "options": [
      "它仅在模板中不可用，因为声明本身不会把它暴露给其他模块",
      "Angular 自动将其引导为根组件",
      "它隐式成为独立组件",
      "它被自动加入路由器的路由表"
    ],
    "correctIndex": 0,
    "explanation": "在 NgModule 中声明组件使其可用于引导或该模块的模板。除非模块导出它且另一模块导入它，否则消费模板无法使用其选择器。",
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
    "question": "类库 NgModule 上的 forRoot() 模式用途是什么？",
    "options": [
      "存储类库的路由定义",
      "将模块标记为懒加载",
      "在根模块或环境提供者中一次性注册类库提供者，使服务在整个应用范围内配置",
      "一次声明类库中的每个组件"
    ],
    "correctIndex": 2,
    "explanation": "forRoot() 返回带有供根注入器使用的提供者的模块元数据。RouterModule 等类库正是用它在整个应用中恰好配置一次单例服务。",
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
    "question": "为什么共享组件必须列入 NgModule 的 exports，另一模块才能使用？",
    "options": [
      "exports 是模块的公共 API；仅 imports 不会让其声明对导入方可见",
      "因为未导出的组件会在构建时被删除",
      "因为 imports 只注册路由",
      "因为 Angular 要求 exports 按字母排序"
    ],
    "correctIndex": 0,
    "explanation": "模块的声明默认私有。只有导出的声明才对导入该模块的模块可见，从而让模块边界明确。",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "懒加载 NgModule 如何影响它所提供服务的作用域？",
    "options": [
      "其所有提供者被强制放入根注入器",
      "其服务在任何地方都不能注入",
      "它创建子环境注入器，因此其提供者可以与根提供者为不同实例",
      "它为整个应用禁用依赖注入"
    ],
    "correctIndex": 2,
    "explanation": "懒加载按需加载特性的注入器。在那里注册的提供者限定在该注入器作用域，这就是懒加载特性可获得 providedIn: 'any' 服务自有实例的原因。",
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
    "question": "provideRouter 或 provideHttpClient 返回的 EnvironmentProviders 对象是什么？",
    "options": [
      "组件选择器列表",
      "在应用环境层（而非组件树内）注册的一组提供者",
      "服务器端渲染配置",
      "引导前运行的路由守卫"
    ],
    "correctIndex": 1,
    "explanation": "EnvironmentProviders 是 EnvironmentInjector 作用域（应用根或懒加载特性）的提供者，而非 ElementInjector（组件）作用域。函数式 provide* API 都返回它。",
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
    "question": "ViewEncapsulation.None 对组件样式做什么？",
    "options": [
      "将样式放入 shadow DOM",
      "完全禁用组件样式",
      "让样式保持全局，在选择器匹配处应用于整个文档",
      "像默认那样用生成的属性限定样式作用域"
    ],
    "correctIndex": 2,
    "explanation": "封装为 None 时，组件 CSS 不被重写也不限定作用域，行为如同全局 CSS。它适合刻意的全局样式，但有泄漏到其他组件的风险。",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "通过 @Component 或 @Directive 元数据中的 hostDirectives 声明的主机指令是什么？",
    "options": [
      "只在服务器上运行的指令",
      "没有自有模板、必须包裹子元素的指令",
      "合成到宿主上的现有指令，使宿主组件或指令获得其行为和输入或输出",
      "写在 CSS 中的宿主元素绑定"
    ],
    "correctIndex": 2,
    "explanation": "hostDirectives 将其他指令合成到同一宿主元素，并可通过宿主暴露选定的输入和输出。它复用了指令行为，无需子类化。",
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
    "question": "指令能否像组件一样用 input() 声明 signal 输入？",
    "options": [
      "不能，指令只能使用 @Input 装饰器",
      "能，指令类中支持相同的基于 signal 的 input() 和 output() API",
      "能，但只能在 ngOnInit 内",
      "不能，输入只是组件特性"
    ],
    "correctIndex": 1,
    "explanation": "独立指令和组件共享 signal 输入/输出 API。指令类可以声明 input() signal 并像组件一样响应式地读取它们。",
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
    "question": "内容投影中 <ng-content>fallback</ng-content> 内的后备内容做什么？",
    "options": [
      "始终渲染，位于投影内容之上",
      "将内容投影到嵌套子组件",
      "仅当父组件未向该插槽投影任何节点时渲染",
      "删除未通过 select 查询的投影内容"
    ],
    "correctIndex": 2,
    "explanation": "ng-content 标签之间的内容是默认（后备）内容，在没有浅层 DOM 节点分配给该插槽时显示。节点一被投影，后备内容即被替换。",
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
    "question": "现代 Angular 中如何在模板之外以编程方式创建组件实例？",
    "options": [
      "通过 Injector/ViewContainerRef 注入 createComponent 等 ComponentFactoryResolver 替代物，或用 ApplicationRef 引导助手进行动态渲染",
      "将其添加到 routes 数组",
      "在 index.html 中声明它",
      "调用 new MyComponent()，Angular 会接纳它"
    ],
    "correctIndex": 0,
    "explanation": "动态组件通过注入器支持的 API 创建（如 ViewContainerRef.createComponent），使 Angular 连接输入、变更检测和销毁。直接 new 组件类会绕过框架生命周期。",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "dependency-injection"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "指令 @Directive 元数据中的 exportAs 使什么成为可能？",
    "options": [
      "模板引用变量可通过该导出名引用指令实例，如 #menu=\"matMenu\"",
      "将指令从 NgModule 导出",
      "使指令成为独立组件",
      "重命名指令的选择器"
    ],
    "correctIndex": 0,
    "explanation": "exportAs 为模板引用变量命名其在元素携带该指令时应接收的值。不设置时，该变量就是 DOM 元素。",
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
    "question": "插值 {{ user?.address?.city }} 中安全导航操作符 ?. 在 user 为 null 时做什么？",
    "options": [
      "渲染空文本，并短路链的其余部分而不抛错",
      "像普通属性访问那样抛 TypeError",
      "渲染字符串 'null'",
      "停止该模板的变更检测"
    ],
    "correctIndex": 0,
    "explanation": "?. 操作符在左侧为空值时返回整条链的 null/undefined，插值将其渲染为空文本。该链中其余属性访问被跳过。",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "模板表达式中管道操作符相对于三元表达式的绑定优先级如何？",
    "options": [
      "管道绑定最紧，总是应用于整个三元表达式",
      "三元表达式在任何情况下都比管道绑定紧",
      "管道应用于其前的整个表达式，因此 a ? b : c | pipe 仅管道 c 分支，除非使用括号",
      "管道不能与三元表达式邻近使用"
    ],
    "correctIndex": 2,
    "explanation": "模板管道优先级低：value | pipe 在求值 value 之后应用。要管道三元结果，需加括号：(a ? b : c) | pipe。",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "pipes"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "底层 Observable 发出时，async 管道与 OnPush 组件如何交互？",
    "options": [
      "AsyncPipe 在发出时将视图标记为检查，OnPush 模板使用它即可更新",
      "AsyncPipe 对 OnPush 无作用；必须手动 detectChanges",
      "OnPush 组件不能使用 async 管道",
      "Observable 必须是 Subject，async 管道才能工作"
    ],
    "correctIndex": 0,
    "explanation": "async 管道收到新值时会对其宿主视图调用 markForCheck。这就是 {{ value$ | async }} 在 OnPush 组件中正确更新的原因。",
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
    "question": "currency 管道的 display 参数控制什么？",
    "options": [
      "输出显示货币代码、其符号，还是自定义字符串（如 'EUR '）",
      "小数位数",
      "格式化的区域设置",
      "值是否四舍五入"
    ],
    "correctIndex": 0,
    "explanation": "currency 接受代码和 display 参数（'code'、'symbol'、'narrowSymbol' 或自定义字符串）。digitsInfo 单独控制整数和小数位数。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "date 管道的 timezone 参数对时间戳值做什么？",
    "options": [
      "改变日历系统",
      "格式化前将该时刻转换为该时区，如 'UTC' 或 'America/New_York'",
      "以数字添加固定小时偏移",
      "使管道变为非纯"
    ],
    "correctIndex": 1,
    "explanation": "date 管道第三个参数是时区标识（或偏移）。提供 'UTC' 会按 UTC 格式化该时刻；不提供则使用运行时的本地时区。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "i18nPlural（复数管道）对数值和映射对象做什么？",
    "options": [
      "将数字转换为英语复数单词形式",
      "将文本重复值次",
      "选择键与值匹配的模板字符串，回退为 'other'",
      "验证数字是否大于一"
    ],
    "correctIndex": 2,
    "explanation": "i18nPlural 接受计数和映射（如 { zero: 'none', one: 'one item', other: '# items' }）。'#' 占位符被数字替换，且必须提供 'other' 作为回退。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "独立管道未导入前为什么不能在组件模板中工作？",
    "options": [
      "管道必须总在 NgModule 中声明",
      "Angular 只允许模板中使用内置管道",
      "管道需列入 providers",
      "独立管道仅通过组件的 imports 数组暴露给其模板"
    ],
    "correctIndex": 3,
    "explanation": "与独立指令相同，独立管道仅当组件导入它时才在其模板中可用。独立组件没有全局管道注册表。",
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
    "question": "可注入服务的 providedIn: 'platform' 意味着什么？",
    "options": [
      "它仅在服务器端渲染期间可用",
      "它每组件创建一个",
      "它不能注入到服务中",
      "该服务在平台注入器中提供，同一平台上引导的应用共享"
    ],
    "correctIndex": 3,
    "explanation": "平台作用域提供者是应用根注入器之上的单例。它们少见，主要供 Angular 自身的平台服务使用。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "APP_INITIALIZER 用于什么？",
    "options": [
      "根路由的路由守卫",
      "注册在应用引导前运行的多提供者函数，通常用于加载配置",
      "最先运行的 HTTP 拦截器",
      "替代 ngOnInit 的生命周期钩子"
    ],
    "correctIndex": 1,
    "explanation": "APP_INITIALIZER 接受返回 void、Promise 或 Observable 的函数；引导会等待它们（包括异步初始化器）后再渲染根组件。依赖可注入工厂函数。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "构造函数依赖声明中的 @SkipSelf 做什么？",
    "options": [
      "完全跳过该依赖，注入 undefined",
      "在根注入器中注册该服务",
      "使注入器从父注入器开始查找依赖，而不是当前注入器",
      "使该依赖可选"
    ],
    "correctIndex": 2,
    "explanation": "@SkipSelf（或 inject() 中的 { skipSelf: true }）绕过本地注入器的提供者，从祖先解析。它用于触达同令牌的父级作用域提供者。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "decorators"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "ElementInjector 与 EnvironmentInjector 有什么区别？",
    "options": [
      "ElementInjector 只用于测试",
      "ElementInjector 将提供者限定在组件树节点及其后代；EnvironmentInjector 将提供者限定在应用或懒加载特性环境",
      "EnvironmentInjector 只用于 SSR",
      "它们是同一注入器的两个名称"
    ],
    "correctIndex": 1,
    "explanation": "组件和指令提供者位于绑定到组件树的元素注入器中，而环境提供者（provideRouter、根服务）位于环境注入器中。可见性由环境向元素注入器流动，反之不然。",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "什么时候需要 @Inject(token) 构造函数装饰器，而不是普通类型参数？",
    "options": [
      "每当服务 providedIn root 时",
      "仅用于指令使用的服务",
      "仅在测试中",
      "当依赖令牌不是参数的类类型时，例如 InjectionToken、字符串令牌或抽象类"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript 为普通参数发出类类型作为令牌。@Inject 覆盖该令牌，InjectionToken 值、接口（没有运行时类）和抽象令牌都需要它。",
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
    "question": "路由的 pathMatch: 'prefix'（默认值）对匹配意味着什么？",
    "options": [
      "路由仅匹配完整 URL 恰好相等时",
      "URL 以其路径开头时匹配，剩余段可由子路由消费",
      "任一段包含路径文本时匹配",
      "前缀路由不能有子路由"
    ],
    "correctIndex": 1,
    "explanation": "前缀匹配时，/admin/settings 匹配路径 'admin' 并把 'settings' 留给子级。因此空路径路由通常需要 pathMatch: 'full'，以免吞掉每个 URL。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "/user/:id 这样 URL 中的 Angular 路由参数运行时变成什么？",
    "options": [
      "组件上类型为 Number 的属性",
      "合并到路径中的查询参数",
      "仅成为路由 data 对象的一部分",
      "ActivatedRoute 快照的 paramMap 和 paramMap Observable 中的条目（字符串）"
    ],
    "correctIndex": 3,
    "explanation": "路径参数按段名捕获，并通过 ActivatedRoute.paramMap（和 snapshot.paramMap）以字符串暴露。它们与 queryParamMap 和静态路由数据有区别。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "CanDeactivate 守卫保护什么？",
    "options": [
      "进入懒加载模块",
      "路由段的匹配",
      "基于检查（如未保存的表单更改）离开路由或组件",
      "HTTP 响应"
    ],
    "correctIndex": 2,
    "explanation": "在路由器离开当前组件前会咨询 CanDeactivate；返回 false 会取消导航离开。它通常询问组件是否可以丢弃其状态。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "函数式守卫为何无需类式守卫就能直接调用 inject()？",
    "options": [
      "守卫在 DI 初始化前运行，因此 inject 是模拟的",
      "inject() 无上下文到处可用",
      "函数式守卫在路由器提供的注入上下文中执行",
      "仅类式守卫可使用 DI"
    ],
    "correctIndex": 2,
    "explanation": "CanActivateFn 等由路由器在注入上下文中调用，因此其中的 inject(AuthService) 可正常解析。这以普通函数替代了样板类式守卫。",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "dependency-injection"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "自定义路由复用策略（RouteReuseStrategy）控制什么？",
    "options": [
      "预加载哪些懒加载块",
      "路由守卫的顺序",
      "HTTP 缓存头",
      "导航离开时分离并在返回时重新附加路由组件视图，而非销毁重建"
    ],
    "correctIndex": 3,
    "explanation": "RouteReuseStrategy 决定路由的组件子树在离开时是否被分离（缓存）、返回时重新附加，从而保留其状态。默认策略总是销毁并重建。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "standalone"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "HttpClient 的 observe: 'response' 选项改变什么？",
    "options": [
      "使请求同步",
      "为该请求禁用拦截器",
      "返回 Promise 而非 Observable",
      "Observable 发出带状态、请求头和响应体的完整 HttpResponse，而非仅响应体"
    ],
    "correctIndex": 3,
    "explanation": "默认 HttpClient 只发出解析后的响应体。observe: 'response' 发出完整的 HttpResponse 对象；observe: 'events' 还发出 HttpEvent 进度事件。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "拦截器修改请求头前为何必须克隆请求？",
    "options": [
      "克隆可让请求在服务器端渲染",
      "HttpRequest 对象被浏览器冻结",
      "HttpRequest 不可变，修改需用 req.clone({...}) 返回新请求",
      "拦截器收不到原始请求"
    ],
    "correctIndex": 2,
    "explanation": "HttpRequest 将其字段（包括请求头和参数）视为不可变。clone() 创建修改后的副本传给 next.handle()；变异原始请求不会产生效果。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "provideHttpClient(withFetch()) 改变 HttpClient 的什么后端？",
    "options": [
      "用浏览器的 fetch API 代替默认 XMLHttpRequest 后端",
      "禁用拦截器",
      "使请求返回 Promise",
      "仅在 SSR 期间工作"
    ],
    "correctIndex": 0,
    "explanation": "withFetch() 将 XHR 后端换成用 fetch 实现的 HttpBackend。拦截器和 Observable API 行为相同。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "standalone"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "订阅被取消订阅时，进行中的 HttpClient 请求会怎样？",
    "options": [
      "请求被取消，该订阅者不再收到任何值",
      "请求继续，其响应被自动缓存",
      "Angular 重试三次",
      "向组件抛错"
    ],
    "correctIndex": 0,
    "explanation": "HttpClient Observable 是冷的并绑定订阅。取消订阅会中止底层 XHR/fetch 并完成流，这就是 takeUntilDestroyed 能防止销毁后 stray 回调的原因。",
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
    "question": "运行 generate 命令时，Angular CLI schematic 系统做什么？",
    "options": [
      "运行 schematic：按模板和选项创建或修改项目文件的程序",
      "为生产编译应用",
      "启动开发服务器",
      "从组件生成路由表"
    ],
    "correctIndex": 0,
    "explanation": "Schematics 是可复用的文件转换程序。ng generate component 运行组件 schematic，应用模板和 CLI 选项脚手架文件。",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "ng generate module feature --route feature 与普通 ng generate module feature 有何不同？",
    "options": [
      "自动使模块成为独立组件",
      "还为该特性创建路由模块，并在应用路由中注册懒加载路由",
      "生成名为 FeatureComponent 的组件",
      "将模块加入 index.html"
    ],
    "correctIndex": 1,
    "explanation": "传入 --route 会脚手架特性路由模块，并在应用路由中接入懒加载 loadChildren 条目。不加标志时仅创建普通 NgModule 外壳。",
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
    "question": "Angular 工作区配置中，angular.json 的 projects 和 targets 部分描述什么？",
    "options": [
      "仅 UI 主题颜色",
      "已安装 npm 包列表",
      "HTTP 代理路由",
      "projects 是工作区中的应用/类库；targets 是带构建器和选项的命令（build、serve、test）"
    ],
    "correctIndex": 3,
    "explanation": "angular.json 声明每个项目及其 build、serve 等架构目标，每个目标指向构建器及选项和 production 等配置。",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "standalone"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "在 TestBed 测试中启用 autoDetectChanges 做什么？",
    "options": [
      "使 TestBed 在异步工作稳定后自动运行变更检测，而非手动 detectChanges() 调用",
      "无需 TestBed 配置即可渲染组件",
      "替代断言的需要",
      "在测试中启用 SSR"
    ],
    "correctIndex": 0,
    "explanation": "启用 autoDetectChanges 后，TestBed 在 zone 任务稳定后触发变更检测，测试不必每步都显式调用 fixture.detectChanges()。手动调用仍有效。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "change-detection"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "fakeAsync（虚拟时间）与在测试中等真实异步完成的主要区别是什么？",
    "options": [
      "fakeAsync 用虚拟时钟替换定时器和微任务，tick() 同步推进它",
      "fakeAsync 在服务器上运行代码",
      "真实异步测试不能用 HttpClient",
      "fakeAsync 禁用变更检测"
    ],
    "correctIndex": 0,
    "explanation": "fakeAsync 将 setTimeout 和 interval 修补为模拟调度器；tick(ms) 立即运行到期回调，无需真实等待。防抖定时器测试通常需要这种控制。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "rxjs"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "HttpTestingController.verify() 在测试结束时断言什么？",
    "options": [
      "没有测试未预期或未 flush 的 HTTP 请求发生",
      "每个预期请求都用了特定请求头",
      "服务返回了 Observable",
      "TestBed 已用 imports 配置"
    ],
    "correctIndex": 0,
    "explanation": "若有从未用 expectOne、expectNone 或 match 匹配的未决模拟请求，verify() 会使测试失败。它能捕捉泄漏到 spec 结束之后的请求。",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "NgRx action 为何应携带普通可序列化载荷？",
    "options": [
      "因为 reducer 只能接收基本类型",
      "DevTools 会记录和回放 action；函数或类实例会破坏时间旅行和序列化",
      "因为 createAction 需要 JSON",
      "因为 effect 不能处理对象"
    ],
    "correctIndex": 1,
    "explanation": "NgRx 将 action 视为 store 历史中的可序列化事件。让载荷保持普通数据可启用 Redux DevTools 时间旅行，并避免对可变对象的陈旧引用。",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "NgRx 记忆化选择器（createSelector）保证什么？",
    "options": [
      "将 action 缓存在 localStorage",
      "其投影函数仅在其输入选择器结果之一变化时重新运行",
      "对每个 action 运行 reducer",
      "代你订阅 store"
    ],
    "correctIndex": 1,
    "explanation": "createSelector 按输入记忆：如果所选切片按引用不变，则不重新运行投影函数而返回先前结果。这让派生数据便宜且引用稳定。",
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
    "question": "模板元素上 [@trigger] 绑定值的作用是什么？",
    "options": [
      "禁用该元素的动画",
      "添加带触发器名的 CSS 类",
      "将表单控件绑定到动画",
      "命名元素过渡所匹配的动画触发器状态"
    ],
    "correctIndex": 3,
    "explanation": "写 [@fade]=\"state\" 将元素连接到 fade 触发器；表达式值决定应用哪些 state() 和 transition() 定义。",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Angular 动画中的 query() 和 stagger() 控制什么？",
    "options": [
      "query() 为关键帧选择子元素，stagger() 顺序偏移其动画延迟",
      "预加载懒加载组件",
      "路由守卫顺序",
      "批量 HTTP 请求"
    ],
    "correctIndex": 0,
    "explanation": "query(':enter') 收集进入的子元素并对其应用后续步骤；用 stagger('50ms', ...) 包裹会使每个后续元素的动画延迟 50ms。",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "SSR 的注水不匹配风险是什么，开发者通常如何避免？",
    "options": [
      "因 SSR 禁用变更检测，不可能不匹配",
      "若服务器渲染的 DOM 与客户端初始渲染不同，注水可能失败；用 isPlatformBrowser 检查守护仅浏览器代码",
      "开发者必须手动渲染两次",
      "注水只不匹配路由，不匹配模板"
    ],
    "correctIndex": 1,
    "explanation": "注水复用服务器 DOM，并期望客户端首次渲染产生相同结构。对仅浏览器 API 使用 PLATFORM_ID 和 isPlatformBrowser 可使客户端初始渲染与服务器 HTML 对齐。",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "TransferState 在服务器渲染的 Angular 应用中做什么？",
    "options": [
      "在服务器与客户端路由器之间转移路由",
      "将服务器获取的数据（如 HTTP 响应）带到客户端，使注水期间不重复获取",
      "将表单状态存入 cookie",
      "同步 WebSocket 消息"
    ],
    "correctIndex": 1,
    "explanation": "SSR 期间 HttpClient 可将符合条件的响应存入 TransferState；客户端对相同请求从该缓存提供服务，而非在注水期间再次请求网络。",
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
    "question": "Angular DevTools 分析器记录什么？",
    "options": [
      "仅 HTTP 请求耗时",
      "路由器的导航历史",
      "每组件的变更检测运行：每个组件被检查的频率及帧耗时",
      "编译后模板大小"
    ],
    "correctIndex": 2,
    "explanation": "分析器在一段录制会话中捕获变更检测执行，突出被频繁或昂贵地检查的组件，有助于发现 OnPush 遗漏和不必要检查。",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "change-detection"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "指令似乎未生效时，Angular DevTools 如何提供帮助？",
    "options": [
      "自动将指令添加到元素",
      "其指令检查器显示选中元素上存在的指令、输入和状态",
      "在浏览器中编译模板",
      "列出应用中所有 CSS 类"
    ],
    "correctIndex": 1,
    "explanation": "在 DevTools 中选中元素会列出 Angular 为其创建的组件和指令，并带可展开的属性。若你的指令不在该列表中，则选择器或导入连接有误。",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "directives"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "模板驱动表单中，NgModel 控件何时变为 touched 或 dirty？",
    "options": [
      "用户使字段失焦或被标记时 touched；用户编辑值时 dirty",
      "仅提交时 touched",
      "组件属性从代码改变时 dirty",
      "表单重置时两者都设置"
    ],
    "correctIndex": 0,
    "explanation": "模板驱动控件与响应式控件一样追踪交互：用户输入设置 dirty，离开字段设置 touched。以编程方式改变后备属性会更新值但不设置 dirty。",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "不可为空（non-nullable）FormControl 对响应式表单值类型改变什么？",
    "options": [
      "强制所有验证器同步运行",
      "其值类型排除 null，reset() 需要或复用初始值而非接受 null",
      "使每个控件必填",
      "禁用组上的 patchValue"
    ],
    "correctIndex": 1,
    "explanation": "不可为空的 FormControl<T> 报告 value: T 而非 T | null，表达式得到精确类型。reset() 因此需要一个值（或回退到初始值），而非接受 null。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Validators.compose([v1, v2]) 产生什么？",
    "options": [
      "任一子验证器通过即通过的验证器",
      "单个验证器，运行两者并合并其错误对象，两者都通过时返回 null",
      "异步验证器",
      "包含两个控件的 FormGroup"
    ],
    "correctIndex": 1,
    "explanation": "compose 将验证器函数合成一个；所有失败验证器的错误被合并为单个 ValidationErrors 对象。",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "FormControl 上的异步验证器相对于同步验证器何时执行？",
    "options": [
      "异步验证器总是先运行",
      "仅在同步验证通过后执行；同步验证已失败时跳过异步验证器",
      "异步验证器仅在提交时运行",
      "以随机顺序并行运行"
    ],
    "correctIndex": 1,
    "explanation": "Angular 先运行同步验证器；它们产生错误时控件为 INVALID，异步验证器不运行。同步通过时运行异步验证器，状态变为 PENDING 直到它们解析。",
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
    "question": "给定 items = [{ id: 2, name: 'b' }, { id: 1, name: 'a' }] 和以下模板：\n\n```\n@for (item of items; track item.id) { <span>{{ item.name }}</span> }\n渲染什么？\n```",
    "options": [
      "a 然后 b",
      "报错，因为 id 必须排序",
      "b 然后 a",
      "1 然后 2"
    ],
    "correctIndex": 2,
    "explanation": "@for 按数组顺序迭代，仅用 track item.id 在更新时做身份匹配视图。渲染顺序跟随数组：先 b 后 a。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "给定 user = { name: 'Ada' } 和以下模板：\n\n```\n@let displayName = user.name.toUpperCase();\n<p>{{ displayName }}</p><p>{{ displayName }}</p>\n```\n\n两个段落中渲染什么？",
    "options": [
      "第一个 Ada，第二个 ADA",
      "报错，因为 @let 必须包裹元素",
      "字面文本 displayName",
      "ADA"
    ],
    "correctIndex": 3,
    "explanation": "@let 为表达式声明模板本地别名，在当前视图中求值。displayName 在该作用域引用处处为 'ADA'。",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "templates",
      "control-flow"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "给定 message = 'Hello World' 和以下模板：\n\n```\n{{ message | lowercase | slice:0:5 }}\n渲染什么？\n```",
    "options": [
      "Hello",
      " hello",
      "HELLO",
      "hello"
    ],
    "correctIndex": 3,
    "explanation": "管道从左到右链式：lowercase 产生 'hello world'，然后 slice:0:5 保留前五个字符 'hello'。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "给定在 en-US 区域设置下渲染的以下模板：\n\n```\n{{ '2026-06-15T23:30:00Z' | date:'yyyy-MM-dd HH:mm':'UTC' }}\n显示什么文本？\n```",
    "options": [
      "2026-06-15 19:30",
      "2026-06-16 23:30",
      "2026-06-15 23:30",
      "报错，因为 date 需要 Date 对象"
    ],
    "correctIndex": 2,
    "explanation": "date 管道接受 ISO 字符串，并先将该时刻转换为给定 UTC 时区，再用模式格式化。6 月 15 日 23:30 UTC 按所示格式化。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "给定 amount = 7.5 和以下模板：\n\n```\n{{ amount | currency:'USD':'symbol':'1.0-0' }}\n```\n\n在 en-US 中渲染什么？",
    "options": [
      "$8",
      "$7.50",
      "USD7",
      "$7"
    ],
    "correctIndex": 0,
    "explanation": "digitsInfo '1.0-0' 表示至少一位整数位、零位小数。7.5 四舍五入为 8，带 $ 符号且无小数。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "给定以下代码和模板：\n\n```\nconst status$ = new Subject<string>();\n模板：{{ status$ | async }}\nstatus$.next('Ready');\n```\n\n发出后模板显示什么？",
    "options": [
      "Ready",
      "Subject 完成前什么都不显示",
      "文本 'undefined'",
      "报错，因为 async 需要 BehaviorSubject"
    ],
    "correctIndex": 0,
    "explanation": "async 管道订阅并渲染每个发出；Subject 发出 'Ready' 时即显示。无需 BehaviorSubject，也不需完成。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "给定 grade = 'B' 和以下模板：\n\n```\n<div [ngSwitch]=\"grade\">\n  <span *ngSwitchCase=\"'A'\">Excellent</span>\n  <span *ngSwitchCase=\"'B'\">Good</span>\n  <span *ngSwitchDefault>Other</span>\n</div>\n渲染什么？\n```",
    "options": [
      "Excellent",
      "Other",
      "三个 span 全部",
      "Good"
    ],
    "correctIndex": 3,
    "explanation": "ngSwitch 渲染值与 switch 表达式严格相等的 *ngSwitchCase。'B' 匹配第二个 case，因此仅出现 Good。",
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
    "question": "给定以下模板：\n\n```\n<ng-template #row let-value=\"val\">{{ value }}</ng-template>\n<ng-container *ngTemplateOutlet=\"row; context: { val: 'loaded' }\"></ng-container>\n渲染什么？\n```",
    "options": [
      "空 outlet，因为 context 需要宿主上有 let-",
      "loaded",
      "字面文本 val",
      "报错，因为 ngTemplateOutlet 不能传字符串"
    ],
    "correctIndex": 1,
    "explanation": "ngTemplateOutlet 用给定上下文对象实例化 #row。模板的 let-value=\"val\" 绑定上下文的 val 条目，因此渲染 'loaded'。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "给定以下自定义结构型指令宿主：\n\n```\n<ng-template appRepeat [appRepeatTimes]=\"2\"><li>Item</li></ng-template>\n指令在 ngOnChanges 首次设置时两次调用 viewContainer.createEmbeddedView(templateRef)。会出现多少个 <li> 元素？\n```",
    "options": [
      "1，因为嵌入视图共享一份副本",
      "2",
      "0，因为 createEmbeddedView 需要 ng-content",
      "报错，因为结构型指令不能重复模板"
    ],
    "correctIndex": 1,
    "explanation": "同一 TemplateRef 的每次 createEmbeddedView 调用都创建一个独立嵌入视图。两次调用渲染两份 <li>。",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "给定以下模板：\n\n```\n<ng-container *ngIf=\"isLoading; else readyTemplate\">Loading</ng-container>\n<ng-template #readyTemplate>Ready</ng-template>\nisLoading = false 时渲染什么？\n```",
    "options": [
      "Loading（ng-container 文本本身不渲染）",
      "Loading 和 Ready 两者",
      "报错，因为 else 需要真实元素上的 *ngIf",
      "Ready"
    ],
    "correctIndex": 3,
    "explanation": "ng-container 自身不渲染 DOM 元素；其内容仅在条件为 true 时显示。为 false 时实例化 else 模板 #readyTemplate 并显示 Ready。",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "structural-directives"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "给定以下 FormBuilder 设置：\n\n```\nconst form = fb.group({ email: fb.control('', [Validators.required]), age: fb.control(0) });\n```\n\nform.valid 初始是什么？",
    "options": [
      "true，因为 fb.control 默认有效",
      "抛异常，因为 fb.control 需要 nonNullable",
      "false，因为 required 的 email 控件为空",
      "email 被触摸前一直为 true"
    ],
    "correctIndex": 2,
    "explanation": "required 的 email 控件初始为空，故无效，组也无效。构建器助手不改变验证器语义。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "给定未触摸且无效的 required 控件和以下模板逻辑：\n\n```\n@if (control.touched && control.invalid) { <p>Required</p> }\n```\n\n任何交互前渲染什么？",
    "options": [
      "什么都不渲染",
      "Required",
      "控件的值",
      "报错，因为 touched 只读"
    ],
    "correctIndex": 0,
    "explanation": "@if 条件要求 touched 为 true。因此未触摸的无效控件此时不显示错误消息。",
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
    "question": "给定以下嵌套数组设置：\n\n```\nconst order = new FormGroup({ lines: new FormArray([new FormControl('pen')]) });\n(order.get('lines') as FormArray).push(new FormControl('book'));\n```\n\norder.value 是什么？",
    "options": [
      "{ lines: ['pen'] }",
      "['pen', 'book']",
      "{ lines: ['pen', 'book'] }",
      "{ lines: 'penbook' }"
    ],
    "correctIndex": 2,
    "explanation": "将控件 push 到 lines FormArray 会将其追加到嵌套组值。组的值是 lines 数组为 ['pen', 'book'] 的对象。",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "给定以下模板驱动输入：\n\n```\n<input name=\"query\" [(ngModel)]=\"query\" (ngModelChange)=\"query = $event.trim()\">\n```\n\n用户输入 '  hi  '（带空格）。之后 query 是什么？",
    "options": [
      "'hi'",
      "不变的 '  hi  '",
      "undefined，因为 ngModelChange 只读",
      "报错，因为两个处理函数不能共享 ngModel"
    ],
    "correctIndex": 0,
    "explanation": "ngModelChange 在每次击键级更新时发出，处理函数将发出的字符串 trim 后放入 query。双向 ngModel 加显式 ngModelChange 处理函数是受支持的组合。",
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
    "question": "给定以下模板：\n\n```\n<a [routerLink]=\"['/search']\" [queryParams]=\"{ q: term, page: 1 }\">Go</a>\nterm = 'angular' 时链接产生什么 href？\n```",
    "options": [
      "/search/angular?page=1",
      "/search（queryParams 被忽略）",
      "angular*q=1",
      "/search?q=angular&page=1"
    ],
    "correctIndex": 3,
    "explanation": "routerLink 从数组构建路径，queryParams 追加编码后的查询参数。结果 URL 是 /search?q=angular&page=1。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "给定在 /product/9 激活的组件和 ngOnInit 中的以下代码：\n\n```\nconst id = this.route.snapshot.paramMap.get('id');\nid 是什么？\n```",
    "options": [
      "9（数字）",
      "'9'（字符串）",
      "paramMap 发出前 undefined",
      "整个快照"
    ],
    "correctIndex": 1,
    "explanation": "snapshot.paramMap 同步以字符串给出当前路由参数。它是时点读取，不同于后续导航时发出的 paramMap Observable。",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "给定以下守卫：\n\n```\nexport const checkoutGuard: CanActivateFn = () => inject(AuthService).user$.pipe(map(user => user ? true : inject(Router).parseUrl('/login')));\n未登录用户会怎样？\n```",
    "options": [
      "导航被阻止，无重定向",
      "认证流发出 null 用户时重定向到 /login",
      "流完成后导航成功",
      "守卫函数抛出注入错误"
    ],
    "correctIndex": 1,
    "explanation": "守卫返回 UrlTree 会重定向而非取消。此处 map 将 null 用户转为 parseUrl('/login')，路由器随之导航到那里；已登录用户得到 true 并继续激活。",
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
    "question": "给定以下代码：\n\n```\nthis.http.post<{ id: number }>('/api/users', { name: 'Ada' }).subscribe(res => console.log(res.id));\n服务器以状态 201 返回 JSON 体 { \"id\": 5 }。会记录什么，发送了什么请求体？\n```",
    "options": [
      "201，无请求体发送",
      "打印对象 { id: 5 }，查询串为 name=Ada",
      "报错，因为 post 需要 HttpHeaders",
      "5，请求体为 JSON 的 { name: 'Ada' }"
    ],
    "correctIndex": 3,
    "explanation": "post 默认将对象序列化为 JSON 发送，并发出解析后的响应体。因此 res.id 为 5。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "给定以下拦截器：\n\n```\nexport const tenantInterceptor: HttpInterceptorFn = (req, next) =>\n  next(req.clone({ url: req.url + '?tenant=acme' }));\n服务调用 http.get('/api/items')。请求什么 URL？\n```",
    "options": [
      "/api/items?tenant=acme&tenant=acme",
      "/api/items（url 只读）",
      "报错，因为 clone 不能改变 url",
      "/api/items?tenant=acme"
    ],
    "correctIndex": 3,
    "explanation": "clone() 可替换 url（或用 HttpParams 添加参数）。带追加租户查询的克隆请求才会到达后端。",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nthis.http.get('/api/flaky').pipe(retry(2)).subscribe({ next: v => console.log('ok'), error: () => console.log('failed') });\n```\n\n服务器以 500 失败两次，然后成功。会记录什么？",
    "options": [
      "ok",
      "failed",
      "ok, ok",
      "什么都不记录，因为 retry 需要先用 catchError"
    ],
    "correctIndex": 0,
    "explanation": "retry(2) 在出错后最多再重新订阅冷的 HttpClient Observable 两次。第三次尝试成功，故 next 记录一次 'ok'，无错误到达订阅者。",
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
    "question": "给定根提供的 CounterService 和以下父组件：\n\n```\n@Component({ standalone: true, providers: [CounterService], template: '<app-child></app-child><app-child></app-child>' })\n```\n\n两个子组件都注入 CounterService。它们共享多少个实例？",
    "options": [
      "一个限定在该父组件的实例（两子共享）",
      "两个实例，每子一个",
      "零个，因为 providers 完全遮盖根",
      "一个全局根实例，全应用共享"
    ],
    "correctIndex": 0,
    "explanation": "列在组件上的提供者会在该组件的注入器作用域中创建实例。后代子组件共享该作用域实例，不同于他处使用的根单例。",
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
    "question": "给定以下子输入：\n\n```\nwidth = input(0, { transform: numberAttribute });\n父模板：<app-box width=\"42px\"></app-box>\n子组件内 width() 是什么？\n```",
    "options": [
      "42",
      "'42px'",
      "报错，因为 numberAttribute 需要绑定",
      "NaN"
    ],
    "correctIndex": 3,
    "explanation": "numberAttribute 用 Number(value) 转换传入值。Number('42px') 为 NaN，因为整字符串必须为数字，故 width() 为 NaN；普通 width=\"42\" 则得 42。",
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
    "question": "给定以下子组件：\n\n```\nprice = input.required<number>();\ntotal = computed(() => this.price() * 2);\n父组件绑定 [price]=\"10\"，之后改为 15。变化后 total() 返回什么？\n```",
    "options": [
      "20，因为 computed 只运行一次",
      "undefined，因为输入不能喂给 computed",
      "10",
      "30"
    ],
    "correctIndex": 3,
    "explanation": "Computed signal 追踪其读取的输入 signal。price 变为 15 时，total 重新计算并返回 30。",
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
    "question": "给定以下代码：\n\n```\nconst theme = signal('light');\nconst log: string[] = [];\neffect(() => { log.push(theme()); untracked(() => log.push('seen')); });\n假定初始刷新，然后 theme.set('dark') 并再次刷新，log 是什么？\n```",
    "options": [
      "['light', 'seen']",
      "['light', 'seen', 'dark', 'seen']",
      "['dark', 'seen']",
      "['light', 'dark']"
    ],
    "correctIndex": 1,
    "explanation": "读取 theme() 会追踪它，effect 初始运行，set('dark') 后再次运行。untracked 的 push 不添加依赖但每次运行仍执行，故每次运行两条。",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "给定带投影徽章的子组件：\n父组件：<app-card><span #badge>New</span></app-card>\n\n```\n子组件：badge = contentChild<ElementRef>('badge');\n在 ngAfterContentInit 中 console.log(this.badge()?.nativeElement.textContent)；\n会记录什么？\n```",
    "options": [
      "undefined，因为投影内容不可查询",
      "'New'",
      "元素 HTML 标签名 'span'",
      "报错，因为 contentChild 需要 @ContentChild"
    ],
    "correctIndex": 1,
    "explanation": "contentChild 查询投影的浅层 DOM 内容，并在 ngAfterContentInit 前解析。#badge span 被父组件投影，故记录其 textContent 'New'。",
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
    "question": "给定在构造函数和 ngOnChanges、ngOnInit、ngDoCheck 中记录日志的组件类，由父组件首次渲染绑定 [title] 而创建：\n首次渲染记录什么顺序？",
    "options": [
      "ngOnInit、constructor、ngDoCheck、ngOnChanges",
      "ngDoCheck、ngOnInit、constructor、ngOnChanges",
      "constructor、ngOnChanges、ngOnInit、ngDoCheck",
      "constructor、ngOnInit、ngDoCheck、ngOnChanges"
    ],
    "correctIndex": 2,
    "explanation": "实例先构造，然后初始输入绑定触发 ngOnChanges，再运行一次 ngOnInit，ngDoCheck 在同一次首次检查通过中运行。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "给定组件中的以下代码：\n\n```\nngAfterViewChecked() { this.label = 'changed during check'; }\n模板：{{ label }}\n```\n\n开发模式下可能发生什么？",
    "options": [
      "什么都不发生，因为 ngAfterViewChecked 在渲染后安全运行",
      "视图每帧静默更新",
      "ExpressionChangedAfterItHasBeenCheckedError，因为绑定在检查后改变",
      "ngOnInit 再次运行重置 label"
    ],
    "correctIndex": 2,
    "explanation": "在 ngAfterViewChecked 中写入绑定属性会使渲染值与刚完成的检查所见不同。Angular 开发模式检查检测到这一点并抛出 ExpressionChangedAfterItHasBeenCheckedError。",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "change-detection"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nconst subject = new ReplaySubject<number>(2);\nsubject.next(1); subject.next(2); subject.next(3);\nsubject.subscribe(v => console.log(v));\n会记录什么？\n```",
    "options": [
      "1、2，然后 3",
      "2 然后 3",
      "仅 3",
      "什么都不记录，因为 ReplaySubject 需先完成"
    ],
    "correctIndex": 1,
    "explanation": "ReplaySubject(2) 缓冲最后两次发出。迟到订阅者立即按顺序收到缓冲的 2 和 3。",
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
    "question": "给定以下代码：\n\n```\nconst subject = new AsyncSubject<string>();\nsubject.subscribe(v => console.log('got', v));\nsubject.next('draft');\nsubject.next('final');\nconsole.log('before complete');\nsubject.complete();\n会按什么顺序记录？\n```",
    "options": [
      "got draft、got final",
      "before complete，然后 got final",
      "仅 before complete",
      "got final、before complete"
    ],
    "correctIndex": 1,
    "explanation": "AsyncSubject 在 complete() 前不发出任何值，之后只发出最后一个值。因此同步的 'before complete' 先记录，其后是 'got final'。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "给定以下流：\n\n```\nconst searches$ = new Subject<string>();\nsearches$.pipe(switchMap(q => of('results for ' + q))).subscribe(v => console.log(v));\nsearches$.next('a');\nsearches$.next('ab');\n会记录什么？\n```",
    "options": [
      "仅 results for ab",
      "results for a、results for ab、results for a",
      "什么都不记录，因为 of() 在 switchMap 中同步",
      "results for a，然后 results for ab"
    ],
    "correctIndex": 3,
    "explanation": "内层 Observable 同步时，每次 switchMap 订阅在下一个外层值到达前完成，故两条结果都记录。内层异步时第一条会被取消。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "给定 combineLatest 源 a$ 先发出 1 再发出 2，b$ 先发出 'x' 再发出 'y'，在任何发出前订阅：\n两者都至少发出一次后会发出哪些组合？",
    "options": [
      "仅在最后两者完成时发出一个数组",
      "每个值形成扁平合并流",
      "两者完成前什么都不发，之后发一个数组",
      "任一源的每次新发出都会以最新值配对重新发出：[1,'x']，然后依顺序 [2,'x'] 或 [1,'y']（外加最终一对最新值）"
    ],
    "correctIndex": 3,
    "explanation": "combineLatest 等待每个源发出一次，然后任一源发出时以新数组发出，与其余源的最新值配对。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nforkJoin([of(1), of(2), of(3)]).subscribe(vals => console.log(vals));\n会记录什么？\n```",
    "options": [
      "1、2、3 作为三个单独发出",
      "[1, 2, 3] 作为单个数组",
      "报错，因为 forkJoin 需要 HttpClient",
      "42（总和）"
    ],
    "correctIndex": 1,
    "explanation": "forkJoin 在所有源完成时发出包含其最后值的一个数组。对于 of(1)、of(2)、of(3)，单个发出为 [1, 2, 3]。",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "给定以下方式连接的搜索输入：\n\n```\nthis.search.valueChanges.pipe(debounceTime(300), distinctUntilChanged()).subscribe(q => this.load(q));\n```\n\n用户快速输入 'a'、'an'、'ang'，停顿，删去一字符，再停顿后重打。load 何时运行？",
    "options": [
      "每次击键立即运行",
      "仅表单提交后",
      "永不运行，因为 valueChanges 需要按钮",
      "输入停顿后对 'ang' 运行一次，后续若去抖后的不同值变化则再次运行"
    ],
    "correctIndex": 3,
    "explanation": "debounceTime 将快速击键在 300 毫秒安静后塌缩为一次发出，distinctUntilChanged 则抑制与先前去抖值相等的后续发出。",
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
    "question": "给定以下纯管道和模板：\n\n```\n@Pipe({ name: 'summary', standalone: true })\nexport class SummaryPipe { transform(items: string[]) { return items.join(','); } }\n模板：{{ items | summary }}\nitems.push('c') 不重新赋值，然后再次运行变更检测。模板显示什么？\n```",
    "options": [
      "包含 c 的新连接字符串",
      "报错，因为管道默认非纯",
      "空字符串，因为 push 变异了管道输入",
      "旧连接字符串，因为纯管道不会为同一数组引用重新运行"
    ],
    "correctIndex": 3,
    "explanation": "纯管道仅在输入引用变化时重新运行。向同一数组 push 保持引用，故先前计算的字符串仍留在屏幕；items = [...items, 'c'] 才会刷新。",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "给定模板中显示 message = 'before' 的 OnPush 组件字段及以下代码：\n\n```\nthis.cdr.detach();\nthis.message = 'after';\nthis.cdr.detectChanges();\n模板显示什么？\n```",
    "options": [
      "after，因为 detectChanges 手动运行已分离子树",
      "before，因为 detach 禁用所有渲染",
      "报错，因为 detectChanges 需先 reattach",
      "什么都不显示，因为 detach 从 DOM 移除组件"
    ],
    "correctIndex": 0,
    "explanation": "detach() 将子树从自动变更检测遍历中移除，但手动 detectChanges() 仍同步检查它。因此更新后的消息渲染。",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "给定启用 Zone 的应用中的以下代码：\n\n```\nthis.ngZone.runOutsideAngular(() => {\n  setInterval(() => { this.outsideTicks++; }, 1000);\n});\n```\n\noutsideTicks 显示在模板中但从未标记。显示值会怎样？",
    "options": [
      "每秒自动更新",
      "Angular 抛错，因为 runOutsideAngular 禁止定时器",
      "保持陈旧，因为 zone 外的工作不触发变更检测",
      "一秒后组件被销毁"
    ],
    "correctIndex": 2,
    "explanation": "runOutsideAngular 阻止定时器安排 zone 回调，故不触发检查。变异 outsideTicks 只改字段，视图在某物标记检查前不刷新。",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "给定启用 HttpClient 传输缓存的 SSR，服务在服务器和客户端都 GET /api/config：\n注水期间客户端对该 GET 做什么？",
    "options": [
      "总是重新获取并替换服务器值",
      "从 TransferState 收到服务器缓存的响应，无第二次网络请求",
      "显示错误，因为 HTTP 仅客户端",
      "将缓存响应用 POST 回服务器"
    ],
    "correctIndex": 1,
    "explanation": "符合条件的 GET 响应在服务器渲染期间被序列化到 TransferState。客户端在注水期间从该缓存应答同一 URL，而非重复请求。",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "http-client"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "给定列表内的以下动画：\n\n```\ntransition('* => *', [\n  query(':enter', style({ opacity: 0 }), { optional: true }),\n  stagger(80, [animate('300ms', style({ opacity: 1 }))])\n])\n```\n\n三个条目同时进入。视觉上发生什么？",
    "options": [
      "所有条目一起动画，无交错",
      "进入条目依次淡入，每项延迟 80ms",
      "列表被移除并重新进入",
      "报错，因为 query 需要触发器名"
    ],
    "correctIndex": 1,
    "explanation": "query(':enter') 选择进入的元素，stagger 使每个子元素的动画偏移 80ms，形成级联淡入。",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "给定以下 NgRx effect：\n\n```\nload$ = createEffect(() =>\n  this.actions$.pipe(\n    ofType('[Users] Load'),\n    switchMap(() => this.userService.getAll().pipe(map(users => ({ type: '[Users] Load Success', users })), catchError(() => of({ type: '[Users] Load Fail' }))))\n  ));\ndispatch('[Users] Load') 会导致什么？\n```",
    "options": [
      "仅控制台记录，因为 effect 不能 dispatch",
      "调用 getAll()，其后 dispatch 回 Success 或 Fail action 到 store",
      "reducer 同步用 users 运行",
      "reducer 发起 HTTP 请求"
    ],
    "correctIndex": 1,
    "explanation": "effect 监听 Load action，切换到 HTTP Observable，并将结果映射为新 action。默认 dispatch: true 将 Success/Fail action 发回 store。",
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
    "question": "你运行：ng generate pipe pipes/percent\n现代独立项目中 CLI 创建什么文件？",
    "options": [
      "带模板的 percent.component.ts",
      "名为 'percent' 的独立 @Pipe 类的 percent.pipe.ts",
      "/percent 的路由",
      "在 declarations 中声明 PercentPipe 的 NgModule"
    ],
    "correctIndex": 1,
    "explanation": "ng generate pipe 在 <name>.pipe.ts 文件中脚手架 PipeTransform 类，当前 CLI 版本默认为独立，可直接导入组件使用。",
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
    "question": "给定以下测试：\n\n```\nconst service = TestBed.inject(DataService);\nconst spy = vi.spyOn(service, 'load').mockReturnValue(of('mocked'));\ncomponent.ngOnInit();\nexpect(spy).toHaveBeenCalled();\n```\n\n该 spy 断言验证什么？",
    "options": [
      "ngOnInit 调用了 DataService.load（在注入单例上）",
      "HTTP 后端收到请求",
      "load 是纯函数",
      "TestBed 创建了两个服务实例"
    ],
    "correctIndex": 0,
    "explanation": "TestBed.inject 返回来自测试环境注入器的实例——即组件所收到的同一单例。监视它可拦截组件调用，断言确认 ngOnInit 调用了它。",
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
    "question": "给定以下独立组件：\n\n```\n@Component({ standalone: true, imports: [CommonModule], template: '<p *ngIf=\"ready\">Ready</p>' })\nready = true 时渲染什么？\n```",
    "options": [
      "编译错误，因为独立组件禁用 *ngIf",
      "Ready",
      "什么都不渲染，因为 CommonModule 过时",
      "字面文本 *ngIf"
    ],
    "correctIndex": 1,
    "explanation": "独立组件可以导入 CommonModule 等 NgModule 类以获得其指令。CommonModule 的 *ngIf 可在此模板工作，ready = true 显示 Ready。",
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
    "question": "给定以下组件：\n\n```\n@Component({ selector: 'app-editor', template: '<p>Editing</p>', host: { '(keydown.enter)': 'save()' } })\nexport class EditorComponent { save() { this.saved = true; } }\n```\n\n用户在组件宿主内任意位置聚焦时按 Enter。会发生什么？",
    "options": [
      "Enter 被输入段落文本",
      "组件被销毁",
      "报错，因为宿主事件只能用 @HostListener",
      "save() 运行，saved 变为 true"
    ],
    "correctIndex": 3,
    "explanation": "宿主元数据键 '(keydown.enter)' 在宿主元素上注册带 Enter 键过滤的事件绑定。按 Enter 会冒泡到宿主并调用 save()。",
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
    "question": "给定以下服务：\n\n```\n@Injectable({ providedIn: 'root' })\nexport class PollerService {\n  private intervalId = setInterval(() => this.tick(), 1000);\n  private destroyRef = inject(DestroyRef);\n  constructor() { this.destroyRef.onDestroy(() => clearInterval(this.intervalId)); }\n}\n```\n\n根注入器被销毁。会发生什么？",
    "options": [
      "服务被自动重建",
      "区间回调在销毁时清除",
      "区间在 SSR 期间最后运行一次",
      "报错，因为 DestroyRef 仅组件可用"
    ],
    "correctIndex": 1,
    "explanation": "DestroyRef.onDestroy 为服务的注入器作用域注册清理。该作用域销毁时回调清除区间，tick() 停止。",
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
    "question": "给定以下代码：\n\n```\nconst threshold = signal(10, { equal: (a, b) => Math.abs(a - b) < 2 });\nconst seen: number[] = [];\neffect(() => seen.push(threshold()));\n假定 effect 刷新，threshold.set(11) 运行，然后 threshold.set(20)。seen 是什么？\n```",
    "options": [
      "[10, 11, 20]",
      "[10, 20]",
      "[10]",
      "[11, 20]"
    ],
    "correctIndex": 1,
    "explanation": "自定义 equal 函数将 11 视为与 10 相等（差 < 2），故不通知消费者，effect 不重新运行。设置 20 不同，更新 signal 并重新运行 effect。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "给定以下父子对：\n\n```\n子：value = model<string>('');\n父模板：<app-editor [(value)]=\"draft\"></app-editor>，draft = 'start'\n子组件内 value.set('typed') 运行。之后父组件中 draft 是什么？\n```",
    "options": [
      "'start'，因为父组件不能被子组件写入",
      "model signal 对象本身",
      "'typed'",
      "undefined，因为 model 需要 @Output"
    ],
    "correctIndex": 2,
    "explanation": "model() 输入可写且在内部设置时自动发出 valueChange 输出。双向绑定 [(value)] 将发出的 'typed' 赋回父组件的 draft。",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "给定以下代码：\n\n```\nconst control = new FormControl('');\nconst values: string[] = [];\ncontrol.valueChanges.subscribe(v => values.push(v));\ncontrol.setValue('a');\ncontrol.setValue('a');\ncontrol.setValue('b');\n```\n\nvalues 是什么？",
    "options": [
      "['a', 'b']",
      "['a', 'a', 'b']",
      "['a', 'b', 'b']",
      "[]，因为 valueChanges 需要 markAsDirty"
    ],
    "correctIndex": 1,
    "explanation": "默认 emitEvent: true 时，valueChanges 在每次 setValue 调用发出，即使新基本值与当前相等。要抑制如第二个 'a' 的重复，需用 distinctUntilChanged() 等操作符。",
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
    "question": "给定以下模板：\n\n```\n@for (user of users; track user.id) {\n  <app-row [user]=\"user\" />\n}\n```\n\nusers 被相同 id 逆序的新数组替换，每个 app-row 为 OnPush。行组件会怎样？",
    "options": [
      "每行被销毁并重建",
      "首次渲染后 track 被忽略，行保持旧位置",
      "现有行实例被复用并重排以匹配新顺序",
      "Angular 抛重复键错误"
    ],
    "correctIndex": 2,
    "explanation": "按 user.id 跟踪按身份键控嵌入视图。逆转数组会重排现有行视图（其 OnPush 输入收到相同对象引用），而非重建它们。",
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
    "question": "给定以下独立组件：\n\n```\n@Component({ standalone: true, imports: [UpperCasePipe], template: '{{ name | uppercase }}' })\n且 name = 'ada'。渲染什么，从 imports 移除 UpperCasePipe 会怎样？\n```",
    "options": [
      "现在什么都不渲染，因为管道需 NgModule 声明",
      "移除导入仅记录警告",
      "无管道时 ada 原样渲染",
      "现在渲染 ADA；移除导入使模板编译失败"
    ],
    "correctIndex": 3,
    "explanation": "导入独立 UpperCasePipe 使 uppercase 管道在该模板中可用，'ada' 渲染为 'ADA'。没有导入，未知管道是编译时错误。",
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
    "question": "给定用 provideHttpClient(withInterceptors([authInterceptor, loggingInterceptor])) 引导的应用，组件调用 http.get('/api/me') 但不订阅：\n实际发生什么？",
    "options": [
      "无人订阅前什么都不发送，因为 HttpClient 返回冷 Observable",
      "请求在引导期间立即发送",
      "authInterceptor 在启动时运行一次",
      "GET 被缓存并回放给未来订阅者"
    ],
    "correctIndex": 0,
    "explanation": "HttpClient 请求是冷的：创建 Observable 什么都不做。拦截器和后端仅在 subscribe()（或 async 管道/toSignal）激活流时运行。",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "interceptors",
      "observables"
    ]
  }
];
