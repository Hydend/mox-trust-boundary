// Everything here comes from the CV. Numbers are not rounded up or invented.

export type ReasonId = 'numbers' | 'ai' | 'bridge'

export const REASONS: Record<ReasonId, { n: number; title: string; text: string; proof: string }> = {
  numbers: {
    n: 1,
    title: 'Довожу до цифр, а не до презентации',
    text: 'Меня интересует не «внедрили», а «что изменилось в метрике». Правила, эксперименты и релизы я проверяю по данным.',
    proof: 'APARU: доля завершённых заказов выросла до 70%. Wolt: онбординг-гипотезы прошли A/B и раскатаны на все города Казахстана.',
  },
  ai: {
    n: 2,
    title: 'Знаю, где ИИ можно доверять, а где нет',
    text: 'Подключить модель умеют многие. Я определяю, какие шаги модель может вести сама, где нужен человек, и описываю сбои заранее.',
    proof: 'Astana Hub: LLM API, RAG, векторные БД, n8n — время обработки −50%. Свои проекты: агент клиники берёт цены только из базы, ассистент рекрутера не может отправить то, что не прошло проверку кодом.',
  },
  bridge: {
    n: 3,
    title: 'Говорю и на языке бизнеса, и на языке разработки',
    text: 'Превращаю размытые запросы в требования, которые можно проверить: user stories, критерии приёмки, правила, граничные случаи, спецификации API.',
    proof: 'Alseco: lead BA, внедрение AI в высоконагруженные системы государственного масштаба, крупные задачи от требования до релиза.',
  },
}

export type Variant = 'loft' | 'tower' | 'mid' | 'hub' | 'school' | 'office' | 'kiosk'

export type Company = {
  id: string
  name: string
  kind: string
  role: string
  period: string
  year: string
  variant: Variant
  /** Building body colour and accent. */
  color: string
  accent: string
  /** Building height as a share of the scene height. */
  height: number
  quote: string
  did: string[]
  skills: string[]
  metric: { value: string; label: string }
  reason?: ReasonId
  /** Side projects are small pavilions in the «project quarter». */
  project?: boolean
  stack?: string[]
}

