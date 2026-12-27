import ConfigFrontend from "@/configs/ConfigFrontend";

const Translations = {
  en: {
    i_home:  ConfigFrontend.ALINA_FE_NAME_SHORT || document.title,
    // bootstrap-icons "box-arrow-in-right" glyph; temporary English-only until voc provides it.
    i_login: "&#xf1be;",
  },

  ru: {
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

function decodeIconTranslation(value)
{
  if (typeof value !== "string" || !value.includes("&")) return value;

  const textarea     = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}

function normalizeIconTranslations(messages)
{
  return Object.fromEntries(
    Object.entries(messages).map(([key, value]) => [
      key,
      key.startsWith("i_") ? decodeIconTranslation(value) : value,
    ])
  );
}

for (const locale of Object.keys(Translations))
{
  Translations[locale] = normalizeIconTranslations({
    ...window.ALINA_DICT?.[locale],
    ...Translations[locale],
  });
}

export default Translations;
