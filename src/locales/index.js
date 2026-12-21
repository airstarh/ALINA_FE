import ConfigFrontend from "@/configs/ConfigFrontend";

const Translations = {
  en: {
    i_home:                  ConfigFrontend.ALINA_FE_NAME_SHORT || document.title,
    // ###########################################################################################
    TXT_EDIT:                "✎",
    TXT_DELETE:              "⌫",
    COUNTER_COMMENTS:        "no comments | one comment | {count} comments",
    "Already uploaded: %s.": "Already uploaded: %s",
  },

  ru: {
    "{count} activity updates": "Обновлений активности: {count}",

    TXT_EDIT:   "✎",
    TXT_DELETE: "⌫",
    COUNTER_COMMENTS:
      "нет комментариев | {n} комментарий | {n} комментария | {n} комменнтариев",
    body_free:                    "Свободный код",
    "Already uploaded: %s.":      "Уже загрузили: %s.",
    "Left to upload: %s.":        "Осталось загрузить: %s.",
    "Welcome, %s!":               "Добро пожаловать, %s!",
    "vsevolod.azovsky@gmail.com": "Создатель",
    "Profile updated!":           "Профиль обновлен",
    Deleted:                      "Удалено",
    Failed:                       "ПОТРАЧЕНО",
    DENIED:                       "Запрещено",
    "Message could not be sent. Mailer Error: %s":
      "Сообщение не отправленою %s",
    "File upload limit exceeded. Already uploaded %s files":
      "Превышен лимит на файлы. Уже загружено: %s файлов",
    name_human:                "Имя",
    owner_id:                  "ID# Владельца",
    id:                        "ID#",
    Edit:                      "✎",
    Send:                      "Отправить",
    "ACCESS DENIED":           "Доступ запрещён",
    "Response is not success": "Неожиданный ответ от сервера",
    Clock:                     {
      months: [
        "января",
        "февраля",
        "марта",
        "апреля",
        "мая",
        "июня",
        "июля",
        "августа",
        "сентября",
        "октября",
        "ноября",
        "декабря",
      ],
      weekdays: [
        "воскресенье",
        "понедельник",
        "вторник",
        "среда",
        "четверг",
        "пятница",
        "суббота",
      ],
    },
  },
};
for (const locale of Object.keys(Translations))
{
  Translations[locale] = {...window.ALINA_DICT?.[locale], ...Translations[locale]};
}

export default Translations;
