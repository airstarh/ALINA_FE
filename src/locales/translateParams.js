import {vsprintf} from "sprintf-js";

export default function installTranslateParams(app, i18n)
{
  app.config.globalProperties.$tp = (phrase, params = []) =>
  {
    try
    {
      return vsprintf(i18n.global.t(phrase), params);
    }
    catch
    {
      return phrase;
    }
  };
}
