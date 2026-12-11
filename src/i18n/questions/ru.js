// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Что такое компонент в Angular?",
    "options": [
      "Модуль, который хранит только конфигурационные данные",
      "CSS-файл, прикреплённый к маршруту",
      "Класс с метаданными, шаблоном и поведением, определяющий часть UI",
      "Функция, которая всегда возвращает Observable"
    ],
    "correctIndex": 2,
    "explanation": "Компонент Angular — это директива с собственным шаблоном и стилями, объявленная с метаданными @Component. Он инкапсулирует повторно используемую часть пользовательского интерфейса.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Какой синтаксис шаблона выводит значение свойства компонента как текст?",
    "options": [
      "{{ value }}",
      "[[ value ]]",
      "#value",
      "<value></value>"
    ],
    "correctIndex": 0,
    "explanation": "Интерполяция использует двойные фигурные скобки для вычисления шаблонного выражения и вставки его строкового представления в DOM.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Что делает привязка свойства, например [disabled]=isDisabled?",
    "options": [
      "Задаёт только статическое значение HTML-атрибута",
      "Создаёт двустороннюю привязку формы",
      "Регистрирует слушатель DOM-событий",
      "Задаёт DOM-свойство из шаблонного выражения"
    ],
    "correctIndex": 3,
    "explanation": "Квадратные скобки привязывают DOM-свойство или свойство директивы к шаблонному выражению. Angular обновляет целевое свойство при изменении значения выражения.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Что такое директива Angular?",
    "options": [
      "Класс, который добавляет элементу поведение или атрибуты",
      "Отдельный HTML-файл",
      "Специальный объект конфигурации маршрута",
      "Сервис, который только выполняет HTTP-запросы"
    ],
    "correctIndex": 0,
    "explanation": "Директива — это класс с метаданными @Directive, который может изменять внешний вид, поведение или структуру DOM-элементов. Компоненты — это директивы с шаблонами.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "decorators"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Какое утверждение о структурных директивах верно?",
    "options": [
      "Они только меняют цвета CSS",
      "Их можно применять только к элементам управления форм",
      "Они меняют разметку, добавляя, удаляя или повторяя DOM-элементы",
      "Они всегда создают новый экземпляр сервиса"
    ],
    "correctIndex": 2,
    "explanation": "Структурные директивы формируют DOM, создавая или уничтожая встраиваемые представления. К распространённым примерам относятся NgIf, NgForOf и NgSwitch.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Что обычно делает атрибутная директива?",
    "options": [
      "Меняет внешний вид или поведение существующего элемента",
      "Объявляет лениво загружаемый маршрут",
      "Создаёт новый шаблон компонента",
      "Преобразует Promise в сигнал"
    ],
    "correctIndex": 0,
    "explanation": "Атрибутные директивы применяются как атрибуты или свойства и изменяют существующий элемент. Типичными примерами являются NgClass, NgStyle и пользовательские директивы подсветки.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Когда чистый (pure) пайп обычно пересчитывает своё значение?",
    "options": [
      "При каждом событии браузера, даже при том же входном значении",
      "Только когда меняется его входное значение",
      "Только при начальной загрузке приложения",
      "Никогда после первого рендера"
    ],
    "correctIndex": 1,
    "explanation": "Чистые пайпы вызываются снова, когда Angular обнаруживает изменение входного значения. Такое кэширование делает преобразования эффективными при проверке изменений.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Для чего в основном используется сервис в Angular?",
    "options": [
      "Для определения CSS-селекторов компонента",
      "Для непосредственного рендера шаблона маршрута",
      "Для замены компилятора Angular",
      "Для совместного использования данных или логики, не привязанных к одному представлению"
    ],
    "correctIndex": 3,
    "explanation": "Сервисы содержат повторно используемую бизнес-логику, доступ к данным или общее состояние. Это обычные классы, которые можно предоставлять через внедрение зависимостей.",
    "docUrl": "https://angular.dev/guide/services",
    "topics": [
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Как внедрение зависимостей предоставляет сервис компоненту?",
    "options": [
      "Копированием кода сервиса в шаблон",
      "Импортом сервиса как CSS-модуля",
      "Передачей компоненту экземпляра от инжектора на основе его токена",
      "Превращением каждого сервиса в глобальную переменную"
    ],
    "correctIndex": 2,
    "explanation": "Инжекторы Angular создают и предоставляют зависимости с помощью провайдерских токенов. Компонент получает соответствующий экземпляр через параметры конструктора или вызовы inject.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Что предоставляют метаданные @Component?",
    "options": [
      "Конфигурацию, такую как selector, template, styles и стратегию проверки изменений",
      "Только список импортов модуля",
      "Реализацию HttpClient",
      "Возвращаемое значение защиты маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Декоратор @Component помечает класс как компонент и передаёт метаданные, необходимые Angular для его создания и рендера. Это TypeScript-декоратор, применяемый к классу.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Что такое автономный (standalone) компонент?",
    "options": [
      "Компонент, у которого не может быть входов (inputs)",
      "Компонент, который должен быть объявлен в двух NgModule",
      "Компонент, который можно использовать только в тестах",
      "Компонент, который можно использовать без объявления в NgModule"
    ],
    "correctIndex": 3,
    "explanation": "Автономные компоненты объявляют свои зависимости в массиве imports. Их можно запускать (bootstrap) напрямую или импортировать в другие автономные компоненты и NgModule.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Какова основная цель NgModule?",
    "options": [
      "Выполнять только код серверного рендеринга",
      "Группировать объявления, импорты, провайдеры и экспорты как единицу компиляции",
      "Хранить по одному шаблону на параметр маршрута",
      "Заменять TypeScript-декораторы"
    ],
    "correctIndex": 1,
    "explanation": "NgModule организуют связанные объявления и настраивают провайдеры и импорты. Они остаются поддерживаемыми, хотя автономные API сейчас распространены.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Какой хук жизненного цикла выполняется один раз после того, как Angular впервые задал входные свойства?",
    "options": [
      "ngAfterViewInit",
      "ngOnDestroy",
      "ngOnInit",
      "ngDoCheck"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit выполняется после того, как первая проверка изменений задала доступные входы. Это обычное место для логики инициализации, зависящей от входов.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Как родительский компонент слушает событие выхода дочернего компонента?",
    "options": [
      "Привязкой метода родителя в круглых скобках, например (saved)=onSaved($event)",
      "Объявлением поля родителя с @ViewChild",
      "Заданием CSS-класса хосту дочернего компонента",
      "Добавлением селектора дочернего компонента в провайдеры NgModule"
    ],
    "correctIndex": 0,
    "explanation": "Выходы (outputs) испускают значения, которые родители получают через привязки событий в круглых скобках. Испущенное значение доступно как $event в шаблонном выражении родителя.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "templates"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Что делает ng-content в шаблоне компонента?",
    "options": [
      "Создаёт новый HTTP-запрос",
      "Проецирует переданное родителем содержимое в слот шаблона",
      "Выполняет пайп только один раз",
      "Определяет outlet маршрута"
    ],
    "correctIndex": 1,
    "explanation": "Проекция содержимого позволяет компоненту принимать разметку от родителя и помещать её в место ng-content. Это даёт возможность создавать обёрточные компоненты вокруг произвольного содержимого.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Что возвращает запрос ViewChild?",
    "options": [
      "Объект конфигурации маршрута",
      "Глобальный провайдер NgModule",
      "Только текстовые узлы вне представления компонента",
      "Подходящий элемент, директиву или компонент из представления"
    ],
    "correctIndex": 3,
    "explanation": "ViewChild ищет в представлении компонента шаблонную ссылку, директиву или дочерний компонент. Сигнальный viewChild возвращает функцию, которая читает текущий результат.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Что обычно делает @HostBinding?",
    "options": [
      "Привязывает свойство класса к свойству, классу, стилю или атрибуту хост-элемента",
      "Создаёт новое объявление NgModule",
      "Переопределяет базовый href роутера",
      "Делает пайп нечистым (impure)"
    ],
    "correctIndex": 0,
    "explanation": "HostBinding связывает состояние компонента или директивы с хост-элементом. Он может обновлять классы, стили, атрибуты или DOM-свойства хоста.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "decorators"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Что проверяет стратегия проверки изменений по умолчанию?",
    "options": [
      "Компоненты от корня вниз при запуске проверки изменений",
      "Только шаблоны на сигналах",
      "Только компоненты с анимациями",
      "Ничего, пока не вызовут markForCheck"
    ],
    "correctIndex": 0,
    "explanation": "При стратегии по умолчанию Angular проверяет дерево компонентов от корня, когда событие, асинхронный колбэк или явный триггер запускают проверку изменений. OnPush сужает круг проверяемых компонентов.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Какую роль играет Zone.js в классическом приложении Angular?",
    "options": [
      "Компилирует шаблоны в JavaScript-бандлы",
      "Патчит асинхронные API, чтобы Angular мог получить уведомление о запуске проверки изменений",
      "Заменяет роутер сигналами",
      "Хранит стили компонентов в local storage"
    ],
    "correctIndex": 1,
    "explanation": "Zone.js отслеживает асинхронную работу, такую как таймеры и промисы. Angular использует это уведомление, чтобы запланировать проверку изменений после завершения соответствующих задач.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Что возвращает signal(initialValue)?",
    "options": [
      "Promise, который разрешается один раз",
      "Токен провайдера NgModule",
      "Реактивную обёртку значения, которая читается вызовом как функция",
      "Функцию защиты маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Сигнал хранит значение и отслеживает, где его читают. Потребители вызывают сигнал как функцию, чтобы прочитать текущее значение и стать реактивными зависимостями.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Что создаёт computed()?",
    "options": [
      "Производный сигнал, значение которого кэшируется до изменения зависимостей",
      "Провайдер сервиса, ограниченный областью компонента",
      "Шаблонную переменную ref",
      "Пайп, который всегда остаётся нечистым (impure)"
    ],
    "correctIndex": 1,
    "explanation": "computed создаёт сигнал только для чтения из других реактивных значений. Он лениво пересчитывается при изменении зависимостей и кэширует результат между чтениями.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Какова цель effect()?",
    "options": [
      "Определять шаблон компонента",
      "Регистрировать защиту маршрута",
      "Создавать валидатор формы",
      "Выполнять побочные эффекты при изменении сигналов, прочитанных внутри него"
    ],
    "correctIndex": 3,
    "explanation": "Эффект отслеживает чтения сигналов и перезапускается при их изменении. Он предназначен для побочных эффектов синхронизации, а не для вывода нового состояния.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Что такое Observable?",
    "options": [
      "Ленивый поток, который со временем может выдавать ноль или более значений",
      "CSS-утилита для адаптивной вёрстки",
      "Синхронный массив, который никогда не меняется",
      "Декоратор, работающий только с сервисами"
    ],
    "correctIndex": 0,
    "explanation": "Observable представляет поток значений и начинает их выдавать только после подписки. RxJS предоставляет множество операторов для составления и преобразования таких потоков.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Что такое операторы RxJS, такие как map и filter?",
    "options": [
      "Хуки жизненного цикла маршрутных компонентов",
      "CSS-селекторы, используемые стилями компонентов",
      "Чистые функции, преобразующие потоки observable",
      "Декораторы, регистрирующие провайдеры"
    ],
    "correctIndex": 2,
    "explanation": "Операторы — это функции, которые можно составлять для observable-пайплайнов. Они возвращают новые observable, а не изменяют исходный поток.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Что такое Subject в RxJS?",
    "options": [
      "Интерфейс жизненного цикла компонента",
      "Observable и observer, который рассылает значения подписчикам",
      "Специальный валидатор элемента управления формы",
      "Статический сопоставитель путей маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Subject может получать значения через next и отправлять их всем текущим подписчикам. Значения, испущенные до подключения подписчика, обычным Subject не повторяются.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Какой подход к формам в Angular строит элементы управления как объектную модель на TypeScript?",
    "options": [
      "Формы на основе шаблона только с ngModel",
      "Формы только на чистом CSS",
      "Формы на параметрах маршрута",
      "Реактивные формы с FormControl и FormGroup"
    ],
    "correctIndex": 3,
    "explanation": "Реактивные формы определяют объекты FormControl, FormGroup и FormArray в коде. Шаблон привязывает эти объекты и отражает их значение и валидность.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "На что в первую очередь опираются формы на основе шаблона?",
    "options": [
      "Только на FormBuilder",
      "На директивы Angular, такие как ngModel в шаблоне",
      "На RxJS Subject для каждого элемента управления",
      "Только на лениво загружаемые модули"
    ],
    "correctIndex": 1,
    "explanation": "Формы на основе шаблона создают элементы управления из директив в шаблоне. ngModel, атрибуты name и FormsModule поддерживают двустороннюю привязку и валидацию.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Что представляет FormGroup?",
    "options": [
      "Группу связанных элементов управления с агрегированным значением и валидностью",
      "Группу CSS-классов",
      "Группу защит маршрутов",
      "Группу NgModule"
    ],
    "correctIndex": 0,
    "explanation": "FormGroup отслеживает набор именованных дочерних элементов управления. Его значение и валидность выводятся из содержащихся в нём элементов управления.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Что делает Validators.required с элементом управления?",
    "options": [
      "Делает элемент управления доступным только для чтения",
      "Помечает элемент управления как невалидный, когда его значение пусто",
      "Автоматически отправляет форму",
      "Преобразует значение в число"
    ],
    "correctIndex": 1,
    "explanation": "Validators.required проверяет, что значение не пусто, и возвращает ошибку валидации, когда значение отсутствует. Он работает как с реактивными формами, так и с формами на основе шаблона.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "forms"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Что делает RouterOutlet в шаблоне?",
    "options": [
      "Создаёт новый экземпляр HttpClient",
      "Регистрирует глобальный пайп",
      "Рендерит компонент, сопоставленный текущему маршруту",
      "Проецирует произвольное содержимое родителя"
    ],
    "correctIndex": 2,
    "explanation": "RouterOutlet — это директива, которая отмечает, где роутер должен отобразить активированный компонент маршрута. Вложенные outlets поддерживают более сложные маршрутные разметки.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что может вернуть функциональная защита CanActivate, чтобы заблокировать или перенаправить навигацию?",
    "options": [
      "false или UrlTree",
      "Только ComponentType",
      "Только строковый селектор",
      "Promise от FormGroup"
    ],
    "correctIndex": 0,
    "explanation": "CanActivateFn может вернуть true, false, UrlTree либо observable или promise с одним из этих значений. False отменяет навигацию, а UrlTree запускает перенаправление.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Что предоставляет маршрут с loadComponent?",
    "options": [
      "Компонент, который используется только в тестах",
      "Компонент, который по умолчанию рендерится на каждом маршруте",
      "Компонент, который не может импортировать другие компоненты",
      "Ленивую загрузку автономного компонента при активации этого маршрута"
    ],
    "correctIndex": 3,
    "explanation": "loadComponent указывает на динамический импорт, разрешающийся в автономный компонент. Код загружается только тогда, когда маршрут нужно активировать.",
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
    "question": "Что такое HTTP-интерцептор?",
    "options": [
      "Защита маршрута, проверяющая HTTP-URL",
      "Обработчик, который может проверять или преобразовывать запросы и ответы",
      "Пайп, форматирующий HTTP-даты",
      "Декоратор для элементов управления форм"
    ],
    "correctIndex": 1,
    "explanation": "Интерцепторы находятся в конвейере запросов HttpClient. Они могут добавлять заголовки, обрабатывать ошибки, логировать запросы или иным образом преобразовывать трафик перед передачей дальше.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Что обычно возвращает HttpClient.get?",
    "options": [
      "DOM-элемент синхронно",
      "Экземпляр FormGroup",
      "Observable с телом ответа по умолчанию",
      "Имя CSS-класса"
    ],
    "correctIndex": 2,
    "explanation": "Методы HttpClient возвращают холодные Observable, которые выполняют запрос при подписке. По умолчанию испускаемым значением является распарсенное тело ответа.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Что обычно делает ng generate component?",
    "options": [
      "Создаёт файлы компонента и подключает объявление или автономное использование",
      "Удаляет только кэш компилятора Angular",
      "Создаёт новое рабочее пространство Angular без файлов",
      "Выполняет только продакшен-тесты"
    ],
    "correctIndex": 0,
    "explanation": "Схема Angular CLI создаёт исходный код компонента, шаблон, стили и файлы тестов. Она также обновляет объявления или следует автономной настройке, выбранной для проекта.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "components"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Для чего используется TestBed?",
    "options": [
      "Для публикации продакшен-бандла",
      "Для настройки тестового модуля Angular и создания тестовых фикстур",
      "Для генерации защит маршрутов",
      "Только для рендера серверного HTML"
    ],
    "correctIndex": 1,
    "explanation": "TestBed предоставляет динамический тестовый модуль для юнит-тестов. Он настраивает импорты и провайдеры, а затем создаёт фикстуры компонентов для обнаружения и запросов.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "В управлении состоянием в стиле Redux какова роль редьюсера?",
    "options": [
      "Он напрямую выполняет HTTP-запросы",
      "Он объявляет шаблоны компонентов",
      "Он рендерит outlets маршрутов",
      "Он возвращает новое состояние из текущего состояния и действия"
    ],
    "correctIndex": 3,
    "explanation": "Редьюсер — это чистая функция, которая отображает состояние плюс действие в следующее состояние. Это делает переходы состояния предсказуемыми и тестируемыми.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Что предоставляет NgRx Store?",
    "options": [
      "CSS-препроцессор для стилей компонентов",
      "CLI только для генерации HTML",
      "Реализацию паттерна Redux с действиями, редьюсерами и селекторами",
      "Замену TypeScript-декораторов"
    ],
    "correctIndex": 2,
    "explanation": "NgRx Store управляет состоянием приложения через диспатченные действия и чистые редьюсеры. Селекторы предоставляют производные, мемоизированные представления этого состояния.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Что связывает триггер анимации Angular?",
    "options": [
      "Именованную анимацию с состояниями или событиями перехода на элементе",
      "Сервис с outlet роутера",
      "Элемент управления формы с валидатором",
      "Пайп с HTTP-интерцептором"
    ],
    "correctIndex": 0,
    "explanation": "Триггер анимации упоминается из шаблона и определяет переходы между именованными состояниями или wildcard-событиями. Он управляет тем, как элемент анимируется при изменении состояния.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Что делает серверный рендеринг для приложения Angular?",
    "options": [
      "Убирает необходимость в компонентах",
      "Генерирует весь клиентский JavaScript только во время сборки",
      "Выполняет всю логику только в браузере",
      "Рендерит начальный HTML на сервере до его попадания в браузер"
    ],
    "correctIndex": 3,
    "explanation": "Серверный рендеринг создаёт начальный HTML для запрошенной страницы на сервере. Это может улучшить первую отрисовку и помочь краулерам увидеть содержимое до запуска клиентского JavaScript.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Зачем встроенному @for нужно выражение track?",
    "options": [
      "Чтобы автоматически стилизовать каждый элемент",
      "Чтобы сортировать элементы по алфавиту",
      "Чтобы идентифицировать элементы, чтобы Angular мог эффективно переиспользовать DOM-узлы",
      "Чтобы преобразовывать каждый элемент в строку"
    ],
    "correctIndex": 2,
    "explanation": "Выражение track даёт каждому повторяемому представлению стабильную идентичность. Angular использует эту идентичность, чтобы сопоставлять элементы между обновлениями и минимизировать изменения DOM.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Что помогает проверять Angular DevTools?",
    "options": [
      "Только версии npm-пакетов",
      "Только содержимое angular.json",
      "Только CSS-файлы на диске",
      "Дерево компонентов, входы, состояние и активность проверки изменений"
    ],
    "correctIndex": 3,
    "explanation": "Angular DevTools показывает живое дерево компонентов и позволяет проверять состояние директив и компонентов. Его профилировщик может помочь выявить избыточную работу проверки изменений.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "change-detection"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Может ли автономный компонент импортировать NgModule?",
    "options": [
      "Да, он может перечислять NgModule в своём массиве imports",
      "Нет, автономные компоненты импортируют только пайпы",
      "Нет, только NgModule могут импортировать компоненты",
      "Да, но только при серверном рендеринге"
    ],
    "correctIndex": 0,
    "explanation": "Автономные компоненты могут импортировать другие автономные компоненты, директивы, пайпы и NgModule. Это поддерживает постепенную миграцию из приложений на NgModule.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "modules"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Что по умолчанию делает эмулированная инкапсуляция представления?",
    "options": [
      "Применяет стили каждого компонента глобально",
      "Ограничивает стили компонента так, чтобы они влияли в основном на представление этого компонента",
      "Отключает весь CSS в шаблонах",
      "Требует включения Shadow DOM в каждом браузере"
    ],
    "correctIndex": 1,
    "explanation": "Эмулированная инкапсуляция переписывает стили и добавляет атрибуты, чтобы CSS компонента ограничивался его собственным представлением. Она не требует нативной поддержки Shadow DOM.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Во что разворачивается микроптаксис *ngIf за кулисами?",
    "options": [
      "В обычный переключатель CSS-класса",
      "В HostListener на родительском элементе",
      "В ng-template с применённой к нему структурной директивой",
      "В пайп, возвращающий булево значение"
    ],
    "correctIndex": 2,
    "explanation": "Angular преобразует микроптаксис структурной директивы во встраиваемый ng-template. Директива управляет тем, создаётся ли этот шаблон и как именно.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Что означает providedIn: root для сервиса?",
    "options": [
      "Сервис доступен из корневого инжектора и может быть вытряхнут из дерева (tree-shakable)",
      "Сервис пересоздаётся для каждого шаблонного выражения",
      "Сервис можно использовать только внутри AppComponent",
      "Сервис должен быть объявлен в массиве exports каждого NgModule"
    ],
    "correctIndex": 0,
    "explanation": "providedIn: root регистрирует сервис в корневом инжекторе приложения. Если сервис никогда не внедряется, компилятор может вырезать его провайдер из дерева.",
    "docUrl": "https://angular.dev/guide/services",
    "topics": [
      "services",
      "dependency-injection"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Что делает async-пайп с Observable в шаблоне?",
    "options": [
      "Преобразует его в CSS-класс",
      "Вызывает next с последним шаблонным значением",
      "Превращает его в защиту маршрута",
      "Подписывается, возвращает последнее значение и отписывается при уничтожении"
    ],
    "correctIndex": 3,
    "explanation": "Async-пайп управляет жизненным циклом подписки для Observable и Promise. Он рендерит последнее испущенное значение и очищает ресурсы при уничтожении представления.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Что объявляет сигнальная функция input()?",
    "options": [
      "Реактивное входное значение на компоненте или директиве",
      "Глобальный провайдер сервиса",
      "Новый outlet маршрута",
      "CSS-пользовательское свойство"
    ],
    "correctIndex": 1,
    "explanation": "input создаёт сигнальный вход, который родители привязывают из шаблонов. input.required помечает значение, которое родитель обязан предоставить.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "signals"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Как ngOnInit взаимодействует с сигнальным входом?",
    "options": [
      "Он заменяет вход локальной переменной",
      "Он автоматически преобразует вход в Observable",
      "Он выполняется один раз после задания первых значений входов и может читать сигнал",
      "Он запрещает читать входы до инициализации представления"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit выполняется один раз при инициализации после того, как станут доступны первые привязки входов. Сигнальный вход можно читать там, а последующие обновления отслеживаются реактивно.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "signals"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Что определяет свойство selector в метаданных @Component?",
    "options": [
      "CSS-селектор, сопоставляющий элемент компонента в шаблоне",
      "Имя TypeScript-файла компонента",
      "Базовый путь для всех HTTP-запросов",
      "Порядок хуков жизненного цикла"
    ],
    "correctIndex": 0,
    "explanation": "Селектор указывает Angular, какой элемент в родительском шаблоне должен создавать компонент. Он использует обычный синтаксис CSS-селекторов в формах элемента, атрибута или класса.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Что рендерит этот шаблон, когда show равно false?\n\n```\n@if (show) {\n  <p>Visible</p>\n} @else {\n  <p>Hidden</p>\n}\n```",
    "options": [
      "Visible",
      "Ничего",
      "Hidden",
      "Ошибка компиляции, потому что @else требует условие"
    ],
    "correctIndex": 2,
    "explanation": "Условие @if ложно, поэтому рендерится блок @else. Встроенный @else не принимает другое условие.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Что рендерит этот шаблон, когда items — пустой массив?\n\n```\n@for (item of items; track item) {\n  <li>{{ item }}</li>\n} @empty {\n  <li>None</li>\n}\n```",
    "options": [
      "Элементов списка нет вообще",
      "Элемент списка с текстом None",
      "Элемент списка с текстом undefined",
      "Ошибка выполнения, потому что track не может быть пустым"
    ],
    "correctIndex": 1,
    "explanation": "Блок @empty рендерится, когда в коллекции нет элементов. Выражение track всё равно корректно для пустой коллекции.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Что выводится после выполнения этого кода?\n\n```\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nconsole.log(doubled());\n```",
    "options": [
      "4",
      "6",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "count устанавливается в 3 до чтения doubled. Вычисляемый сигнал читает текущее значение и возвращает 6.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Какие значения может вывести этот эффект после изменения name на Grace?\n\n```\nconst name = signal('Ada');\neffect(() => console.log(name()));\nname.set('Grace');\n```",
    "options": [
      "Только Grace",
      "Только Ada",
      "Сначала Ada, затем Grace",
      "Ничего, потому что эффекты синхронны"
    ],
    "correctIndex": 2,
    "explanation": "Эффекты выполняются как минимум один раз, а затем перезапускаются при изменении отслеживаемых сигналов. Эффект выводит начальное значение Ada, а позже — обновлённое значение Grace.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Что рендерит этот шаблон в локали en US по умолчанию?\n\n```\n{{ '2026-01-02T12:00:00Z' | date : 'yyyy-MM-dd' : 'UTC' }}\n```",
    "options": [
      "2026-01-02",
      "Jan 2, 2026",
      "01/02/2026",
      "2026-01-02T12:00:00Z"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательский формат просит DatePipe вернуть четырёхзначный год, двузначный месяц и двузначный день. Часовой пояс UTC предотвращает сдвиг из-за локального часового пояса.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Что рендерит этот шаблон в локали en US по умолчанию?\n\n```\n{{ 1234.5 | currency : 'USD' }}\n```",
    "options": [
      "1234.5 USD",
      "$1,234.5",
      "$1,234.50",
      "USD 1,234.50"
    ],
    "correctIndex": 2,
    "explanation": "CurrencyPipe использует формат валюты по умолчанию для USD в en US. Этот формат включает символ доллара, разделители тысяч и два знака после запятой.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Что родитель должен предоставить для этого компонента?\n\n```\n@Component({ selector: 'app-child', standalone: true, template: '<p>{{ label() }}</p>' })\nexport class ChildComponent {\n  label = input.required<string>();\n}\n```",
    "options": [
      "Обязательный провайдер сервиса с именем label",
      "Обязательную привязку входа [label]",
      "Обязательную привязку выхода (label)",
      "CSS-класс с именем label"
    ],
    "correctIndex": 1,
    "explanation": "input.required объявляет обязательный сигнальный вход. Родитель должен привязать значение с помощью [label], иначе Angular сообщит об ошибке обязательного входа.",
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
    "question": "Какая привязка в родительском шаблоне получает испущенное значение?\n\n```\n@Component({ selector: 'app-child', standalone: true, template: '' })\nexport class ChildComponent {\n  saved = output<string>();\n  save() { this.saved.emit('ok'); }\n}\n```",
    "options": [
      "[saved]=onSaved($event)",
      "(saved)=onSaved($event)",
      "#saved=onSaved($event)",
      "*saved=onSaved($event)"
    ],
    "correctIndex": 1,
    "explanation": "Выходы слушают с помощью круглых скобок в родительском шаблоне. Испущенная строка передаётся обработчику родителя как $event.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Что рендерится, когда isActive равно true?\n\n```\n<div [class.active]='isActive'>Panel</div>\n```",
    "options": [
      "<div class='active'>Panel</div>",
      "<div active>Panel</div>",
      "<div class='isActive'>Panel</div>",
      "<div>No panel</div>"
    ],
    "correctIndex": 0,
    "explanation": "Привязка класса добавляет класс active, когда выражение истинно. div и его исходный текст остаются в DOM.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Какой стиль у абзаца, когда color равно red?\n\n```\n<p [style.color]='color'>Hi</p>\n```",
    "options": [
      "color: blue",
      "color: red",
      "background: red",
      "Привязка стиля не применяется"
    ],
    "correctIndex": 1,
    "explanation": "Привязка стиля задаёт CSS-свойство color из значения выражения. При color, равном red, текст абзаца красный.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Какой текст у кнопки после одного клика, если count начинается с 0?\n\n```\n<button (click)='count = count + 1'>{{ count }}</button>\n```",
    "options": [
      "0",
      "Исходный код выражения count = count + 1",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "Привязка события выполняет присваивание по клику. Интерполяция затем рендерит обновлённое значение count, равное 1.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Что рендерит этот повторяемый шаблон для items, равного a и b?\n\n```\n@for (item of items; track $index) {\n  <span>{{ item }}</span>\n}\n```",
    "options": [
      "Один span с содержимым a,b",
      "Два span с содержимым a и b",
      "Один span только с содержимым b",
      "Ничего, потому что track требует объект"
    ],
    "correctIndex": 1,
    "explanation": "Блок @for создаёт по одному встраиваемому представлению на элемент. Значение $index — корректное выражение track, поэтому обе строки создают отдельные span.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Какие классы применяются к абзацу?\n\n```\n<p [ngClass]='{ warm: true, cool: false }'>Hi</p>\n```",
    "options": [
      "warm",
      "cool",
      "warm и cool",
      "Никаких классов"
    ],
    "correctIndex": 0,
    "explanation": "NgClass добавляет ключи с истинными значениями и опускает ключи с ложными значениями. Применяется только warm.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Что делает эта директива при применении к элементу?\n\n```\n@Directive({ selector: '[appHighlight]', standalone: true, host: { '[style.background]': 'background' } })\nexport class HighlightDirective {\n  background = 'yellow';\n}\n```",
    "options": [
      "Добавляет жёлтый фон хост-элементу",
      "Создаёт дочерний div жёлтого цвета",
      "Меняет имя тега хоста на yellow",
      "Добавляет пайп background в шаблон"
    ],
    "correctIndex": 0,
    "explanation": "Метаданные host привязывают свойство background к стилю хоста. Поле директивы инициализируется значением yellow, поэтому фон хоста становится жёлтым.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "decorators"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Что рендерит этот компонент?\n\n```\n@Injectable({ providedIn: 'root' })\nexport class CounterService { value = 0; }\n@Component({ selector: 'app-demo', standalone: true, template: '{{ counter.value }}' })\nexport class DemoComponent {\n  constructor(public counter: CounterService) {}\n}\n```",
    "options": [
      "undefined",
      "0",
      "Ошибка сервиса, потому что у CounterService нет массива providers",
      "Исходный код класса сервиса"
    ],
    "correctIndex": 1,
    "explanation": "providedIn: root делает CounterService внедряемым без массива providers компонента. Шаблон читает публичное поле value сервиса, которое начинается с 0.",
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
    "question": "Что выводится при инициализации этого компонента, если DataService.load возвращает data?\n\n```\nexport class DemoComponent implements OnInit {\n  private service = inject(DataService);\n  ngOnInit() { console.log(this.service.load()); }\n}\n```",
    "options": [
      "undefined",
      "DataService",
      "data",
      "Ничего, потому что inject нельзя использовать в полях"
    ],
    "correctIndex": 2,
    "explanation": "inject можно вызывать в контексте внедрения, таком как инициализатор поля в компоненте. Затем ngOnInit выводит строку, возвращённую load.",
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
    "question": "Когда в этом компоненте выводится init?\n\n```\nexport class DemoComponent implements OnInit {\n  ngOnInit() { console.log('init'); }\n}\n```",
    "options": [
      "До создания класса компонента",
      "Только когда компонент уничтожается",
      "После задания первых привязок входов и до инициализации представления",
      "После каждого цикла проверки изменений"
    ],
    "correctIndex": 2,
    "explanation": "ngOnInit выполняется один раз после того, как первая проверка изменений задала входы. Он завершается до ngAfterViewInit.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Каков основной эффект этого метода жизненного цикла?\n\n```\nexport class DemoComponent implements OnDestroy {\n  private sub = interval(1000).subscribe(() => console.log('tick'));\n  ngOnDestroy() { this.sub.unsubscribe(); }\n}\n```",
    "options": [
      "Начинает вывод только после уничтожения",
      "Останавливает подписку на интервал при уничтожении компонента",
      "Создаёт новую подписку при каждом уничтожении",
      "Не даёт компоненту создаться"
    ],
    "correctIndex": 1,
    "explanation": "ngOnDestroy вызывается, когда Angular удаляет компонент. Отписка там не даёт интервалу продолжать использовать ресурсы компонента.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "rxjs"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Что выводится в ngAfterViewInit?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '<input #box>' })\nexport class DemoComponent {\n  box = viewChild<ElementRef<HTMLInputElement>>('box');\n  ngAfterViewInit() { console.log(this.box()?.nativeElement.tagName); }\n}\n```",
    "options": [
      "undefined",
      "INPUT",
      "box",
      "Ошибка компиляции, потому что viewChild требует токен сервиса"
    ],
    "correctIndex": 1,
    "explanation": "Шаблонная переменная box соответствует элементу input. Сигнальный запрос представления возвращает его ElementRef после инициализации представления, поэтому tagName равен INPUT.",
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
    "question": "Какое содержимое проецируется в этот компонент карточки?\n\n```\n@Component({ selector: 'app-card', standalone: true, template: '<section><ng-content></ng-content></section>' })\nexport class CardComponent {}\nUsage:\n<app-card><b>Hi</b></app-card>\n```",
    "options": [
      "<section><app-card><b>Hi</b></app-card></section>",
      "<section>Hi</section> с удалённым жирным элементом",
      "<section><b>Hi</b></section>",
      "Ничего, потому что ng-content требует селектор"
    ],
    "correctIndex": 2,
    "explanation": "Элемент b, предоставленный родителем, проецируется в место ng-content. Обёртка section остаётся частью шаблона компонента карточки.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Какие атрибуты хоста создаются, когда loading равно true?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '', host: { '[attr.aria-busy]': 'loading', class: 'panel' } })\nexport class DemoComponent {\n  loading = true;\n}\n```",
    "options": [
      "class='panel' и aria-busy='true'",
      "Только class='loading'",
      "Только aria-busy='loading'",
      "Атрибуты хоста не добавляются"
    ],
    "correctIndex": 0,
    "explanation": "Статические метаданные хоста добавляют класс panel. Привязка атрибута преобразует булево true в строку true для aria-busy.",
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
    "question": "Какое утверждение верно для этого компонента?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '<p>Hi</p>' })\nexport class DemoComponent {}\n```",
    "options": [
      "Он должен быть объявлен в NgModule перед использованием",
      "Его нельзя импортировать в другой автономный компонент",
      "Его можно использовать без объявления в NgModule",
      "Ему требуется массив imports, содержащий его самого"
    ],
    "correctIndex": 2,
    "explanation": "standalone: true означает, что DemoComponent управляет собственной областью компиляции. Его можно напрямую импортировать в другие автономные компоненты или запускать как корень приложения.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Что предоставляет exports в этом модуле?\n\n```\n@NgModule({ declarations: [DemoComponent], imports: [CommonModule], exports: [DemoComponent] })\nexport class DemoModule {}\n```",
    "options": [
      "Он делает DemoComponent доступным модулям, импортирующим DemoModule",
      "Он делает CommonModule скрытым от DemoModule",
      "Он не даёт DemoComponent компилироваться",
      "Он превращает DemoComponent в сервис"
    ],
    "correctIndex": 0,
    "explanation": "В exports модуля NgModule перечислены объявления, которые импортирующие модули могут использовать в своих шаблонах. DemoComponent остаётся объявленным в DemoModule.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Что выводит этот пайп?\n\n```\n@Pipe({ name: 'shout', standalone: true })\nexport class ShoutPipe implements PipeTransform {\n  transform(value: string) { return value.toUpperCase(); }\n}\nconsole.log(new ShoutPipe().transform('hi'));\n```",
    "options": [
      "hi",
      "Hi",
      "HI",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Метод transform преобразует входную строку в верхний регистр. Прямой вызов с hi возвращает HI.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "decorators"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Что рендерит async-пайп, когда value$ испускает Ready?\n\n```\nvalue$ = of('Ready');\nTemplate:\n{{ value$ | async }}\n```",
    "options": [
      "[object Object]",
      "Ready",
      "undefined",
      "Ничего до уничтожения компонента"
    ],
    "correctIndex": 1,
    "explanation": "Async-пайп подписывается на value$ и рендерит последнее испущенное значение. Когда of испускает Ready, появляется текст Ready.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Что рендерится для нетронутого обязательного поля email?\n\n```\nform = new FormGroup({ email: new FormControl('', [Validators.required]) });\nTemplate:\n{{ form.get('email')?.valid }}\n```",
    "options": [
      "true",
      "false",
      "undefined",
      "required"
    ],
    "correctIndex": 1,
    "explanation": "Пустое значение не проходит Validators.required, поэтому поле email невалидно. Его свойство valid равно false.",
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
    "question": "Что показывается в абзаце после того, как пользователь ввёл a@b.com?\n\n```\n<input name='email' [(ngModel)]='email' required>\n<p>{{ email }}</p>\n```",
    "options": [
      "Пустая строка",
      "Буквальный текст ngModel",
      "a@b.com",
      "required"
    ],
    "correctIndex": 2,
    "explanation": "Двусторонняя привязка ngModel обновляет поле компонента при изменении ввода. Интерполяция затем отображает текущее значение email.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "data-binding"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Какой класс применяется, когда текущий URL равен /orders?\n\n```\n<a routerLink='/orders' routerLinkActive='active'>Orders</a>\n```",
    "options": [
      "active",
      "routerLink",
      "orders",
      "Никакого класса"
    ],
    "correctIndex": 0,
    "explanation": "RouterLinkActive добавляет свой настроенный класс, когда связанный маршрут активен. Поскольку URL равен /orders, применяется класс active.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Что происходит, когда isLoggedIn возвращает false?\n\n```\nexport const canOpen: CanActivateFn = () => inject(AuthService).isLoggedIn();\n```",
    "options": [
      "Навигация отменяется",
      "Защита автоматически возвращает UrlTree",
      "Компонент маршрута рендерится с ограниченным доступом",
      "AuthService никогда не создаётся"
    ],
    "correctIndex": 0,
    "explanation": "CanActivateFn, возвращающий false, отменяет текущую навигацию. Защита внедряет AuthService, чтобы принять решение.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "dependency-injection"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Когда код AdminComponent загружается из этого маршрута?\n\n```\n{ path: 'admin', loadComponent: () => import('./admin.component').then(m => m.AdminComponent) }\n```",
    "options": [
      "Только во время юнит-тестов",
      "При начальной загрузке приложения во всех случаях",
      "Когда активируется маршрут admin",
      "Только после уничтожения приложения"
    ],
    "correctIndex": 2,
    "explanation": "loadComponent использует динамический импорт, который роутер вызывает при сопоставлении маршрута. Это удерживает AdminComponent вне начального бандла при ленивой загрузке.",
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
    "question": "Что выводится, если API возвращает массив из трёх элементов?\n\n```\nthis.http.get<string[]>('/api/items').subscribe(items => console.log(items.length));\n```",
    "options": [
      "0",
      "1",
      "3",
      "Строка URL"
    ],
    "correctIndex": 2,
    "explanation": "HttpClient испускает распарсенное тело ответа. Для массива из трёх элементов items.length равен 3, и это число выводится.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Что этот функциональный интерцептор передаёт следующему обработчику?\n\n```\nexport const interceptor: HttpInterceptorFn = (req, next) => {\n  return next(req.clone({ setHeaders: { 'X-Test': '1' } }));\n};\n```",
    "options": [
      "Исходный запрос без изменений",
      "Клонированный запрос с заголовком X-Test",
      "Строку тела ответа",
      "Новый экземпляр HttpClient"
    ],
    "correctIndex": 1,
    "explanation": "HttpRequest неизменяем, поэтому clone создаёт изменённый запрос. setHeaders добавляет X-Test со значением 1 перед обработкой запроса следующим обработчиком.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Что можно наблюдать, когда update выполняется из обычного setTimeout без markForCheck?\n\n```\n@Component({ standalone: true, template: '{{ value }}', changeDetection: ChangeDetectionStrategy.OnPush })\nexport class DemoComponent {\n  value = 'A';\n  update() { this.value = 'B'; }\n}\n```",
    "options": [
      "Представление всегда сразу показывает B без какой-либо проверки",
      "Представление может продолжать показывать A, пока компонент не помечен для проверки",
      "Angular бросает ошибку при изменении полей в setTimeout",
      "OnPush меняет поле обратно на A"
    ],
    "correctIndex": 1,
    "explanation": "Компоненты OnPush проверяются, когда помечены грязными через входы, события или явную пометку. Изменение поля по непомеченному пути может не обновить представление до вызова markForCheck.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Каков эффект этого использования зоны?\n\n```\nthis.ngZone.runOutsideAngular(() => {\n  interval(1000).subscribe(() => console.log('tick'));\n});\n```",
    "options": [
      "Интервал выводит tick, но сам не планирует проверку изменений Angular через Zone.js",
      "Интервал никогда не запускается",
      "Каждый тик заставляет выполнять полную проверку приложения через Zone.js",
      "Экземпляр NgZone уничтожается"
    ],
    "correctIndex": 0,
    "explanation": "runOutsideAngular выполняет код вне зоны Angular. Таймеры продолжают работать, но их асинхронные колбэки не запускают автоматически проверку изменений на основе зоны.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Что выводится в этом примере с Subject?\n\n```\nconst s = new Subject<number>();\ns.subscribe(v => console.log('A', v));\ns.next(1);\ns.subscribe(v => console.log('B', v));\ns.next(2);\n```",
    "options": [
      "A 1, A 2, B 2",
      "A 1, B 1, A 2, B 2",
      "A 1, A 2, B 1, B 2",
      "Только A 2 и B 2"
    ],
    "correctIndex": 0,
    "explanation": "Обычный Subject не повторяет прошлые значения, поэтому подписчик B пропускает 1. Оба подписчика получают последующее значение 2.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Что выводится в этом примере с BehaviorSubject?\n\n```\nconst s = new BehaviorSubject(0);\ns.next(1);\ns.subscribe(v => console.log(v));\n```",
    "options": [
      "0",
      "1",
      "0, а затем 1",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "BehaviorSubject хранит последнее значение и сразу испускает его новым подписчикам. Поскольку next задал значение 1 до подписки, в лог попадает 1.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "observables"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Что объявляют декораторы в этом компоненте?\n\n```\n@Component({ selector: 'app-demo', standalone: true, template: '' })\nexport class DemoComponent {\n  @Input() label = '';\n  @Output() changed = new EventEmitter<string>();\n}\n```",
    "options": [
      "Обязательный маршрут и пайп",
      "Входное свойство и выходной эмиттер событий",
      "Провайдер сервиса и HTTP-интерцептор",
      "Хост-элемент и правило стилей"
    ],
    "correctIndex": 1,
    "explanation": "Input помечает label как привязываемое из родительского шаблона. Output помечает changed как эмиттер событий, который родители могут слушать.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Что происходит при клике на хост-элемент?\n\n```\n@Directive({ selector: '[appClick]', standalone: true })\nexport class ClickDirective {\n  @HostListener('click') onClick() { console.log('clicked'); }\n}\n```",
    "options": [
      "Директива выводит clicked",
      "Создаётся новый компонент",
      "Клик перенаправляется в роутер",
      "Ничего, потому что HostListener работает только с компонентами"
    ],
    "correctIndex": 0,
    "explanation": "HostListener подписывается на DOM-события хост-элемента. Клик запускает onClick и выводит clicked.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "decorators"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Что может делать модуль, импортирующий SharedModule?\n\n```\n@NgModule({ declarations: [SharedComponent], exports: [SharedComponent] })\nexport class SharedModule {}\n```",
    "options": [
      "Использовать SharedComponent в своих шаблонах",
      "Повторно объявить SharedComponent под другим именем",
      "Автоматически удалять объявления SharedComponent",
      "Использовать SharedComponent только как токен сервиса"
    ],
    "correctIndex": 0,
    "explanation": "Экспортированные объявления становятся доступными модулям, импортирующим экспортирующий модуль. SharedComponent не следует объявлять снова в импортирующем модуле.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Что делает этот вызов bootstrap?\n\n```\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });\n```",
    "options": [
      "Создаёт новый NgModule, оборачивающий AppComponent",
      "Запускает автономный корневой компонент с провайдерами роутера",
      "Отключает роутинг в приложении",
      "Регистрирует AppComponent как HTTP-интерцептор"
    ],
    "correctIndex": 1,
    "explanation": "bootstrapApplication — это автономный API начальной загрузки. Массив providers делает сервисы роутера доступными инжектору приложения.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "routing"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Что рендерит интерполяция, когда user равен null?\n{{ user?.name }}",
    "options": [
      "Слово null",
      "undefined",
      "Пустую строку",
      "Ошибку выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Безопасная навигация предотвращает доступ к свойству у null или undefined. Интерполяция преобразует результат null в пустую строку.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Сколько вызовов transform происходит при повторной проверке изменений с тем же входом?\n\n```\n@Pipe({ name: 'tmp', pure: true })\nexport class TmpPipe implements PipeTransform {\n  transform(value: string) { console.log(value); return value; }\n}\nTemplate:\n{{ 'a' | tmp }}\n```",
    "options": [
      "Один раз, пока вход не изменится",
      "Один раз за цикл проверки изменений",
      "Ноль раз",
      "Дважды при каждом рендере"
    ],
    "correctIndex": 0,
    "explanation": "Чистый пайп кэширует результат для неизменных входов. Angular снова вызывает transform только при изменении ссылки входа или примитивного значения.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Какой элемент сопоставляет селектор этой директивы?\n\n```\n@Directive({ selector: 'button[appSave]', standalone: true })\nexport class SaveDirective {}\n```",
    "options": [
      "Любой элемент с классом appSave",
      "Любую кнопку с атрибутом appSave",
      "Любую кнопку внутри формы",
      "Любую директиву с именем button"
    ],
    "correctIndex": 1,
    "explanation": "Составной селектор требует совпадения обеих частей. Элемент должен быть кнопкой и нести атрибут appSave.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "directives",
      "attribute-directives"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "На что ссылается псевдоним u, когда user истинен?\n\n```\n<div *ngIf='user as u'>{{ u.name }}</div>\n```",
    "options": [
      "На элемент ng-template",
      "На экземпляр пайпа",
      "На значение user",
      "На класс компонента"
    ],
    "correctIndex": 2,
    "explanation": "Микроптаксис NgIf поддерживает псевдоним as для истинного значения. Внутренний шаблон затем может читать u.name, не повторяя user.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Что выводится после этого обновления сигнала?\n\n```\nconst n = signal(1);\nn.update(v => v + 2);\nconsole.log(n());\n```",
    "options": [
      "1",
      "2",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update вычисляет следующее значение из текущего. Начав с 1 и прибавив 2, получаем новое значение 3.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Что выводится после вызова set?\n\n```\nconst a = signal(1);\nconst b = signal(10);\nconst sum = computed(() => a() + b());\na.set(2);\nconsole.log(sum());\n```",
    "options": [
      "11",
      "12",
      "10",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "Вычисляемый сигнал лениво читает a и b. После того как a становится 2, сумма равна 2 плюс 10, то есть 12.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Когда выполняется колбэк очистки в этом эффекте?\n\n```\neffect(onCleanup => {\n  const id = setInterval(() => {}, 1000);\n  onCleanup(() => clearInterval(id));\n});\n```",
    "options": [
      "Только когда страница закрывается",
      "Перед повторным запуском эффекта или его уничтожением",
      "Сразу после регистрации",
      "После каждого тика интервала"
    ],
    "correctIndex": 1,
    "explanation": "Очистка эффекта выполняется перед следующим выполнением эффекта и при уничтожении эффекта. Это подходящее место для очистки ресурсов, созданных предыдущим запуском.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Зачем в этом тесте нужен detectChanges?\n\n```\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.detectChanges();\n```",
    "options": [
      "Он регистрирует компонент как сервис",
      "Он запускает проверку изменений, чтобы шаблон отрендерился для запросов",
      "Он компилирует приложение для продакшена",
      "Он отписывает все Observable"
    ],
    "correctIndex": 1,
    "explanation": "createComponent создаёт фикстуру, но не запускает автоматически первую проверку изменений. detectChanges вычисляет привязки и рендерит шаблон.",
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
    "question": "Что этот провайдер включает в браузерном приложении?\n\n```\nbootstrapApplication(AppComponent, { providers: [provideClientHydration()] });\n```",
    "options": [
      "Он отключает весь клиентский рендеринг",
      "Он преобразует компоненты в NgModule",
      "Он гидратирует отрендеренный на сервере HTML на клиенте",
      "Он заставляет каждый запрос идти через SSR"
    ],
    "correctIndex": 2,
    "explanation": "provideClientHydration позволяет Angular переиспользовать отрендеренный на сервере DOM вместо его замены. Это сохраняет начальный HTML при подключении клиентского поведения.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "standalone"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Что выводится после этих двух мутаций сигнала?\n\n```\nconst items = signal<string[]>([]);\nitems.update(v => [...v, 'A']);\nitems.mutate(v => v.push('B'));\nconsole.log(items().join(','));\n```",
    "options": [
      "A",
      "B",
      "A,B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update заменяет массив массивом с A, а mutate добавляет B в текущий массив. Объединённое значение сигнала равно A,B.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает автономные компоненты в современном Angular?",
    "options": [
      "Они должны быть объявлены в NgModule перед использованием.",
      "Их можно использовать только в приложениях без зон.",
      "Они объявляют свои зависимости через imports и их можно запускать (bootstrap) напрямую.",
      "Они заменяют компоненты обычными функциями и не могут иметь шаблонов."
    ],
    "correctIndex": 2,
    "explanation": "Автономный компонент задаёт standalone: true и перечисляет зависимости в imports. Его можно запускать (bootstrap) с помощью bootstrapApplication без объявления в NgModule.",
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
    "question": "Что делает вызов сигнала, например count(), в шаблоне или TypeScript-выражении?",
    "options": [
      "Он возвращает текущее значение и регистрирует читателя как зависимость.",
      "Он подписывается на Observable.",
      "Он возвращает Promise, разрешающийся при следующей проверке изменений.",
      "Он изменяет значение, увеличивая его."
    ],
    "correctIndex": 0,
    "explanation": "Сигналы — это геттеры без аргументов. Чтение сигнала возвращает его текущее значение и отслеживает потребителя, чтобы Angular знал, когда его обновлять.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "change-detection"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Какое свойство лучше всего описывает вычисляемый сигнал?",
    "options": [
      "Он энергично пересчитывается при каждом событии браузера.",
      "Он всегда возвращает новый массив, даже когда зависимости не меняются.",
      "Он мемоизирует своё значение и лениво пересчитывается при изменении отслеживаемой зависимости.",
      "Он может вызывать next, чтобы отправлять значения подписчикам."
    ],
    "correctIndex": 2,
    "explanation": "Вычисляемые сигналы кэшируют результат и помечают его грязным при изменении зависимостей. Новое значение вычисляется при следующем чтении.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Когда эффект Angular выполняется по умолчанию?",
    "options": [
      "Один раз на событие клика перед выполнением слушателей.",
      "Только когда Observable испускает синхронно.",
      "Во время проверки изменений после изменения отслеживаемых сигнальных зависимостей.",
      "Сразу в конструкторе до задания входов."
    ],
    "correctIndex": 2,
    "explanation": "Эффекты выполняются асинхронно как часть проверки изменений Angular, когда меняется один из их отслеживаемых сигналов. Они предназначены для побочных эффектов синхронизации, а не для обычного вывода состояния шаблона.",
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
    "question": "Что в первую очередь меняет ChangeDetectionStrategy.OnPush?",
    "options": [
      "Он отключает все привязки шаблона.",
      "Он убирает необходимость в async-пайпах.",
      "Он заставляет всё дерево компонентов проверяться при каждой микрозадаче.",
      "Он проверяет компонент в основном при изменении входов, событиях, или когда сигналы и observable помечают его грязным."
    ],
    "correctIndex": 3,
    "explanation": "OnPush сокращает избыточные проверки, пропуская компоненты с неизменными входами и отслеживаемым асинхронным состоянием. События и явная пометка всё равно могут запланировать проверку.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Какую роль Zone.js традиционно играет в Angular?",
    "options": [
      "Он компилирует шаблоны в JavaScript.",
      "Он реализует ленивую загрузку маршрутов.",
      "Он хранит состояние компонентов в сигналах.",
      "Он патчит асинхронные API, чтобы Angular мог запускать проверку изменений после завершения задач."
    ],
    "correctIndex": 3,
    "explanation": "Zone.js отслеживает асинхронную работу, такую как таймеры и промисы, и уведомляет Angular, когда зона стабилизируется. Затем Angular может автоматически запускать проверку изменений.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "В приложении Angular без зон что наиболее напрямую уведомляет Angular об изменении UI-состояния?",
    "options": [
      "Только глобальное событие изменения размера окна.",
      "Обновления сигналов, слушатели событий шаблона и явные API проверки изменений.",
      "Только счётчик микрозадач NgZone.",
      "Каждая подписка RxJS независимо от испускания."
    ],
    "correctIndex": 1,
    "explanation": "Без Zone.js Angular опирается на уведомления, осведомлённые о фреймворке, такие как записи в сигналы и пользовательские события. Разработчики также могут вызывать markForCheck или detectChanges, когда состояние меняется вне этих путей.",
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
    "question": "Что делает голый элемент ng-content внутри шаблона компонента?",
    "options": [
      "Создаёт новый дочерний компонент для каждого текстового узла.",
      "Копирует дочерние стили в родительский документ.",
      "Проецирует всё непопадающее под селекторы содержимое родителя в эту точку вставки.",
      "Рендерит только первый дочерний элемент и отбрасывает текст."
    ],
    "correctIndex": 2,
    "explanation": "Голый ng-content выступает в роли слота проекции по умолчанию. Родительские узлы, не захваченные атрибутом select, вставляются туда.",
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
    "question": "Как компонент может предложить отдельные слоты проекции для заголовка и тела?",
    "options": [
      "Используя два элемента ng-content с разными атрибутами select.",
      "Объявив две шаблонные ссылки с одинаковым именем.",
      "Вызвав ViewChild дважды для одного ng-content.",
      "Используя ng-container вместо ng-content."
    ],
    "correctIndex": 0,
    "explanation": "Несколько элементов ng-content могут использовать CSS-селекторы в select, чтобы направлять подходящее проецируемое содержимое в разные слоты. Непопадающее содержимое может идти в ng-content по умолчанию.",
    "docUrl": "https://angular.dev/guide/components/content-projection",
    "topics": [
      "content-projection",
      "components"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "При @ViewChild(\"panel\", { static: false }), когда доступен результат запроса?",
    "options": [
      "До запуска конструктора.",
      "Только когда запрос нацелен на проецируемый элемент.",
      "Только после уничтожения компонента.",
      "После создания представления, обычно в ngAfterViewInit."
    ],
    "correctIndex": 3,
    "explanation": "Запрос представления со static: false разрешается после того, как Angular создаст представление и динамические узлы. ngAfterViewInit — это первый стандартный хук, где результат доступен.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Что обычно возвращает запрос @ViewChildren?",
    "options": [
      "Один ElementRef.",
      "Subject, испускающий экземпляр компонента один раз.",
      "FormGroup с сопоставленными элементами управления.",
      "QueryList, который обновляется при изменении представления."
    ],
    "correctIndex": 3,
    "explanation": "@ViewChildren возвращает QueryList всех подходящих элементов или директив. Список живой, и за его изменениями можно наблюдать через его Observable изменений.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "observables"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Какая возможность Angular привязывает свойство или сигнал компонента напрямую к атрибуту, классу или стилю его хост-элемента?",
    "options": [
      "Host-привязка через метаданные host или @HostBinding.",
      "Проекция содержимого через ng-content.",
      "Чистый пайп, объявленный в шаблоне.",
      "Резолвер маршрута в инжекторе."
    ],
    "correctIndex": 0,
    "explanation": "Host-привязки позволяют компоненту или директиве управлять собственным хост-элементом. Их можно объявлять в карте метаданных host или декораторами @HostBinding.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "components"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Что объявляет ключ метаданных host \"(keydown.enter)\": \"submit()\"?",
    "options": [
      "Именованный слот проекции содержимого.",
      "Слушатель на хост-элементе, вызывающий submit при событиях клавиши Enter.",
      "Одноразовую привязку, которая снимает себя после первого рендера.",
      "Защиту маршрута для навигации с клавиатуры."
    ],
    "correctIndex": 1,
    "explanation": "Ключи метаданных host в круглых скобках объявляют слушатели событий. Значение — это выражение компонента или директивы, вычисляемое при срабатывании этого события хоста.",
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
    "question": "Какая пара встроенных блоков в современном Angular заменяет распространённое использование NgIf и NgFor?",
    "options": [
      "@if и @for",
      "Только @let и @defer",
      "*ngSwitch и *ngTemplateOutlet",
      "ng-container и ng-content"
    ],
    "correctIndex": 0,
    "explanation": "Встроенное управление потоком Angular предоставляет блоки @if, @for и @switch. Они компилируются в эффективные шаблонные инструкции и не требуют директив CommonModule.",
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
    "question": "Почему @for требует выражение track?",
    "options": [
      "Чтобы автоматически сортировать элементы по их отслеживаемому ключу.",
      "Чтобы присваивать CSS-класс каждому повторяемому элементу.",
      "Чтобы идентифицировать элементы, чтобы Angular мог корректно переиспользовать DOM-узлы при обновлениях.",
      "Чтобы преобразовывать каждый элемент в сигнал."
    ],
    "correctIndex": 2,
    "explanation": "Выражение track даёт каждой строке стабильную идентичность. Angular использует эту идентичность, чтобы перемещать, создавать или уничтожать представления с минимальными изменениями DOM.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Какое утверждение точно противопоставляет сигналы и Observable в Angular?",
    "options": [
      "Сигналы всегда выдают несколько значений, а Observable хранят одно значение.",
      "Observable можно читать только в шаблонах, а сигналы — только в сервисах.",
      "Сигналы — это синхронные контейнеры значений с отслеживанием зависимостей, а Observable моделируют push-потоки с операторами.",
      "Сигналы требуют подписки и отписки, как Observable."
    ],
    "correctIndex": 2,
    "explanation": "Сигнал читается синхронно вызовом и автоматически отслеживает потребителей. Observable — это абстракции потоков, которые выдают значения подписчикам и компонуются с операторами RxJS.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Если сигнал a меняется несколько раз до чтения вычисляемого сигнала c, сколько раз пересчитывается c?",
    "options": [
      "Один раз на каждый вызов set для a.",
      "Только когда приложение уничтожается.",
      "Один раз при следующем чтении после пометки зависимостей грязными.",
      "Никогда, потому что вычисляемые сигналы игнорируют последующие обновления."
    ],
    "correctIndex": 2,
    "explanation": "Вычисляемые сигналы ленивы и мемоизированы. Несколько изменений зависимостей схлопываются в грязное состояние, и значение пересчитывается при следующем чтении при необходимости.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Где эффект Angular можно создать без явной передачи инжектора?",
    "options": [
      "Только внутри шаблонного выражения.",
      "В статическом блоке класса до создания Angular инжектора.",
      "Внутри чистого пайпа transform после первого значения.",
      "В контексте внедрения, таком как конструктор компонента или инициализатор поля."
    ],
    "correctIndex": 3,
    "explanation": "Функция effect по умолчанию использует текущий контекст внедрения. Конструкторы компонентов, инициализаторы полей и фабричные функции предоставляют этот контекст.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "dependency-injection"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Какова цель колбэка onCleanup, передаваемого в эффект?",
    "options": [
      "Он отменяет все будущие записи в сигналы в приложении.",
      "Он выполняет работу перед перезапуском эффекта и при уничтожении эффекта.",
      "Он превращает эффект в чистый пайп.",
      "Он откладывает создание шаблона до простоя браузера."
    ],
    "correctIndex": 1,
    "explanation": "Функции очистки освобождают ресурсы от предыдущего запуска эффекта, такие как таймеры или подписки. Angular запускает очистку перед повторным запуском эффекта и при уничтожении владеющего инжектора.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Что верно для холодного Observable, такого как созданный с of или from?",
    "options": [
      "Продюсер запускается отдельно для каждой подписки.",
      "Все подписчики по умолчанию разделяют одного продюсера.",
      "Он испускает только после вызова complete.",
      "Его никогда нельзя отменить."
    ],
    "correctIndex": 0,
    "explanation": "Холодные Observable создают продюсера при подписке. Каждая подписка получает собственное выполнение и испускания.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Какой тип RxJS и императивно испускает значения, и рассылает их текущим подписчикам?",
    "options": [
      "Promise",
      "Subject",
      "FormControl",
      "NgModule"
    ],
    "correctIndex": 1,
    "explanation": "Subject — это Observable и Observer. Вызов next отправляет значение всем подписчикам, слушающим в этот момент.",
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
    "question": "Чем BehaviorSubject отличается от обычного Subject?",
    "options": [
      "Он никогда не завершается.",
      "Он может испускать только числа.",
      "Он повторяет каждое значение только завершённым подписчикам.",
      "Он хранит текущее значение и сразу испускает его новым подписчикам."
    ],
    "correctIndex": 3,
    "explanation": "BehaviorSubject требует начального значения и хранит последнее. Новые подписчики сразу получают это сохранённое значение.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Какой вариант Subject лучше всего подходит для повторения ограниченного числа прошлых испусканий поздним подписчикам?",
    "options": [
      "AsyncSubject",
      "ReplaySubject",
      "BehaviorSubject только при размере буфера ноль",
      "Анонимный Subject"
    ],
    "correctIndex": 1,
    "explanation": "ReplaySubject буферизует настраиваемое число предыдущих значений и повторяет их новым подписчикам. AsyncSubject испускает только финальное значение при завершении.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Что делает такой оператор RxJS, как map, с возможностью pipe?",
    "options": [
      "Мутирует исходный Observable на месте.",
      "Возвращает новый Observable, построенный из исходного с применённым оператором.",
      "Запускает HTTP-запрос в момент создания оператора.",
      "Автоматически преобразует Observable в сигнал."
    ],
    "correctIndex": 1,
    "explanation": "Pipeable-операторы — это чистые функции, которые принимают Observable и возвращают другой Observable. Работа не начинается, пока на возвращённый Observable не подпишутся.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Что takeUntilDestroyed из @angular/core/rxjs-interop помогает предотвратить?",
    "options": [
      "Дублирующиеся объявления шаблонов.",
      "Утечки подписок при уничтожении контекста внедрения.",
      "Отсутствующие импорты NgModule для автономных компонентов.",
      "Ненужный пересчёт вычисляемых сигналов."
    ],
    "correctIndex": 1,
    "explanation": "takeUntilDestroyed завершает подписку при уничтожении связанного DestroyRef. Это убирает необходимость вручную отписываться во многих сценариях компонентов.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Какая директива центральна для форм на основе шаблона в Angular?",
    "options": [
      "FormBuilder",
      "FormArray",
      "NgModel",
      "HttpClient"
    ],
    "correctIndex": 2,
    "explanation": "Формы на основе шаблона опираются на директивы, такие как NgModel и ngForm, чтобы построить модель формы из шаблона. Реактивные формы строят модель вместо этого на TypeScript.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "В реактивных формах какой объект представляет одно значение формы и его состояние валидации?",
    "options": [
      "NgModel",
      "ActivatedRoute",
      "Только NgForm",
      "FormControl"
    ],
    "correctIndex": 3,
    "explanation": "FormControl оборачивает одно значение, его валидаторы и состояние, такое как touched, dirty и valid. FormGroup и FormArray компонуют элементы управления в более крупные структуры.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Каково преимущество типизированных реактивных форм, появившихся в современном Angular?",
    "options": [
      "Они убирают необходимость в валидаторах.",
      "Они выводят значения элементов управления и сокращают приведения при чтении form.value.",
      "Они автоматически создают HTTP-эндпоинты.",
      "Они заставляют формы работать только в режиме без зон."
    ],
    "correctIndex": 1,
    "explanation": "Типизированные формы дают FormControl, FormGroup и FormArray дженериковые типы значений. Это улучшает безопасность на этапе компиляции и сокращает нетипизированный доступ к значениям формы.",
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
    "question": "Что происходит, когда элемент управления с Validators.required имеет пустую строку?",
    "options": [
      "Элемент управления отключается.",
      "Его объект errors содержит required равное true, а valid равно false.",
      "Angular автоматически заменяет пустую строку на null.",
      "Валидатор бросает ошибку."
    ],
    "correctIndex": 1,
    "explanation": "Встроенные валидаторы возвращают объект ошибки валидации, когда ограничения не выполняются. Пустое значение не проходит Validators.required, поэтому элемент управления становится невалидным с ошибкой required.",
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
    "question": "Когда выполняются асинхронные валидаторы FormControl?",
    "options": [
      "Только при парсинге шаблона.",
      "После успешной синхронной валидации и обновления значения.",
      "Только после двукратной отправки формы.",
      "Никогда для автономных элементов управления."
    ],
    "correctIndex": 1,
    "explanation": "Angular запускает асинхронные валидаторы после успешной синхронной валидации. Элемент управления остаётся в состоянии PENDING, пока не завершится вся асинхронная валидация.",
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
    "question": "Что означает @Injectable({ providedIn: \"root\" })?",
    "options": [
      "Сервис создаётся один раз только на элементный инжектор компонента.",
      "Сервис можно внедрять только в другие сервисы.",
      "Сервис создаётся для каждого HTTP-запроса.",
      "Сервис доступен из корневого окружения-инжектора и вырезается из дерева при неиспользовании."
    ],
    "correctIndex": 3,
    "explanation": "providedIn: root регистрирует сервис в корневом окружении-инжекторе. Angular может вырезать сервис из дерева, если его никто не внедряет.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Какая иерархия инжекторов верна для большинства приложений Angular?",
    "options": [
      "Элементные инжекторы могут вкладываться под инжекторы окружения и переопределять провайдеры.",
      "На приложение есть только один инжектор, и провайдеры нельзя переопределять.",
      "NgModule всегда создают новый элементный инжектор для каждого компонента.",
      "Сигналы хранятся в элементных инжекторах."
    ],
    "correctIndex": 0,
    "explanation": "Angular использует и инжекторы окружения, и элементные инжекторы. Провайдер на элементе компонента может перекрыть провайдер из более высокого инжектора.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Как автономный компонент использует директиву, объявленную другим автономным компонентом или файлом директивы?",
    "options": [
      "Объявляя оба только в одном NgModule.",
      "Добавляя эту автономную директиву или компонент в свой массив imports.",
      "Вызывая provideZoneChangeDetection.",
      "Используя viewProviders только на корневом компоненте."
    ],
    "correctIndex": 1,
    "explanation": "Автономные компоненты перечисляют свои шаблонные зависимости напрямую в imports. Сюда входят автономные компоненты, директивы и пайпы.",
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
    "question": "Что предоставляет сигнальный API input в современном Angular?",
    "options": [
      "Реактивное входное значение, которое можно читать вызовом функции input.",
      "Замену токенов внедрения зависимостей.",
      "Директиву, которая всегда создаёт проецируемый узел.",
      "Observable, испускающий только после уничтожения."
    ],
    "correctIndex": 0,
    "explanation": "Сигнальные входы читают привязанные родителем значения через функцию-геттер. Они могут быть обязательными, иметь псевдонимы и преобразования, участвуя в отслеживании Angular.",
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
    "question": "Какой API — современный способ объявить выход компонента в Angular?",
    "options": [
      "EventEmitter только внутри сервисов.",
      "ViewChild с read, равным OutputRef.",
      "ng-content с атрибутом select.",
      "output из @angular/core."
    ],
    "correctIndex": 3,
    "explanation": "Функция output создаёт OutputRef, который дочерние компоненты могут испускать. Родители привязываются к нему стандартным синтаксисом привязки событий.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Какова основная цель сигнальной модели (model) в Angular?",
    "options": [
      "Моделировать только типы HTTP-ответов.",
      "Поддерживать двустороннюю привязку с парой записываемого сигналоподобного входа и выхода.",
      "Мемоизировать результат нечистого пайпа.",
      "Заставлять компонент использовать OnPush."
    ],
    "correctIndex": 1,
    "explanation": "Сигнальная модель создаёт записываемый API двусторонней привязки. Родители могут использовать синтаксис «банан в коробке», а дочерний компонент может обновлять то же состояние.",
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
    "question": "Какой хук подходит для работы инициализации, зависящей от привязанных входов?",
    "options": [
      "constructor",
      "ngOnDestroy",
      "ngOnInit",
      "ngAfterViewChecked"
    ],
    "correctIndex": 2,
    "explanation": "Входы задаются до запуска ngOnInit, поэтому это хорошее место для настройки, зависящей от входов. Конструкторы в целом следует ограничивать простым внедрением и настройкой полей.",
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
    "question": "Что делает ChangeDetectorRef.markForCheck для компонента OnPush?",
    "options": [
      "Немедленно синхронно запускает проверку изменений.",
      "Помечает компонент и его предков как нуждающихся в будущей проверке.",
      "Уничтожает представление компонента.",
      "Навсегда преобразует компонент к проверке изменений по умолчанию."
    ],
    "correctIndex": 1,
    "explanation": "markForCheck планирует проверку представления OnPush во время следующего прохода проверки изменений. Сам по себе он не запускает проверку изменений немедленно.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Чем detectChanges отличается от markForCheck?",
    "options": [
      "detectChanges немедленно запускает проверку изменений представления, а markForCheck только помечает его.",
      "detectChanges только помечает предков, а markForCheck всегда запускается немедленно.",
      "Это одинаковые псевдонимы.",
      "detectChanges можно использовать только в сервисах."
    ],
    "correctIndex": 0,
    "explanation": "ChangeDetectorRef.detectChanges сразу выполняет проверку представления. markForCheck только помечает представление и ждёт запланированного прохода проверки изменений.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "testing"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Какую проблему решает гидратация Angular при серверном рендеринге?",
    "options": [
      "Она быстрее компилирует TypeScript в JavaScript.",
      "Она переиспользует отрендеренный на сервере DOM вместо его отбрасывания и пересоздания на клиенте.",
      "Она убирает всю необходимость в слушателях событий браузера.",
      "Она делает HTTP-запросы синхронными."
    ],
    "correctIndex": 1,
    "explanation": "Гидратация подключает состояние рантайма Angular к DOM, сгенерированному на сервере. Это сохраняет начальную разметку и избегает видимой вспышки повторного рендера.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "change-detection"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Что делает loadComponent в определении маршрута Angular?",
    "options": [
      "Лениво создаёт компонент при первой навигации к этому маршруту.",
      "Создаёт новый модуль при каждой навигации.",
      "Энергично загружает все маршруты при начальной загрузке.",
      "Отключает проверку изменений для маршрута."
    ],
    "correctIndex": 0,
    "explanation": "loadComponent динамически импортирует автономный компонент при активации маршрута. Это включает разбиение кода на уровне маршрута без обёртки NgModule.",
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
    "question": "Что должна вернуть функциональная CanActivateFn, чтобы разрешить навигацию?",
    "options": [
      "undefined всегда разрешает навигацию.",
      "true или UrlTree, или Promise или Observable с одним из них.",
      "Строку с описанием целевого маршрута.",
      "Экземпляр ComponentRef."
    ],
    "correctIndex": 1,
    "explanation": "Функциональные защиты маршрутов возвращают булево значение или UrlTree, опционально завёрнутые в Promise или Observable. UrlTree перенаправляет навигацию.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Какова роль HttpInterceptorFn?",
    "options": [
      "Он преобразует шаблоны перед компиляцией.",
      "Он выполняется только после завершения всех подписок.",
      "Он заменяет HttpClient сигналом.",
      "Он может проверять или преобразовывать HttpRequest перед делегированием следующему обработчику."
    ],
    "correctIndex": 3,
    "explanation": "Функциональные интерцепторы получают запрос и функцию next. Они могут клонировать запрос, проверять ответы, обрабатывать ошибки или прерывать цепочку.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Когда HTTP-запрос HttpClient фактически отправляется?",
    "options": [
      "Когда HttpClient внедряется.",
      "Когда происходит подписка на возвращённый Observable.",
      "Когда объявляется класс сервиса.",
      "Только когда приложение завершит гидратацию."
    ],
    "correctIndex": 1,
    "explanation": "Методы HttpClient возвращают холодные Observable. Запрос начинается при подписке, и каждая новая подписка создаёт новый запрос.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Что верно для чистого пайпа Angular по умолчанию?",
    "options": [
      "Он пересчитывается при каждом цикле проверки изменений даже при неизменных входах.",
      "Он всегда возвращает Promise.",
      "Он может внедрять только защиты маршрутов.",
      "Он пересчитывается только когда меняется ссылка входа или примитивное значение."
    ],
    "correctIndex": 3,
    "explanation": "Чистые пайпы кэшируются Angular и перезапускаются только когда их входные значения меняются по ссылке или примитивному сравнению. Мутация того же объекта на месте не запускает чистый пайп.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Какой селектор типичен для атрибутной директивы, настраивающей существующий элемент?",
    "options": [
      "app-root",
      "[appHighlight]",
      "ng-content",
      "@defer"
    ],
    "correctIndex": 1,
    "explanation": "Атрибутные директивы используют атрибутный селектор в квадратных скобках. Они могут изменять хост-элемент без добавления нового шаблонного элемента.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Что структурная директива, такая как ngIf, делает за кулисами?",
    "options": [
      "Добавляет только CSS-класс хост-элементу.",
      "Создаёт или уничтожает встраиваемое представление из шаблона.",
      "Заменяет все слоты проекции содержимого комментариями.",
      "Регистрирует глобальный слушатель событий на window."
    ],
    "correctIndex": 1,
    "explanation": "Структурные директивы получают TemplateRef и ViewContainerRef. Они создают или удаляют встраиваемые представления в зависимости от своего условия.",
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
    "question": "Какая возможность Angular DevTools помогает проверять дерево компонентов и работу проверки изменений?",
    "options": [
      "Component Inspector и Profiler.",
      "Просмотр кэша компилятора NgModule.",
      "Только генератор рабочего пространства CLI.",
      "Переписыватель запросов HttpClient."
    ],
    "correctIndex": 0,
    "explanation": "Angular DevTools включает инспектор дерева компонентов и профилировщик проверки изменений. Профилировщик записывает проверки шаблонов и помогает найти дорогие компоненты.",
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
    "question": "Какой подход идиоматичен для небольшого локального состояния в современном Angular без полноценного внешнего хранилища?",
    "options": [
      "Сигналы плюс вычисляемые значения и эффекты.",
      "Только прямое манипулирование DOM.",
      "NgModule без провайдеров.",
      "Только экземпляры BehaviorSubject, созданные в шаблонах."
    ],
    "correctIndex": 0,
    "explanation": "Сигналы предоставляют читаемое реактивное состояние, вычисляемые значения выводятся из него, а эффекты синхронизируют побочные эффекты. Более крупные приложения всё ещё могут использовать библиотеки состояния, такие как NgRx.",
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
    "question": "Что возвращает TestBed.createComponent?",
    "options": [
      "ModuleRef для всего приложения.",
      "ComponentFixture, который открывает экземпляр компонента и нативный элемент.",
      "Только экземпляр NgZone.",
      "Скомпилированную строку шаблона."
    ],
    "correctIndex": 1,
    "explanation": "TestBed.createComponent создаёт ComponentFixture для настроенного компонента. Фикстура открывает componentInstance, nativeElement и detectChanges.",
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
    "question": "Что отобразится в абзаце после того, как Angular создаст этот компонент?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent {\n  count = signal(1);\n  constructor() { this.count.update(v => v + 2); this.count.update(v => v + 2); }\n}\n```",
    "options": [
      "<p>5</p>",
      "<p>3</p>",
      "<p>7</p>",
      "Ошибка времени выполнения при чтении сигнала."
    ],
    "correctIndex": 0,
    "explanation": "Каждый вызов update прибавляет 2 к текущему значению, поэтому 1 превращается в 3, а затем в 5. Интерполяция вызывает сигнал и отображает его текущее значение.",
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
    "question": "Что будет записано в лог?\n\n```\nimport { computed, signal } from \"@angular/core\";\nconst count = signal(2);\nconst doubled = computed(() => count() * 2);\nconsole.log(doubled());\ncount.set(4);\nconsole.log(doubled());\n```",
    "options": [
      "2, затем 4",
      "4, затем 4",
      "4, затем 8",
      "undefined, затем 8"
    ],
    "correctIndex": 2,
    "explanation": "Вычисляемый сигнал читает count дважды. Сначала он запоминает 4, затем после установки count в 4 становится «грязным» и при следующем чтении перевычисляется в 8.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Что происходит, когда update() вызывается после того, как эффект уже выполнился один раз?\n\n```\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  value = signal(0);\n  constructor() { effect((onCleanup) => { this.value(); const id = setInterval(() => console.log(\"tick\"), 1000); onCleanup(() => clearInterval(id)); }); }\n  update() { this.value.set(this.value() + 1); }\n}\n```",
    "options": [
      "Запускается второй интервал, а первый продолжает работать.",
      "Предыдущий интервал очищается перед повторным запуском эффекта.",
      "Angular выбрасывает ошибку, потому что эффекты не могут использовать таймеры.",
      "Эффект навсегда прекращает работу после одного чтения сигнала."
    ],
    "correctIndex": 1,
    "explanation": "Эффект отслеживает value. Angular выполняет зарегистрированную функцию очистки перед повторным запуском эффекта, поэтому предыдущий интервал очищается, а создаётся новый.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Что отображает хост-компонент?\n\n```\nimport { Component } from \"@angular/core\";\n@Component({ selector: \"app-card\", standalone: true, template: \"<section><ng-content></ng-content></section>\" })\nexport class CardComponent {}\n@Component({ selector: \"app-host\", standalone: true, imports: [CardComponent], template: \"<app-card><b>Hi</b></app-card>\" })\nexport class HostComponent {}\n```",
    "options": [
      "<section><b>Hi</b></section>",
      "<app-card><b>Hi</b></app-card>",
      "<section><ng-content><b>Hi</b></ng-content></section>",
      "Ошибка, потому что ng-content требуется атрибут select."
    ],
    "correctIndex": 0,
    "explanation": "Элемент b проецируется в точку вставки ng-content компонента CardComponent. Сам ng-content не отображается как элемент DOM.",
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
    "question": "Что будет записано в лог в ngAfterViewInit?\n\n```\nimport { AfterViewInit, Component, ElementRef, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #name value='Ada'>\" })\nexport class DemoComponent implements AfterViewInit {\n  @ViewChild('name') name?: ElementRef<HTMLInputElement>;\n  ngAfterViewInit() { console.log(this.name?.nativeElement.value); }\n}\n```",
    "options": [
      "Ada",
      "undefined",
      "Пустая строка",
      "Ошибка компиляции, потому что #name не является целью запроса."
    ],
    "correctIndex": 0,
    "explanation": "Переменная-ссылка шаблона является допустимой целью ViewChild. Запрос разрешается к моменту ngAfterViewInit, а значение атрибута value у поля ввода — Ada.",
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
    "question": "Какой класс применяется к хост-элементу компонента?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"[class.active]\": \"isActive()\" }, template: \"\" })\nexport class DemoComponent { isActive = signal(true); }\n```",
    "options": [
      "Класс не применяется.",
      "isActive",
      "active",
      "ng-host-active"
    ],
    "correctIndex": 2,
    "explanation": "Привязка класса хоста вычисляет isActive() и применяет класс active, когда результат истинен. Сигнал в данный момент возвращает true.",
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
    "question": "Что отобразится в абзаце?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (user(); as u) { <p>{{ u }}</p> } @else { <p>None</p> }\" })\nexport class DemoComponent { user = signal(\"\"); }\n```",
    "options": [
      "<p></p>",
      "<p>u</p>",
      "Ошибка компиляции, потому что user является сигналом.",
      "<p>None</p>"
    ],
    "correctIndex": 3,
    "explanation": "Пустая строка ложна, поэтому отображается ветка @else. Псевдоним u получил бы переданное значение, только если условие истинно.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Что отображает шаблон?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"@for (item of items(); track item.id) { <span>{{ item.name }}</span> }\" })\nexport class DemoComponent {\n  items = signal([{ id: 1, name: \"A\" }, { id: 2, name: \"B\" }]);\n}\n```",
    "options": [
      "<span>A</span><span>B</span>",
      "<span>1</span><span>2</span>",
      "Ничего, потому что track требует строковое значение.",
      "Один span, содержащий описание объекта."
    ],
    "correctIndex": 0,
    "explanation": "Блок @for создаёт один span для каждого элемента и интерполирует item.name. Выражение track использует только id для идентификации представления и не отображается.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { FormControl, FormGroup } from \"@angular/forms\";\nconst form = new FormGroup({ name: new FormControl(\"Ada\") });\nconsole.log(form.value);\nform.controls.name.setValue(\"Grace\");\nconsole.log(form.getRawValue());\n```",
    "options": [
      "{ name: \"Ada\" }, затем { name: \"Ada\" }",
      "{ name: null }, затем { name: \"Grace\" }",
      "{ name: \"Ada\" }, затем { name: \"Grace\" }",
      "Ошибка компиляции, потому что FormGroup нужен FormBuilder."
    ],
    "correctIndex": 2,
    "explanation": "Свойство FormGroup.value отражает исходное значение контрола. Метод setValue обновляет FormControl, а getRawValue возвращает текущее значение группы.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "После того как пользователь введёт milk в поле ввода, чему станет равно query?\n\n```\nimport { Component } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ standalone: true, imports: [FormsModule], template: \"<input name='q' [(ngModel)]='query'>\" })\nexport class DemoComponent { query = \"tea\"; }\n```",
    "options": [
      "tea",
      "Экземпляр FormGroup",
      "undefined",
      "milk"
    ],
    "correctIndex": 3,
    "explanation": "Двусторонняя привязка ngModel записывает ввод пользователя обратно в свойство query. Его исходное значение — tea, но ввод заменяет его на milk.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { FormControl, Validators } from \"@angular/forms\";\nconst c = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\nconsole.log(c.errors);\n```",
    "options": [
      "null",
      "{ required: true }",
      "{ required: true, minlength: { requiredLength: 3, actualLength: 0 } }",
      "{ minlength: { requiredLength: 3, actualLength: 0 } }"
    ],
    "correctIndex": 2,
    "explanation": "Пустая строка не проходит оба валидатора. Angular объединяет их результаты в один объект errors с записями required и minlength.",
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
    "question": "Что будет записано в лог?\n\n```\nimport { Observable } from \"rxjs\";\nconst obs$ = new Observable<number>(sub => { console.log(\"run\"); sub.next(1); sub.complete(); });\nobs$.subscribe(v => console.log(v));\nobs$.subscribe(v => console.log(v));\n```",
    "options": [
      "run, 1, run, 1",
      "run, 1",
      "run, 1, 1",
      "Ничего, потому что Observable завершается до подписки."
    ],
    "correctIndex": 0,
    "explanation": "Это холодный Observable, поэтому каждая подписка создаёт нового производителя. Обе подписки записывают в лог run, а затем 1.",
    "docUrl": "https://angular.dev/guide/observables",
    "topics": [
      "observables",
      "rxjs"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nsubject.subscribe(v => console.log(\"A\", v));\nsubject.next(1);\nsubject.subscribe(v => console.log(\"B\", v));\nsubject.next(2);\n```",
    "options": [
      "A 1, B 1, A 2, B 2",
      "A 2, B 2",
      "A 1, B 2",
      "A 1, A 2, B 2"
    ],
    "correctIndex": 3,
    "explanation": "Обычный Subject не повторяет прошлые значения. Подписчик A получает 1 и 2, а подписчик B получает только 2 после своей подписки.",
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
    "question": "Что будет записано в лог?\n\n```\nimport { BehaviorSubject } from \"rxjs\";\nconst subject = new BehaviorSubject<number>(0);\nsubject.subscribe(v => console.log(v));\nsubject.next(2);\n```",
    "options": [
      "Только 2",
      "Только 0",
      "Нет вывода до вызова complete",
      "0, затем 2"
    ],
    "correctIndex": 3,
    "explanation": "BehaviorSubject сразу отправляет текущее значение новым подписчикам. Подписчик сначала получает 0, а затем следующее значение 2.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "observables"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { ReplaySubject } from \"rxjs\";\nconst subject = new ReplaySubject<number>(1);\nsubject.next(1);\nsubject.next(2);\nsubject.subscribe(v => console.log(v));\n```",
    "options": [
      "1, затем 2",
      "Ничего",
      "2",
      "Ошибка компиляции, потому что размер буфера должен быть равен нулю."
    ],
    "correctIndex": 2,
    "explanation": "ReplaySubject с размером буфера 1 хранит только самое последнее значение. Поздний подписчик получает 2 и не получает 1.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { of } from \"rxjs\";\nimport { filter, map } from \"rxjs/operators\";\nof(1, 2, 3, 4).pipe(filter(n => n % 2 === 0), map(n => n * 10)).subscribe(v => console.log(v));\n```",
    "options": [
      "20, затем 40",
      "10, затем 20, затем 30, затем 40",
      "2, затем 4",
      "Ничего, потому что filter выполняется после завершения подписки."
    ],
    "correctIndex": 0,
    "explanation": "Значения проходят через операторы по порядку. Оператор filter оставляет 2 и 4, затем map умножает их на 10 и получает 20 и 40.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Что происходит после уничтожения компонента?\n\n```\nimport { Component, DestroyRef, inject } from \"@angular/core\";\nimport { takeUntilDestroyed } from \"@angular/core/rxjs-interop\";\nimport { interval } from \"rxjs\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  private destroyRef = inject(DestroyRef);\n  constructor() { interval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => console.log(\"tick\")); }\n}\n```",
    "options": [
      "Интервал продолжает работать до закрытия вкладки браузера.",
      "Подписка завершается, и больше никаких отметок tick не записывается.",
      "Angular выбрасывает ошибку во время уничтожения.",
      "Скорость интервала удваивается."
    ],
    "correctIndex": 1,
    "explanation": "Оператор takeUntilDestroyed использует переданный DestroyRef, чтобы завершить подписку при уничтожении компонента. Дальнейшие значения интервала не достигают подписчика.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Какой инжектор предоставляет LoggerService компоненту DemoComponent?\n\n```\nimport { Component, Injectable } from \"@angular/core\";\n@Injectable({ providedIn: \"root\" })\nexport class LoggerService {}\n@Component({ standalone: true, providers: [LoggerService], template: \"\" })\nexport class DemoComponent { constructor(readonly logger: LoggerService) {} }\n```",
    "options": [
      "Корневой инжектор, потому что providedIn со значением root всегда побеждает.",
      "Никакой, потому что standalone-компоненты не могут иметь providers.",
      "Инжектор элемента компонента, созданный массивом providers.",
      "Только инжектор HttpClient."
    ],
    "correctIndex": 2,
    "explanation": "Массив providers компонента регистрирует LoggerService в инжекторе элемента компонента. Этот провайдер перекрывает регистрацию в корне для этого компонента и его потомков.",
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
    "question": "Что отобразится в абзаце?\n\n```\nimport { Component } from \"@angular/core\";\nimport { NgIf } from \"@angular/common\";\n@Component({ standalone: true, imports: [NgIf], template: \"<p *ngIf='true'>OK</p>\" })\nexport class DemoComponent {}\n```",
    "options": [
      "Ничего, потому что standalone-компоненты не могут импортировать NgIf.",
      "Ошибка компиляции, потому что *ngIf нужна переменная.",
      "<p *ngIf=\"true\">OK</p>",
      "<p>OK</p>"
    ],
    "correctIndex": 3,
    "explanation": "NgIf импортирован, и литеральное условие true создаёт встроенное представление. Сама структурная директива отсутствует в отрисованном DOM.",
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
    "question": "Что отображает дочерний компонент, когда его родитель использует <app-child label=\"Hello\"></app-child>?\n\n```\nimport { Component, input } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<p>{{ label() }}</p>\" })\nexport class ChildComponent { label = input(\"default\"); }\n```",
    "options": [
      "<p>Hello</p>",
      "<p>default</p>",
      "Ошибка компиляции, потому что у input нет сеттера.",
      "<p>label</p>"
    ],
    "correctIndex": 0,
    "explanation": "Атрибут родителя привязывает вход label к значению Hello. Вызов label() в шаблоне читает текущее значение входа.",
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
    "question": "Какая полезная нагрузка отправляется при клике на кнопку?\n\n```\nimport { Component, output } from \"@angular/core\";\n@Component({ selector: \"app-child\", standalone: true, template: \"<button (click)='save.emit(1)'>Save</button>\" })\nexport class ChildComponent { save = output<number>(); }\n```",
    "options": [
      "undefined",
      "Событие клика из DOM",
      "1",
      "Ошибка компиляции, потому что output нужен EventEmitter."
    ],
    "correctIndex": 2,
    "explanation": "Шаблон явно вызывает save.emit с числом 1. Функция output возвращает типизированный OutputRef, поддерживающий emit без ручного создания EventEmitter.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Если родитель привязывает [(value)]=\"name\", а дочерний компонент вызывает this.value.set(\"Ada\"), чем станет name?\n\n```\nimport { Component, model } from \"@angular/core\";\nimport { FormsModule } from \"@angular/forms\";\n@Component({ selector: \"app-child\", standalone: true, imports: [FormsModule], template: \"<input [(ngModel)]='value'>\" })\nexport class ChildComponent { value = model(\"\"); }\n```",
    "options": [
      "Пустой строкой",
      "Ada",
      "undefined",
      "Строкой [object Object]"
    ],
    "correctIndex": 1,
    "explanation": "Сигнал model соединяет вход и выход для двусторонней привязки. Вызов set отправляет новое значение, поэтому свойство родителя обновляется до Ada.",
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
    "question": "Что будет записано в лог в ngAfterViewInit?\n\n```\nimport { AfterViewInit, Component, ElementRef, signal, ViewChild } from \"@angular/core\";\n@Component({ standalone: true, template: \"@if (show()) { <p #p>Hi</p> }\" })\nexport class DemoComponent implements AfterViewInit {\n  show = signal(true);\n  @ViewChild('p') p?: ElementRef<HTMLElement>;\n  ngAfterViewInit() { console.log(this.p?.nativeElement.textContent); }\n}\n```",
    "options": [
      "undefined",
      "Пустая строка",
      "Ошибка компиляции, потому что #p находится внутри @if.",
      "Hi"
    ],
    "correctIndex": 3,
    "explanation": "Условие истинно в момент инициализации представления, поэтому элемент p существует, и статический (false) запрос его разрешает. Его текстовое содержимое — Hi.",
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
    "question": "Что будет содержать абзац после таймера и прохода обнаружения изменений?\n\n```\nimport { ChangeDetectionStrategy, ChangeDetectorRef, Component } from \"@angular/core\";\n@Component({ standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: \"<p>{{ value }}</p>\" })\nexport class DemoComponent {\n  value = \"A\";\n  constructor(cd: ChangeDetectorRef) { setTimeout(() => { this.value = \"B\"; cd.markForCheck(); }, 0); }\n}\n```",
    "options": [
      "<p>B</p>",
      "<p>A</p>",
      "Ошибка, потому что OnPush запрещает setTimeout.",
      "Абзац не отображается."
    ],
    "correctIndex": 0,
    "explanation": "Колбэк setTimeout изменяет value и отмечает представление OnPush как грязное с помощью markForCheck. Следующий проход обнаружения изменений отображает B.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Что отобразится без Zone.js?\n\n```\nimport { bootstrapApplication, Component, provideExperimentalZonelessChangeDetection, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class AppComponent { count = signal(0); constructor() { this.count.set(7); } }\nbootstrapApplication(AppComponent, { providers: [provideExperimentalZonelessChangeDetection()] });\n```",
    "options": [
      "<p>0</p>",
      "Абзац не появится, потому что беззонный режим игнорирует сигналы.",
      "<p>7</p>",
      "Ошибка времени выполнения, потому что для bootstrap требуется Zone.js."
    ],
    "correctIndex": 2,
    "explanation": "Записи в сигналы уведомляют Angular даже в беззонном режиме. Вызов set в конструкторе меняет значение с 0 на 7 до первоначального отображения.",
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
    "question": "Когда отправляется GET-запрос?\n\n```\nimport { HttpClient } from \"@angular/common/http\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  constructor(private http: HttpClient) { this.http.get<unknown[]>(\"/api/users\").subscribe(users => console.log(users.length)); }\n}\n```",
    "options": [
      "Когда объявляется DemoComponent.",
      "Когда приложение компилируется.",
      "Когда в конструкторе вызывается subscribe.",
      "Только когда компонент уничтожается."
    ],
    "correctIndex": 2,
    "explanation": "Метод HttpClient.get возвращает холодный Observable. Запрос начинается только при вызове subscribe, что здесь происходит в конструкторе.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Что получает следующий обработчик?\n\n```\nimport { HttpInterceptorFn } from \"@angular/common/http\";\nexport const authInterceptor: HttpInterceptorFn = (req, next) => next(req.clone({ setHeaders: { Authorization: \"Bearer t\" } }));\n```",
    "options": [
      "Исходный запрос без заголовка Authorization.",
      "Promise вместо Observable.",
      "Клонированный запрос с заголовком Authorization.",
      "Объект ответа до отправки любого запроса."
    ],
    "correctIndex": 2,
    "explanation": "HttpRequest неизменяем, поэтому clone создаёт изменённую копию. Параметр setHeaders добавляет заголовок Authorization перед передачей запроса следующему обработчику.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Что происходит, когда эта защита возвращает false?\n\n```\nimport { CanDeactivateFn } from \"@angular/router\";\nexport const canLeave: CanDeactivateFn<{ canLeave(): boolean }> = (component) => component.canLeave();\n```",
    "options": [
      "Навигация отменяется.",
      "Навигация автоматически переходит к предыдущему маршруту.",
      "Angular перезагружает приложение.",
      "Компонент немедленно уничтожается."
    ],
    "correctIndex": 0,
    "explanation": "Функция CanDeactivateFn, возвращающая false, блокирует уход с текущего маршрута. Возврат true разрешает навигации продолжиться.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Когда загружается ./admin.component?\n\n```\nexport const routes = [{ path: \"admin\", loadComponent: () => import(\"./admin.component\").then(m => m.AdminComponent) }];\n```",
    "options": [
      "При запуске приложения для каждого приложения.",
      "Только во время компиляции TypeScript.",
      "При первой навигации к маршруту admin.",
      "Только после выхода пользователя из системы."
    ],
    "correctIndex": 2,
    "explanation": "Параметр loadComponent откладывает динамический импорт до активации маршрута. Это создаёт лениво загружаемый чанк для standalone-компонента AdminComponent.",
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
    "question": "При title = \"Hi\" что отобразится для <p>{{ title | exclaim }}</p>?\n\n```\nimport { Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"exclaim\", standalone: true })\nexport class ExclaimPipe implements PipeTransform { transform(value: string) { return value + \"!\"; } }\n```",
    "options": [
      "<p>Hi</p>",
      "<p>Hi!</p>",
      "Ошибка компиляции, потому что standalone-пайпы нельзя использовать в шаблонах.",
      "<p>value + !</p>"
    ],
    "correctIndex": 1,
    "explanation": "Преобразование пайпа получает Hi и добавляет восклицательный знак. Интерполяция отображает преобразованную строку внутри абзаца.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Если push() выполняется при клике без переназначения массива, выполнится ли снова transform чистого пайпа при обнаружении изменений?\n\n```\nimport { Component, Pipe, PipeTransform } from \"@angular/core\";\n@Pipe({ name: \"join\", standalone: true })\nexport class JoinPipe implements PipeTransform { transform(value: string[]) { console.log(\"run\"); return value.join(\",\"); } }\n@Component({ standalone: true, imports: [JoinPipe], template: \"{{ items | join }}\" })\nexport class DemoComponent { items = [\"A\"]; push() { this.items.push(\"B\"); } }\n```",
    "options": [
      "Да, потому что обнаружение изменений всегда повторно запускает чистые пайпы.",
      "Да, потому что массивы сравниваются по содержимому.",
      "Нет, но отображаемый текст автоматически станет A,B.",
      "Нет, потому что ссылка на входной массив не изменилась."
    ],
    "correctIndex": 3,
    "explanation": "Чистые пайпы пересчитываются только при изменении ссылки на вход или примитивного значения. Добавление в тот же массив оставляет ссылку неизменной, поэтому Angular повторно использует закешированный результат.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Какой встроенный стиль получает абзац?\n\n```\nimport { Directive } from \"@angular/core\";\n@Directive({ selector: \"[highlight]\", standalone: true, host: { \"[style.background]\": \"color\" } })\nexport class HighlightDirective { color = \"yellow\"; }\ntemplate: \"<p highlight>Hi</p>\"\n```",
    "options": [
      "background: yellow",
      "background: color",
      "class: highlight",
      "Стиля нет, потому что привязки хоста требуют компонент."
    ],
    "correctIndex": 0,
    "explanation": "Селектор по атрибуту совпадает с элементом p. Привязка стиля хоста читает поле color и применяет yellow в качестве фона.",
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
    "question": "Что отображает шаблон?\n\n```\nimport { Directive, TemplateRef, ViewContainerRef } from \"@angular/core\";\n@Directive({ selector: \"[appIf]\", standalone: true })\nexport class AppIfDirective {\n  constructor(vc: ViewContainerRef, tpl: TemplateRef<unknown>) { vc.createEmbeddedView(tpl); }\n}\ntemplate: \"<p *appIf>Shown</p>\"\n```",
    "options": [
      "Ничего, потому что условие не указано.",
      "Ошибка компиляции, потому что *appIf нужно значение.",
      "Shown",
      "Текст TemplateRef"
    ],
    "correctIndex": 2,
    "explanation": "Звёздочный синтаксис разворачивается во встроенный шаблон, который директива получает как TemplateRef. Директива создаёт встроенное представление, поэтому абзац отображает Shown.",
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
    "question": "Что отобразится после двух кликов по хост-элементу компонента?\n\n```\nimport { Component, signal } from \"@angular/core\";\n@Component({ standalone: true, host: { \"(click)\": \"count.set(count() + 1)\" }, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(0); }\n```",
    "options": [
      "<p>0</p>",
      "Ошибка компиляции, потому что host не может слушать click.",
      "<p>1</p>",
      "<p>2</p>"
    ],
    "correctIndex": 3,
    "explanation": "Каждый клик по хосту увеличивает сигнал на единицу. После двух кликов сигнал равен 2, и интерполяция отображает обновлённое значение.",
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
    "question": "Что будет записано в лог?\n\n```\nimport { computed, signal } from \"@angular/core\";\nconst a = signal(1);\nconst b = signal(2);\nconst sum = computed(() => a() + b());\na.set(5);\nconsole.log(sum());\n```",
    "options": [
      "3",
      "6",
      "8",
      "7"
    ],
    "correctIndex": 3,
    "explanation": "Вычисляемый сигнал читает и a, и b. После того как a становится равным 5, следующее чтение пересчитывает 5 + 2 и записывает 7 в лог.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Считая, что эффекты уже были сброшены изначально, что будет записано в лог после update() и ещё одного сброса?\n\n```\nimport { Component, effect, signal } from \"@angular/core\";\n@Component({ standalone: true, template: \"\" })\nexport class DemoComponent {\n  a = signal(1);\n  b = signal(10);\n  constructor() { effect(() => console.log(this.a() + this.b())); }\n  update() { this.b.set(2); }\n}\n```",
    "options": [
      "11, затем 3",
      "11, затем 11",
      "Только 3",
      "Нет вывода, потому что эффекты не могут читать два сигнала."
    ],
    "correctIndex": 0,
    "explanation": "Эффект отслеживает и a, и b. Исходная сумма равна 11, а изменение b на 2 планирует повторный запуск, который записывает 3.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { signal } from \"@angular/core\";\nconst items = signal([\"A\"]);\nitems.update(list => [...list, \"B\"]);\nconsole.log(items().length, items().join(\"\"));\n```",
    "options": [
      "1 A",
      "Ошибка компиляции, потому что сигналы не могут хранить массивы.",
      "2 A,B",
      "2 AB"
    ],
    "correctIndex": 3,
    "explanation": "Метод update получает текущий массив и возвращает новый массив с добавленным B. Затем сигнал содержит два элемента, а join без разделителя даёт AB.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { toSignal } from \"@angular/core/rxjs-interop\";\nimport { Subject } from \"rxjs\";\nconst subject = new Subject<number>();\nconst value = toSignal(subject, { initialValue: 0 });\nconsole.log(value()); subject.next(3); console.log(value());\n```",
    "options": [
      "undefined, затем 3",
      "Ошибка компиляции, потому что toSignal нужен EffectRef.",
      "0, затем 0",
      "0, затем 3"
    ],
    "correctIndex": 3,
    "explanation": "Функция toSignal представляет последнее значение потока в виде сигнала. При initialValue, равном 0, чтение до любого значения возвращает 0, а чтение после next(3) возвращает 3.",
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
    "question": "Что будет записано в лог?\n\n```\nimport { of } from \"rxjs\";\nimport { switchMap } from \"rxjs/operators\";\nof(1, 2).pipe(switchMap(n => of(n * 10))).subscribe(v => console.log(v));\n```",
    "options": [
      "10",
      "1, затем 2",
      "Только 20",
      "10, затем 20"
    ],
    "correctIndex": 3,
    "explanation": "Оператор switchMap проецирует каждое исходное значение в of(n * 10). Каждый внутренний Observable завершается синхронно, поэтому в лог записываются оба спроецированных значения — 10 и 20.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { of } from \"rxjs\";\nimport { concatMap } from \"rxjs/operators\";\nof(1, 2).pipe(concatMap(n => of(n, n + 1))).subscribe(v => console.log(v));\n```",
    "options": [
      "1, 2, 2, 3",
      "1, 2",
      "2, 3",
      "1, 3, 2, 4"
    ],
    "correctIndex": 0,
    "explanation": "Оператор concatMap подписывается на внутренние Observable один за другим. Первый отправляет 1 и 2, затем второй отправляет 2 и 3.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { of } from \"rxjs\";\nimport { shareReplay } from \"rxjs/operators\";\nconst src$ = of(1).pipe(shareReplay(1));\nsrc$.subscribe(v => console.log(\"A\", v));\nsrc$.subscribe(v => console.log(\"B\", v));\n```",
    "options": [
      "Только A 1",
      "A 1, затем B 1, затем A 1",
      "A 1, затем B 1",
      "Ничего, потому что of уже является общим."
    ],
    "correctIndex": 2,
    "explanation": "Первая подписка активирует источник и записывает A 1. Оператор shareReplay буферизует это значение, поэтому вторая подписка получает B 1 без повторного запуска источника.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Что будет записано в лог через пять секунд?\n\n```\nimport { interval } from \"rxjs\";\nconst sub = interval(1000).subscribe(v => console.log(v));\nsub.unsubscribe();\n```",
    "options": [
      "0, 1, 2, 3, 4",
      "Нет вывода",
      "Только 0",
      "Ошибка, потому что interval нельзя отписать."
    ],
    "correctIndex": 1,
    "explanation": "Метод unsubscribe немедленно отключает подписчика. Поскольку до этого момента значений интервала не было, в лог ничего не записывается.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"\");\nconsole.log(c.valid, c.invalid);\n```",
    "options": [
      "true false",
      "true true",
      "undefined undefined",
      "false true"
    ],
    "correctIndex": 3,
    "explanation": "Пустая строка всё ещё является значением, и валидаторы не настроены. Поскольку валидаторы можно было бы добавить, для контрола без валидаторов valid равно false, а invalid — true.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nconsole.log(c.pristine);\nc.markAsDirty();\nconsole.log(c.dirty);\n```",
    "options": [
      "true, затем true",
      "false, затем true",
      "true, затем false",
      "false, затем false"
    ],
    "correctIndex": 0,
    "explanation": "Новый контрол является pristine, потому что пользователь его не менял. Метод markAsDirty устанавливает dirty в true и оставляет pristine равным false.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\");\nc.markAsTouched();\nconsole.log(c.touched, c.untouched);\n```",
    "options": [
      "false true",
      "false false",
      "true false",
      "true true"
    ],
    "correctIndex": 2,
    "explanation": "Метод markAsTouched устанавливает touched в true. Флаг untouched является инверсией, поэтому он становится false.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { FormControl } from \"@angular/forms\";\nconst c = new FormControl(\"A\", { nonNullable: true });\nc.reset(\"B\");\nconsole.log(c.value);\n```",
    "options": [
      "null",
      "A",
      "B",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Метод reset принимает явное состояние формы. Передача B сбрасывает значение контрола nonNullable в B вместо null.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Что будет записано в лог?\n\n```\nimport { FormArray, FormControl } from \"@angular/forms\";\nconst fa = new FormArray([new FormControl(\"A\", { nonNullable: true })]);\nfa.push(new FormControl(\"B\", { nonNullable: true }));\nconsole.log(fa.length, fa.getRawValue().join(\"\"));\n```",
    "options": [
      "1 A",
      "2 AB",
      "1 AB",
      "2 A,B"
    ],
    "correctIndex": 1,
    "explanation": "Метод push добавляет второй контрол в FormArray. Метод getRawValue возвращает оба строковых значения, а join без разделителя даёт AB.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Что будет записано в лог после клика Go?\n\n```\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, template: \"<input #box value='Hi'> <button (click)='log(box.value)'>Go</button>\" })\nexport class DemoComponent { log(value: string) { console.log(value); } }\n```",
    "options": [
      "Hi",
      "undefined",
      "box",
      "Ошибка компиляции, потому что локальные ссылки нельзя передавать методам."
    ],
    "correctIndex": 0,
    "explanation": "Ссылка #box указывает на элемент ввода. Обработчик клика передаёт box.value, который равен Hi из атрибута value.",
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
    "question": "Что отображает абзац?\n\n```\nimport { NgClass } from \"@angular/common\";\nimport { Component } from \"@angular/core\";\n@Component({ standalone: true, imports: [NgClass], template: \"<p [ngClass]='{ active: isActive }'>Hi</p>\" })\nexport class DemoComponent { isActive = true; }\n```",
    "options": [
      "<p>Hi</p>",
      "<p class=\"isActive\">Hi</p>",
      "<p class=\"active\">Hi</p>",
      "Ошибка компиляции, потому что NgClass нужен массив."
    ],
    "correctIndex": 2,
    "explanation": "NgClass принимает объект, чьи истинные ключи становятся именами классов. Поскольку isActive равно true, к абзацу применяется класс active.",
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
    "question": "Что будет записано в лог после detectChanges?\n\n```\nimport { Component, signal } from \"@angular/core\";\nimport { TestBed } from \"@angular/core/testing\";\n@Component({ standalone: true, template: \"<p>{{ count() }}</p>\" })\nexport class DemoComponent { count = signal(1); }\nTestBed.configureTestingModule({ imports: [DemoComponent] });\nconst fixture = TestBed.createComponent(DemoComponent);\nfixture.componentInstance.count.set(2);\nfixture.detectChanges();\nconsole.log(fixture.nativeElement.textContent.trim());\n```",
    "options": [
      "1",
      "Ошибка, потому что standalone-компоненты нельзя импортировать в TestBed.",
      "{{ count() }}",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Fixture создаёт компонент, а тест обновляет сигнал перед проверкой представления. Вызов detectChanges отображает текущее значение 2 в абзаце.",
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
    "question": "В реактивных формах что сообщает Validators.minLength(4) для значения abc?",
    "options": [
      "Валидный контрол, потому что значение не пустое",
      "Ошибка с ключом minlength и requiredLength 4",
      "Ошибка required, потому что значение слишком короткое",
      "Исключение, потому что валидаторы не могут принимать аргументы"
    ],
    "correctIndex": 1,
    "explanation": "MinLengthValidator завершается с ошибкой, когда длина значения меньше настроенного минимума. Angular сообщает об ошибке под ключом minlength, а не minLength, и включает requiredLength и actualLength.",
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
    "question": "Что должен возвращать синхронный валидатор формы Angular, когда контрол валиден?",
    "options": [
      "null",
      "undefined",
      "Пустой объект ValidationErrors",
      "true"
    ],
    "correctIndex": 0,
    "explanation": "Синхронный валидатор возвращает null, когда проверка проходит успешно. Он возвращает объект ValidationErrors, когда проверка завершается ошибкой.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Что делает RouterOutlet в шаблоне Angular?",
    "options": [
      "Создаёт экземпляр HttpClient для маршрута.",
      "Регистрирует глобальный обработчик ошибок для навигации.",
      "Служит заполнителем, куда Angular отображает активированный компонент маршрута.",
      "Преобразует параметры маршрута в контролы формы."
    ],
    "correctIndex": 2,
    "explanation": "RouterOutlet — это директива, которая отмечает место, где маршрутизатор отображает компонент для текущего активированного маршрута. Вложенные аулетсы поддерживают дочерние маршруты.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "components"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Почему для перенаправления с пустым путём обычно используется pathMatch full?",
    "options": [
      "Оно делает перенаправление асинхронным.",
      "Оно отключает защиты маршрутов для перенаправления.",
      "Оно заставляет перенаправление совпадать только тогда, когда весь оставшийся URL пуст.",
      "Оно разрешает перенаправлению совпадать с каждым дочерним сегментом."
    ],
    "correctIndex": 2,
    "explanation": "Без pathMatch full маршрут с пустым путём может совпасть с префиксом более длинного URL. Установка pathMatch full заставляет перенаправление применяться только к пустому URL.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Что происходит, когда защита CanActivateFn возвращает UrlTree?",
    "options": [
      "Текущая навигация отменяется, и Angular переходит к этому URL.",
      "Защита рассматривается как выброшенная ошибка.",
      "Маршрут активируется, а UrlTree отображается в RouterOutlet.",
      "Angular повторяет ту же навигацию, пока защита не вернёт true."
    ],
    "correctIndex": 1,
    "explanation": "Возврат UrlTree отменяет текущую навигацию и запускает новую навигацию к цели дерева. Возврат false просто отменяет навигацию.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Какая защита может помешать маршруту совпасть вообще, позволяя совпасть другому маршруту?",
    "options": [
      "CanDeactivateFn",
      "CanMatchFn",
      "ResolveFn",
      "CanActivateChildFn"
    ],
    "correctIndex": 1,
    "explanation": "CanMatchFn управляет тем, рассматривает ли маршрутизатор маршрут во время сопоставления. Возврат false пропускает этот маршрут, чтобы можно было оценить более поздний маршрут.",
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
    "question": "Какая защита выполняется перед активацией любого дочернего маршрута родительского маршрута?",
    "options": [
      "canActivateChild",
      "canDeactivate",
      "resolve",
      "canLoad"
    ],
    "correctIndex": 0,
    "explanation": "Защита canActivateChild проверяет каждую активацию дочернего элемента под родительским маршрутом. Она полезна для разрешений, которые применяются ко всему разделу маршрутов.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "В чём главное различие между loadComponent и loadChildren в конфигурации маршрутов?",
    "options": [
      "loadComponent работает только с NgModules, а loadChildren — только с standalone-компонентами.",
      "loadComponent запускает защиты, а loadChildren пропускает защиты.",
      "loadComponent используется только для ленивой загрузки CSS-файлов, а loadChildren загружает шаблоны.",
      "loadComponent лениво загружает один standalone-компонент, а loadChildren лениво загружает набор определений маршрутов."
    ],
    "correctIndex": 3,
    "explanation": "loadComponent возвращает промис для класса standalone-компонента. loadChildren возвращает промис для определений маршрутов, которые маршрутизатор добавляет в конфигурацию.",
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
    "question": "Что делает стратегия PreloadAllModules в маршрутизации Angular?",
    "options": [
      "Отключает всю ленивую загрузку.",
      "Скачивает каждый ассет приложения до index.html.",
      "Загружает чанки лениво загружаемых маршрутов в фоновом режиме после исходной навигации.",
      "Преобразует ленивые маршруты в жадные импорты NgModule во время сборки."
    ],
    "correctIndex": 2,
    "explanation": "PreloadAllModules предварительно загружает чанки ленивых маршрутов после завершения исходной навигации. Это может ускорить последующие переходы без блокировки первого отображения.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Какая сигнатура описывает функциональный HTTP-интерцептор в современном Angular?",
    "options": [
      "Функция, принимающая HttpRequest и HttpHandlerFn и возвращающая Observable из HttpEvent.",
      "Функция, принимающая только HttpResponse и возвращающая void.",
      "Класс, который должен реализовывать OnDestroy и предоставлять HttpClient.",
      "Функция, принимающая Injector и HttpHandler и возвращающая Promise."
    ],
    "correctIndex": 0,
    "explanation": "Функциональный HttpInterceptorFn получает исходящий запрос и функцию следующего обработчика. Он возвращает Observable, чтобы он мог преобразовывать запросы, ответы или ошибки.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "При provideHttpClient(withInterceptors([a, b])) каков порядок интерцепторов для успешного запроса?",
    "options": [
      "a выполняется для ответа, а b — для запроса.",
      "Выполняется только b, потому что более поздние интерцепторы заменяют более ранние.",
      "Angular запускает оба в обратном порядке регистрации для запросов и ответов.",
      "a видит исходящий запрос первым, затем b; ответы проходят через b перед a."
    ],
    "correctIndex": 3,
    "explanation": "Зарегистрированные интерцепторы образуют цепочку в переданном порядке. Запрос проходит a, затем b, а ответ возвращается через b, затем a.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Что по умолчанию возвращает HttpClient.get подписчику?",
    "options": [
      "Сырой объект XMLHttpRequest.",
      "Observable, который отправляет разобранное тело ответа.",
      "Promise, который разрешается в полный HttpResponse.",
      "BehaviorSubject, содержащий заголовки запроса."
    ],
    "correctIndex": 1,
    "explanation": "HttpClient.get отправляет GET-запрос и возвращает Observable. По умолчанию Angular предполагает JSON и отправляет разобранное тело ответа.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Как добавить параметр запроса с помощью HttpParams?",
    "options": [
      "Присвоить свойство напрямую как params.page = 2 перед вызовом get.",
      "Передать в HttpClient обычную строку вида params: \"page=2\".",
      "Вызвать params.set и присвоить возвращённое значение HttpParams, потому что HttpParams неизменяем.",
      "Обернуть объект параметров в BehaviorSubject перед вызовом get."
    ],
    "correctIndex": 2,
    "explanation": "Методы HttpParams возвращают новый неизменяемый экземпляр. Присвойте результат set или append перед передачей его запросу.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Что создаёт в современном проекте Angular команда ng generate component card --standalone?",
    "options": [
      "Класс standalone-компонента, шаблон, stylesheet и spec-файл.",
      "NgModule, который объявляет компонент и больше ничего.",
      "Защиту маршрута с именем card.",
      "Только файл лениво загружаемого маршрута."
    ],
    "correctIndex": 0,
    "explanation": "Схема компонента создаёт файлы компонента с метаданными standalone, когда это запрошено. Она также создаёт spec-файл, если его создание не пропущено.",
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
    "question": "Какая команда Angular CLI собирает оптимизированный продакшн-бандл?",
    "options": [
      "ng serve --open",
      "ng test --watch=false",
      "ng lint --fix",
      "ng build --configuration production"
    ],
    "correctIndex": 3,
    "explanation": "Команда ng build компилирует приложение, а продакшн-конфигурация применяет оптимизации, такие как бандлинг и минификация.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Как следует предоставлять standalone-компонент в TestBed?",
    "options": [
      "Перечислить его в declarations.",
      "Добавить его в providers.",
      "Импортировать его в imports.",
      "Вызвать TestBed.overrideComponent без аргументов."
    ],
    "correctIndex": 2,
    "explanation": "Standalone-компоненты импортируются в тестовый модуль, потому что они сами объявляют свои зависимости. Они не объявляются в declarations у TestBed.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "standalone"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Что делает HttpTestingController.expectOne?",
    "options": [
      "Отправляет настоящий запрос в сеть.",
      "Проверяет, что был выполнен ровно один совпадающий запрос, и возвращает TestRequest.",
      "Создаёт новый экземпляр HttpClient.",
      "Только подменяет обнаружение изменений."
    ],
    "correctIndex": 1,
    "explanation": "Метод expectOne проверяет открытые запросы и проваливает тест, если совпадающих запросов не ровно один. Возвращённый TestRequest можно отправить через flush или завершить ошибкой.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "В чём главная польза централизованного хранилища состояния в Angular?",
    "options": [
      "Единый предсказуемый контейнер состояния с явными обновлениями.",
      "Автоматическая изоляция CSS для каждого компонента.",
      "Кэширование HTTP-ответов по умолчанию.",
      "Компиляция шаблонов с опережением."
    ],
    "correctIndex": 0,
    "explanation": "Хранилище централизует состояние приложения и изменяет состояние через явные действия или функции обновления. Это упрощает наблюдение за потоком данных и его тестирование.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает редьюсер NgRx?",
    "options": [
      "Он вызывает HTTP-эндпоинты для каждого действия.",
      "Он хранит шаблоны компонентов.",
      "Он автоматически отправляет действия из шаблонов.",
      "Это чистая функция, которая принимает состояние и действие и возвращает состояние."
    ],
    "correctIndex": 3,
    "explanation": "Редьюсеры NgRx — это чистые функции. Они возвращают новое состояние для действия без побочных эффектов и без мутации предыдущего состояния.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Что предоставляет createSelector в NgRx?",
    "options": [
      "Сервис, выполняющий побочные эффекты.",
      "Псевдоним редьюсера, который мутирует состояние.",
      "Мемоизированную функцию, которая выводит данные из состояния хранилища.",
      "Хук жизненного цикла компонента."
    ],
    "correctIndex": 2,
    "explanation": "Селекторы выводят данные представления из состояния хранилища и запоминают последний результат. Проекция повторно выполняется только тогда, когда её входные селекторы дают изменённые значения.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Какая конструкция анимаций Angular объявляет именованные состояния и переходы для элемента шаблона?",
    "options": [
      "style",
      "trigger",
      "bootstrapApplication",
      "NgForm"
    ],
    "correctIndex": 1,
    "explanation": "Trigger группирует состояния и переходы под именем, которое можно привязать в шаблоне. Функции style и transition определяют, что изменяется внутри этого trigger.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Какие элементы затрагивает переход от void к *?",
    "options": [
      "Элементы, входящие в представление.",
      "Элементы, покидающие представление.",
      "Элементы, чьи входы не изменились.",
      "Только компоненты маршрутов."
    ],
    "correctIndex": 0,
    "explanation": "Состояние void представляет элемент, который не является частью представления. Переход от void к универсальному шаблону выполняется, когда элемент входит.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Что такое клиентская гидрация в серверно-рендерируемом приложении Angular?",
    "options": [
      "Она отключает JavaScript на клиенте.",
      "Она перекомпилирует серверный бандл в браузере.",
      "Она удаляет весь серверно-отрендеренный текст перед отображением.",
      "Она повторно использует DOM, отрендеренный сервером, и подключает клиентское поведение."
    ],
    "correctIndex": 3,
    "explanation": "Гидрация делает существующий серверный DOM интерактивным вместо его уничтожения и пересоздания. Это сохраняет отрендеренное содержимое и избегает видимого мерцания.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Какой провайдер включает клиентскую гидрацию в браузерном приложении Angular с использованием SSR?",
    "options": [
      "provideRouter([])",
      "provideHttpClient()",
      "provideClientHydration()",
      "provideZoneChangeDetection({ eventCoalescing: true })"
    ],
    "correctIndex": 2,
    "explanation": "provideClientHydration настраивает браузерное приложение на гидрацию разметки, созданной сервером. Он добавляется вместе с другими провайдерами приложения.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Почему выражение track обязательно в блоке управления потоком @for?",
    "options": [
      "Чтобы сортировать элементы по алфавиту.",
      "Чтобы дать Angular стабильную идентичность для каждой строки.",
      "Чтобы отключить обнаружение изменений для списка.",
      "Чтобы сделать список доступным только для чтения."
    ],
    "correctIndex": 1,
    "explanation": "Angular использует выражение track, чтобы связывать элементы с узлами DOM при обновлениях. Стабильный ключ позволяет Angular эффективно повторно использовать строки.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Когда @defer (on viewport) начинает загружать свой блок?",
    "options": [
      "Когда заполнитель входит в область просмотра.",
      "Только после события клика.",
      "Немедленно во время bootstrap.",
      "Только когда браузер офлайн."
    ],
    "correctIndex": 0,
    "explanation": "Триггер viewport использует наблюдение за пересечением, чтобы загрузить отложенный блок, когда его заполнитель становится видимым. Заполнитель может резервировать место перед загрузкой.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "lazy-loading"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Какое представление Angular DevTools показывает дерево компонентов вместе с входами и состоянием?",
    "options": [
      "Меню ограничения сети.",
      "Отчёт о покрытии.",
      "Вывод терминала.",
      "Инспектор компонентов."
    ],
    "correctIndex": 3,
    "explanation": "Инспектор компонентов отображает иерархию компонентов Angular и позволяет проверять данные компонентов. Профайлер отделён и фокусируется на времени обнаружения изменений.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "В Angular 19 и более поздних версиях что происходит, когда standalone опущен в декораторе компонента?",
    "options": [
      "По умолчанию ложь, и компонент должен объявляться в NgModule.",
      "Он автоматически становится компонентом маршрута.",
      "По умолчанию истина.",
      "Компонент не может иметь шаблон."
    ],
    "correctIndex": 2,
    "explanation": "Angular 19 изменил значение по умолчанию на standalone true. Явная установка standalone в false явно подключает компонент к объявлению в NgModule.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "components"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Что делает signal.update?",
    "options": [
      "Заменяет сигнал вычисляемым сигналом.",
      "Вычисляет новое значение из текущего значения и сохраняет его.",
      "Подписывается на сигнал.",
      "Сбрасывает сигнал в undefined."
    ],
    "correctIndex": 1,
    "explanation": "Метод update вызывает функцию проекции с текущим значением сигнала и записывает возвращённое значение. Метод set используется, когда новое значение не зависит от старого.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Если вычисляемый сигнал пересчитывается и возвращает то же значение, что происходит с его потребителями?",
    "options": [
      "Angular пропускает их уведомление, потому что значение не изменилось.",
      "Angular всегда выбрасывает ошибку при равных значениях.",
      "Зависимость удаляется навсегда.",
      "Вычисляемый сигнал становится записываемым."
    ],
    "correctIndex": 0,
    "explanation": "Вычисляемые сигналы сравнивают значения после пересчёта. Когда значение равно, Angular может избежать распространения изменения на потребителей.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Как можно прочитать значение внутри эффекта, не делая эффект зависящим от него?",
    "options": [
      "Каждый эффект отслеживает каждый сигнал в приложении.",
      "markForCheck отключает отслеживание.",
      "computed отключает всё отслеживание.",
      "Обернуть чтение в untracked."
    ],
    "correctIndex": 3,
    "explanation": "Вспомогательная функция untracked выполняет чтение без добавления его к текущему реактивному потребителю. Отслеживаются только сигналы, прочитанные обычным образом в эффекте.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Какой оператор RxJS отменяет предыдущий внутренний Observable при поступлении нового исходного значения?",
    "options": [
      "concatMap",
      "mergeMap",
      "switchMap",
      "exhaustMap"
    ],
    "correctIndex": 2,
    "explanation": "Оператор switchMap отписывается от предыдущего внутреннего Observable перед подпиской на новый. Это полезно для подсказок при вводе и других вытесненных запросов.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "В чём отличие BehaviorSubject от обычного Subject при подписке?",
    "options": [
      "Он отправляет значения только при завершении.",
      "Он хранит последнее значение и сразу отправляет его новым подписчикам.",
      "У него никогда нет текущего значения.",
      "Он идентичен обычному Observable."
    ],
    "correctIndex": 1,
    "explanation": "BehaviorSubject требует начальное значение и хранит текущее значение. Новые подписчики сразу получают это сохранённое значение.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Какой подход к формам Angular определяет структуру контролов преимущественно в TypeScript?",
    "options": [
      "Реактивные формы",
      "Формы на основе шаблонов с ngModel",
      "NgClass",
      "RouterOutlet"
    ],
    "correctIndex": 0,
    "explanation": "Реактивные формы строят модель FormGroup и FormControl в TypeScript и привязывают её к шаблону. Формы на основе шаблонов выводят модель из директив в шаблоне.",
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
    "question": "Почему поле ввода с ngModel внутри формы должно иметь атрибут name?",
    "options": [
      "Чтобы задать значение ввода по умолчанию.",
      "Чтобы сделать ввод доступным только для чтения.",
      "Чтобы автоматически зарегистрировать валидатор.",
      "Чтобы зарегистрировать контрол в родительской форме."
    ],
    "correctIndex": 3,
    "explanation": "NgForm использует атрибут name для регистрации каждого контрола ngModel. Без него Angular сообщает об ошибке для контролов внутри формы.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Когда transform чистого пайпа выполняется снова?",
    "options": [
      "Только при запуске приложения.",
      "При каждом нажатии клавиши в любом месте приложения.",
      "Когда изменяется ссылка чистого входа или примитивное значение.",
      "Никогда после первого отображения."
    ],
    "correctIndex": 2,
    "explanation": "Чистые пайпы пересчитываются, когда Angular обнаруживает изменённый вход в соответствии с чистым равенством. Для массивов и объектов требуется замена ссылки.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Что делает псевдоним на входе директивы?",
    "options": [
      "Переименовывает класс компонента.",
      "Представляет вход под другим именем шаблона.",
      "Превращает вход в выход.",
      "Отмечает вход как обязательный."
    ],
    "correctIndex": 1,
    "explanation": "Псевдоним входа изменяет публичное имя привязки, используемое в шаблонах, а свойство класса сохраняет своё имя TypeScript.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "inputs-outputs"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Какие метаданные хоста переключают CSS-класс из свойства компонента?",
    "options": [
      "host: { \"[class.active]\": \"isActive\" }",
      "providers: [isActive]",
      "exports: [\"active\"]",
      "template: \"<span active></span>\""
    ],
    "correctIndex": 0,
    "explanation": "Привязки классов в метаданных хоста сопоставляют CSS-класс хоста с выражением. Angular добавляет класс, когда выражение истинно.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "components"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Какой API предпочтителен для очистки, привязанной к контексту внедрения?",
    "options": [
      "ngOnChanges",
      "DoCheck",
      "ChangeDetectorRef.detach",
      "DestroyRef.onDestroy"
    ],
    "correctIndex": 3,
    "explanation": "DestroyRef.onDestroy регистрирует колбэк, который выполняется при уничтожении инжектора. Он работает в сервисах и других контекстах внедрения, а не только в компонентах.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "dependency-injection"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Какие значения providedIn, кроме 'root', принимает @Injectable и к чему каждое относится?",
    "options": [
      "'platform' недопустимо; существует только 'root'",
      "'platform' ограничивает сервис платформенным инжектором, а 'any' — одним экземпляром на приложение",
      "'any' создаёт новый экземпляр при каждом внедрении",
      "'platform' ограничивает сервис каждым лениво загружаемым модулем"
    ],
    "correctIndex": 1,
    "explanation": "Помимо 'root' (окружающий инжектор приложения) Angular поддерживает 'platform' для платформенного инжектора, общего для приложений на странице, и 'any', создающий один экземпляр на каждое приложение, что полезно для платформенных сервисов, которые нельзя дублировать. Сервисы 'root' также можно удалить из дерева, если их не используют.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Что делает массив exports у NgModule?",
    "options": [
      "Создаёт провайдеры для экспортированных компонентов.",
      "Делает выбранные объявления и модули доступными импортирующим модулям.",
      "Скрывает объявления от всех остальных модулей.",
      "Лениво загружает модуль."
    ],
    "correctIndex": 1,
    "explanation": "Только объявления, перечисленные в exports, видны модулям, импортирующим этот NgModule. Экспортированные модули также реэкспортируются.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Какое сравнение использует @switch для выбора блока @case?",
    "options": [
      "Строгое равенство",
      "Нестрогое равенство",
      "Глубокое равенство объектов",
      "Сопоставление регулярным выражением"
    ],
    "correctIndex": 0,
    "explanation": "Встроенный поток управления @switch сопоставляет кейсы со строгим равенством. Отображается первый совпадающий кейс.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Что содержит $event в привязке события Angular?",
    "options": [
      "Всегда экземпляр компонента.",
      "Строку с исходным кодом шаблона.",
      "Всегда undefined.",
      "Событие DOM или полезную нагрузку отправленного выхода."
    ],
    "correctIndex": 3,
    "explanation": "Для нативных событий DOM $event — это объект события браузера. Для выходов компонентов это значение, отправленное EventEmitter.",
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
    "question": "Для компонента OnPush что наиболее прямо планирует проверку?",
    "options": [
      "Только события изменения размера окна.",
      "Только прямые мутации DOM.",
      "Изменённые ссылки входов, события компонента, отправки async-пайпа или явная отметка.",
      "Каждый микрозадачный проход в приложении."
    ],
    "correctIndex": 2,
    "explanation": "OnPush пропускает проверки, когда входы и отслеживаемое асинхронное состояние не изменились. События, новые ссылки входов, чтения сигналов и markForCheck всё ещё могут планировать проверку.",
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
    "question": "Что возвращает сигнальный запрос viewChild без required до разрешения запроса?",
    "options": [
      "Он всегда синхронно возвращает элемент.",
      "Он возвращает undefined до разрешения запроса.",
      "Он возвращает Observable из QueryList.",
      "Он возвращает FormGroup."
    ],
    "correctIndex": 1,
    "explanation": "Сигнальный запрос представления возвращает undefined до доступности представления, если не используется опция required. После разрешения вызов сигнала возвращает результат.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Какая встроенная директива добавляет или удаляет CSS-классы из выражения?",
    "options": [
      "NgClass",
      "NgIf",
      "NgSwitch",
      "AsyncPipe"
    ],
    "correctIndex": 0,
    "explanation": "NgClass привязывает имена классов из строк, массивов или объектов. Angular применяет классы, чьи значения выражений истинны.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "directives"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "В микропривязке *ngFor что предоставляет index as i?",
    "options": [
      "Псевдоним самого массива.",
      "Псевдоним функции trackBy.",
      "Псевдоним родительского элемента.",
      "Псевдоним индекса элемента с нуля."
    ],
    "correctIndex": 3,
    "explanation": "Локальная переменная index может получить псевдоним для использования в шаблоне. Её значение — позиция текущего элемента с нуля.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Что делает AsyncPipe с Observable в шаблоне?",
    "options": [
      "Преобразует Observable в Promise.",
      "Предотвращает всё обнаружение изменений.",
      "Автоматически подписывается и отписывается при уничтожении представления.",
      "Работает только с сигналами."
    ],
    "correctIndex": 2,
    "explanation": "AsyncPipe подписывается при создании представления и очищает подписку при уничтожении. Он также отмечает компонент для проверки при поступлении нового значения.",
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
    "question": "Что делает eventCoalescing в provideZoneChangeDetection?",
    "options": [
      "Отключает патчи Zone.js.",
      "Объединяет несколько событий в один запуск обнаружения изменений.",
      "Запускает обнаружение изменений дважды на событие.",
      "Преобразует события в сигналы."
    ],
    "correctIndex": 1,
    "explanation": "Объединение событий группирует несколько событий, происходящих близко друг к другу, чтобы Angular выполнил один проход обнаружения изменений. Это может уменьшить избыточную работу.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Что обеспечивает @Input({ required: true })?",
    "options": [
      "Angular сообщает об ошибке времени компиляции, если привязка входа отсутствует.",
      "Устанавливает вход в undefined во время выполнения.",
      "Делает вход приватным.",
      "Автоматически создаёт двустороннюю привязку."
    ],
    "correctIndex": 0,
    "explanation": "Обязательный вход должен предоставляться каждым шаблоном, использующим компонент или директиву. Angular сообщает об отсутствующей привязке во время компиляции шаблона.",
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
    "question": "При такой настройке реактивной формы:\n\n```\nconst control = new FormControl(\"\", [Validators.required, Validators.minLength(3)]);\ncontrol.setValue(\"ab\");\n```\n\nЧему равны control.status и control.errors?.[\"minlength\"]?.requiredLength?",
    "options": [
      "VALID и 3",
      "INVALID и 3",
      "INVALID и 2",
      "PENDING и undefined"
    ],
    "correctIndex": 1,
    "explanation": "Значение не пустое, поэтому required проходит успешно. MinLengthValidator завершается с ошибкой и сообщает requiredLength 3 при actualLength 2.",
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
    "question": "При таком валидаторе и контроле:\n\n```\nfunction noSpaces(control: AbstractControl) {\n  return String(control.value).includes(\" \") ? { spaces: true } : null;\n}\nconst c = new FormControl(\"two words\", [noSpaces]);\n```\n\nЧто содержит c.errors?",
    "options": [
      "{ spaces: true }",
      "null",
      "{ required: true }",
      "Исключение, потому что валидаторы должны возвращать ValidationErrors"
    ],
    "correctIndex": 0,
    "explanation": "Значение содержит пробел, поэтому валидатор возвращает пользовательский объект ошибки. Angular сохраняет этот объект в свойстве errors контрола.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "При такой конфигурации маршрутов и навигации:\n\n```\nconst routes: Routes = [\n  { path: \"\", pathMatch: \"full\", component: HomeComponent },\n  { path: \"docs\", component: DocsComponent }\n];\nrouter.navigateByUrl(\"/docs\");\n```\n\nКакой компонент активирует RouterOutlet?",
    "options": [
      "HomeComponent, потому что пустой путь перечислен первым",
      "Ни один, потому что пустой путь блокирует все последующие маршруты",
      "Оба компонента по очереди",
      "DocsComponent, потому что путь docs совпадает"
    ],
    "correctIndex": 3,
    "explanation": "У пустого маршрута задан pathMatch full, поэтому он совпадает только с пустым URL. Маршрут docs совпадает с /docs и активирует DocsComponent.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "components"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "При такой конфигурации:\n\n```\nconst routes: Routes = [\n  { path: \"old\", redirectTo: \"new\", pathMatch: \"full\" },\n  { path: \"new\", component: NewComponent }\n];\nrouter.navigateByUrl(\"/old\");\n```\n\nКакой URL и компонент получаются в результате?",
    "options": [
      "Остаётся /new, и активируется NewComponent",
      "Остаётся /old, и активируется NewComponent",
      "Навигация завершается ошибкой, потому что redirectTo не может быть относительным",
      "Остаётся /old, и ни один компонент не активируется"
    ],
    "correctIndex": 0,
    "explanation": "Относительный redirectTo разрешается относительно конфигурации маршрутов. Навигация к /old перенаправляет на /new и активирует NewComponent.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "При такой защите и маршруте:\n\n```\nconst authGuard: CanActivateFn = () => inject(Router).parseUrl(\"/login\");\nconst routes: Routes = [{ path: \"admin\", component: AdminComponent, canActivate: [authGuard] }];\nrouter.navigateByUrl(\"/admin\");\n```\n\nЧто происходит?",
    "options": [
      "Активируется AdminComponent, и URL остаётся /admin",
      "Защита выбрасывает ошибку, потому что UrlTree не разрешён",
      "Навигация отменяется, и URL становится /login",
      "Активируется AdminComponent, затем URL становится /login"
    ],
    "correctIndex": 2,
    "explanation": "Возврат UrlTree из CanActivateFn отменяет текущую навигацию и переходит к этому URL. Компонент admin не активируется.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "При такой конфигурации:\n\n```\nconst canLoadAdmin: CanMatchFn = () => false;\nconst routes: Routes = [\n  { path: \"admin\", component: AdminComponent, canMatch: [canLoadAdmin] },\n  { path: \"admin\", component: BackupComponent }\n];\nrouter.navigateByUrl(\"/admin\");\n```\n\nКакой компонент активируется?",
    "options": [
      "BackupComponent",
      "AdminComponent",
      "Ни один маршрут не совпадает, и навигация завершается ошибкой",
      "Первый маршрут активируется после повтора защиты"
    ],
    "correctIndex": 0,
    "explanation": "CanMatchFn, возвращающая false, исключает этот маршрут из рассмотрения. Маршрутизатор продолжает сопоставление и выбирает более поздний маршрут admin.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "При таком маршруте:\n\n```\nconst routes: Routes = [\n  { path: \"settings\", loadComponent: () => import(\"./settings/settings.component\").then(m => m.SettingsComponent) }\n];\n```\n\nКогда запрашивается чанк SettingsComponent?",
    "options": [
      "Во время bootstrap приложения",
      "На каждый HTTP-ответ",
      "Только после уничтожения SettingsComponent",
      "Когда навигация впервые совпадает с маршрутом settings"
    ],
    "correctIndex": 3,
    "explanation": "Динамический импорт выполняется, когда маршрутизатору нужно создать ленивый маршрут. Последующие переходы к тому же маршруту повторно используют загруженный компонент.",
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
    "question": "При таком маршруте:\n\n```\nconst routes: Routes = [\n  { path: \"admin\", loadChildren: () => import(\"./admin/admin.routes\").then(m => m.ADMIN_ROUTES) }\n];\n```\n\nЧто должен содержать ADMIN_ROUTES?",
    "options": [
      "Один класс standalone-компонента",
      "Массив объектов Route для функции admin",
      "Экземпляр FormGroup",
      "Скомпилированную ComponentFactory"
    ],
    "correctIndex": 1,
    "explanation": "loadChildren разрешается в определения дочерних маршрутов. Маршрутизатор добавляет эти маршруты под путь admin.",
    "docUrl": "https://angular.dev/guide/lazy-loading",
    "topics": [
      "lazy-loading",
      "routing"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "При таком интерцепторе и настройке:\n\n```\nconst logInterceptor: HttpInterceptorFn = (req, next) => {\n  console.log(\"before\");\n  return next(req).pipe(tap(() => console.log(\"after\")));\n};\nbootstrapApplication(AppComponent, { providers: [provideHttpClient(withInterceptors([logInterceptor]))] });\n```\n\nКаков порядок записей лога для успешного GET?",
    "options": [
      "after, затем before",
      "Только after",
      "before, затем after",
      "Нет записей, потому что функциональным интерцепторам нужен NgModule"
    ],
    "correctIndex": 2,
    "explanation": "Функция выполняется перед вызовом next, поэтому before записывается первым. Колбэк tap записывает after, когда отправляется Observable ответа.",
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
    "question": "При таком интерцепторе:\n\n```\nconst authInterceptor: HttpInterceptorFn = (req, next) => {\n  const copy = req.clone({ setHeaders: { Authorization: \"Bearer token\" } });\n  return next(copy);\n};\n```\n\nЧто получает сервер?",
    "options": [
      "Исходный URL с заголовком Authorization",
      "Новый URL, содержащий токен",
      "Тело запроса, заменённое заголовком",
      "Никакого запроса, потому что clone неизменяем"
    ],
    "correctIndex": 0,
    "explanation": "HttpRequest неизменяем, и clone создаёт изменённый запрос. Клонированный запрос передаётся дальше с заголовком Authorization, а исходный остаётся неизменным.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "При таком коде:\n\n```\nhttp.get<{ name: string }>(\"/api/user\").subscribe(user => console.log(user.name));\n```\n\nЧто HttpClient предполагает и отправляет по умолчанию?",
    "options": [
      "Отправляет сырой XMLHttpRequest, и JSON никогда не разбирается.",
      "Отправляет HttpResponse только когда observe опущен.",
      "Возвращает Promise, разрешающийся в текст.",
      "Отправляет GET, по умолчанию ожидает JSON и отправляет разобранное тело ответа."
    ],
    "correctIndex": 3,
    "explanation": "Значение responseType по умолчанию — json, а observe по умолчанию — body. Поэтому подписчик получает разобранное тело с типом аргумента обобщения.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "При таком коде:\n\n```\nlet params = new HttpParams().set(\"page\", \"1\");\nparams = params.set(\"page\", \"2\");\nhttp.get(\"/api/items\", { params }).subscribe();\n```\n\nКакая строка запроса отправляется?",
    "options": [
      "?page=1&page=2",
      "?page=2",
      "?page=1",
      "Строки запроса нет, потому что params должен быть строкой"
    ],
    "correctIndex": 1,
    "explanation": "HttpParams неизменяем, и set заменяет существующее значение для того же ключа. Запрос использует переназначенные params со значением page, равным 2.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Сгенерированный CLI файл main.ts содержит:\n\n```\nimport { bootstrapApplication } from \"@angular/platform-browser\";\n\nbootstrapApplication(AppComponent)\n  .catch(err => console.error(err));\n```\n\nЧто делает этот код?",
    "options": [
      "Объявляет AppComponent в AppModule",
      "Компилирует шаблоны во время выполнения в режиме JIT",
      "Запускает корневой standalone-компонент и записывает ошибки запуска",
      "Запускает сервер разработки Angular CLI"
    ],
    "correctIndex": 2,
    "explanation": "bootstrapApplication создаёт корневой инжектор приложения и отображает корневой standalone-компонент. Обработчик catch сообщает об ошибках запуска.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "standalone"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "При такой настройке TestBed для standalone-компонента:\n\n```\nawait TestBed.configureTestingModule({\n  imports: [CounterComponent]\n}).compileComponents();\nconst fixture = TestBed.createComponent(CounterComponent);\n```\n\nПочему CounterComponent находится в imports?",
    "options": [
      "Потому что standalone-компоненты объявляют зависимости через imports",
      "Потому что каждый тестируемый компонент должен объявляться в TestBed",
      "Потому что imports заменяет createComponent",
      "Потому что spec-файлы не могут объявлять компоненты"
    ],
    "correctIndex": 0,
    "explanation": "Standalone-компонент не объявляется в NgModule или в declarations у TestBed. Его импорт даёт TestBed компонент и его метаданные зависимостей.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "standalone"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "При таком коде теста:\n\n```\nservice.load().subscribe(value => results.push(value));\nconst req = httpMock.expectOne(\"/api/items\");\nreq.flush([1, 2]);\n```\n\nЧто находится в results после flush?",
    "options": [
      "[] потому что subscribe выполняется только после flush",
      "HttpErrorResponse",
      "Два отдельных массива",
      "[1, 2]"
    ],
    "correctIndex": 3,
    "explanation": "Подписка активна до вызова flush. Отправка TestRequest через flush передаёт подписчику указанное тело.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "При такой вспомогательной функции состояния:\n\n```\nconst count = signal(0);\nconst doubled = computed(() => count() * 2);\ncount.set(3);\nЧто возвращает doubled()?\n```",
    "options": [
      "0",
      "6",
      "3",
      "undefined до запуска эффекта"
    ],
    "correctIndex": 1,
    "explanation": "Установка count в 3 отмечает вычисляемый сигнал как грязный. Чтение doubled пересчитывает его как 3, умноженное на 2.",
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
    "question": "При таком коде состояния компонента:\n\n```\nconst todos = signal([{ id: 1, done: false }]);\ntodos.update(items => items.map(item => item.id === 1 ? { ...item, done: true } : item));\nЧему равно todos()[0].done?\n```",
    "options": [
      "false, потому что сигналы неизменяемы",
      "undefined",
      "true",
      "Ссылка на массив не изменилась, но объект был мутирован"
    ],
    "correctIndex": 2,
    "explanation": "Функция update создаёт новый массив и новый объект для совпадающего элемента. Поэтому сохранённое значение сигнала содержит done, равный true.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "state-management",
      "signals"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "При таком редьюсере NgRx:\n\n```\nconst initial = { count: 0 };\nconst reducer = createReducer(\n  initial,\n  on(increment, state => ({ count: state.count + 1 }))\n);\nЧто возвращает reducer({ count: 5 }, increment())?\n```",
    "options": [
      "{ count: 6 }",
      "{ count: 5 }",
      "{ count: 1 }",
      "Тот же объект состояния, мутированный до count 6"
    ],
    "correctIndex": 0,
    "explanation": "Обработчик on для increment получает переданное состояние и возвращает новый объект с count 6. Редьюсеры не должны мутировать предыдущее состояние.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "При таком селекторе:\n\n```\nexport const selectTotal = createSelector(\n  selectItems,\n  items => items.reduce((sum, item) => sum + item.price, 0)\n);\n```\n\nКогда проекция повторно выполняется?",
    "options": [
      "В каждом цикле обнаружения изменений Angular",
      "Только при создании хранилища",
      "Никогда после первого чтения",
      "Когда selectItems отправляет значение, отличающееся от предыдущего"
    ],
    "correctIndex": 3,
    "explanation": "createSelector мемоизирует результаты входов и конечную проекцию. Проекция выполняется снова, когда изменяется результат входного селектора.",
    "docUrl": "https://ngrx.io/",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "При такой анимации и привязке:\n\n```\nconst fade = trigger(\"fade\", [\n  transition(\":enter\", [style({ opacity: 0 }), animate(300, style({ opacity: 1 }))])\n]);\n@Component({ animations: [fade], template: \"<div [@fade]></div>\" })\nclass CardComponent {}\n```\n\nКогда выполняется анимация?",
    "options": [
      "Когда создаётся класс компонента",
      "Когда div входит в представление",
      "При каждом движении мыши над div",
      "Только когда компонент уничтожается"
    ],
    "correctIndex": 1,
    "explanation": "Псевдоним :enter сопоставляет переходы от void к универсальному шаблону. Angular анимирует div от opacity 0 к opacity 1, когда он входит в представление.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "components"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "При такой привязке шаблона:\n\n```\n<div [@slide]=\"state\"></div>\n<button (click)=\"state = state === 1 ? 2 : 1\">Toggle</button>\n```\n\nЧто требуется для работы этой привязки?",
    "options": [
      "Только BrowserAnimationsModule, импортированный где угодно",
      "CSS-класс с именем slide",
      "Trigger с именем slide, объявленный в метаданных animations компонента",
      "FormControl с именем state"
    ],
    "correctIndex": 2,
    "explanation": "Имя привязки слева от [@slide] должно совпадать с именем триггера анимации. Angular ищет этот триггер в метаданных animations компонента.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "При коде компонента:\n\n```\n@Component({\n  template: \"@if (browser) { <span>client</span> } @else { <span>server</span> }\"\n})\nexport class DemoComponent {\n  readonly browser = isPlatformBrowser(inject(PLATFORM_ID));\n}\n```\n\nЧто отображает сервер?",
    "options": [
      "server",
      "client",
      "Оба span",
      "Ничего до гидратации"
    ],
    "correctIndex": 0,
    "explanation": "isPlatformBrowser возвращает false, когда компонент выполняется на сервере. Ветка @else отображает span с текстом server.",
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
    "question": "При таком колбэке в компоненте:\n\n```\nconstructor() {\n  afterNextRender(() => console.log(\"rendered\"));\n}\n```\n\nЧто происходит при серверном рендеринге?",
    "options": [
      "Колбэк выполняется один раз только на сервере",
      "Колбэк выполняется дважды на сервере",
      "Angular выбрасывает ошибку, потому что afterNextRender работает только в браузере",
      "Колбэк не выполняется на сервере"
    ],
    "correctIndex": 3,
    "explanation": "Колбэки afterNextRender работают только в браузере. Angular пропускает их на сервере и выполняет после следующего рендеринга в браузере.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "При шаблоне компонента:\n\n```\n@Component({\n  template: \"@for (name of names; track name) { <p>{{ name }}</p> }\"\n})\nclass NamesComponent { names = [\"Ada\", \"Lin\"]; }\n```\n\nЧто отображается?",
    "options": [
      "Один пустой элемент p",
      "<p>Ada</p><p>Lin</p>",
      "Ошибка компиляции, потому что @for нужен ngFor",
      "<p>Ada, Lin</p>"
    ],
    "correctIndex": 1,
    "explanation": "Блок @for повторяет своё содержимое один раз для каждого элемента. Интерполяция отображает каждое имя внутри его собственного абзаца.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "При таком шаблоне:\n\n```\n@if (score >= 90) {\n  <span>A</span>\n} @else if (score >= 80) {\n  <span>B</span>\n} @else {\n  <span>C</span>\n}\n```\n\nЧто отображается, когда score равен 85?",
    "options": [
      "A",
      "C",
      "B",
      "Ничего"
    ],
    "correctIndex": 2,
    "explanation": "Первое условие ложно, потому что 85 меньше 90. Условие else if истинно, поэтому отображается span с B.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "При таком компоненте:\n\n```\n@Component({\n  selector: \"app-demo\",\n  template: \"{{ count() }}\"\n})\nexport class DemoComponent { readonly count = signal(2); }\n```\n\nКакое представление Angular DevTools может проверить вход компонента, значение сигнала и исходный код?",
    "options": [
      "Инспектор компонентов на панели Elements",
      "Панель Network",
      "Панель точек останова Sources",
      "Панель Lighthouse"
    ],
    "correctIndex": 0,
    "explanation": "Angular DevTools добавляет инспектор компонентов, который показывает выбранный компонент и его данные. Профайлер вместо этого используется для времени обнаружения изменений.",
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
    "question": "В консоли браузера при установленном Angular DevTools:\n\n```\nconst el = document.querySelector(\"app-demo\");\nconst instance = ng.getComponent(el);\n```\n\nЧто представляет instance?",
    "options": [
      "Только HTML-элемент",
      "Скомпилированный stylesheet CSS",
      "Фабрику NgModule",
      "Экземпляр компонента, связанный с элементом"
    ],
    "correctIndex": 3,
    "explanation": "ng.getComponent возвращает экземпляр компонента Angular, прикреплённый к хост-элементу. Это API отладки, а не код приложения.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "При таком вызове bootstrap:\n\n```\nbootstrapApplication(AppComponent, {\n  providers: [provideRouter(routes)]\n});\n```\n\nЧто требуется от AppComponent по умолчанию в Angular 19 и более поздних версиях?",
    "options": [
      "Он должен объявляться в AppModule",
      "Он должен быть standalone",
      "Он должен использовать только провайдеры NgModule",
      "Он должен наследоваться от RouterOutlet"
    ],
    "correctIndex": 1,
    "explanation": "bootstrapApplication запускает standalone-компонент. В Angular 19 и более поздних версиях standalone является значением по умолчанию для компонентов.",
    "docUrl": "https://angular.dev/guide/standalone",
    "topics": [
      "standalone",
      "routing"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "При таком коде:\n\n```\nconst count = signal(1);\ncount.update(value => value + 2);\nconsole.log(count());\n```\n\nЧто будет записано в лог?",
    "options": [
      "1",
      "2",
      "3",
      "Функцию сигнала вместо числа"
    ],
    "correctIndex": 2,
    "explanation": "Вызов сигнала читает его текущее значение. Метод update прибавляет 2 к 1, поэтому чтение возвращает 3.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "При таком коде:\n\n```\nconst price = signal(10);\nconst total = computed(() => price() * 2);\nprice.set(12);\nconsole.log(total());\n```\n\nЧто будет записано в лог?",
    "options": [
      "24",
      "20",
      "12",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "price устанавливается в 12 перед чтением total. Вычисляемый сигнал пересчитывается при чтении и возвращает 24.",
    "docUrl": "https://angular.dev/guide/signals/computed",
    "topics": [
      "computed-signals",
      "signals"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "При таком эффекте:\n\n```\nconst user = signal(\"Ada\");\nconst debug = signal(true);\neffect(() => {\n  console.log(user(), untracked(() => debug()));\n});\n```\n\nИзменения какого сигнала снова планируют эффект?",
    "options": [
      "Только debug",
      "И user, и debug",
      "Ни одного сигнала",
      "Только user"
    ],
    "correctIndex": 3,
    "explanation": "Сигнал user читается обычным образом и становится зависимостью. Сигнал debug читается внутри untracked, поэтому он не отслеживается.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "При таком потоке:\n\n```\nof(1, 2)\n  .pipe(switchMap(value => of(value * 10)))\n  .subscribe(console.log);\n```\n\nЧто будет записано в лог?",
    "options": [
      "Только 10",
      "10, затем 20",
      "Только 20",
      "[10, 20] как один массив"
    ],
    "correctIndex": 1,
    "explanation": "Оператор switchMap подписывается на внутренний Observable для каждого исходного значения. Оба синхронных внутренних Observable завершаются, поэтому отправляются 10 и 20.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "При таком коде:\n\n```\nconst subject = new BehaviorSubject(1);\nsubject.next(2);\nsubject.subscribe(value => console.log(value));\n```\n\nЧто записывается в лог в момент подписки?",
    "options": [
      "Ничего",
      "1",
      "2",
      "1, затем 2"
    ],
    "correctIndex": 2,
    "explanation": "BehaviorSubject хранит самое последнее отправленное значение. Последнее значение равно 2, поэтому новый подписчик сразу получает 2.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "При такой модели формы:\n\n```\nconst form = new FormGroup({\n  name: new FormControl(\"Ada\")\n});\nconsole.log(form.get(\"name\")?.value);\n```\n\nЧто будет записано в лог?",
    "options": [
      "Ada",
      "undefined",
      "null",
      "FormControl"
    ],
    "correctIndex": 0,
    "explanation": "form.get возвращает именованный FormControl, а value читает его текущее значение. Контрол был создан со значением Ada.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "При таком шаблоне внутри формы:\n\n```\n<input name=\"email\" [(ngModel)]=\"email\" required>\n```\n\nЧто происходит, когда name удаляется?",
    "options": [
      "Привязка всё ещё работает, потому что ngModel является standalone",
      "Angular автоматически создаёт FormGroup",
      "Ввод становится реактивным контролом",
      "Angular выбрасывает ошибку, потому что ngModel внутри формы нужен name"
    ],
    "correctIndex": 3,
    "explanation": "NgForm регистрирует контролы ngModel по имени. Удаление имени внутри родительской формы вызывает ошибку шаблона.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "При таком использовании чистого пайпа:\n\n```\n@Pipe({ name: \"first\" })\nclass FirstPipe implements PipeTransform {\n  transform(values: string[]) { return values[0]; }\n}\nШаблон: \"{{ items | first }}\"\nПосле items.push(\"new\") что происходит?\n```",
    "options": [
      "Текст обновляется немедленно, потому что массивы изменяемы",
      "Текст остаётся неизменным, пока items не присвоят новую ссылку на массив",
      "Пайп выбрасывает ошибку, потому что он нечистый",
      "Angular отключает пайп"
    ],
    "correctIndex": 1,
    "explanation": "Чистый пайп проверяет ссылки входов. Добавление в тот же массив не меняет ссылку, поэтому пайп не вызывается снова.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "При такой директиве:\n\n```\n@Directive({\n  selector: \"[appHighlight]\",\n  host: { \"[class.highlight]\": \"true\" }\n})\nexport class HighlightDirective {}\n```\n\nЧто происходит с элементами с appHighlight?",
    "options": [
      "Они получают слушатель клика",
      "Они удаляются из DOM",
      "Они получают CSS-класс highlight",
      "Они становятся контролами формы"
    ],
    "correctIndex": 2,
    "explanation": "Привязка класса хоста оценивается как true. Angular добавляет класс highlight к каждому хост-элементу, который соответствует селектору директивы.",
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
    "question": "При таком шаблоне:\n\n```\n<ul>\n  <li *ngFor=\"let item of items; index as i\">{{ i }}: {{ item }}</li>\n</ul>\n```\n\nЕсли items равно [\"a\", \"b\"], что отображается?",
    "options": [
      "<li>0: a</li><li>1: b</li>",
      "<li>a</li><li>b</li>",
      "<li>1: a</li><li>2: b</li>",
      "Ошибка компиляции, потому что index нельзя дать псевдоним"
    ],
    "correctIndex": 0,
    "explanation": "Псевдоним индекса i получает позицию каждого элемента с нуля. Шаблон отображает индекс, двоеточие, а затем элемент.",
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
    "question": "При такой привязке:\n\n```\n<div [ngClass]=\"{ active: isActive, disabled: isDisabled }\"></div>\n```\n\nЕсли isActive равно true, а isDisabled равно false, какие классы применяются?",
    "options": [
      "Только disabled",
      "active и disabled",
      "Никаких классов",
      "Только active"
    ],
    "correctIndex": 3,
    "explanation": "NgClass применяет ключи, чьи значения истинны. В переданном объекте истинен только active.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "templates"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "При коде компонента:\n\n```\n@Component({\n  template: \"{{ name }}\"\n})\nclass DemoComponent {\n  name: string | null = null;\n}\n```\n\nКакой текст отображается?",
    "options": [
      "null",
      "Пустой текст",
      "undefined",
      "TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Интерполяция Angular преобразует null и undefined в пустую строку. Для привязки null ошибка не выбрасывается.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "При таком шаблоне:\n\n```\n@Component({ template: '<button (click)=\"save($event)\">Save</button>' })\nclass DemoComponent {\n  save(event: Event) { console.log(event.type); }\n}\n```\n\nЧто записывается в лог после клика?",
    "options": [
      "undefined",
      "Save",
      "click",
      "Объект MouseEvent нельзя передать методам"
    ],
    "correctIndex": 2,
    "explanation": "Переменная $event — это объект события DOM для нативного слушателя клика. Его свойство type — это строка click.",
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
    "question": "При таком шаблоне:\n\n```\n<app-profile></app-profile>\n@Component({\n  selector: \"app-profile\",\n  template: \"{{ user }}\"\n})\nclass ProfileComponent {\n  @Input({ required: true }) user = \"\";\n}\n```\n\nЧто происходит во время компиляции шаблона?",
    "options": [
      "Angular сообщает, что обязательный вход user отсутствует",
      "Angular отображает пустой текст, потому что у user есть значение по умолчанию",
      "Angular создаёт ProfileComponent по умолчанию без входов",
      "Шаблон компилируется, но выбрасывает ошибку во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Обязательные входы должны привязываться в каждом шаблоне, использующем компонент. Элемент app-profile опускает user, поэтому Angular сообщает об отсутствующем входе.",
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
    "question": "При таком компоненте:\n\n```\nclass DemoComponent implements OnInit, OnDestroy {\n  ngOnInit() { console.log(\"init\"); }\n  ngOnDestroy() { console.log(\"destroy\"); }\n}\n```\n\nКакие записи лога происходят при создании компонента и его последующем удалении?",
    "options": [
      "Только destroy",
      "init при каждом обнаружении изменений и destroy один раз",
      "Нет записей без Zone.js",
      "init один раз после установки входов, затем destroy при удалении"
    ],
    "correctIndex": 3,
    "explanation": "ngOnInit выполняется один раз после инициализации входов компонента Angular. ngOnDestroy выполняется, когда Angular удаляет компонент.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "components"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "При таком сервисе:\n\n```\n@Injectable({ providedIn: \"root\" })\nexport class CacheService {\n  hits = 0;\n}\n```\n\nДва standalone-компонента внедряют CacheService. Что они получают?",
    "options": [
      "Два несвязанных экземпляра",
      "Один и тот же экземпляр корневого инжектора",
      "Ошибка, потому что корневые сервисы нельзя внедрять в компоненты",
      "Новый экземпляр для каждого цикла обнаружения изменений"
    ],
    "correctIndex": 1,
    "explanation": "providedIn со значением root регистрирует сервис в корневом инжекторе. Все потребители в одном приложении разделяют этот экземпляр.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "При таком NgModule:\n\n```\n@NgModule({\n  imports: [CommonModule],\n  exports: [CommonModule, CardComponent],\n  declarations: [CardComponent]\n})\nexport class SharedModule {}\n```\n\nЧто может использовать модуль, импортирующий SharedModule?",
    "options": [
      "Только CardComponent, а не директивы CommonModule",
      "Ничего, пока он также не импортирует CommonModule",
      "CardComponent и директивы из CommonModule",
      "Только список провайдеров SharedModule"
    ],
    "correctIndex": 2,
    "explanation": "Массив exports делает доступными импортёрам и CardComponent, и импортированный CommonModule. Импортированные модули автоматически не реэкспортируются, если не перечислены.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "При таком компоненте:\n\n```\n@Component({ template: \"<p #message>Hi</p>\" })\nclass DemoComponent {\n  message = viewChild.required<ElementRef>(\"message\");\n}\nКогда message() впервые можно безопасно прочитать?\n```",
    "options": [
      "После инициализации представления",
      "В конструкторе",
      "До создания компонента Angular",
      "Только после уничтожения компонента"
    ],
    "correctIndex": 0,
    "explanation": "Запросы представления разрешаются после создания Angular представления компонента. Обязательный запрос выбрасывает ошибку, если его прочитать до появления результата.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "При такой директиве:\n\n```\n@Directive({\n  selector: \"[appActive]\",\n  host: { \"[class.active]\": \"isActive\" }\n})\nclass ActiveDirective { isActive = true; }\n```\n\nКакой класс применяется к хосту?",
    "options": [
      "Никакой, потому что привязкам хоста нужны сигналы",
      "active только после клика",
      "disabled",
      "active"
    ],
    "correctIndex": 3,
    "explanation": "Выражение привязки хоста isActive истинно. Поэтому Angular добавляет класс active к хост-элементу.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "directives"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "При таком входе и шаблоне:\n\n```\nclass ToggleComponent {\n  @Input({ transform: booleanAttribute }) enabled = false;\n}\n@Component({ template: \"<app-toggle enabled></app-toggle>\" })\nclass HostComponent {}\n```\n\nЧему равно enabled в ToggleComponent?",
    "options": [
      "false",
      "true",
      "Пустой строке",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Преобразование booleanAttribute превращает пустой статический атрибут в true. Поэтому вход enabled получает true.",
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
    "question": "При таком провайдере bootstrap:\n\n```\nbootstrapApplication(AppComponent, {\n  providers: [provideZoneChangeDetection({ eventCoalescing: true })]\n});\n```\n\nЧто меняет eventCoalescing?",
    "options": [
      "Отключает всё обнаружение изменений.",
      "Заставляет одно обнаружение изменений на каждое событие DOM.",
      "Группирует несколько событий в один запуск обнаружения изменений.",
      "Убирает необходимость в компонентах OnPush."
    ],
    "correctIndex": 2,
    "explanation": "Объединение Zone.js соединяет несколько близких событий в один проход обнаружения изменений Angular. Это уменьшает дублирующиеся проверки.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "При дочернем компоненте:\n\n```\n@Component({ template: '<button (click)=\"save.emit(1)\">Save</button>' })\nclass ChildComponent { @Output() save = new EventEmitter<number>(); }\nШаблон родителя: <app-child (save)=\"total += $event\"></app-child>\n```\n\nЕсли total изначально равен 0 и кнопка нажата, чему равен total?",
    "options": [
      "1",
      "0",
      "Объекту EventEmitter",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Дочерний компонент отправляет число 1 из выхода save. Обработчик родителя прибавляет отправленное значение к total.",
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
    "question": "Что делает ViewEncapsulation.ShadowDom со стилями компонента?",
    "options": [
      "Отключает все стили компонента, пока они не будут добавлены в index.html",
      "Копирует стили компонента в общий глобальный stylesheet",
      "Ограничивает стили внутри дерева shadow DOM компонента, так что они не утекают в другие компоненты",
      "Заставляет стили компонента применяться к каждому элементу документа"
    ],
    "correctIndex": 2,
    "explanation": "Инкапсуляция ShadowDom привязывает стили к shadow-границе компонента. В отличие от эмулируемой по умолчанию, селекторы за пределами этого дерева shadow DOM не затрагиваются, а глобальные стили просто так не проникают внутрь.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Что такое переменная-ссылка на шаблон, например #box, в шаблоне?",
    "options": [
      "Свойство компонента, автоматически созданное из текста элемента",
      "Именованная ссылка на элемент или экземпляр директивы, которую можно использовать в другом месте того же шаблона",
      "CSS-класс, который Angular применяет к элементу",
      "Параметр маршрута, доступный каждому дочернему компоненту"
    ],
    "correctIndex": 1,
    "explanation": "Переменная-ссылка на шаблон объявляется как #name и может передаваться обработчикам событий или привязкам свойств в этом шаблоне. Её значение — сам элемент, если только директива не экспортирует другое значение через exportAs.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Когда следует использовать привязку атрибута, например [attr.aria-label], вместо привязки свойства?",
    "options": [
      "Всякий раз, когда значение берётся из свойства компонента",
      "При установке HTML-атрибута, у которого нет соответствующего DOM-свойства, или когда значение атрибута должно быть строкой",
      "Только внутри форм, управляемых NgModel",
      "Только для атрибутов host-элемента компонента"
    ],
    "correctIndex": 1,
    "explanation": "Привязка свойства задаёт DOM-свойство; привязка атрибута задаёт буквальный HTML-атрибут. Атрибутам без совпадающего свойства или aria/data-атрибутам, которые должны рендериться строками, нужен синтаксис [attr.name].",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Что делает суффикс единицы в привязке стиля, например [style.width.px]?",
    "options": [
      "Преобразует значение из пикселей в проценты",
      "Повторяет стиль для каждого пикселя ширины",
      "Привязывает свойство width вместо CSS-стиля",
      "Добавляет единицу px к числовому значению перед применением его к стилю"
    ],
    "correctIndex": 3,
    "explanation": "Суффикс .unit в [style.prop.unit] заставляет Angular добавлять эту единицу, когда привязанное значение числовое. Без него у числа нет единицы, и браузер может проигнорировать объявление.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "templates"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Во что раскрывается двусторонняя привязка [(value)]?",
    "options": [
      "Привязка свойства [value] плюс привязка события для совпадающего выхода (valueChange)",
      "Директива ngModel плюс элемент управления формы с именем value",
      "Структурная директива, показывающая или скрывающая элемент",
      "Две привязки свойств: одна для чтения и одна для записи"
    ],
    "correctIndex": 0,
    "explanation": "Синтаксис «банан в коробке» объединяет привязку свойства [value] с привязкой события (valueChange). Поэтому пользовательские двусторонние привязки требуют input и соответствующий выход с именем <input>Change.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/3-data-binding",
    "topics": [
      "data-binding",
      "inputs-outputs"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Для ngTemplateOutlet что предоставляет необязательный объект контекста?",
    "options": [
      "Параметры маршрута для компонента outlet",
      "Новую область внедрения зависимостей для шаблона",
      "Значения, доступные шаблону через переменные let-, объявленные в ng-template",
      "DOM-элемент, перед которым вставляется шаблон"
    ],
    "correctIndex": 2,
    "explanation": "ngTemplateOutlet создаёт экземпляр указанного шаблона и передаёт объект контекста. Шаблон объявляет переменную let- для каждой записи контекста, которую хочет получить.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Что происходит с содержимым ng-template, который никогда не создаётся?",
    "options": [
      "Оно рендерится как видимый комментарий на странице",
      "Angular выбрасывает ошибку, потому что шаблон не используется",
      "Оно разбирается, но не рендерится в DOM",
      "Оно заменяет элемент, объявляющий шаблон"
    ],
    "correctIndex": 2,
    "explanation": "ng-template только определяет повторно используемый фрагмент шаблона. В DOM ничего не появляется, пока структурная директива или ngTemplateOutlet не создаст из него встроенное представление (embedded view).",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "В микросyntax, например *ngFor с let i = index, что привязывает это объявление?",
    "options": [
      "Поле компонента с именем i, которое сохраняется между рендерами",
      "Пайп с именем index, применённый к items",
      "Локальную переменную шаблона i, привязанную к контекстному значению index встроенного представления",
      "Индекс маршрута, используемый роутером"
    ],
    "correctIndex": 2,
    "explanation": "Микросyntax структурной директивы раскрывает let-x = y в локальную переменную, привязанную к записи y контекста встроенного представления. Другие контекстные значения, такие как first, last, even и odd, можно привязывать так же.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Что должна внедрить пользовательская структурная директива, чтобы создавать встроенные представления из своего шаблона?",
    "options": [
      "HttpClient и Router, чтобы она могла запрашивать представление",
      "Только ChangeDetectorRef и NgZone",
      "TemplateRef для host-шаблона и ViewContainerRef для точки вставки",
      "Только ElementRef и Renderer2"
    ],
    "correctIndex": 2,
    "explanation": "Структурная директива получает шаблон через TemplateRef, а контейнер — через ViewContainerRef. Затем она вызывает createEmbeddedView на контейнере, чтобы отрендерить копии шаблона.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Что делает устаревшая функция trackBy в *ngFor — как выражение track в @for?",
    "options": [
      "Сортирует элементы перед их рендером",
      "Даёт Angular стабильную идентичность каждого элемента, чтобы существующие DOM и состояние представления можно было повторно использовать",
      "Ограничивает, сколько элементов рендерится одновременно",
      "Удаляет дублирующиеся элементы из коллекции"
    ],
    "correctIndex": 1,
    "explanation": "trackBy (и track в @for) идентифицирует элементы между обновлениями по ключу, а не по позиции. Перестановка затем перемещает существующие представления вместо их пересоздания, сохраняя фокус и внутреннее состояние.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "control-flow"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Что принимает [ngStyle] и применяет к своему host-элементу?",
    "options": [
      "Список имён классов, разделённых запятыми",
      "URL внешнего stylesheet",
      "Объект (или null), сопоставляющий CSS-свойства значениям, обновляющий стили при изменении объекта",
      "Только единственное стилевое свойство с именем color"
    ],
    "correctIndex": 2,
    "explanation": "NgStyle применяет каждую пару ключ/значение как инлайн-стиль и обновляет элемент при изменении привязанного объекта. Ключи могут включать суффикс единицы, например width.px, а null очищает ранее установленные стили.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "data-binding"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Что такое аргументы, разделённые двоеточиями, в выражении пайпа, например value | slice:1:3?",
    "options": [
      "Дополнительные аргументы, передаваемые методу transform пайпа после входного значения",
      "Именованные параметры, сопоставляемые с именем пайпа",
      "Параметры маршрута, потребляемые пайпом",
      "CSS-псевдоклассы, применяемые к выводу"
    ],
    "correctIndex": 0,
    "explanation": "Аргументы после имени пайпа разделяются двоеточиями и передаются по порядку после проксированного значения в transform(value, ...args). Это шаблонные выражения, поэтому они могут ссылаться на состояние компонента.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Когда полезен нечистый пайп (pure: false), несмотря на запуск при каждом проходе обнаружения изменений?",
    "options": [
      "Чтобы пайп запускался только один раз при старте",
      "Чтобы Angular не проверял компонент",
      "Чтобы переопределить имя пайпа в шаблонах",
      "Для значений, основанных на времени или потоке, которые должны обновляться, даже если ссылка на их вход никогда не меняется"
    ],
    "correctIndex": 3,
    "explanation": "Чистый пайп перезапускается только при изменении ссылки на вход, что подходит неизменяемым данным. Нечистый пайп переоценивается при каждом цикле обнаружения изменений — это полезно для значений вроде текущего времени или результатов async pipe, ценой производительности.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Как выглядит аргумент digitsInfo у числовых пайпов, например currency, например '1.2-2'?",
    "options": [
      "Шаблон даты для форматирования меток времени",
      "Минимум целочисленных разрядов . минимум дробных разрядов - максимум дробных разрядов",
      "Количество повторов HTTP-запроса при ошибке",
      "Диапазон значений, которые принимает пайп"
    ],
    "correctIndex": 1,
    "explanation": "digitsInfo имеет форму minIntegerDigits.minFractionDigits-maxFractionDigits. Например, '1.2-2' показывает как минимум один целочисленный разряд и ровно два дробных разряда после округления.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Что делает пайп titlecase со строкой, например 'the quick brown'?",
    "options": [
      "Переводит каждую букву строки в верхний регистр",
      "Делает заглавной первую букву каждого слова и переводит остальные буквы в нижний регистр",
      "Делает заглавным только самое первое слово",
      "Разворачивает порядок слов"
    ],
    "correctIndex": 1,
    "explanation": "TitleCasePipe преобразует каждое слово к заголовку с учётом границ слов локали. Он переводит остаток каждого слова в нижний регистр, в отличие от преобразования только первой буквы в заглавную.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "В чём разница между providedIn: 'root' и providedIn: 'any' для сервиса, загружаемого лениво?",
    "options": [
      "'any' создаёт новый экземпляр при каждом внедрении",
      "'root' ограничен одним компонентом",
      "'any' регистрирует сервис в том инжекторе, который загрузит его первым, а 'root' всегда использует корневой инжектор",
      "'any' отключает внедрение зависимостей для сервиса"
    ],
    "correctIndex": 2,
    "explanation": "providedIn: 'any' ведёт себя как 'root', но регистрируется в первом инжекторе, который загружает сервис, включая ленивый инжектор фичи. Это может создавать отдельный экземпляр для каждого ленивого контекста вместо одного синглтона на всё приложение.",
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
    "question": "Где можно вызывать функцию inject() вне конструктора?",
    "options": [
      "Только внутри методов класса после создания",
      "Только в конструкторах, никогда в других местах",
      "В инициализаторе поля или внутри функции, выполняющейся в контексте внедрения, например в route guard",
      "Только в шаблонах"
    ],
    "correctIndex": 2,
    "explanation": "inject() разрешает зависимости при вызове в контексте внедрения: конструктор, инициализатор поля или обратный вызов фреймворка, такой как guard, interceptor или effect. Вызов позже, вне этого контекста, выбрасывает ошибку.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Когда полезен InjectionToken для предоставления зависимости?",
    "options": [
      "Чтобы заменить маршруты в конфигурации роутера",
      "Чтобы пометить сервис как providedIn root",
      "Чтобы объявить input компонента",
      "Когда у зависимости нет класса для использования в качестве токена, например у значения конфигурации или интерфейса"
    ],
    "correctIndex": 3,
    "explanation": "InjectionToken<T> — это рантайм-токен для значений без конструктора класса, таких как обычные объекты или конфигурация с типом интерфейса. Провайдеры регистрируют значения под токеном, а потребители внедряют этот токен.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Что делает опция optional: true в inject(Token, { optional: true }), когда провайдера не существует?",
    "options": [
      "Возвращает null вместо выбрасывания ошибки",
      "Автоматически создаёт новый экземпляр",
      "Делает зависимость синглтоном",
      "Помечает провайдер как лениво загружаемый"
    ],
    "correctIndex": 0,
    "explanation": "С optional: true inject возвращает null, если провайдер не найден, вместо выбрасывания NullInjectorError. Это повторяет устаревший декоратор @Optional() для зависимостей, которые могут быть не зарегистрированы.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "decorators"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Что регистрирует провайдер, например { provide: Logger, useFactory: () => createLogger() }?",
    "options": [
      "Класс, который Angular создаёт без аргументов",
      "Существующий экземпляр, повторно используемый из другого токена",
      "Фабричную функцию, чьё возвращаемое значение предоставляет зависимость Logger",
      "Лениво загружаемый модуль, содержащий Logger"
    ],
    "correctIndex": 2,
    "explanation": "useFactory регистрирует функцию; Angular вызывает её (в контексте внедрения, так что она может внедрить другие токены) и использует возвращённое значение как зависимость. Используйте useClass для класса для создания и useValue для существующего значения.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Что делает { provide: NewToken, useExisting: OldToken } в массиве providers?",
    "options": [
      "Регистрирует NewToken как алиас, разрешающийся в тот же экземпляр, что и OldToken",
      "Копирует значение OldToken при старте приложения",
      "Заменяет OldToken везде в приложении",
      "Лениво загружает OldToken при первом использовании"
    ],
    "correctIndex": 0,
    "explanation": "useExisting делает один токен алиасом другого провайдера. Оба токена разрешаются в один и тот же экземпляр, что удобно, когда библиотека ожидает токен, уже предоставляемый вашим приложением.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Что даёт multi: true у провайдеров для одного токена?",
    "options": [
      "Создаёт отдельные дочерние инжекторы для каждого провайдера",
      "Ограничивает токен лениво загружаемыми маршрутами",
      "Собирает все зарегистрированные значения в один массив, внедряемый как единственная зависимость",
      "Заставляет последнюю регистрацию переопределить более ранние"
    ],
    "correctIndex": 2,
    "explanation": "С multi: true несколько провайдеров одного токена объединяются в массив. Интерцепторы обычно регистрируют именно так, поэтому множество интерцепторов могут сосуществовать под HTTP_INTERCEPTORS.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "interceptors"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Если компонент перечисляет сервис в своём собственном массиве providers вместо providedIn: 'root', что меняется?",
    "options": [
      "Этот компонент и его потомки получают собственный экземпляр, затеняющий корневой",
      "Сервис становится недоступен дочерним компонентам",
      "Angular создаёт новый экземпляр при каждом рендере",
      "Сервис регистрируется глобально для всего приложения"
    ],
    "correctIndex": 0,
    "explanation": "Провайдеры на компоненте создают экземпляр в области инжектора этого компонента. Потомки разделяют его, но родственные компоненты, каждый из которых получает провайдер на уровне компонента, получают отдельные экземпляры вместо корневого синглтона.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Для запроса чего используется @ContentChild?",
    "options": [
      "Только элементов внутри собственного шаблона компонента",
      "Проецируемого содержимого от родителя, совпадающего с запросом, доступного раньше в жизненном цикле, чем содержимое представления",
      "Компонентов маршрутов, управляемых роутером",
      "DOM-узлов, созданных структурными директивами"
    ],
    "correctIndex": 1,
    "explanation": "@ContentChild (и сигнальный запрос contentChild) находит узлы, проецируемые родителем между тегами компонента. Поскольку это содержимое приходит от родителя, оно доступно к ngAfterContentInit, до полной инициализации представления.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "content-projection"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "После чего запускается ngAfterContentInit и для чего он используется?",
    "options": [
      "Дочерние элементы представления завершают рендер; используется для чтения DOM",
      "Angular инициализирует проецируемое содержимое; хуки там могут читать результаты @ContentChild",
      "Компонент уничтожается; используется для очистки",
      "Он запускается перед конструктором"
    ],
    "correctIndex": 1,
    "explanation": "Проецируемые (content) потомки инициализируются перед ngAfterContentInit, поэтому это первая безопасная точка для надёжного чтения запросов @ContentChild.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "content-projection"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Когда следует реализовывать ngDoCheck вместо опоры на ngOnChanges?",
    "options": [
      "Для каждого input в каждом компоненте",
      "Только чтобы заменить ngOnInit",
      "При обнаружении изменений в изменяемой коллекции или другом состоянии, которое Angular не видит по ссылке",
      "Когда компонент использует исключительно сигналы"
    ],
    "correctIndex": 2,
    "explanation": "ngOnChanges срабатывает только при изменении ссылок на input. ngDoCheck запускается при каждом цикле обнаружения изменений и в сочетании с IterableDiffer позволяет компоненту обнаруживать изменения на месте, например push в массив.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Что содержит объект SimpleChanges, передаваемый в ngOnChanges для каждого изменённого input?",
    "options": [
      "Только новое значение и DOM-элемент input",
      "Список изменившихся параметров маршрута",
      "Полный HTML шаблона компонента",
      "Предыдущее и текущее значения плюс флаг firstChange для начальной привязки"
    ],
    "correctIndex": 3,
    "explanation": "ngOnChanges получает SimpleChange для каждого изменённого input с previousValue, currentValue и firstChange === true при первом присваивании. Он не сработает снова, пока не изменится ссылка на input.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Почему запись в привязанное состояние в ngAfterViewChecked рискованна?",
    "options": [
      "Angular запрещает все побочные эффекты в хуках жизненного цикла",
      "Это мешает ngOnInit когда-либо выполниться",
      "Это может запланировать ещё одну проверку и вызвать ошибки ExpressionChangedAfterItHasBeenChecked или зацикливание",
      "Это удаляет шаблон компонента"
    ],
    "correctIndex": 2,
    "explanation": "Изменение привязок во время проверки может сделать отрендеренное значение отличающимся от того, что видела только что завершённая проверка. Angular обнаруживает это в dev-режиме и выбрасывает ExpressionChangedAfterItHasBeenCheckedError.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "change-detection"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Что гарантирует DestroyRef.onDestroy(callback) по сравнению с реализацией ngOnDestroy?",
    "options": [
      "Он запускается перед конструктором компонента",
      "Он запускается при каждом проходе обнаружения изменений",
      "Обратный вызов выполняется при уничтожении связанного инжектора или компонента, без реализации интерфейса",
      "Он заменяет необходимость отписки от потоков"
    ],
    "correctIndex": 2,
    "explanation": "Регистрация через DestroyRef — функциональный, удобный для композиции эквивалент логики очистки. takeUntilDestroyed строится на нём, а обратные вызовы выполняются при уничтожении контекста внедрения.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "dependency-injection"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Что должна удовлетворять функция, используемая как преобразование input (например, booleanAttribute)?",
    "options": [
      "Она возвращает Observable значения input",
      "Она должна быть методом класса компонента",
      "Она принимает привязанное строковое значение и возвращает преобразованный тип input перед присваиванием",
      "Она запускается после ngOnInit при каждой проверке"
    ],
    "correctIndex": 2,
    "explanation": "Преобразования input — чистые функции, применяемые к входящему значению перед сохранением его в input. booleanAttribute преобразует голый атрибут (пустую строку) в true, а буквальную строку 'false' — в false, имитируя HTML boolean-атрибуты.",
    "docUrl": "https://angular.dev/guide/decorators",
    "topics": [
      "decorators",
      "inputs-outputs"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Какой дополнительный выход автоматически объявляет сигнальный model()?",
    "options": [
      "Автоматически сгенерированный элемент управления формы",
      "Новый маршрут для компонента",
      "ChangeDetectorRef для host-элемента",
      "Выход <name>Change, испускаемый всякий раз, когда значение модели устанавливается изнутри компонента"
    ],
    "correctIndex": 3,
    "explanation": "model() создаёт записываемый сигнальный input плюс парный выход с именем input плюс Change (для value — valueChange). Эта пара и обеспечивает работу двусторонней привязки [(value)] с сигналами.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "С чего начинается правильный порядок жизненного цикла компонента с привязанными input?",
    "options": [
      "Конструктор, затем ngOnChanges, затем ngOnInit, затем ngDoCheck",
      "ngOnInit, затем конструктор, затем ngOnChanges",
      "ngAfterViewInit, затем ngOnInit, затем ngOnChanges",
      "ngOnDestroy, затем ngDoCheck, затем ngOnInit"
    ],
    "correctIndex": 0,
    "explanation": "Angular создаёт экземпляр, применяет первые привязки input (срабатывает ngOnChanges), вызывает ngOnInit, затем запускает ngDoCheck при каждом проходе перед хуками содержимого и представления.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Для компонента OnPush почему изменение свойства объекта @Input без смены его ссылки не обновляет представление?",
    "options": [
      "Angular глубоко замораживает все объекты input",
      "Компоненты OnPush никогда не перерендериваются",
      "Дочерний компонент должен вызывать ngOnChanges вручную",
      "OnPush сравнивает ссылки на input; та же ссылка считается неизменённой"
    ],
    "correctIndex": 3,
    "explanation": "OnPush предполагает неизменяемые input: если ссылка идентична, Angular пропускает проверку этого поддерева. Для рендера обновления требуется получить новую ссылку на объект (или пометить для проверки).",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "inputs-outputs"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Что делает ChangeDetectorRef.detach()?",
    "options": [
      "Отсоединяет компонент от DOM навсегда",
      "Отписывает все Observable в компоненте",
      "Переключает компонент на стратегию Default",
      "Убирает поддерево компонента из автоматического обнаружения изменений, пока не будет вызван reattach()"
    ],
    "correctIndex": 3,
    "explanation": "detach() исключает поддерево из обходов обнаружения изменений, а detectChanges() всё ещё может запускать его вручную и синхронно. reattach() возобновляет автоматическую проверку поддерева.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "В zoned-приложении о чём уведомляет событие onStable от NgZone?",
    "options": [
      "Сигналы больше нигде не меняются в приложении",
      "Роутер завершил навигацию",
      "HTTP-запросы возвращают статус 200",
      "Зона Angular становится стабильной: не остаётся ожидающих микротасок, таймеров или задач"
    ],
    "correctIndex": 3,
    "explanation": "onStable испускает, когда счётчики задач зоны исчерпываются и Angular простаивает. Тесты и библиотеки используют его, чтобы знать, что асинхронная работа внутри зоны завершена.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Что управляет пользовательская функция равенства, переданная в signal(initial, { equal })?",
    "options": [
      "Как сигнал сериализуется в JSON",
      "Можно ли читать сигнал в шаблонах",
      "Начальное значение, используемое на сервере",
      "Считается ли установка значения изменением и уведомляет ли потребителей"
    ],
    "correctIndex": 3,
    "explanation": "По умолчанию сигналы сравниваются через Object.is. Пользовательская функция equal может подавлять уведомления, когда новое значение считается эквивалентным, предотвращая последующие перезапуски computed и effect.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Что добавляет linkedSignal по сравнению с обычным записываемым сигналом?",
    "options": [
      "Записываемый сигнал, значение которого сбрасывается из исходного выражения всякий раз, когда этот источник меняется",
      "Сигнал, который можно читать только в effect",
      "Автоматическую синхронизацию с URL",
      "Сигнал, поддерживаемый localStorage"
    ],
    "correctIndex": 0,
    "explanation": "linkedSignal(source, computation) остаётся записываемым локально, но пересчитывается от источника всякий раз, когда значение источника меняется, — полезно для редактируемого состояния, производного от input. Обычные сигналы никогда не ресинхронизируются сами.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Что возвращает toObservable(signalRef) и когда он испускает?",
    "options": [
      "Promise, разрешающийся в начальное значение сигнала",
      "Observable, испускающий только при ручной подписке",
      "Observable, испускающий только один раз при завершении сигнала",
      "Observable, испускающий значение сигнала всякий раз, когда сигнал меняется"
    ],
    "correctIndex": 3,
    "explanation": "toObservable связывает записываемые/читаемые сигналы с потоками RxJS внутри контекста внедрения. Он испускает текущее значение при подписке и снова при каждом изменении и завершается при уничтожении контекста.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Чем afterRenderEffect отличается от effect()?",
    "options": [
      "Он запускает свой обратный вызов после того, как текущий компонент отрендерился в DOM",
      "Он запускается перед конструкторами во время bootstrap",
      "Он полностью заменяет обнаружение изменений",
      "Он запускается на сервере во время SSR"
    ],
    "correctIndex": 0,
    "explanation": "afterRenderEffect планирует работу после рендера, что делает его безопасным для чтений и записей DOM, зависящих от завершённого представления. Обычный effect() запускается вне рендера, и нет гарантии, что он увидит обновлённый DOM.",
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
    "question": "Что делает оператор RxJS defer по-другому по сравнению с of(...) для его продюсера?",
    "options": [
      "Задерживает все испускания на один тик",
      "Вызывает фабрику Observable заново для каждой подписки",
      "Разделяет одну подписку между всеми наблюдателями",
      "Завершается, не испустив никакого значения"
    ],
    "correctIndex": 1,
    "explanation": "defer вызывает свою фабрику для каждого подписчика, поэтому каждая подписка получает независимую логику создания, — удобно, когда продюсер зависит от состояния на момент подписки, а не на момент создания.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "В shareReplay({ bufferSize: 1, refCount: true }) что меняет refCount: true?",
    "options": [
      "Ограничивает повтор одной секундой значений",
      "Гарантирует ровно одного подписчика за раз",
      "Когда количество подписчиков падает до нуля, источник отписывается, а буфер повтора сбрасывается",
      "Отключает повтор для поздних подписчиков"
    ],
    "correctIndex": 2,
    "explanation": "С refCount общий источник подключается при первом подписчике и отключается, когда уходит последний, очищая буферизованные значения. Без него источник остаётся подписанным навсегда после прибытия первого подписчика.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Что испускает AsyncSubject своим подписчикам?",
    "options": [
      "Каждое значение немедленно, как Subject",
      "Только последнее значение перед завершением и только после завершения",
      "Начальное значение плюс все последующие значения",
      "Ничего, пока не ошибётся, затем ошибку"
    ],
    "correctIndex": 1,
    "explanation": "AsyncSubject буферизует только последнее значение и испускает его только при вызове complete(). Подписчики уже завершённого AsyncSubject всё равно получают это финальное значение.",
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
    "question": "Что делает exhaustMap с новыми значениями источника, пока внутренний Observable активен?",
    "options": [
      "Игнорирует их, пока текущий внутренний Observable не завершится",
      "Отменяет текущий внутренний Observable",
      "Ставит их в очередь и запускает по порядку",
      "Объединяет их параллельно"
    ],
    "correctIndex": 0,
    "explanation": "exhaustMap отбрасывает испускания источника, пока занят, в отличие от switchMap (отменить текущий) или concatMap (очередь). Он подходит для действий, таких как клики входа, где повторы во время текущего запроса следует игнорировать.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Что, помимо совпавших элементов, предоставляет QueryList, возвращаемый @ViewChildren?",
    "options": [
      "Экземпляр родительского компонента для каждого потомка",
      "Данные маршрута для каждого совпавшего элемента",
      "Инжектор, создавший каждого потомка",
      "Observable changes, испускающий всякий раз, когда множество совпадающих представлений меняется"
    ],
    "correctIndex": 3,
    "explanation": "QueryList — это итерируемый список совпавших экземпляров представлений/директив с потоком changes. Подписка на changes уведомляет вас, когда потомки добавляются или удаляются динамически, а не только на момент запроса.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "components"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Чем @HostListener('window:resize') отличается от обычного host-слушателя 'resize'?",
    "options": [
      "Он срабатывает только при серверном рендере",
      "Он автоматически дважды запускает обнаружение изменений",
      "Он слушает объект window вместо host-элемента",
      "Он удаляет слушатель после первого resize"
    ],
    "correctIndex": 2,
    "explanation": "Цели HostListener можно префиксировать window: или document:, чтобы слушать вне host-элемента. Обычные имена слушают элемент, к которому применена директива.",
    "docUrl": "https://angular.dev/guide/components/host-elements",
    "topics": [
      "host-binding",
      "directives"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Что вызывает track $index в @for, когда элементы удаляются из середины списка?",
    "options": [
      "Angular выбрасывает ошибку дублирующегося ключа",
      "Локальное состояние удалённого представления переходит к следующему элементу",
      "Представления сопоставляются по позиции, поэтому уцелевшие представления повторно используются со сдвинутыми значениями элементов",
      "Angular пересоздаёт каждое представление при каждом проходе"
    ],
    "correctIndex": 2,
    "explanation": "Отслеживание по $index привязывает представления к их позиции, а не идентичности. Удаление элемента в середине повторно использует представления по индексу, поэтому локальное состояние представления остаётся со слотом, а не с элементом.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "В чём ключевое преимущество инкапсуляции по умолчанию (emulated) перед глобальным CSS для стилей компонентов?",
    "options": [
      "Стили компонента ограничиваются сгенерированными атрибутами, поэтому применяются только внутри представления этого компонента",
      "Стили хранятся в shadow DOM и полностью изолированы от стилей документа",
      "Стили компилируются в классы TypeScript",
      "Стили инлайнятся в HTML шаблона"
    ],
    "correctIndex": 0,
    "explanation": "Эмулируемая инкапсуляция переписывает селекторы уникальными атрибутами и помещает стили в head документа. Она предотвращает большинство непреднамеренных утечек, сохраняя обычное CSS-наследование и поведение инструментов.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Что массив styles на уровне компонента делает иначе, чем styleUrl/styles в @Component?",
    "options": [
      "Стили в массиве глобальны для всего приложения",
      "Массивы стилей не могут использовать файлы препроцессоров",
      "Ничего функционально — все три прикрепляют CSS к этому компоненту; выбор организационный",
      "Стили в массиве применяются только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "styles, styleUrl и styleUrls определяют ограниченные стили одного компонента. styleUrl — современное сокращение для одного внешнего stylesheet; форма с массивом подходит инлайн-блокам.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "decorators"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Что позволяет сервису делать inject(DestroyRef) внутри сервиса?",
    "options": [
      "Регистрировать очистку, выполняющуюся при уничтожении области инжектора сервиса",
      "Автоматически подписываться на изменения маршрута",
      "Предоставлять сервис в корневом инжекторе",
      "Кэшировать HTTP-ответы до уничтожения"
    ],
    "correctIndex": 0,
    "explanation": "DestroyRef доступен в любом контексте внедрения, включая сервисы. Сервисы используют обратные вызовы onDestroy, чтобы отписываться или освобождать ресурсы при разрушении их инжектора.",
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
    "question": "Почему чтение неотслеживаемого обычного свойства внутри effect() может пропускать обновления?",
    "options": [
      "Потому что effect отслеживают только чтения сигналов; обычные свойства не создают реактивной зависимости",
      "Эффекты запускаются только один раз на компонент",
      "Angular запрещает обычные свойства в effect",
      "Эффекты отслеживают только свойства, установленные через update()"
    ],
    "correctIndex": 0,
    "explanation": "Реактивность возникает от чтения сигналов (или вызова сигнальных input). Обычные поля не уведомляют effect или computed, поэтому effect, читающий их, не перезапустится при их изменении.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Дана реактивная форма:\n\n```\nconst form = new FormGroup({ name: new FormControl('Ada'), age: new FormControl(36) });\nform.patchValue({ age: 37 });\n```\n\nЧто такое form.value?",
    "options": [
      "{ name: 'Ada', age: 36 }",
      "{ age: 37 }",
      "Ошибка, потому что patchValue получил только один ключ",
      "{ name: 'Ada', age: 37 }"
    ],
    "correctIndex": 3,
    "explanation": "patchValue устанавливает только переданные ключи и оставляет остальные элементы управления без изменений. В отличие от setValue, ему не нужно значение для каждого элемента управления в группе.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Дан этот FormArray:\n\n```\nconst tags = new FormArray([new FormControl('a')]);\ntags.push(new FormControl('b'));\ntags.removeAt(0);\n```\n\nЧто содержит tags.value?",
    "options": [
      "['a']",
      "['a', 'b']",
      "[]",
      "['b']"
    ],
    "correctIndex": 3,
    "explanation": "push добавляет элемент управления, а removeAt(0) удаляет первый элемент управления. Остаётся только бывшее второе значение — 'b'.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Дан этот элемент управления:\n\n```\nconst code = new FormControl('AB12', [Validators.pattern(/^[A-Z]{2}[0-9]{2}$/)]);\n```\n\nЧто такое code.valid?",
    "options": [
      "false, с ошибкой pattern",
      "false, с ошибкой required",
      "Исключение, потому что pattern нужна строка",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Значение 'AB12' соответствует двум заглавным буквам, за которыми следуют две цифры, поэтому валидатор pattern проходит. Для несоответствующего значения он сообщил бы об ошибке { pattern: ... }.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Дан FormControl, чей единственный валидатор — асинхронный валидатор, который ещё не разрешился. Каков control.status, пока проверка ожидается?",
    "options": [
      "PENDING",
      "VALID",
      "INVALID",
      "DISABLED"
    ],
    "correctIndex": 0,
    "explanation": "Пока выполняются асинхронные валидаторы, статус элемента управления — PENDING. Он становится VALID или INVALID, когда они разрешаются с null или с ошибками.",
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
    "question": "Дана форма, управляемая шаблоном:\n\n```\n<form #f=\"ngForm\" (ngSubmit)=\"save(f)\">\n  <input name=\"city\" [(ngModel)]=\"city\" required>\n  <button>Save</button>\n</form>\n```\n\nЕсли city равен 'Paris' и пользователь отправляет форму, что получает save для f.valid и f.value?",
    "options": [
      "false и {}",
      "true и { ngModel: 'Paris' }",
      "true и { city: 'Paris' }",
      "undefined, потому что ngModel нужна FormGroup"
    ],
    "correctIndex": 2,
    "explanation": "ngForm агрегирует именованные элементы управления ngModel в свой объект значения по ключу name каждого input. При непустом обязательном city форма валидна, а её значение — { city: 'Paris' }.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Дана реактивная форма:\n\n```\nconst form = new FormGroup({ a: new FormControl('x'), b: new FormControl('y') });\nform.get('b')?.disable();\n```\n\nЧто такое form.value?",
    "options": [
      "{ a: 'x', b: 'y' }",
      "{ a: 'x' }",
      "{ b: 'y' }",
      "Ошибка, потому что отключённые элементы управления не могут быть в группе"
    ],
    "correctIndex": 1,
    "explanation": "Отключённые элементы управления исключаются из FormGroup.value (но остаются доступны через getRawValue()). Поэтому значение содержит только включённый элемент управления a.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Дана эта FormGroup:\n\n```\nconst form = new FormGroup({ name: new FormControl(''), city: new FormControl('') });\nЧто происходит при вызове form.setValue({ name: 'Ada' })?\n```",
    "options": [
      "Выбрасывается ошибка, потому что отсутствует значение для city",
      "Устанавливается name и молча оставляется city без изменений",
      "Оба элемента управления устанавливаются в 'Ada'",
      "Вся форма помечается как отключённая"
    ],
    "correctIndex": 0,
    "explanation": "setValue требует значение для каждого элемента управления; отсутствующие ключи выбрасывают ошибку. patchValue — снисходительная альтернатива, допускающая частичные объекты.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Дана эта вложенная реактивная форма:\n\n```\nconst form = new FormGroup({ address: new FormGroup({ city: new FormControl('Rome') }) });\nЧто возвращает form.get('address.city')?.value?\n```",
    "options": [
      "'address.city'",
      "{ city: 'Rome' }",
      "'Rome'",
      "undefined, потому что get работает только на верхнем уровне"
    ],
    "correctIndex": 2,
    "explanation": "get() принимает точечный путь через вложенные группы и массивы и возвращает элемент управления по этому пути. Здесь он достигает элемента управления city внутри группы address.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Дан маршрутизируемый компонент, активированный для URL /user/42, и этот код:\n\n```\nconstructor(private route: ActivatedRoute) {}\nthis.route.paramMap.subscribe(p => console.log(p.get('id')));\n```\n\nЧто выводится?",
    "options": [
      "42 как число",
      "'user'",
      "'42'",
      "undefined, потому что paramMap даёт только параметры запроса"
    ],
    "correctIndex": 2,
    "explanation": "Параметры маршрута из пути предоставляются строками через ActivatedRoute.paramMap. Для /user/42 параметр id — строка '42'; при необходимости арифметики преобразуйте через Number().",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Дана навигация на /search?q=angular&page=2 и этот код:\n\n```\nthis.route.queryParamMap.subscribe(p => console.log(p.get('q')));\n```\n\nЧто выводится?",
    "options": [
      "'q=angular'",
      "2",
      "undefined, потому что параметрам запроса нужен HttpParams",
      "'angular'"
    ],
    "correctIndex": 3,
    "explanation": "ActivatedRoute.queryParamMap предоставляет строку запроса после '?' как ParamMap строк. Поэтому параметр q даёт 'angular'.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Дан этот маршрут и активированный компонент:\n\n```\n{ path: 'user/:id', component: UserComponent, data: { title: 'Profile' } }\nthis.route.data.subscribe(d => console.log(d['title']));\n```\n\nЧто выводится?",
    "options": [
      "Экземпляр UserComponent",
      "'Profile'",
      "'user/:id'",
      "undefined, потому что data должен поступать из resolver"
    ],
    "correctIndex": 1,
    "explanation": "Статические данные, объявленные на маршруте, доставляются через ActivatedRoute.data вместе с любыми разрешёнными значениями. Здесь запись title — строка 'Profile'.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "guards"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Даны эти маршруты по порядку:\n\n```\nconst routes: Routes = [\n  { path: 'home', component: HomeComponent },\n  { path: '**', redirectTo: 'home' }\n];\n```\n\nПользователь переходит на /no/such/page. Что происходит?",
    "options": [
      "Показывается ошибка, потому что ни один маршрут не совпал",
      "Сразу показывается HomeComponent без перенаправления",
      "Остаётся исходный URL браузера",
      "Происходит перенаправление на /home"
    ],
    "correctIndex": 3,
    "explanation": "Подстановочный путь '**' совпадает с любым URL, не совпавшим ранее, поэтому неизвестные URL перенаправляются на 'home'. По соглашению его помещают последним.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Дана эта настройка guard:\n\n```\n{ path: 'admin', canActivateChild: [isAdmin], children: [{ path: 'settings', component: SettingsComponent }] }\n```\n\nАвторизованный не-администратор переходит на /admin/settings. Что происходит?",
    "options": [
      "Оболочка admin показывается, но settings заменяется пустой страницей",
      "Навигация проходит, потому что canActivateChild запускается только на родителе",
      "Навигация на settings блокируется guard",
      "Роутер выбрасывает ошибку, потому что canActivateChild нужен ещё и canActivate"
    ],
    "correctIndex": 2,
    "explanation": "canActivateChild охраняет каждую активацию потомков под родительским маршрутом. Возврат false отменяет навигацию на settings для не-администратора.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Дан этот маршрут с resolver:\n\n```\nconst userResolver: ResolveFn<User> = (route) => inject(UserService).getById(route.paramMap.get('id')!);\n{ path: 'user/:id', component: UserComponent, resolve: { user: userResolver } }\n```\n\nКогда UserComponent становится активным?",
    "options": [
      "После того как resolver испустит своё значение User",
      "Немедленно, до начала HTTP-запроса",
      "Только после того как пользователь кликнет что-нибудь в шаблоне",
      "Когда guard маршрута вернёт true, независимо от resolver"
    ],
    "correctIndex": 0,
    "explanation": "Значения из resolve ожидаются перед завершением активации, а затем доступны через ActivatedRoute.data. Компонент не активируется, пока resolver не испустит значение.",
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
    "question": "Дан этот код:\n\n```\nlet headers = new HttpHeaders({ 'X-Old': '1' });\nheaders = headers.append('X-New', '2');\n```\n\nКакие заголовки у итогового объекта?",
    "options": [
      "Только X-New: 2, потому что append заменяет объект",
      "И X-Old: 1, и X-New: 2",
      "X-Old: 1 со значением '12'",
      "Ни одного, потому что HttpHeaders только для чтения после создания"
    ],
    "correctIndex": 1,
    "explanation": "HttpHeaders неизменяем: append возвращает новый HttpHeaders с предыдущими записями плюс добавленной, поэтому переприсваивание сохраняет оба заголовка. Промежуточное значение не меняется.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "interceptors"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Дан этот код:\n\n```\nthis.http.get('/api/report', { responseType: 'text' }).subscribe(text => console.log(typeof text));\n```\n\nСервер возвращает обычный текст. Что выводится?",
    "options": [
      "'object'",
      "Разобранный объект JSON",
      "'string'",
      "'undefined', потому что HttpClient всегда возвращает JSON"
    ],
    "correctIndex": 2,
    "explanation": "responseType: 'text' говорит HttpClient не разбирать тело как JSON и испустить сырую строку. Без него responseType по умолчанию — 'json'.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Дан этот интерцептор:\n\n```\nexport const errorInterceptor: HttpInterceptorFn = (req, next) =>\n  next(req).pipe(catchError(err => { console.log('failed'); throw err; }));\n```\n\nЗапрос завершается с ошибкой статуса 500. Что выводится и что получает подписчик?",
    "options": [
      "'failed', затем успешное пустое значение",
      "Ничего, потому что catchError глотает ошибки",
      "Объект запроса, затем ошибку",
      "'failed', затем исходную ошибку"
    ],
    "correctIndex": 3,
    "explanation": "catchError запускает свой обработчик для неудачного запроса; повторное выбрасывание через throw err сохраняет поток ошибки, чтобы обратный вызов ошибки подписчика получил её. Проглотить её можно было бы, вернув вместо этого заменяющий Observable.",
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
    "question": "Даны эти интерцепторы, зарегистрированные как withInterceptors([first, second]), и успешный запрос, отслеживаемый операторами tap, логирующими 'first-in'/'first-out' до и после next(req):\nВ каком порядке выводится?",
    "options": [
      "first-in, second-in, second-out, first-out",
      "second-in, first-in, first-out, second-out",
      "first-in, second-in, first-out, second-out",
      "first-out, second-out, first-in, second-in"
    ],
    "correctIndex": 0,
    "explanation": "Интерцепторы образуют цепочку: первый зарегистрированный видит запрос первым и ответ последним, как вложенные обёртки вокруг next. Второй интерцептор запускается внутри первого.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Дан этот маршрут:\n\n```\n{ path: 'report', loadComponent: () => import('./report.component').then(m => m.ReportCmp) }\n```\n\nНо report.component.ts экспортирует ReportComponent, а не ReportCmp. Что происходит, когда пользователь переходит на /report?",
    "options": [
      "Маршрут всё равно рендерит ReportComponent",
      "Роутер откатывается к полной перезагрузке страницы",
      "Angular молча использует экспорт по умолчанию",
      "Навигация завершается неудачей, потому что именованный экспорт ReportCmp равен undefined"
    ],
    "correctIndex": 3,
    "explanation": "loadComponent разрешает именованный экспорт импорта; отсутствующий экспорт даёт undefined, и навигация не может активировать компонент, поэтому завершается ошибкой. Сопоставление в .then должно называть существующий экспорт.",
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
    "question": "Дан этот standalone-компонент:\n\n```\n@Component({ standalone: true, imports: [DatePipe], template: '{{ today | date }}' })\n```\n\nЧто должно быть истинно, чтобы шаблон скомпилировался?",
    "options": [
      "DatePipe должен быть импортирован в массив imports компонента",
      "DatePipe должен быть объявлен в NgModule",
      "Шаблон должен использовать вместо этого *ngIf",
      "today должен быть сигналом"
    ],
    "correctIndex": 0,
    "explanation": "Standalone-компоненты предоставляют директивы и пайпы только через свой массив imports. DatePipe импортирован там, поэтому пайп date доступен в этом шаблоне.",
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
    "question": "Дано это объявление:\n\n```\nconst routes: Routes = [{ path: '', component: AppComponent }];\nbootstrapApplication(AppComponent, { providers: [provideRouter(routes)] });\n```\n\nЧто настраивает предоставление provideRouter?",
    "options": [
      "NgModule, объявляющий AppComponent",
      "Серверный рендер приложения",
      "HTTP-интерцепторы приложения",
      "Сервис Router и состояние роутера для приложения без NgModule"
    ],
    "correctIndex": 3,
    "explanation": "provideRouter регистрирует провайдеры роутера (Router, ActivatedRoute и связанные токены) напрямую в провайдерах окружения приложения. Это функциональная замена RouterModule.forRoot.",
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
    "question": "Вы выполняете: ng generate service data/cache\nЧто Angular CLI создаёт по умолчанию в современном проекте?",
    "options": [
      "Компонент с шаблоном и стилями",
      "NgModule с именем DataModule",
      "Файл cache.service.ts с классом @Injectable с providedIn 'root'",
      "Запись маршрута в app.routes.ts"
    ],
    "correctIndex": 2,
    "explanation": "ng generate service создаёт класс сервиса в файле <name>.service.ts, по умолчанию помеченный @Injectable({ providedIn: 'root' }). Он не создаёт компоненты, модули или маршруты.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "services"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Вы выполняете: ng build --configuration production\nКаков главный эффект production-конфигурации?",
    "options": [
      "Она запускает dev-сервер в режиме watch",
      "Она собирает оптимизированный бандл (скомпилированный ahead-of-time, минифицированный), предназначенный для деплоя",
      "Она запускает модульные тесты",
      "Она генерирует новый каркас приложения"
    ],
    "correctIndex": 1,
    "explanation": "Production-конфигурация применяет оптимизации сборки, такие как AOT-компиляция и минификация, и записывает деплоимый вывод в dist. За запуск dev-сервера вместо этого отвечает ng serve.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Дан этот тест с fakeAsync:\n\n```\nfixture.detectChanges();\nconst button = fixture.nativeElement.querySelector('button');\nbutton.click();\ntick(1000);\nexpect(component.message).toBe('Saved');\nПочему перед ожиданием нужен tick(1000)?\n```",
    "options": [
      "tick кликает кнопку второй раз",
      "detectChanges уже запустил таймер",
      "Обработчик клика использует setTimeout, который срабатывает только при продвижении виртуального времени",
      "expect требует, чтобы прошла полная секунда в реальном времени"
    ],
    "correctIndex": 2,
    "explanation": "fakeAsync заменяет реальные таймеры виртуальными часами. tick(1000) продвигает эти часы, поэтому обратный вызов setTimeout на 1000 мс выполняется синхронно перед утверждением.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Дана эта настройка теста:\n\n```\nconst fixture = TestBed.createComponent(CounterComponent);\nconst el = fixture.debugElement.query(By.css('.count'));\n```\n\nЧто содержит el.nativeElement после detectChanges при count, равном 3?",
    "options": [
      "Экземпляр CounterComponent",
      "Строку '.count'",
      "DOM-элемент с классом count, рендерящий 3",
      "QueryList всех элементов button"
    ],
    "correctIndex": 2,
    "explanation": "By.css('.count') — предикат DebugElement, совпадающий с элементами с классом count. Его nativeElement — отрендеренный DOM-узел, чей текст показывает интерполированное значение 3.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Дан этот код:\n\n```\nconst a = signal(1);\nconst b = signal(10);\nconst total = computed(() => a() + untracked(() => b()));\nconsole.log(total());\nb.set(20);\nconsole.log(total());\n```\n\nЧто выводится?",
    "options": [
      "11, затем 11",
      "11, затем 21",
      "21, затем 21",
      "11, затем ошибка"
    ],
    "correctIndex": 0,
    "explanation": "untracked читает b без создания зависимости, поэтому изменение только b не инвалидирует значение computed. total остаётся 1 + 10 = 11 даже после b.set(20), пока не изменится a.",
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
    "question": "Дано это состояние компонента:\n\n```\nitems = signal([{ id: 1, done: false }]);\nitems.update(list => list.map(item => item.id === 1 ? { ...item, done: true } : item));\nЧему становится items()[0].done и является ли это новым массивом?\n```",
    "options": [
      "true, в том же массиве, изменённом на месте",
      "true, в новом массиве",
      "false, потому что update не может менять вложенные объекты",
      "Ошибка, потому что update работает только с числами"
    ],
    "correctIndex": 1,
    "explanation": "update заменяет значение сигнала возвращённым массивом. map создаёт новый массив и новый объект для переключённого элемента, поэтому items()[0].done равен true при другой ссылке на массив.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "state-management"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Дан этот код интероперабельности из компонента с input:\n\n```\nconst source = signal('server');\nconst draft = linkedSignal(() => source());\ndraft.set('typed');\nsource.set('server-2');\nЧто такое draft() после этого?\n```",
    "options": [
      "'typed'",
      "'server'",
      "'server-2'",
      "Ошибка, потому что linkedSignal только для чтения"
    ],
    "correctIndex": 2,
    "explanation": "linkedSignal записывается локально, но всякий раз, когда его источник меняется, он пересчитывается от исходного выражения. Изменение source после локального редактирования поэтому сбрасывает draft в 'server-2'.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Дан этот код интероперабельности:\n\n```\nconst clicks$ = new Subject<number>();\nconst last = toSignal(clicks$, { initialValue: 0 });\nconsole.log(last());\nclicks$.next(7);\nconsole.log(last());\n```\n\nЧто выводится?",
    "options": [
      "undefined, затем 7",
      "0, затем 7",
      "7, затем 7",
      "0, затем undefined, потому что Subject не поддерживаются"
    ],
    "correctIndex": 1,
    "explanation": "toSignal преобразует Observable в сигнал; initialValue предоставляет значение до первого испускания. Он читается как 0 изначально и 7 после испускания Subject.",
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
    "question": "Дан этот код:\n\n```\nconst count = signal(1);\nconst count$ = toObservable(count);\ncount$.subscribe(v => console.log(v));\ncount.set(2);\ncount.set(2);\n```\n\nЧто выводится?",
    "options": [
      "1, затем 2",
      "1, 2, затем снова 2",
      "Только 2",
      "Ничего, пока count не будет прочитан в шаблоне"
    ],
    "correctIndex": 0,
    "explanation": "toObservable испускает текущее значение при подписке и снова всякий раз, когда сигнал меняется на другое значение. Установка того же значения 2 дважды не создаёт второго уведомления (по умолчанию равенство Object.is).",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "observables"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Дан этот effect внутри компонента:\n\n```\nconst value = signal('initial');\nconst log: string[] = [];\neffect(() => { log.push('run ' + value()); });\nvalue.set('a');\nvalue.set('b');\n```\n\nЕсли предположить, что effect сбрасываются после каждого set, что в log?",
    "options": [
      "['run b']",
      "['run a', 'run b']",
      "[] потому что effect никогда не запускаются синхронно",
      "['run initial', 'run a', 'run b']"
    ],
    "correctIndex": 3,
    "explanation": "effect запускается один раз при создании и перезапускается всякий раз, когда меняется отслеживаемый сигнал, который он прочитал. При сбросе после каждого set начальное значение и оба обновления логируются по порядку.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Дан этот код компонента:\n\n```\nprivate destroyRef = inject(DestroyRef);\ninterval(1000).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.ticks++);\n```\n\nКомпонент уничтожается. Что происходит с ticks?",
    "options": [
      "Он перестаёт расти, потому что подписка завершается",
      "Он продолжает расти бесконечно",
      "Он растёт вдвое быстрее",
      "Он автоматически сбрасывается в ноль"
    ],
    "correctIndex": 0,
    "explanation": "takeUntilDestroyed завершает поток при уничтожении контекста DestroyRef, отписываясь от interval. Никакие дальнейшие испускания не достигают инкремента ticks.",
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
    "question": "Дан этот шаблон и начальные items ['a', 'b', 'c']:\n\n```\n@for (item of items; track $index) { <span>{{ item }}</span> }\n```\n\nЗатем items становится ['a', 'c']. Что рендерится и какие представления повторно используются?",
    "options": [
      "a, c — представления следуют за идентичностью каждого элемента",
      "a, b — среднее представление сохраняется",
      "a, c — старое второе представление повторно используется для c по позиции",
      "Ничего, потому что отслеживания $index недействительны после удаления"
    ],
    "correctIndex": 2,
    "explanation": "Отслеживание по $index привязывает представления к позиции, а не идентичности элемента. Представление второго слота повторно используется и теперь показывает c, поэтому локальное состояние представления остаётся с позицией, а не перемещается с элементом.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Дан этот шаблон:\n\n```\n@defer (on viewport) { <app-heavy /> }\n<button>Top</button>\n```\n\nКогда загружается app-heavy?",
    "options": [
      "Когда placeholder отложенного блока прокручивается в область просмотра",
      "Немедленно при первом рендере",
      "Через 1000 мс независимо от прокрутки",
      "Только когда нажат button"
    ],
    "correctIndex": 0,
    "explanation": "@defer (on viewport) откладывает загрузку блока, пока его placeholder не войдёт в область просмотра. До этого показывается только placeholder (или ничего).",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "lazy-loading"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Дан этот шаблон при status = 'loading':\n\n```\n@switch (status) {\n  @case ('ready') { <p>Done</p> }\n  @case ('loading') { <p>Wait</p> }\n  @default { <p>Unknown</p> }\n}\n```\n\nЧто рендерится?",
    "options": [
      "<p>Wait</p>",
      "<p>Done</p>",
      "<p>Unknown</p>",
      "Все три абзаца"
    ],
    "correctIndex": 0,
    "explanation": "@switch сравнивает выражение с каждым @case через строгое равенство (===) и рендерит первый совпавший блок. 'loading' совпадает со вторым case, поэтому рендерится только <p>Wait</p>.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Даны isActive = true и level = 'hot':\n\n```\n<div [ngClass]=\"['base', isActive ? 'on' : 'off', level]\"></div>\n```\n\nКакие классы получает div?",
    "options": [
      "base, off, hot",
      "Только base",
      "base, on, hot",
      "base, on, isActive"
    ],
    "correctIndex": 2,
    "explanation": "ngClass принимает массив строк имён классов; тернарные ветки вносят только выбранную строку. Результат — base, on и hot.",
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
    "question": "Дано width = 42:\n\n```\n<div [ngStyle]=\"{ width: width + 'px', opacity: 0.5 }\"></div>\n```\n\nКакие инлайн-стили применяются?",
    "options": [
      "width: 42 и opacity: '0.5px'",
      "width: 42px и opacity: 0.5",
      "Только width: '42px', opacity игнорируется",
      "width: 42px, opacity: 0.5px"
    ],
    "correctIndex": 1,
    "explanation": "ngStyle применяет каждую запись объекта как инлайн-стиль. У width уже есть строковый суффикс px — '42px', а opacity принимает безразмерное число 0.5.",
    "docUrl": "https://angular.dev/guide/attribute-directives",
    "topics": [
      "attribute-directives",
      "data-binding"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Дана эта директива, используемая как <button appConfirm>Save</button>:\n\n```\n@Directive({ selector: '[appConfirm]', standalone: true })\nexport class ConfirmDirective {\n  @HostListener('click')\n  onClick() { this.confirmed = true; }\n}\n```\n\nЧто происходит при клике на кнопку?",
    "options": [
      "Запускается onClick, и confirmed становится true",
      "В DOM создаётся новая кнопка",
      "Директива удаляется с элемента",
      "Angular выбрасывает ошибку, потому что HostListener нужен ngModel"
    ],
    "correctIndex": 0,
    "explanation": "@HostListener('click') регистрирует слушателя на host-элементе (кнопке). Клик по ней вызывает onClick, который устанавливает confirmed в true.",
    "docUrl": "https://angular.dev/guide/directives",
    "topics": [
      "directives",
      "host-binding"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Дан шаблон компонента карточки:\n\n```\n<section><header><ng-content select=\"[title]\"></ng-content></header><ng-content></ng-content></section>\nИ использование:\n<app-card><h1 title>Hi</h1><p>Body</p></app-card>\n```\n\nЧто рендерится в header?",
    "options": [
      "<p>Body</p>",
      "И h1, и p",
      "Пустой header, потому что select нужен ng-container",
      "<h1 title>Hi</h1>"
    ],
    "correctIndex": 3,
    "explanation": "ng-content с select=\"[title]\" проецирует в header только узлы light DOM, совпадающие с [title]. Остающийся <p> попадает в голый слот ng-content.",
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
    "question": "Дан этот компонент:\n\n```\n@Component({ template: '<p #msg>Hi</p>' })\nexport class DemoComponent {\n  msg = viewChild.required<ElementRef>('msg');\n  ngAfterViewInit() { console.log(this.msg().nativeElement.textContent); }\n}\n```\n\nЧто выводится?",
    "options": [
      "'Hi'",
      "undefined, потому что required-запросы никогда не разрешаются",
      "Ошибка, потому что viewChild нельзя использовать в ngAfterViewInit",
      "Экземпляр DemoComponent"
    ],
    "correctIndex": 0,
    "explanation": "viewChild.required разрешается в элемент #msg, как только представление существует, поэтому в ngAfterViewInit его nativeElement.text равен 'Hi'. Required-запросы выбрасывают ошибку, если элемент отсутствует в этот момент.",
    "docUrl": "https://angular.dev/guide/components/viewchild",
    "topics": [
      "viewchild",
      "lifecycle-hooks"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Дан этот потомок:\n\n```\n@Component({ selector: 'app-user', template: '{{ id() }}' })\nexport class UserComponent { id = input.required<number>(); }\nИ этот шаблон родителя: <app-user></app-user>\n```\n\nЧто происходит на этапе сборки?",
    "options": [
      "Потомок рендерится с id, равным undefined",
      "Потомок рендерится с 0 по умолчанию",
      "Ошибка времени выполнения только при вызове id()",
      "Ошибка компиляции, потому что обязательный input id не предоставлен"
    ],
    "correctIndex": 3,
    "explanation": "input.required делает input обязательным; компилятор сообщает об ошибке, когда шаблон создаёт компонент без привязки этого input, вместо того чтобы оставить его undefined.",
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
    "question": "Даны этот родитель и потомок:\n\n```\n@Component({ selector: 'app-meter', template: '<button (click)=\"changed.emit(5)\">Set</button>' })\nexport class MeterComponent { changed = output<number>(); }\nРодитель: <app-meter (changed)=\"level = $event\"></app-meter>\n```\n\nlevel начинается с 0. После одного клика чему равен level?",
    "options": [
      "0, потому что output() только для чтения",
      "Экземпляр MeterComponent",
      "Ошибка, потому что output нужен EventEmitter",
      "5"
    ],
    "correctIndex": 3,
    "explanation": "Потомок испускает число 5 из выхода changed; привязка родителя присваивает $event (5) в level. output() создаёт OutputEmitterRef, чей emit() отправляет значения слушателям.",
    "docUrl": "https://angular.dev/tutorials/learn-angular/7-inputs-and-outputs",
    "topics": [
      "inputs-outputs",
      "components"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Дан потомок OnPush с @Input() user и код родителя:\n\n```\nthis.user.name = 'Grace';\nthis.cdr.markForCheck();\n```\n\nЧто происходит при следующей проверке?",
    "options": [
      "Ничего не рендерится, потому что OnPush игнорирует markForCheck",
      "Потомок рендерит Grace, потому что markForCheck планирует его несмотря на ту же ссылку",
      "Потомок рендерит старое имя, пока ссылка не изменится",
      "Angular выбрасывает ошибку, потому что input должны быть сигналами"
    ],
    "correctIndex": 1,
    "explanation": "markForCheck помечает поддерево OnPush как грязное, поэтому оно проверяется при следующем проходе, даже если ссылка на input не изменилась. Затем рендерится изменённое имя Grace.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "inputs-outputs"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Дан компонент OnPush, чей обработчик кнопки выполняется внутри setTimeout:\n\n```\nsetTimeout(() => { this.message = 'Done'; this.cdr.markForCheck(); }, 500);\n```\n\nЧто рендерится после срабатывания таймера?",
    "options": [
      "Done, потому что markForCheck планирует проверку",
      "Старое сообщение, потому что таймеры никогда не запускают проверки",
      "Ошибка, потому что OnPush запрещает setTimeout",
      "Done только если вместо этого вызвать detectChanges"
    ],
    "correctIndex": 0,
    "explanation": "Вне зоны/асинхронного конвейера изменение свойства само по себе не планирует проверку для OnPush. markForCheck помечает компонент, поэтому следующий проход обнаружения изменений рендерит 'Done'.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "```\nДано zoneless-приложение (provideZonelessChangeDetection) и обработчик кнопки, вызывающий count.update(v => v + 1) на сигнале, отображаемом в шаблоне:\n```\n\nЧто обновляет представление после клика?",
    "options": [
      "Zone.js патчит событие клика для запуска обнаружения",
      "Обработчик должен вручную вызвать detectChanges",
      "Ничего не обновляется до навигации по маршруту",
      "Изменение сигнала уведомляет Angular и планирует проверку компонента"
    ],
    "correctIndex": 3,
    "explanation": "В zoneless-приложениях записи в сигналы напрямую уведомляют планировщик. Обновление сигнального count поэтому помечает потребителей как грязных и перерендеривает новое значение без Zone.js.",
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
    "question": "Дан этот код серверно рендерящегося компонента:\n\n```\nconstructor() { this.isBrowser = isPlatformBrowser(inject(PLATFORM_ID)); }\nШаблон: @if (isBrowser) { <span>client</span> } @else { <span>server</span> }\n```\n\nЧто рендерится во время серверного рендера?",
    "options": [
      "<span>client</span>",
      "<span>server</span>",
      "Оба span",
      "Ошибка гидратации, потому что @if не поддерживается на сервере"
    ],
    "correctIndex": 1,
    "explanation": "PLATFORM_ID равен 'server' во время SSR, поэтому isPlatformBrowser возвращает false и рендерится ветка @else. Тот же компонент рендерит клиентскую ветку в браузере.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "control-flow"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Дан тест, вызывающий TestBed.createComponent, а затем читающий fixture.componentInstance.title РАНЬШЕ fixture.detectChanges():\nШаблон — '<h1>{{ title }}</h1>', а title = 'Hello'.\nЧто содержит fixture.nativeElement.textContent в этот момент?",
    "options": [
      "'Hello', потому что createComponent рендерит немедленно",
      "'{{ title }}' как буквальный текст",
      "Ошибка, потому что componentInstance недоступен до detectChanges",
      "'' (пусто), потому что шаблон ещё не отрендерен"
    ],
    "correctIndex": 3,
    "explanation": "createComponent создаёт экземпляр компонента, но не рендерит его шаблон. Вызов detectChanges() запускает обнаружение изменений, чтобы h1 показал 'Hello'.",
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
    "question": "В консоли браузера с установленным Angular DevTools:\n\n```\nconst el = document.querySelector('[appHighlight]');\nng.getDirective(el);\n```\n\nЧто это возвращает?",
    "options": [
      "Экземпляр корневого компонента",
      "Список всех маршрутов",
      "Экземпляр NgZone",
      "Экземпляр HighlightDirective, прикреплённый к этому элементу"
    ],
    "correctIndex": 3,
    "explanation": "ng.getDirective возвращает экземпляр директивы, созданный на данном элементе, или null, если ничего не совпало. Это отладочный помощник DevTools для проверки состояния директивы.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "directives"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Дана эта анимация:\n\n```\ntrigger('shrink', [\n  state('small', style({ transform: 'scale(1)' })),\n  state('big', style({ transform: 'scale(2)' })),\n  transition('small <=> big', animate('200ms'))\n])\n```\n\nПривязанное состояние меняется с 'small' на 'big'. Что происходит?",
    "options": [
      "Элемент удаляется из DOM",
      "Имена состояний добавляются как CSS-классы",
      "Ошибка, потому что состояния не могут разделять переходы",
      "Элемент анимирует свой transform от scale(1) к scale(2) за 200 мс"
    ],
    "correctIndex": 3,
    "explanation": "Переход '<=>' совпадает с изменениями в любом направлении между small и big. Изменение привязанного значения на 'big' анимирует transform между двумя объявленными стилями за 200 мс.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Дан этот код NgRx:\n\n```\nexport const addTodo = createAction('[Todos] Add', props<{ text: string }>());\nconst reducer = createReducer(initialState, on(addTodo, (state, { text }) => ({ todos: [...state.todos, text] })));\nstore.dispatch(addTodo({ text: 'milk' }));\n```\n\nКаковы todos нового состояния?",
    "options": [
      "Предыдущие todos плюс добавленный 'milk'",
      "['milk'] независимо от предыдущего состояния",
      "Без изменений, потому что редьюсеры не могут читать props действия",
      "Ошибка, потому что createAction нужен редьюсер"
    ],
    "correctIndex": 0,
    "explanation": "dispatch отправляет действие addTodo с его prop text; совпадающий обработчик on() в редьюсере возвращает новое состояние, чьи todos распространяют старый массив плюс 'milk'.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Что происходит, если компонент с standalone: false объявлен в NgModule, который нигде его не импортирует?",
    "options": [
      "Он просто недоступен в шаблонах, потому что одно объявление не делает его видимым для других модулей",
      "Angular автоматически загружает его как корневой компонент",
      "Он неявно становится standalone-компонентом",
      "Он автоматически добавляется в таблицу маршрутов роутера"
    ],
    "correctIndex": 0,
    "explanation": "Объявление компонента в NgModule делает его доступным для bootstrap или для шаблонов этого модуля. Если только модуль не экспортирует его, а другой модуль не импортирует его, потребляющие шаблоны не могут использовать его селектор.",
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
    "question": "Какова цель паттерна forRoot() на библиотечном NgModule?",
    "options": [
      "Хранить определения маршрутов библиотеки",
      "Пометить модуль как лениво загружаемый",
      "Однократно регистрировать провайдеры библиотеки, обычно в корневом модуле или провайдерах окружения, чтобы сервисы настраивались для всего приложения",
      "Объявлять сразу каждый компонент библиотеки"
    ],
    "correctIndex": 2,
    "explanation": "forRoot() возвращает метаданные модуля с провайдерами, предназначенными для корневого инжектора. Так библиотеки, как RouterModule, настраивают синглтон-сервисы ровно один раз для всего приложения.",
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
    "question": "Почему общий компонент должен быть перечислен в exports NgModule, чтобы другой модуль мог его использовать?",
    "options": [
      "Exports — это публичный API модуля; одних imports недостаточно, чтобы сделать его объявления видимыми импортёрам",
      "Потому что неэкспортированные компоненты удаляются при сборке",
      "Потому что imports регистрируют только маршруты",
      "Потому что Angular требует алфавитного порядка экспорта"
    ],
    "correctIndex": 0,
    "explanation": "Объявления модуля по умолчанию приватны. Только экспортированные объявления становятся видимыми модулям, импортирующим этот модуль, что сохраняет явность границ модулей.",
    "docUrl": "https://angular.dev/guide/modules",
    "topics": [
      "modules",
      "components"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Как лениво загружаемый NgModule влияет на область сервисов, которые он предоставляет?",
    "options": [
      "Все его провайдеры принудительно помещаются в корневой инжектор",
      "Его сервисы нельзя внедрить нигде",
      "Он создаёт дочерний инжектор окружения, поэтому его провайдеры могут быть отдельными экземплярами от корневых",
      "Он отключает внедрение зависимостей для всего приложения"
    ],
    "correctIndex": 2,
    "explanation": "Ленивая загрузка загружает инжектор фичи по требованию. Провайдеры, зарегистрированные там, ограничены этим инжектором, поэтому ленивая фича может получить собственный экземпляр сервиса с providedIn: 'any'.",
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
    "question": "Что такое объект EnvironmentProviders, возвращаемый provideRouter или provideHttpClient?",
    "options": [
      "Список селекторов компонентов",
      "Набор провайдеров, зарегистрированных на уровне окружения приложения, а не внутри дерева компонентов",
      "Конфигурация серверного рендера",
      "Route guard, запускающийся перед bootstrap"
    ],
    "correctIndex": 1,
    "explanation": "EnvironmentProviders — это провайдеры для областей EnvironmentInjector — корня приложения или ленивой фичи, — а не областей ElementInjector (компонентных). Функциональные API provide* возвращают их.",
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
    "question": "Что делает ViewEncapsulation.None со стилями компонента?",
    "options": [
      "Помещает стили в shadow DOM",
      "Полностью отключает стили компонента",
      "Оставляет стили глобальными, применяя их ко всему документу везде, где совпадают селекторы",
      "Ограничивает стили сгенерированными атрибутами, как по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "При инкапсуляции None CSS компонента не переписывается и не ограничивается, а ведёт себя как глобальный CSS. Это полезно для намеренно глобальных стилей, но рискует утечкой в другие компоненты.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Что такое host-директива, объявленная через hostDirectives в метаданных @Component или @Directive?",
    "options": [
      "Директива, запускающаяся только на сервере",
      "Директива без собственного шаблона, которая должна оборачивать потомков",
      "Существующая директива, скомпонованная на host, так что host-компонент или host-директива получают её поведение и input или output",
      "Привязка host-элемента, записанная в CSS"
    ],
    "correctIndex": 2,
    "explanation": "hostDirectives компонует другие директивы на тот же host-элемент и может выставлять выбранные input и output через host. Она повторно использует поведение директивы без наследования.",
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
    "question": "Может ли директива объявлять сигнальный input с input() так же, как компонент?",
    "options": [
      "Нет, директивы должны использовать только декораторы @Input",
      "Да, директивы поддерживают те же сигнальные API input() и output() в своём классе",
      "Да, но только внутри ngOnInit",
      "Нет, input — это возможность только для компонентов"
    ],
    "correctIndex": 1,
    "explanation": "Standalone-директивы и компоненты разделяют сигнальные API input/output. Класс директивы может объявлять сигналы input() и реактивно читать их, как компонент.",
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
    "question": "Что делает резервное содержимое внутри <ng-content>fallback</ng-content> при проецировании содержимого?",
    "options": [
      "Оно рендерится всегда, выше проецируемого содержимого",
      "Оно проецирует содержимое во вложенные дочерние компоненты",
      "Оно рендерится только когда родитель не проецирует узлы в этот слот",
      "Оно удаляет проецируемое содержимое, не прошедшее запрос select"
    ],
    "correctIndex": 2,
    "explanation": "Содержимое между тегами ng-content — это содержимое по умолчанию (резервное), показываемое, когда в этот слот не назначены узлы light DOM. Как только узлы проецируются, резервное содержимое заменяется ими.",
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
    "question": "Как создать экземпляр компонента программно вне шаблона в современном Angular?",
    "options": [
      "Внедрять альтернативы ComponentFactoryResolver, такие как createComponent через Injector/ViewContainerRef, или использовать помощники bootstrap ApplicationRef для динамического рендера",
      "Добавить его в массив маршрутов",
      "Объявить его в index.html",
      "Вызвать new MyComponent(), и Angular его подхватит"
    ],
    "correctIndex": 0,
    "explanation": "Динамические компоненты создаются через API, поддерживаемый инжектором (например, ViewContainerRef.createComponent), чтобы Angular подключил input, обнаружение изменений и уничтожение. Прямое создание класса компонента через new обходит жизненный цикл фреймворка.",
    "docUrl": "https://angular.dev/guide/components",
    "topics": [
      "components",
      "dependency-injection"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Что даёт exportAs в метаданных @Directive директивы?",
    "options": [
      "Переменные-ссылки на шаблон могут ссылаться на экземпляр директивы по этому экспортированному имени, например #menu=\"matMenu\"",
      "Экспортирует директиву из NgModule",
      "Делает директиву standalone",
      "Переименовывает селектор директивы"
    ],
    "correctIndex": 0,
    "explanation": "exportAs именует значение, которое должна получить переменная-ссылка на шаблон, когда переменная помещена на элемент с этой директивой. Без него переменной является DOM-элемент.",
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
    "question": "Что делает оператор безопасной навигации ?. в интерполяции, например {{ user?.address?.city }}, когда user равен null?",
    "options": [
      "Рендерит пустой текст и короткозамыкает остаток цепочки вместо выбрасывания ошибки",
      "Выбрасывает TypeError, как обычный доступ к свойству",
      "Рендерит строку 'null'",
      "Останавливает обнаружение изменений для шаблона"
    ],
    "correctIndex": 0,
    "explanation": "Оператор ?. возвращает null/undefined для всей цепочки, когда левая сторона nullish, что интерполяция рендерит как пустой текст. Остальные обращения к свойствам в этой цепочке пропускаются.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "data-binding"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "В шаблонном выражении как оператор пайпа связывается относительно тернарного выражения?",
    "options": [
      "Пайпы связываются крепче всего, всегда применяясь ко всему тернарному выражению",
      "Тернарное связывается крепче пайпов во всех случаях",
      "Пайп применяется ко всему предшествующему выражению, поэтому a ? b : c | pipe пайпит только ветку c, если не использовать скобки",
      "Пайпы нельзя использовать рядом с тернарными"
    ],
    "correctIndex": 2,
    "explanation": "Шаблонные пайпы имеют низкий приоритет: value | pipe применяется после вычисления value. Чтобы пайпить результат тернарного, оберните его: (a ? b : c) | pipe.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "pipes"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Как async pipe взаимодействует с компонентом OnPush, когда нижележащий Observable испускает?",
    "options": [
      "AsyncPipe помечает представление для проверки при испускании, поэтому шаблоны OnPush с ним обновляются",
      "AsyncPipe ничего не делает для OnPush; нужен ручной detectChanges",
      "Компоненты OnPush не могут использовать async pipe",
      "Observable должен быть Subject, чтобы async pipe работал"
    ],
    "correctIndex": 0,
    "explanation": "Когда async pipe получает новое значение, он вызывает markForCheck на своём host-представлении. Поэтому {{ value$ | async }} корректно обновляется внутри компонентов OnPush.",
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
    "question": "Что управляет аргумент display у пайпа currency?",
    "options": [
      "Показывается ли в выводе код валюты, её символ или пользовательская строка, например 'EUR '",
      "Количество дробных разрядов",
      "Локаль, используемая для форматирования",
      "Округляется ли значение"
    ],
    "correctIndex": 0,
    "explanation": "currency принимает код и аргумент display ('code', 'symbol', 'narrowSymbol' или пользовательскую строку). digitsInfo отдельно управляет целочисленными и дробными разрядами.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Что делает аргумент timezone у пайпа date для значения метки времени?",
    "options": [
      "Меняет календарную систему",
      "Преобразует момент во времени в этот часовой пояс перед форматированием, например 'UTC' или 'America/New_York'",
      "Добавляет фиксированное смещение в часах числом",
      "Делает пайп нечистым"
    ],
    "correctIndex": 1,
    "explanation": "Третий аргумент пайпа date — идентификатор часового пояса (или смещение). Указание 'UTC' форматирует момент в UTC; без него используется локальная зона выполнения.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Что делает i18nPlural (пайп plural) с числовым значением и объектом сопоставления?",
    "options": [
      "Преобразует число в его форму множественного числа в английском",
      "Повторяет текст столько раз, сколько значение",
      "Выбирает шаблонную строку, чей ключ совпадает со значением, с откатом к 'other'",
      "Проверяет, что число больше единицы"
    ],
    "correctIndex": 2,
    "explanation": "i18nPlural принимает счётчик и сопоставление, такое как { zero: 'none', one: 'one item', other: '# items' }. Заполнитель '#' заменяется числом, а 'other' обязателен как откат.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Почему standalone-пайп не работает в шаблоне компонента, пока его не импортируют?",
    "options": [
      "Пайпы всегда должны быть объявлены в NgModule",
      "Angular разрешает в шаблонах только встроенные пайпы",
      "Пайп нужно перечислить в providers",
      "Standalone-пайпы доступны шаблону только через массив imports компонента"
    ],
    "correctIndex": 3,
    "explanation": "Как и standalone-директивы, standalone-пайп становится доступен в шаблоне данного компонента только когда этот компонент его импортирует. У standalone-компонентов нет глобального реестра пайпов.",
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
    "question": "Что означает providedIn: 'platform' для внедряемого сервиса?",
    "options": [
      "Он доступен только во время серверного рендера",
      "Он создаётся один раз на компонент",
      "Его нельзя внедрить в сервисы",
      "Сервис предоставляется в платформенном инжекторе, разделяемом приложениями, загруженными на той же платформе"
    ],
    "correctIndex": 3,
    "explanation": "Провайдеры на уровне платформы — синглтоны выше корневого инжектора приложения. Они редки и в основном используются собственными платформенными сервисами Angular.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Для чего используется APP_INITIALIZER?",
    "options": [
      "Route guard для корневого маршрута",
      "Регистрация мульти-провайдерных функций, запускающихся перед bootstrap приложения, обычно для загрузки конфигурации",
      "HTTP-интерцептор, запускающийся первым",
      "Хук жизненного цикла, заменяющий ngOnInit"
    ],
    "correctIndex": 1,
    "explanation": "APP_INITIALIZER принимает функции, возвращающие void, Promise или Observable; bootstrap ожидает их (включая асинхронные инициализаторы) перед рендером корневого компонента. Зависимости можно внедрить в фабрику.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "services"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Что делает @SkipSelf в объявлении зависимости конструктора?",
    "options": [
      "Полностью пропускает зависимость, внедряя undefined",
      "Регистрирует сервис в корневом инжекторе",
      "Заставляет инжектор искать зависимость начиная с родительского инжектора вместо текущего",
      "Делает зависимость необязательной"
    ],
    "correctIndex": 2,
    "explanation": "@SkipSelf (или { skipSelf: true } в inject()) обходит провайдер локального инжектора и разрешает зависимость от предков. Он используется, чтобы достичь провайдера на уровне родителя с тем же токеном.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "decorators"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "В чём разница между ElementInjector и EnvironmentInjector?",
    "options": [
      "ElementInjector — только для тестов",
      "ElementInjector ограничивает провайдеры узлом дерева компонентов и его потомками; EnvironmentInjector ограничивает провайдеры окружением приложения или ленивой фичи",
      "EnvironmentInjector — только для SSR",
      "Это один и тот же инжектор под двумя именами"
    ],
    "correctIndex": 1,
    "explanation": "Провайдеры компонентов и директив живут в элементных инжекторах, привязанных к дереву компонентов, а провайдеры окружения (provideRouter, корневые сервисы) живут в инжекторах окружения. Видимость течёт от инжекторов окружения к элементным, а не наоборот.",
    "docUrl": "https://angular.dev/guide/di",
    "topics": [
      "dependency-injection",
      "components"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Когда нужен декоратор конструктора @Inject(token) вместо обычного типизированного параметра?",
    "options": [
      "Всякий раз, когда сервис — providedIn root",
      "Только для сервисов, используемых директивами",
      "Только в тестах",
      "Когда токен зависимости не является классовым типом параметра, например InjectionToken, строковый токен или абстрактный класс"
    ],
    "correctIndex": 3,
    "explanation": "TypeScript испускает классовый тип как токен для обычных параметров. @Inject переопределяет этот токен, что требуется для значений InjectionToken, интерфейсов (у которых нет рантайм-класса) и абстрактных токенов.",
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
    "question": "Что означает pathMatch: 'prefix' у маршрута (значение по умолчанию) для сопоставления?",
    "options": [
      "Маршрут совпадает только с целыми URL точно",
      "Маршрут совпадает, когда URL начинается с его пути, позволяя оставшиеся сегменты потребить дочерним маршрутам",
      "Маршрут совпадает, когда любой сегмент содержит текст пути",
      "Маршруты с префиксом не могут иметь потомков"
    ],
    "correctIndex": 1,
    "explanation": "При префиксном сопоставлении /admin/settings совпадает с путём 'admin' и оставляет 'settings' потомкам. Поэтому маршрутам с пустым путём обычно нужен pathMatch: 'full', чтобы не поглощать каждый URL.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Во что превращаются во время выполнения параметры маршрута Angular в URL, например /user/:id?",
    "options": [
      "Свойства компонента с числовым типом",
      "Параметры запроса, слитые в путь",
      "Только часть объекта data маршрута",
      "Записи (строки) в paramMap снапшота ActivatedRoute и в Observable paramMap"
    ],
    "correctIndex": 3,
    "explanation": "Параметры пути захватываются по имени сегмента и предоставляются строками через ActivatedRoute.paramMap (и snapshot.paramMap). Они отличаются от queryParamMap и от статических данных маршрута.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Что защищает guard CanDeactivate?",
    "options": [
      "Вход в лениво загружаемый модуль",
      "Само сопоставление сегмента маршрута",
      "Выход из маршрута или компонента на основании проверки, такой как несохранённые изменения формы",
      "HTTP-ответы"
    ],
    "correctIndex": 2,
    "explanation": "CanDeactivate консультируется перед тем, как роутер покинет текущий компонент; возврат false отменяет навигацию прочь. Обычно он спрашивает компонент, может ли тот отбросить своё состояние.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "routing"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Почему функциональный guard может просто вызывать inject() без guard на основе класса?",
    "options": [
      "Guard запускаются до инициализации DI, поэтому inject мокается",
      "inject() работает везде без контекста",
      "Функциональные guard выполняются в контексте внедрения, предоставляемом роутером",
      "Только guard на основе класса могут использовать DI"
    ],
    "correctIndex": 2,
    "explanation": "CanActivateFn и подобные вызываются роутером внутри контекста внедрения, поэтому inject(AuthService) разрешает зависимость внутри них обычным образом. Это заменило шаблонные guard-классы обычными функциями.",
    "docUrl": "https://angular.dev/guide/routing/route-guards",
    "topics": [
      "guards",
      "dependency-injection"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Что управляет пользовательская стратегия повторного использования маршрутов (RouteReuseStrategy)?",
    "options": [
      "Какие ленивые чанки предзагружаются",
      "Порядок guard маршрутов",
      "Заголовки кэша HTTP",
      "Отсоединяет ли навигация прочь и позже повторно прикрепляет представление маршрутизируемого компонента вместо его уничтожения и пересоздания"
    ],
    "correctIndex": 3,
    "explanation": "RouteReuseStrategy решает, отсоединяется ли (кэшируется) поддерево компонента маршрута при уходе и повторно прикрепляется при возврате, сохраняя его состояние. Стратегия по умолчанию всегда уничтожает и пересоздаёт.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "standalone"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Что меняет опция observe: 'response' у HttpClient?",
    "options": [
      "Делает запрос синхронным",
      "Отключает интерцепторы для этого запроса",
      "Возвращает Promise вместо Observable",
      "Observable испускает полный HttpResponse со статусом, заголовками и телом вместо только тела"
    ],
    "correctIndex": 3,
    "explanation": "По умолчанию HttpClient испускает только разобранное тело. observe: 'response' испускает полный объект HttpResponse; observe: 'events' также испускает события прогресса HttpEvent.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Почему интерцептор должен клонировать запрос перед изменением его заголовков?",
    "options": [
      "Клонирование включает серверный рендер запроса",
      "Объекты HttpRequest заморожены браузером",
      "HttpRequest неизменяем, поэтому изменения требуют req.clone({...}), возвращающего новый запрос",
      "Интерцепторы не могут получить исходный запрос"
    ],
    "correctIndex": 2,
    "explanation": "HttpRequest рассматривает свои поля (включая заголовки и параметры) как неизменяемые. clone() создаёт изменённую копию, которая передаётся в next.handle(); изменение оригинала не дало бы эффекта.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Что меняет provideHttpClient(withFetch()) в бэкенде, используемом HttpClient?",
    "options": [
      "Используется fetch API браузера вместо бэкенда XMLHttpRequest по умолчанию",
      "Отключает интерцепторы",
      "Заставляет запросы возвращать Promise",
      "Работает только во время SSR"
    ],
    "correctIndex": 0,
    "explanation": "withFetch() заменяет бэкенд XHR на HttpBackend, реализованный через fetch. Интерцепторы и Observable API ведут себя так же.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "standalone"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Что происходит с выполняющимся запросом HttpClient, когда его подписка отписывается?",
    "options": [
      "Запрос отменяется, и дальнейшие значения не доставляются этому подписчику",
      "Запрос продолжается, и его ответ автоматически кэшируется",
      "Angular повторяет его трижды",
      "В компоненте выбрасывается ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Observable HttpClient холодные и привязаны к подписке. Отписка прерывает нижележащий XHR/fetch и завершает поток, поэтому takeUntilDestroyed предотвращает случайные обратные вызовы после уничтожения.",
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
    "question": "Что делает система schematic Angular CLI при запуске команды generate?",
    "options": [
      "Запускает schematic: программу, создающую или изменяющую файлы проекта по шаблонам и опциям",
      "Компилирует приложение для production",
      "Запускает dev-сервер",
      "Генерирует таблицу маршрутов из компонентов"
    ],
    "correctIndex": 0,
    "explanation": "Schematics — это повторно используемые программы преобразования файлов. ng generate component запускает компонентный schematic, применяя шаблоны и опции CLI для создания файлов.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Что делает ng generate module feature --route feature иначе, чем обычный ng generate module feature?",
    "options": [
      "Автоматически делает модуль standalone",
      "Также создаёт маршрутный модуль для фичи и регистрирует для неё ленивый маршрут в маршрутах приложения",
      "Генерирует компонент с именем FeatureComponent",
      "Добавляет модуль в index.html"
    ],
    "correctIndex": 1,
    "explanation": "Передача --route создаёт маршрутный модуль фичи и подключает запись ленивой загрузки loadChildren в маршрутах приложения. Без флага создаётся только обычная оболочка NgModule.",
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
    "question": "В конфигурации workspace Angular что описывают разделы projects и targets в angular.json?",
    "options": [
      "Только цвета темы UI",
      "Список установленных npm-пакетов",
      "Маршруты HTTP-прокси",
      "Projects — это приложения/библиотеки в workspace; targets — команды (build, serve, test) с их билдерами и опциями"
    ],
    "correctIndex": 3,
    "explanation": "angular.json объявляет каждый проект и его architect targets, такие как build и serve, каждый из которых указывает на билдер с опциями и конфигурациями, такими как production.",
    "docUrl": "https://angular.dev/tools/cli",
    "topics": [
      "angular-cli",
      "standalone"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Что делает включение autoDetectChanges в тесте TestBed?",
    "options": [
      "Заставляет TestBed автоматически запускать обнаружение изменений после стабилизации асинхронной работы вместо ручных вызовов detectChanges()",
      "Рендерит компонент без конфигурации TestBed",
      "Заменяет необходимость в утверждениях",
      "Включает SSR в тестах"
    ],
    "correctIndex": 0,
    "explanation": "При включённом autoDetectChanges TestBed запускает обнаружение изменений после стабилизации задач зоны, поэтому тестам не нужны явные вызовы fixture.detectChanges() на каждом шаге. Ручные вызовы по-прежнему работают.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "change-detection"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "В чём главная разница между fakeAsync (виртуальное время) и ожиданием реального асинхронного завершения в тестах?",
    "options": [
      "fakeAsync заменяет таймеры и микротаски виртуальными часами, которые tick() продвигает синхронно",
      "fakeAsync запускает код на сервере",
      "Реальные асинхронные тесты не могут использовать HttpClient",
      "fakeAsync отключает обнаружение изменений"
    ],
    "correctIndex": 0,
    "explanation": "fakeAsync патчит setTimeout и интервалы в мок-планировщик; tick(ms) немедленно запускает созревшие обратные вызовы без реального ожидания. Тестам для таймеров debounce обычно нужен этот контроль.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "rxjs"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Что проверяет HttpTestingController.verify() в конце теста?",
    "options": [
      "Что не было HTTP-запросов, которых тест не ожидал и не сбросил",
      "Что каждый ожидаемый запрос использовал конкретный заголовок",
      "Что сервис вернул Observable",
      "Что TestBed был настроен с imports"
    ],
    "correctIndex": 0,
    "explanation": "verify() проваляет тест, если остались невыполненные мок-запросы, никогда не сопоставленные с expectOne, expectNone или match. Он ловит запросы, утекающие за конец спека.",
    "docUrl": "https://angular.dev/guide/testing",
    "topics": [
      "testing",
      "http-client"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Почему действия NgRx должны нести простые сериализуемые полезные нагрузки?",
    "options": [
      "Потому что редьюсеры могут получать только примитивы",
      "Действия записываются и воспроизводятся DevTools; функции или экземпляры классов ломают путешествие во времени и сериализацию",
      "Потому что createAction требует JSON",
      "Потому что effect не могут обрабатывать объекты"
    ],
    "correctIndex": 1,
    "explanation": "NgRx рассматривает действия как сериализуемые события в истории стора. Сохранение полезных нагрузок в виде обычных данных включает путешествие во времени Redux DevTools и избегает устаревших ссылок на изменяемые объекты.",
    "docUrl": "https://angular.dev/guide/state-management",
    "topics": [
      "ngrx",
      "state-management"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Что гарантирует мемоизированный селектор в NgRx (createSelector)?",
    "options": [
      "Кэширует действия в localStorage",
      "Его функция проектора перезапускается только когда меняется результат одного из его входных селекторов",
      "Запускает редьюсер для каждого действия",
      "Подписывается на стор за вас"
    ],
    "correctIndex": 1,
    "explanation": "createSelector мемоизирует по своим входам: если выбранные срезы неизменны по ссылке, предыдущий результат возвращается без перезапуска проектора. Это сохраняет производные данные дешёвыми и стабильными по ссылке.",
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
    "question": "Какова роль значения привязки [@trigger] на элементе шаблона?",
    "options": [
      "Отключает анимацию для этого элемента",
      "Добавляет CSS-класс с именем триггера",
      "Привязывает элемент управления формы к анимации",
      "Называет состояние триггера анимации, с которым сопоставляются переходы элемента"
    ],
    "correctIndex": 3,
    "explanation": "Запись [@fade]=\"state\" связывает элемент с триггером fade; значение выражения выбирает, какие определения state() и transition() применяются.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Что управляют query() и stagger() внутри анимации Angular?",
    "options": [
      "query() выбирает дочерние элементы для ключевых кадров, а stagger() последовательно смещает задержки их анимации",
      "Они предзагружают ленивые компоненты",
      "Они упорядочивают guard маршрутов",
      "Они объединяют HTTP-запросы в пакеты"
    ],
    "correctIndex": 0,
    "explanation": "query(':enter') собирает входящие дочерние элементы и применяет следующие шаги к каждому; обёртка их в stagger('50ms', ...) задерживает анимацию каждого последующего элемента на 50 мс.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Что такое риск несоответствия гидратации при SSR и как разработчики обычно его избегают?",
    "options": [
      "Несоответствие невозможно, потому что SSR отключает обнаружение изменений",
      "Если серверно отрендеренный DOM отличается от начального рендера клиента, гидратация может завершиться неудачей; браузерный код ограждайте проверками isPlatformBrowser",
      "Разработчики должны рендерить всё дважды вручную",
      "Гидратация не совпадает только по маршрутам, а не по шаблонам"
    ],
    "correctIndex": 1,
    "explanation": "Гидратация повторно использует серверный DOM и ожидает, что первый рендер клиента создаст ту же структуру. Использование PLATFORM_ID и isPlatformBrowser для браузерных API сохраняет начальный клиентский рендер выровненным с серверным HTML.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Что делает TransferState в серверно рендерящемся приложении Angular?",
    "options": [
      "Переносит маршруты между серверным и клиентским роутерами",
      "Переносит данные, полученные на сервере (например, HTTP-ответы), клиенту, чтобы они не были повторно запрошены во время гидратации",
      "Хранит состояние формы в cookies",
      "Синхронизирует сообщения WebSocket"
    ],
    "correctIndex": 1,
    "explanation": "Во время SSR HttpClient может хранить подходящие ответы в TransferState; на клиенте те же запросы обслуживаются из этого кэша вместо повторного обращения к сети во время гидратации.",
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
    "question": "Что записывает профилировщик Angular DevTools?",
    "options": [
      "Только времена HTTP-запросов",
      "Историю навигации роутера",
      "Запуски обнаружения изменений по компонентам: как часто проверялся каждый компонент и сколько длились кадры",
      "Размеры скомпилированных шаблонов"
    ],
    "correctIndex": 2,
    "explanation": "Профилировщик захватывает выполнение обнаружения изменений за сеанс записи, выделяя компоненты, проверяемые часто или дорого, — полезно для обнаружения пропусков OnPush и ненужных проверок.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "change-detection"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Как Angular DevTools может помочь, когда директива, кажется, не применяется?",
    "options": [
      "Он автоматически добавляет директиву к элементу",
      "Его инспектор директив показывает директивы, присутствующие на выбранном элементе, с их input и состоянием",
      "Он компилирует шаблоны в браузере",
      "Он перечисляет все CSS-классы в приложении"
    ],
    "correctIndex": 1,
    "explanation": "Выбор элемента в DevTools перечисляет компонент и директивы, созданные Angular для него, с раскрываемыми свойствами. Если вашей директивы нет в этом списке, неверна проводка селектора или импорта.",
    "docUrl": "https://angular.dev/tools/devtools",
    "topics": [
      "devtools",
      "directives"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "В формах, управляемых шаблоном, когда элемент управления NgModel становится touched или dirty?",
    "options": [
      "Touched после того как пользователь покинул поле или оно помечено; dirty после того как пользователь отредактировал значение",
      "Touched только при отправке",
      "Dirty когда свойство компонента меняется из кода",
      "Оба устанавливаются при сбросе формы"
    ],
    "correctIndex": 0,
    "explanation": "Элементы управления, управляемые шаблоном, отслеживают взаимодействие как реактивные: печатание пользователя устанавливает dirty, уход из поля устанавливает touched. Программное изменение базового свойства обновляет значение, но не dirty.",
    "docUrl": "https://angular.dev/guide/forms",
    "topics": [
      "template-driven-forms",
      "forms"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Что меняет non-nullable FormControl в типах значений реактивных форм?",
    "options": [
      "Принуждает все валидаторы запускаться синхронно",
      "Его тип значения исключает null, и reset() требует или повторно использует начальное значение вместо принятия null",
      "Делает каждый элемент управления обязательным",
      "Отключает patchValue на группе"
    ],
    "correctIndex": 1,
    "explanation": "Non-nullable FormControl<T> сообщает значение: T вместо T | null, поэтому выражения получают точные типы. Затем reset() нуждается в значении (или откатывается к начальному значению), а не принимает null.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Что производит Validators.compose([v1, v2])?",
    "options": [
      "Валидатор, проходящий, если любой из потомков проходит",
      "Один валидатор, запускающий оба и объединяющий их объекты ошибок, возвращающий null если оба проходят",
      "Асинхронный валидатор",
      "FormGroup, содержащую два элемента управления"
    ],
    "correctIndex": 1,
    "explanation": "compose объединяет функции валидаторов в одну; ошибки всех неудавшихся валидаторов объединяются в один объект ValidationErrors.",
    "docUrl": "https://angular.dev/guide/forms/validation",
    "topics": [
      "validators",
      "reactive-forms"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Когда выполняются асинхронные валидаторы FormControl относительно синхронных валидаторов?",
    "options": [
      "Асинхронные валидаторы всегда запускаются первыми",
      "Только после прохождения синхронных валидаторов; если синхронная валидация уже не проходит, асинхронные валидаторы пропускаются",
      "Асинхронные валидаторы запускаются только при отправке",
      "Они запускаются параллельно в случайном порядке"
    ],
    "correctIndex": 1,
    "explanation": "Angular сначала запускает синхронные валидаторы; если они производят ошибки, элемент управления INVALID, и асинхронные валидаторы не запускаются. Когда синхронная проходит, запускаются асинхронные валидаторы, и статус становится PENDING, пока они не разрешатся.",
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
    "question": "Даны items = [{ id: 2, name: 'b' }, { id: 1, name: 'a' }] и этот шаблон:\n\n```\n@for (item of items; track item.id) { <span>{{ item.name }}</span> }\n```\n\nЧто рендерится?",
    "options": [
      "a затем b",
      "Ошибка, потому что id должны быть отсортированы",
      "b затем a",
      "1 затем 2"
    ],
    "correctIndex": 2,
    "explanation": "@for итерирует в порядке массива и использует track item.id только для идентичности сопоставления представлений между обновлениями. Порядок рендера следует за массивом: сначала b, затем a.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "control-flow",
      "templates"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Дан этот шаблон при user = { name: 'Ada' }:\n\n```\n@let displayName = user.name.toUpperCase();\n<p>{{ displayName }}</p><p>{{ displayName }}</p>\n```\n\nЧто рендерится в обоих абзацах?",
    "options": [
      "Ada в первом и ADA во втором",
      "Ошибка, потому что @let должен оборачивать элементы",
      "Буквальный текст displayName",
      "ADA"
    ],
    "correctIndex": 3,
    "explanation": "@let объявляет локальный для шаблона алиас выражения, вычисляемый в текущем представлении. displayName равен 'ADA' везде, где на него ссылаются в этой области.",
    "docUrl": "https://angular.dev/guide/templates/control-flow",
    "topics": [
      "templates",
      "control-flow"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Дано message = 'Hello World' и этот шаблон:\n\n```\n{{ message | lowercase | slice:0:5 }}\n```\n\nЧто рендерится?",
    "options": [
      "Hello",
      " hello",
      "HELLO",
      "hello"
    ],
    "correctIndex": 3,
    "explanation": "Пайпы выстраиваются в цепочку слева направо: lowercase создаёт 'hello world', затем slice:0:5 сохраняет первые пять символов 'hello'.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Дан этот шаблон, рендерящийся в локали en-US:\n\n```\n{{ '2026-06-15T23:30:00Z' | date:'yyyy-MM-dd HH:mm':'UTC' }}\n```\n\nКакой текст появляется?",
    "options": [
      "2026-06-15 19:30",
      "2026-06-16 23:30",
      "2026-06-15 23:30",
      "Ошибка, потому что date нужен объект Date"
    ],
    "correctIndex": 2,
    "explanation": "Пайп date принимает ISO-строки и преобразует момент во времени в заданный часовой пояс UTC перед форматированием по шаблону. 23:30 UTC 15 июня форматируется именно так, как показано.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Дано amount = 7.5 и этот шаблон:\n\n```\n{{ amount | currency:'USD':'symbol':'1.0-0' }}\n```\n\nЧто рендерится в en-US?",
    "options": [
      "$8",
      "$7.50",
      "USD7",
      "$7"
    ],
    "correctIndex": 0,
    "explanation": "digitsInfo '1.0-0' означает как минимум один целочисленный разряд и ноль дробных разрядов. 7.5 округляется до 8 и показывается с символом $ без десятичных знаков.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "templates"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Даны этот код и шаблон:\n\n```\nconst status$ = new Subject<string>();\nШаблон: {{ status$ | async }}\nstatus$.next('Ready');\n```\n\nЧто показывает шаблон после испускания?",
    "options": [
      "Ready",
      "Ничего, пока Subject не завершится",
      "Текст 'undefined'",
      "Ошибка, потому что async нужен BehaviorSubject"
    ],
    "correctIndex": 0,
    "explanation": "Async pipe подписывается и рендерит каждое испускание; 'Ready' показывается сразу как только Subject его испустит. Ему не нужны BehaviorSubject или завершение.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "observables"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Дано grade = 'B' и этот шаблон:\n\n```\n<div [ngSwitch]=\"grade\">\n  <span *ngSwitchCase=\"'A'\">Excellent</span>\n  <span *ngSwitchCase=\"'B'\">Good</span>\n  <span *ngSwitchDefault>Other</span>\n</div>\n```\n\nЧто рендерится?",
    "options": [
      "Excellent",
      "Other",
      "Все три span",
      "Good"
    ],
    "correctIndex": 3,
    "explanation": "ngSwitch рендерит *ngSwitchCase, значение которого строго равно выражению switch. 'B' совпадает со вторым case, поэтому появляется только Good.",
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
    "question": "Дан этот шаблон:\n\n```\n<ng-template #row let-value=\"val\">{{ value }}</ng-template>\n<ng-container *ngTemplateOutlet=\"row; context: { val: 'loaded' }\"></ng-container>\n```\n\nЧто рендерится?",
    "options": [
      "Пустой outlet, потому что контексту нужен let- на host",
      "loaded",
      "Буквальный текст val",
      "Ошибка, потому что ngTemplateOutlet не может передавать строки"
    ],
    "correctIndex": 1,
    "explanation": "ngTemplateOutlet создаёт экземпляр #row с данным объектом контекста. let-value=\"val\" шаблона привязывает запись val контекста, поэтому рендерится 'loaded'.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "templates"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Дан этот host пользовательской структурной директивы:\n\n```\n<ng-template appRepeat [appRepeatTimes]=\"2\"><li>Item</li></ng-template>\nИ директива дважды вызывает viewContainer.createEmbeddedView(templateRef) в начальной настройке ngOnChanges. Сколько элементов <li> появляется?\n```",
    "options": [
      "1, потому что встроенные представления разделяют одну копию",
      "2",
      "0, потому что createEmbeddedView нужен ng-content",
      "Ошибка, потому что структурные директивы не могут повторять шаблоны"
    ],
    "correctIndex": 1,
    "explanation": "Каждый вызов createEmbeddedView из одного TemplateRef создаёт независимое встроенное представление. Два вызова рендерят две копии <li>.",
    "docUrl": "https://angular.dev/guide/structural-directives",
    "topics": [
      "structural-directives",
      "directives"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Дан этот шаблон:\n\n```\n<ng-container *ngIf=\"isLoading; else readyTemplate\">Loading</ng-container>\n<ng-template #readyTemplate>Ready</ng-template>\nПри isLoading = false что рендерится?\n```",
    "options": [
      "Loading (текст ng-container сам не рендерится)",
      "И Loading, и Ready",
      "Ошибка, потому что else нужен *ngIf на настоящем элементе",
      "Ready"
    ],
    "correctIndex": 3,
    "explanation": "ng-container не рендерит собственного DOM-элемента; его содержимое показывается только когда условие истинно. При false создаётся экземпляр else-шаблона #readyTemplate и показывается Ready.",
    "docUrl": "https://angular.dev/guide/templates",
    "topics": [
      "templates",
      "structural-directives"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Дана эта настройка FormBuilder:\n\n```\nconst form = fb.group({ email: fb.control('', [Validators.required]), age: fb.control(0) });\n```\n\nЧто такое form.valid изначально?",
    "options": [
      "true, потому что fb.control по умолчанию валиден",
      "Исключение, потому что fb.control нужен nonNullable",
      "false, потому что обязательный элемент управления email пуст",
      "true пока email не тронут"
    ],
    "correctIndex": 2,
    "explanation": "Обязательный элемент управления email начинается пустым, поэтому невалиден, и группа невалидна. Помощники билдера не меняют семантику валидаторов.",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Дан обязательный элемент управления, который не тронут и невалиден, с этой логикой шаблона:\n\n```\n@if (control.touched && control.invalid) { <p>Required</p> }\n```\n\nЧто рендерится до любого взаимодействия?",
    "options": [
      "Ничего",
      "Required",
      "Значение элемента управления",
      "Ошибка, потому что touched только для чтения"
    ],
    "correctIndex": 0,
    "explanation": "Условие @if требует touched, равного true. Нетронутый невалидный элемент управления поэтому пока не показывает сообщение об ошибке.",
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
    "question": "Дана эта настройка вложенного массива:\n\n```\nconst order = new FormGroup({ lines: new FormArray([new FormControl('pen')]) });\n(order.get('lines') as FormArray).push(new FormControl('book'));\n```\n\nЧто такое order.value?",
    "options": [
      "{ lines: ['pen'] }",
      "['pen', 'book']",
      "{ lines: ['pen', 'book'] }",
      "{ lines: 'penbook' }"
    ],
    "correctIndex": 2,
    "explanation": "Добавление элемента управления в FormArray lines добавляет его к значению вложенной группы. Значение группы — объект, чей массив lines равен ['pen', 'book'].",
    "docUrl": "https://angular.dev/guide/reactive-forms",
    "topics": [
      "reactive-forms",
      "forms"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Дан этот input, управляемый шаблоном:\n\n```\n<input name=\"query\" [(ngModel)]=\"query\" (ngModelChange)=\"query = $event.trim()\">\nПользователь печатает '  hi  ' (с пробелами). Что такое query после этого?\n```",
    "options": [
      "'hi'",
      "'  hi  ' без изменений",
      "undefined, потому что ngModelChange только для чтения",
      "Ошибка, потому что два обработчика не могут разделять ngModel"
    ],
    "correctIndex": 0,
    "explanation": "ngModelChange испускает при каждом обновлении на уровне нажатия клавиши, и обработчик обрезает испущенную строку в query. Двусторонний ngModel плюс явный обработчик ngModelChange — поддерживаемая комбинация.",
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
    "question": "Дан этот шаблон:\n\n```\n<a [routerLink]=\"['/search']\" [queryParams]=\"{ q: term, page: 1 }\">Go</a>\nПри term = 'angular' какой href создаёт ссылка?\n```",
    "options": [
      "/search/angular?page=1",
      "/search (queryParams игнорируются)",
      "angular*q=1",
      "/search?q=angular&page=1"
    ],
    "correctIndex": 3,
    "explanation": "routerLink строит путь из массива, а queryParams добавляет закодированные записи строки запроса. Итоговый URL — /search?q=angular&page=1.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "templates"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Дан компонент, активированный на /product/9, и этот код в ngOnInit:\n\n```\nconst id = this.route.snapshot.paramMap.get('id');\n```\n\nЧто такое id?",
    "options": [
      "9 (число)",
      "'9' (строка)",
      "undefined пока paramMap не испустит",
      "Весь снапшот"
    ],
    "correctIndex": 1,
    "explanation": "snapshot.paramMap синхронно даёт текущие параметры маршрута строками. Это чтение на момент времени, в отличие от Observable paramMap, испускающего при последующих навигациях.",
    "docUrl": "https://angular.dev/guide/routing",
    "topics": [
      "routing",
      "observables"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Дан этот guard:\n\n```\nexport const checkoutGuard: CanActivateFn = () => inject(AuthService).user$.pipe(map(user => user ? true : inject(Router).parseUrl('/login')));\n```\n\nДля неавторизованного пользователя что происходит?",
    "options": [
      "Навигация блокируется без перенаправления",
      "Навигация перенаправляется на /login, когда поток авторизации испускает пользователя null",
      "Навигация проходит после завершения потока",
      "Функция guard выбрасывает ошибку внедрения"
    ],
    "correctIndex": 1,
    "explanation": "Возврат UrlTree из guard перенаправляет вместо отмены. Здесь map превращает пользователя null в parseUrl('/login'), поэтому роутер переходит туда; авторизованный пользователь даёт true, и активация продолжается.",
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
    "question": "Дан этот код:\n\n```\nthis.http.post<{ id: number }>('/api/users', { name: 'Ada' }).subscribe(res => console.log(res.id));\nСервер отвечает 201 с телом JSON { \"id\": 5 }. Что выводится и какое тело было отправлено?\n```",
    "options": [
      "201, тело не отправлялось",
      "Напечатан объект { id: 5 } и строка запроса name=Ada",
      "Ошибка, потому что post нужны HttpHeaders",
      "5, с телом запроса { name: 'Ada' } в JSON"
    ],
    "correctIndex": 3,
    "explanation": "post по умолчанию отправляет объект, сериализованный как JSON, и испускает разобранное тело ответа. Поэтому res.id равен 5.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "observables"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Дан этот интерцептор:\n\n```\nexport const tenantInterceptor: HttpInterceptorFn = (req, next) =>\n  next(req.clone({ url: req.url + '?tenant=acme' }));\nСервис вызывает http.get('/api/items'). Какой URL запрашивается?\n```",
    "options": [
      "/api/items?tenant=acme&tenant=acme",
      "/api/items (url только для чтения)",
      "Ошибка, потому что clone не может менять url",
      "/api/items?tenant=acme"
    ],
    "correctIndex": 3,
    "explanation": "clone() может заменить url (или добавить параметры через HttpParams). Клонированный запрос с добавленным параметром tenant доходит до бэкенда.",
    "docUrl": "https://angular.dev/guide/http/interceptors",
    "topics": [
      "interceptors",
      "http-client"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Дан этот код:\n\n```\nthis.http.get('/api/flaky').pipe(retry(2)).subscribe({ next: v => console.log('ok'), error: () => console.log('failed') });\n```\n\nСервер дважды завершается с 500, затем успешно. Что выводится?",
    "options": [
      "ok",
      "failed",
      "ok, ok",
      "Ничего, потому что retry сначала нужен catchError"
    ],
    "correctIndex": 0,
    "explanation": "retry(2) повторно подписывается на холодный Observable HttpClient ещё до двух раз после ошибок. Третья попытка проходит, поэтому next один раз логирует 'ok', и ошибка не достигает подписчика.",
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
    "question": "Дан CounterService, предоставляемый в корне, и этот родительский компонент:\n\n```\n@Component({ standalone: true, providers: [CounterService], template: '<app-child></app-child><app-child></app-child>' })\n```\n\nОба потомка внедряют CounterService. Сколько экземпляров они разделяют?",
    "options": [
      "Один экземпляр, ограниченный этим родительским компонентом (разделяемый обоими потомками)",
      "Два экземпляра, по одному на потомка",
      "Ноль, потому что providers полностью затеняют root",
      "Один глобальный корневой экземпляр, разделяемый всем приложением"
    ],
    "correctIndex": 0,
    "explanation": "Провайдер, перечисленный на компоненте, создаёт экземпляр в области инжектора этого компонента. Потомки разделяют этот ограниченный экземпляр, отличный от корневого синглтона, используемого в других местах.",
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
    "question": "Дан этот input потомка:\n\n```\nwidth = input(0, { transform: numberAttribute });\nИ шаблон родителя: <app-box width=\"42px\"></app-box>\nЧто такое width() внутри потомка?\n```",
    "options": [
      "42",
      "'42px'",
      "Ошибка, потому что numberAttribute нужна привязка",
      "NaN"
    ],
    "correctIndex": 3,
    "explanation": "numberAttribute преобразует входящее значение через Number(value). Number('42px') равен NaN, потому что вся строка должна быть числовой, поэтому width() равен NaN; обычный width=\"42\" дал бы 42.",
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
    "question": "Дан этот потомок:\n\n```\nprice = input.required<number>();\ntotal = computed(() => this.price() * 2);\nИ родитель привязывает [price]=\"10\", а позже меняет на 15. Что возвращает total() после изменения?\n```",
    "options": [
      "20, потому что computed запускается только один раз",
      "undefined, потому что input не могут питать computed",
      "10",
      "30"
    ],
    "correctIndex": 3,
    "explanation": "Computed-сигналы отслеживают сигнальные input, которые они читают. Когда price меняется на 15, total пересчитывается и возвращает 30.",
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
    "question": "Дан этот код:\n\n```\nconst theme = signal('light');\nconst log: string[] = [];\neffect(() => { log.push(theme()); untracked(() => log.push('seen')); });\nЕсли предположить начальный сброс, затем theme.set('dark') и ещё один сброс, что в log?\n```",
    "options": [
      "['light', 'seen']",
      "['light', 'seen', 'dark', 'seen']",
      "['dark', 'seen']",
      "['light', 'dark']"
    ],
    "correctIndex": 1,
    "explanation": "Чтение theme() отслеживает его, поэтому effect запускается изначально и снова после set('dark'). Неотслеживаемый push не добавляет зависимость, но всё равно выполняется при каждом запуске, давая обе записи на запуск.",
    "docUrl": "https://angular.dev/guide/effects",
    "topics": [
      "effects",
      "signals"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Дан компонент-потомок с проецируемым бейджем:\nРодитель: <app-card><span #badge>New</span></app-card>\n\n```\nПотомок: badge = contentChild<ElementRef>('badge');\nВ ngAfterContentInit вызов console.log(this.badge()?.nativeElement.textContent);\n```\n\nЧто выводится?",
    "options": [
      "undefined, потому что проецируемое содержимое нельзя запрашивать",
      "'New'",
      "Имя HTML-тега элемента 'span'",
      "Ошибка, потому что contentChild нужен @ContentChild"
    ],
    "correctIndex": 1,
    "explanation": "contentChild запрашивает проецируемое содержимое light DOM и разрешается перед ngAfterContentInit. Span #badge был спроецирован родителем, поэтому его textContent 'New' логируется.",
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
    "question": "Дан класс компонента, логирующий в конструкторе и в ngOnChanges, ngOnInit и ngDoCheck, созданный привязкой родителя [title] при первом рендере:\nВ каком порядке логируется первый рендер?",
    "options": [
      "ngOnInit, конструктор, ngDoCheck, ngOnChanges",
      "ngDoCheck, ngOnInit, конструктор, ngOnChanges",
      "конструктор, ngOnChanges, ngOnInit, ngDoCheck",
      "конструктор, ngOnInit, ngDoCheck, ngOnChanges"
    ],
    "correctIndex": 2,
    "explanation": "Экземпляр сначала создаётся, затем начальная привязка input запускает ngOnChanges, затем один раз выполняется ngOnInit, а ngDoCheck запускается на том же первом проходе проверки.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "inputs-outputs"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Дан этот код в компоненте:\n\n```\nngAfterViewChecked() { this.label = 'changed during check'; }\nШаблон: {{ label }}\n```\n\nЧто скорее всего произойдёт в dev-режиме?",
    "options": [
      "Ничего, потому что ngAfterViewChecked безопасно запускается после рендера",
      "Представление молча обновляется каждый кадр",
      "ExpressionChangedAfterItHasBeenCheckedError, потому что привязка изменилась после проверки",
      "ngOnInit запускается снова, чтобы сбросить label"
    ],
    "correctIndex": 2,
    "explanation": "Запись привязанного свойства в ngAfterViewChecked может сделать отрендеренное значение отличающимся от того, что видела только что завершённая проверка. Проверка Angular в dev-режиме обнаруживает это и выбрасывает ExpressionChangedAfterItHasBeenCheckedError.",
    "docUrl": "https://angular.dev/guide/lifecycle-hooks",
    "topics": [
      "lifecycle-hooks",
      "change-detection"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Дан этот код:\n\n```\nconst subject = new ReplaySubject<number>(2);\nsubject.next(1); subject.next(2); subject.next(3);\nsubject.subscribe(v => console.log(v));\n```\n\nЧто выводится?",
    "options": [
      "1, 2, затем 3",
      "2, затем 3",
      "Только 3",
      "Ничего, потому что ReplaySubject сначала нужно завершение"
    ],
    "correctIndex": 1,
    "explanation": "ReplaySubject(2) буферизует последние два испускания. Поздний подписчик немедленно получает буферизованные 2 и 3 по порядку.",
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
    "question": "Дан этот код:\n\n```\nconst subject = new AsyncSubject<string>();\nsubject.subscribe(v => console.log('got', v));\nsubject.next('draft');\nsubject.next('final');\nconsole.log('before complete');\nsubject.complete();\n```\n\nЧто выводится по порядку?",
    "options": [
      "got draft, got final",
      "before complete, затем got final",
      "Только before complete",
      "got final, before complete"
    ],
    "correctIndex": 1,
    "explanation": "AsyncSubject ничего не испускает до complete(), а затем только своё последнее значение. Поэтому синхронное 'before complete' логируется первым, после него — 'got final'.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "subjects",
      "rxjs"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Дан этот поток:\n\n```\nconst searches$ = new Subject<string>();\nsearches$.pipe(switchMap(q => of('results for ' + q))).subscribe(v => console.log(v));\nsearches$.next('a');\nsearches$.next('ab');\n```\n\nЧто выводится?",
    "options": [
      "Только results for ab",
      "results for a, results for ab, results for a",
      "Ничего, потому что of() синхронен в switchMap",
      "results for a, затем results for ab"
    ],
    "correctIndex": 3,
    "explanation": "При синхронных внутренних Observable каждая подписка switchMap завершается до прибытия следующего внешнего значения, поэтому логируются оба результата. При асинхронных внутренних первый был бы отменён.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Даны источники combineLatest: a$ испускает 1, затем 2, а b$ испускает 'x', затем 'y', с подпиской до любого испускания:\nКакие комбинации испускаются, как только оба испустили хотя бы по одному разу?",
    "options": [
      "Только один массив в самом конце, когда оба завершатся",
      "Каждое значение как плоский слитый поток",
      "Ничего, пока оба не завершатся, затем один массив",
      "Каждое новое испускание из любого источника переиспускает новейшую пару: [1,'x'], затем [2,'x'] или [1,'y'] в зависимости от порядка (плюс финальная пара с новейшим от каждого)"
    ],
    "correctIndex": 3,
    "explanation": "combineLatest ждёт, пока каждый источник испустит по одному разу, затем испускает свежий массив всякий раз, когда испускает любой источник, соединяя его с новейшими значениями остальных.",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Дан этот код:\n\n```\nforkJoin([of(1), of(2), of(3)]).subscribe(vals => console.log(vals));\n```\n\nЧто выводится?",
    "options": [
      "1, 2, 3 как три отдельных испускания",
      "[1, 2, 3] как один массив",
      "Ошибка, потому что forkJoin нужен HttpClient",
      "42 (сумма)"
    ],
    "correctIndex": 1,
    "explanation": "forkJoin испускает один массив последних значений, когда все источники завершатся. При of(1), of(2), of(3) единственное испускание — [1, 2, 3].",
    "docUrl": "https://angular.dev/guide/rx-library",
    "topics": [
      "rxjs",
      "observables"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Дан поисковый input, подключённый как:\n\n```\nthis.search.valueChanges.pipe(debounceTime(300), distinctUntilChanged()).subscribe(q => this.load(q));\n```\n\nПользователь быстро печатает 'a', затем 'an', затем 'ang', делает паузу, удаляет один символ, затем снова печатает его после ещё одной паузы.\nКогда запускается load?",
    "options": [
      "При каждом нажатии клавиши немедленно",
      "Только после отправки формы",
      "Никогда, потому что valueChanges нужна кнопка",
      "Один раз после паузы печати для 'ang' и снова позже, если дебаунсированное отличное значение изменится"
    ],
    "correctIndex": 3,
    "explanation": "debounceTime сворачивает быстрые нажатия в одно испускание после 300 мс тишины, а distinctUntilChanged подавляет последующее испускание, равное предыдущему дебаунсированному значению.",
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
    "question": "Даны этот чистый пайп и шаблон:\n\n```\n@Pipe({ name: 'summary', standalone: true })\nexport class SummaryPipe { transform(items: string[]) { return items.join(','); } }\nШаблон: {{ items | summary }}\nВыполняется items.push('c') без переприсваивания, затем снова обнаружение изменений. Что показывает шаблон?\n```",
    "options": [
      "Новую соединённую строку, включая c",
      "Ошибка, потому что пайпы нечисты по умолчанию",
      "Пустую строку, потому что push изменяет вход пайпа",
      "Старую соединённую строку, потому что чистый пайп не перезапускается для той же ссылки на массив"
    ],
    "correctIndex": 3,
    "explanation": "Чистые пайпы перезапускаются только при изменении ссылки на вход. Push в тот же массив сохраняет ссылку, поэтому ранее вычисленная строка остаётся на экране; присваивание items = [...items, 'c'] обновило бы её.",
    "docUrl": "https://angular.dev/guide/pipes",
    "topics": [
      "pipes",
      "change-detection"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Дано поле компонента OnPush message = 'before', отображаемое в его шаблоне, и этот код:\n\n```\nthis.cdr.detach();\nthis.message = 'after';\nthis.cdr.detectChanges();\n```\n\nЧто показывает шаблон?",
    "options": [
      "after, потому что detectChanges вручную запускает отсоединённое поддерево",
      "before, потому что detach отключает весь рендер",
      "Ошибка, потому что detectChanges сначала нужен reattach",
      "Ничего, потому что detach убирает компонент из DOM"
    ],
    "correctIndex": 0,
    "explanation": "detach() убирает поддерево из автоматических обходов обнаружения изменений, но ручной detectChanges() всё равно проверяет его синхронно. Поэтому обновлённое сообщение рендерится.",
    "docUrl": "https://angular.dev/guide/change-detection",
    "topics": [
      "change-detection",
      "components"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Дан этот код в zoned-приложении:\n\n```\nthis.ngZone.runOutsideAngular(() => {\n  setInterval(() => { this.outsideTicks++; }, 1000);\n});\n```\n\noutsideTicks отображается в шаблоне, но никогда не помечается. Что происходит с отображаемым значением?",
    "options": [
      "Оно автоматически обновляется каждую секунду",
      "Angular выбрасывает ошибку, потому что runOutsideAngular запрещает таймеры",
      "Оно остаётся устаревшим, потому что работа вне зоны не запускает обнаружение изменений",
      "Компонент уничтожается через секунду"
    ],
    "correctIndex": 2,
    "explanation": "runOutsideAngular не даёт таймеру планировать обратные вызовы зоны, поэтому проверка не запускается. Изменение outsideTicks меняет поле, но представление не обновляется, пока что-нибудь не пометит его для проверки.",
    "docUrl": "https://angular.dev/guide/zone",
    "topics": [
      "zone-js",
      "change-detection"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Дан SSR с включённым кэшем передачи HttpClient и сервис, выполняющий GET /api/config и на сервере, и на клиенте:\nЧто клиент делает для этого GET во время гидратации?",
    "options": [
      "Всегда заново запрашивает и заменяет серверное значение",
      "Получает ответ, кэшированный сервером из TransferState, без второго сетевого запроса",
      "Показывает ошибку, потому что HTTP только клиентский",
      "Отправляет кэшированный ответ обратно на сервер"
    ],
    "correctIndex": 1,
    "explanation": "Подходящие GET-ответы сериализуются в TransferState во время серверного рендера. На клиенте тот же URL во время гидратации обслуживается из этого кэша вместо повторения запроса.",
    "docUrl": "https://angular.dev/guide/ssr",
    "topics": [
      "ssr",
      "http-client"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Дана эта анимация внутри списка:\n\n```\ntransition('* => *', [\n  query(':enter', style({ opacity: 0 }), { optional: true }),\n  stagger(80, [animate('300ms', style({ opacity: 1 }))])\n])\n```\n\nТри элемента входят одновременно. Что происходит визуально?",
    "options": [
      "Все элементы анимируются вместе без стаггера",
      "Входящие элементы затухают один за другим с задержкой 80 мс каждый",
      "Список удаляется и повторно входит",
      "Ошибка, потому что query нужно имя триггера"
    ],
    "correctIndex": 1,
    "explanation": "query(':enter') выбирает входящие элементы, а stagger смещает анимацию каждого потомка на 80 мс, создавая каскадное затухание.",
    "docUrl": "https://angular.dev/guide/animations",
    "topics": [
      "animations",
      "templates"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Дан этот эффект NgRx:\n\n```\nload$ = createEffect(() =>\n  this.actions$.pipe(\n    ofType('[Users] Load'),\n    switchMap(() => this.userService.getAll().pipe(map(users => ({ type: '[Users] Load Success', users })), catchError(() => of({ type: '[Users] Load Fail' }))))\n  ));\nЧто вызывает dispatching('[Users] Load')?\n```",
    "options": [
      "Только лог в консоли, потому что effect не могут dispatch",
      "Вызов getAll() с последующим диспатчем действия Success или Fail обратно в стор",
      "Редьюсер синхронно запускается с пользователями",
      "HTTP-запрос, сделанный редьюсером"
    ],
    "correctIndex": 1,
    "explanation": "Effect слушает действие Load, переключается на HTTP Observable и отображает его результат в новое действие. dispatch: true по умолчанию отправляет действия Success/Fail обратно через стор.",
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
    "question": "Вы выполняете: ng generate pipe pipes/percent\nКакие файлы CLI создаёт в современном standalone-проекте?",
    "options": [
      "percent.component.ts с шаблоном",
      "percent.pipe.ts с standalone-классом @Pipe с именем 'percent'",
      "Маршрут для /percent",
      "NgModule, объявляющий PercentPipe в declarations"
    ],
    "correctIndex": 1,
    "explanation": "ng generate pipe создаёт класс PipeTransform в файле <name>.pipe.ts, в текущих версиях CLI по умолчанию standalone, готовый к импорту в компонент.",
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
    "question": "Дан этот тест:\n\n```\nconst service = TestBed.inject(DataService);\nconst spy = vi.spyOn(service, 'load').mockReturnValue(of('mocked'));\ncomponent.ngOnInit();\nexpect(spy).toHaveBeenCalled();\n```\n\nЧто проверяет утверждение шпиона?",
    "options": [
      "Что ngOnInit вызвал DataService.load (на внедрённом экземпляре синглтона)",
      "Что HTTP-бэкенд получил запрос",
      "Что load — чистая функция",
      "Что TestBed создал два экземпляра сервиса"
    ],
    "correctIndex": 0,
    "explanation": "TestBed.inject возвращает экземпляр из инжектора тестового окружения — тот же синглтон, который получает компонент. Шпион на нём поэтому перехватывает вызов компонента, и ожидание подтверждает, что ngOnInit его вызвал.",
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
    "question": "Дан этот standalone-компонент:\n\n```\n@Component({ standalone: true, imports: [CommonModule], template: '<p *ngIf=\"ready\">Ready</p>' })\nПри ready = true что рендерится?\n```",
    "options": [
      "Ошибка компиляции, потому что *ngIf запрещён в standalone-компонентах",
      "Ready",
      "Ничего, потому что CommonModule устарел",
      "Буквальный текст *ngIf"
    ],
    "correctIndex": 1,
    "explanation": "Standalone-компоненты могут импортировать классы NgModule, такие как CommonModule, чтобы получить их директивы. *ngIf из CommonModule затем работает в этом шаблоне, и ready = true показывает Ready.",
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
    "question": "Дан этот компонент:\n\n```\n@Component({ selector: 'app-editor', template: '<p>Editing</p>', host: { '(keydown.enter)': 'save()' } })\nexport class EditorComponent { save() { this.saved = true; } }\n```\n\nПользователь нажимает Enter, находясь в фокусе где угодно внутри host компонента. Что происходит?",
    "options": [
      "Enter печатается в текст абзаца",
      "Компонент уничтожается",
      "Ошибка, потому что host-событиям нужен только @HostListener",
      "Запускается save(), и saved становится true"
    ],
    "correctIndex": 3,
    "explanation": "Ключ метаданных host '(keydown.enter)' регистрирует привязку события на host-элементе с фильтром клавиши Enter. Нажатие Enter всплывает к host и вызывает save().",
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
    "question": "Дан этот сервис:\n\n```\n@Injectable({ providedIn: 'root' })\nexport class PollerService {\n  private intervalId = setInterval(() => this.tick(), 1000);\n  private destroyRef = inject(DestroyRef);\n  constructor() { this.destroyRef.onDestroy(() => clearInterval(this.intervalId)); }\n}\n```\n\nКорневой инжектор уничтожается. Что происходит?",
    "options": [
      "Сервис автоматически пересоздаётся",
      "Обратный вызов интервала очищается при уничтожении",
      "Интервал запускается в последний раз во время SSR",
      "Ошибка, потому что DestroyRef только для компонентов"
    ],
    "correctIndex": 1,
    "explanation": "DestroyRef.onDestroy регистрирует очистку для области инжектора сервиса. Когда эта область уничтожается, обратный вызов очищает интервал, поэтому tick() останавливается.",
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
    "question": "Дан этот код:\n\n```\nconst threshold = signal(10, { equal: (a, b) => Math.abs(a - b) < 2 });\nconst seen: number[] = [];\neffect(() => seen.push(threshold()));\nЕсли предположить сброс effect, выполняется threshold.set(11), затем threshold.set(20). Что в seen?\n```",
    "options": [
      "[10, 11, 20]",
      "[10, 20]",
      "[10]",
      "[11, 20]"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательская функция equal считает 11 равным 10 (разница < 2), поэтому потребители не уведомляются и effect не перезапускается. Установка 20 отличается, обновляя сигнал и перезапуская effect.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "computed-signals"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Дана эта пара родитель-потомок:\n\n```\nПотомок: value = model<string>('');\nШаблон родителя: <app-editor [(value)]=\"draft\"></app-editor>, draft = 'start'\nВнутри потомка выполняется value.set('typed'). Что такое draft в родителе после этого?\n```",
    "options": [
      "'start', потому что родители не могут записываться потомками",
      "Сам объект сигнальной модели",
      "'typed'",
      "undefined, потому что model нужен @Output"
    ],
    "correctIndex": 2,
    "explanation": "Input model() записываем и автоматически испускает выход valueChange при установке изнутри. Двусторонняя привязка [(value)] присваивает испущенное 'typed' обратно в draft родителя.",
    "docUrl": "https://angular.dev/guide/signals",
    "topics": [
      "signals",
      "inputs-outputs"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Дан этот код:\n\n```\nconst control = new FormControl('');\nconst values: string[] = [];\ncontrol.valueChanges.subscribe(v => values.push(v));\ncontrol.setValue('a');\ncontrol.setValue('a');\ncontrol.setValue('b');\n```\n\nЧто такое values?",
    "options": [
      "['a', 'b']",
      "['a', 'a', 'b']",
      "['a', 'b', 'b']",
      "[] потому что valueChanges нужен markAsDirty"
    ],
    "correctIndex": 1,
    "explanation": "valueChanges испускает при каждом вызове setValue при emitEvent: true по умолчанию, даже когда новое примитивное значение равно текущему. Подавление дублей, подобных второму 'a', требует оператора, такого как distinctUntilChanged().",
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
    "question": "Дан этот шаблон:\n\n```\n@for (user of users; track user.id) {\n  <app-row [user]=\"user\" />\n}\n```\n\nusers заменяется новым массивом с теми же id в обратном порядке, и каждый app-row — OnPush. Что происходит с компонентами строк?",
    "options": [
      "Каждая строка уничтожается и пересоздаётся",
      "Строки сохраняют старые позиции, потому что track игнорируется после первого рендера",
      "Существующие экземпляры строк повторно используются и переупорядочиваются в соответствии с новой последовательностью",
      "Angular выбрасывает ошибку дублирующегося ключа"
    ],
    "correctIndex": 2,
    "explanation": "Отслеживание по user.id привязывает встроенные представления по идентичности. Разворот массива переупорядочивает существующие представления строк (чьи input OnPush получают те же ссылки на объекты) вместо их пересоздания.",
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
    "question": "Дан этот standalone-компонент:\n\n```\n@Component({ standalone: true, imports: [UpperCasePipe], template: '{{ name | uppercase }}' })\nИ name = 'ada'. Что рендерится и что происходит при удалении UpperCasePipe из imports?\n```",
    "options": [
      "Сейчас ничего не рендерится, потому что пайпам нужны объявления в NgModule",
      "Удаление импорта только логирует предупреждение",
      "ada рендерится без изменений без пайпа",
      "Сейчас рендерится ADA; удаление импорта приводит к неудаче компиляции шаблона"
    ],
    "correctIndex": 3,
    "explanation": "Импорт standalone UpperCasePipe делает пайп uppercase доступным в этом шаблоне, поэтому 'ada' рендерится как 'ADA'. Без импорта неизвестный пайп становится ошибкой на этапе компиляции.",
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
    "question": "Дано приложение, загруженное с provideHttpClient(withInterceptors([authInterceptor, loggingInterceptor])), и компонент, вызывающий http.get('/api/me') без подписки:\nЧто на самом деле происходит?",
    "options": [
      "Ничего не отправляется, пока что-нибудь не подпишется, потому что HttpClient возвращает холодный Observable",
      "Запрос отправляется немедленно во время bootstrap",
      "authInterceptor запускается один раз при старте",
      "GET кэшируется и воспроизводится будущим подписчикам"
    ],
    "correctIndex": 0,
    "explanation": "Запросы HttpClient холодные: создание Observable ничего не делает. Интерцепторы и бэкенд запускаются только когда subscribe() (или async pipe/toSignal) активирует поток.",
    "docUrl": "https://angular.dev/guide/http",
    "topics": [
      "http-client",
      "interceptors",
      "observables"
    ]
  }
];
