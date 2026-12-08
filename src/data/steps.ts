export type Zone = 'ai' | 'check' | 'human'

export const ZONES: { id: Zone; title: string; hint: string }[] = [
  { id: 'ai', title: 'ИИ сам', hint: 'Экономит всё время. Ошибки уходят клиенту.' },
  { id: 'check', title: 'ИИ + проверка человека', hint: 'Экономит ~60% времени. Человек ловит большую часть ошибок.' },
  { id: 'human', title: 'Только человек', hint: 'Экономии нет. Ошибок модели нет.' },
]

export type Step = {
  id: number
  title: string
  /** Minutes an administrator spends on this step per inquiry. */
  minutes: number
  /** Model errors on this step in the 100-inquiry stream (when it works alone). */
  aiFails: number
  /** Cost of one error that reaches the client, ₸. */
  errorCost: number
  /** Of those errors, how many a reviewer misses in the "check" zone. */
  reviewMisses: number
  /** What breaks when the model's error reaches the client. */
  incident: string
  /** Shown when the reviewer rubber-stamps the model (check zone). */
  reviewIncident?: string
  /** Why I place this step where I do (screen 4). */
  myReason: string
}

export const STEPS: Step[] = [
  {
    id: 1,
    title: 'Принять сообщение из мессенджера',
    minutes: 0.5,
    aiFails: 1,
    errorCost: 1500,
    reviewMisses: 0,
    incident: 'Вебхук WhatsApp упал на 20 минут ночью. Два сообщения не дошли до системы, их никто не видел до утра.',
    myReason: 'Транспорт, а не интеллект. Автоматизирую полностью, но ставлю алерт на пропуски.',
  },
  {
    id: 2,
    title: 'Определить тему обращения',
    minutes: 1,
    aiFails: 5,
    errorCost: 300,
    reviewMisses: 0,
    incident: 'Вопрос про анализы ушёл в очередь стоматологии. Переложили вручную через час, клиент подождал.',
    myReason: 'Ошибка дешёвая и сразу видна следующему шагу. Проверка стоила бы дороже самой ошибки.',
  },
  {
    id: 3,
    title: 'Извлечь из текста имя, услугу и дату',
    minutes: 2,
    aiFails: 6,
    errorCost: 8000,
    reviewMisses: 1,
    incident: 'Пациентка прислала голосовое на казахском. Модель поняла дату как 5 марта вместо 3 мая. Человек пришёл не в тот день, клиент потерян.',
    reviewIncident: 'Администратор подтвердил карточку, не переслушав голосовое: модель поняла «3 мая» как 5 марта. Пациентка пришла не в тот день.',
    myReason: 'Голосовые, два языка, «послезавтра после обеда». Модель извлекает, администратор подтверждает одним кликом.',
  },
  {
    id: 4,
    title: 'Ответить на вопрос о цене',
    minutes: 2,
    aiFails: 5,
    errorCost: 6000,
    reviewMisses: 0,
    incident: 'В базе знаний нет цены на новую услугу. Модель уверенно назвала цену похожей процедуры. Клиент пришёл со скриншотом переписки.',
    myReason: 'Цена только из прайса. Если её нет в базе, модель не генерирует, а отдаёт черновик человеку.',
  },
  {
    id: 5,
    title: 'Подобрать свободное время',
    minutes: 3,
    aiFails: 2,
    errorCost: 1500,
    reviewMisses: 0,
    incident: 'Расписание врача обновили в Excel, а не в МИС. Модель предложила слот, которого уже нет. Пришлось перезванивать.',
    myReason: 'Это запрос к расписанию, а не творчество модели. Безопасно при живой интеграции с МИС.',
  },
  {
    id: 6,
    title: 'Записать на приём',
    minutes: 2,
    aiFails: 5,
    errorCost: 5000,
    reviewMisses: 1,
    incident: 'Два обращения пришли одновременно на один слот. Записали обоих. На месте конфликт в регистратуре.',
    reviewIncident: 'Проверяющий одобрил запись, не заметив, что слот минуту назад занял звонок на ресепшен. Двое пациентов на одно время.',
    myReason: 'Дубли и гонки за слот. Запись создаёт модель, человек подтверждает до отправки пациенту.',
  },
  {
    id: 7,
    title: 'Подтвердить запись пациенту',
    minutes: 1,
    aiFails: 1,
    errorCost: 500,
    reviewMisses: 0,
    incident: 'Подтверждение ушло с адресом старого филиала. Пациент позвонил уточнить.',
    myReason: 'Шаблон с данными из записи. Ошибаться почти негде.',
  },
  {
    id: 8,
    title: 'Разобрать спорную ситуацию: жалоба, перенос, возврат',
    minutes: 10,
    aiFails: 4,
    errorCost: 60000,
    reviewMisses: 2,
    incident: 'Жалоба на врача. Модель вежливо ответила шаблоном и закрыла диалог. Клиент ушёл писать отзывы.',
    reviewIncident: 'Администратор в потоке одобрил вежливый черновик модели не читая. Жалоба закрыта шаблоном, клиент ушёл в отзывы.',
    myReason: 'Цена ошибки максимальная, а сэкономить можно десять минут. Тут нужен человек, не черновик.',
  },
]

export const MY_LAYOUT: Record<number, Zone> = {
  1: 'ai',
  2: 'ai',
  3: 'check',
  4: 'check',
  5: 'ai',
  6: 'check',
  7: 'ai',
  8: 'human',
}

/** Cost of one administrator minute, ₸ (salary + overhead). */
export const MINUTE_COST = 100
/** Share of step time still spent by a human in the "check" zone. */
export const REVIEW_TIME_SHARE = 0.4
