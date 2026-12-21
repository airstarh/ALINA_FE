import ConfigFrontend from "@/configs/ConfigFrontend";

const Translations = {
  en: {
    i_home:           ConfigFrontend.ALINA_FE_NAME_SHORT || document.title,
    COUNTER_COMMENTS: "no comments | one comment | {count} comments",
  },

  ru: {
    "{count} activity updates": "Обновлений активности: {count}",
    COUNTER_COMMENTS:
      "нет комментариев | {n} комментарий | {n} комментария | {n} комменнтариев",
    Clock: {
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