export const COMPANIES: Company[] = [
  {
    id: 'uvu',
    name: 'UvU International',
    kind: 'IT-стартап',
    role: 'Senior Manager, Operations',
    period: '01.2021 — 08.2022',
    year: '2021',
    variant: 'loft',
    color: '#c9734f',
    accent: '#ffd9a8',
    height: 0.34,
    quote: 'Здесь всё начиналось с пустого листа.',
    did: ['Выстроил операционку стартапа с нуля: от логистики до отчётности', 'Считал прибыльность маршрутов и менял операционную модель по данным'],
    skills: ['Операции с нуля', 'Юнит-экономика', 'Отчётность'],
    metric: { value: '0 → 1', label: 'операционная модель с нуля' },
  },
  {
    id: 'wolt',
    name: 'Wolt',
    kind: 'Доставка еды',
    role: 'Product Analyst',
    period: '09.2022 — 09.2023',
    year: '2022',
    variant: 'tower',
    color: '#3d7fd1',
    accent: '#bfe3ff',
    height: 0.56,
    quote: 'Тут я научился спорить с данными, а не с людьми.',
    did: [
      'Отвечал за баланс спроса и курьеров в Астане, моделировал бонусы и выплаты',
      'Дашборды и регулярная отчётность по продуктовым метрикам в Looker Studio',
      'Онбординг-гипотезы через A/B-тесты — успешные раскатали на все города Казахстана',
    ],
    skills: ['A/B-тесты', 'Looker Studio', 'SQL', 'Продуктовые метрики'],
    metric: { value: 'KZ', label: 'изменения раскатаны на все города' },
  },
  {
    id: 'aparu',
    name: 'APARU',
    kind: 'Такси',
    role: 'Product Manager / Analyst',
    period: '10.2023 — 02.2024',
    year: '2023',
    variant: 'mid',
    color: '#e0a82e',
    accent: '#fff1c2',
    height: 0.44,
    quote: 'Переписал правила игры для водителей — и проверил, что они сработали.',
    did: [
      'Проанализировал поведение водителей и пересобрал правила бонусов и выплат',
      'Описал новую логику как явные правила и граничные случаи для разработки',
      'Проверил релиз против спецификации, вёл бэклог и конкурентный анализ',
    ],
    skills: ['Бизнес-правила', 'Граничные случаи', 'Приоритизация бэклога'],
    metric: { value: '70%', label: 'доля завершённых заказов' },
    reason: 'numbers',
  },
  {
    id: 'hub',
    name: 'Astana Hub',
    kind: 'Национальный IT-технопарк',
    role: 'Business Analyst, AI Transformation Team',
    period: '02.2024 — 05.2026',
    year: '2024',
    variant: 'hub',
    color: '#5b4fd6',
    accent: '#c9c2ff',
    height: 0.62,
    quote: 'Здесь я понял главное: важно не что модель умеет, а где ей нельзя доверять.',
    did: [
      'Писал требования к LLM-решениям: какие шаги модель ведёт сама, ожидаемое поведение, сбои',
      'Строил AI-процессы на LLM API, векторных БД и n8n — время обработки −50%',
      'Вёл Vibe Coding Studio: открытую программу по LLM API и агентам для резидентов',
      'Перепроектировал процессы в BPMN 2.0 — операционная эффективность +30%',
    ],
    skills: ['LLM API', 'RAG', 'Векторные БД', 'n8n', 'Промпт-дизайн', 'BPMN 2.0'],
    metric: { value: '−50%', label: 'время обработки документов и обращений' },
    reason: 'ai',
  },
  {
    id: 'epam',
    name: 'EPAM',
    kind: 'Курс',
    role: 'Business Analysis & Business Intelligence',
    period: '10.2025 — 06.2026',
    year: '2025',
    variant: 'school',
    color: '#4aa37a',
    accent: '#d2f5e3',
    height: 0.3,
    quote: 'Учиться, не останавливая работу.',
    did: ['Курс по бизнес-анализу и BI параллельно с работой', 'Методология BA: требования, моделирование, анализ разрывов'],
    skills: ['Gap-анализ', 'Use cases', 'BI-аналитика'],
    metric: { value: '9 мес', label: 'учёбы параллельно с работой' },
  },
  {
    id: 'alseco',
    name: 'Alseco',
    kind: 'АО · IT государственного масштаба',
    role: 'Lead Business Analyst',
    period: '05.2026 — сейчас',
    year: '2026',
    variant: 'office',
    color: '#2f8f9d',
    accent: '#c8f1f5',
    height: 0.58,
    quote: 'Здесь ИИ встраивается не в прототип, а в систему с огромной нагрузкой. Ошибка стоит дорого.',
    did: [
      'Внедряю AI в высоконагруженные системы государственного уровня: где модель снимет ручную работу, а где цена ошибки слишком высока',
      'Закрываю крупные задачи от первого требования до релиза: бизнес-правила, интеграции, поведение API',
      'ТЗ собираю по шаблону через ИИ; с фронтом, бэком и QA закрываем задачи обменом md-файлами и закрывающими документами',
    ],
    skills: ['AI в highload-системах', 'GovTech-масштаб', 'ИИ в работе команды', 'Крупные задачи end-to-end'],
    metric: { value: 'Gov', label: 'IT-системы государственного масштаба' },
    reason: 'bridge',
  },
]

