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
    proof: 'Astana Hub, команда AI-трансформации: LLM API, RAG, векторные БД, n8n — время обработки документов и обращений −50%.',
  },
  bridge: {
    n: 3,
    title: 'Говорю и на языке бизнеса, и на языке разработки',
    text: 'Превращаю размытые запросы в требования, которые можно проверить: user stories, критерии приёмки, правила, граничные случаи, спецификации API.',
    proof: 'Alseco: lead BA, документация и бизнес-правила от требования до релиза. Плюс AI-first: проверяю каждый ответ модели сам.',
  },
}

export type Variant = 'loft' | 'tower' | 'mid' | 'hub' | 'school' | 'office'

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
  trainer?: boolean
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
    trainer: true,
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
    kind: 'АО',
    role: 'Lead Business Analyst',
    period: '05.2026 — сейчас',
    year: '2026',
    variant: 'office',
    color: '#2f8f9d',
    accent: '#c8f1f5',
    height: 0.5,
    quote: 'Сейчас я тот, кто переводит хаос в задачи, которые можно проверить.',
    did: [
      'Собираю и валидирую требования: user stories, критерии приёмки, бизнес-правила',
      'Моделирую процессы в BPMN 2.0, описываю интеграции и поведение API',
      'Веду документацию продукта и change requests до релиза',
    ],
    skills: ['User stories', 'Критерии приёмки', 'Спецификации API', 'Change management'],
    metric: { value: 'Lead', label: 'бизнес-аналитик, от требования до релиза' },
    reason: 'bridge',
  },
]

export const ALL_SKILLS = COMPANIES.flatMap((c) => c.skills)
