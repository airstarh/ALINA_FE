import AjaxAlina from "../services/AjaxAlina";
import ConfigApi from "../configs/ConfigApi";

const reported = new Set();

export default function reportMissingPhrase(locale, key, instance, type)
{
  // Vue calls missing for each locale in the fallback chain. English is last.
  if (type !== "translate" || locale !== "en" || !window.ALINA_DICT?.en) return;

  if (!key.trim() || Array.from(key).length > 444 || reported.has(key)) return;

  const storageKey = `ALINA.voc.${import.meta.env.MODE}.${key}`;
  reported.add(key);
  try
  {
    if (sessionStorage.getItem(storageKey)) return;
  }
  catch
  {
    // In-memory deduplication still works when browser storage is disabled.
  }

  sendPhrase(key, storageKey).catch(() => {});
}

async function sendPhrase(key, storageKey)
{
  const request = await AjaxAlina.newInst({
    url:        `${ConfigApi.url_base}/AlinaConfigurator/phrase`,
    method:     "POST",
    redirect:   "error",
    postParams: {form_id: "actionPhrase", from: key},
  }).go();

  if (request?.resp.ok) sessionStorage.setItem(storageKey, "1");
}