// Own projects: built end to end, most of them with AI at the core. Facts are taken from each project's README.
export const PROJECTS: Company[] = [
  {
    id: 'kommo',
    project: true,
    name: 'ИИ-администратор клиники',
    kind: 'AI-агент + CRM',
    role: 'Веду сейчас: от базы знаний до интеграции с CRM',
    period: 'свой проект',
    year: 'AI',
    variant: 'kiosk',
    color: '#7c5cff',
    accent: '#d9ceff',
    height: 0.27,
    quote: 'Цена — только из прайса. Всё спорное — человеку.',
    did: [
      'Агент отвечает клиентам в WhatsApp, Instagram и Telegram и доводит до записи',
      'RAG по прайсам трёх филиалов: цена берётся из базы знаний, а не придумывается моделью',
      'Сам создаёт в Kommo CRM контакт, сделку, резюме диалога и задачу администратору; сложные случаи передаёт человеку',
    ],
    skills: ['RAG', 'Tool calling', 'CRM-интеграции'],
    stack: ['Python', 'FastAPI', 'OpenAI API', 'Kommo API', 'Docker'],
    metric: { value: '3', label: 'филиала в одной базе знаний' },
  },
  {
    id: 'recruiter',
    project: true,
    name: 'Ассистент рекрутера',
    kind: 'AI в Telegram',
    role: 'Сделал сам: сценарий, логика, защита от ошибок модели',
    period: 'свой проект',
    year: 'AI',
    variant: 'kiosk',
    color: '#e0607e',
    accent: '#ffd3de',
    height: 0.3,
    quote: 'Модель предлагает. Код решает, можно ли это отправить.',
    did: [
      'Отвечает кандидатам от аккаунта рекрутера по её сценарию: отклик, семь вопросов, передача на собеседование',
      'Правила без LLM отсекают группы, ботов и знакомых — модель вызывается только там, где она нужна',
      'Код проверяет каждое решение модели: спам игнорируется, выдуманный контакт не отправляется, непонятное уходит человеку',
    ],
    skills: ['Guardrails для LLM', 'Классификация диалогов', 'Telegram-автоматизация'],
    stack: ['Python', 'Qwen / Claude', 'pytest'],
    metric: { value: '5', label: 'слоёв от сообщения до ответа' },
  },
  {
    id: 'career-quest',
    project: true,
    name: 'Career Quest',
    kind: 'HackAlem AI · кейс Halyk Bank',
    role: 'Команда хакатона: продукт и AI-логика рекомендаций',
    period: 'хакатон',
    year: 'AI',
    variant: 'kiosk',
    color: '#1f9d6b',
    accent: '#c9f5e1',
    height: 0.33,
    quote: 'Рекомендация без объяснения — просто реклама курса.',
    did: [
      'Веб-приложение для развития сотрудников банка: где ты сейчас и чего не хватает до следующего грейда',
      'AI предлагает 1–3 следующих шага и объясняет каждый: какой разрыв закрывает и почему выбран',
      'Отдельный экран для HR: проседающие компетенции и сотрудники, которым нужна помощь',
    ],
    skills: ['Объяснимые рекомендации', 'Gap-анализ навыков', 'HR-аналитика'],
    metric: { value: '1–3', label: 'шага с объяснением вместо списка курсов' },
  },
  {
    id: 'prorab',
    project: true,
    name: 'Прораб Онлайн',
    kind: 'продукт для стройки',
    role: 'Сделал с AI-агентами: от ТЗ до прототипа',
    period: 'свой проект',
    year: 'PRO',
    variant: 'kiosk',
    color: '#f0a81c',
    accent: '#fff0c4',
    height: 0.26,
    quote: 'Одна светлая тема: этим пользуются на улице.',
    did: [
      'Рабочий снимает фото и видео или наговаривает голосом — отчёт за день собирается сам',
      'Бригадир принимает работу или возвращает на переделку с обязательным комментарием',
      'Руководитель видит все объекты и бригады: кто отчитался, а кто нет',
    ],
    skills: ['Роли и права доступа', 'UX для работы в поле'],
    metric: { value: '3', label: 'роли: владелец, бригадир, рабочий' },
  },
  {
    id: 'poputki',
    project: true,
    name: 'Соседи · Попутки',
    kind: 'мобильное приложение',
    role: 'Продукт и ТЗ MVP, разработка с AI-агентами',
    period: 'стартап',
    year: 'MVP',
    variant: 'kiosk',
    color: '#3d9be0',
    accent: '#cfeaff',
    height: 0.29,
    quote: 'Попутчики из своего ЖК — до работы и обратно.',
    did: [
      'Совместные поездки на работу для жителей своего и соседних ЖК с совпадающим графиком',
      '7 зон Астаны и Косшы, матрица из 49 цен; район определяется по координатам',
      'Kotlin Multiplatform, свой сервер на Ktor и PostgreSQL — работает локальный пилот',
    ],
    skills: ['Ценообразование', 'ТЗ для MVP'],
    stack: ['Kotlin Multiplatform', 'Ktor', 'PostgreSQL'],
    metric: { value: '49', label: 'цен в матрице 7 зон' },
  },
]

/** Order of places along the alley: career, then the project quarter, then the latest chapters. */
export const ALLEY: Company[] = [...COMPANIES.slice(0, 4), ...PROJECTS, ...COMPANIES.slice(4)]

export const ALL_SKILLS = ALLEY.flatMap((c) => c.skills)
