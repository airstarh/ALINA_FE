// Static entry URLs and older backends do not include the PHP analytics snippet.
export function initSiteAnalytics(folder)
{
  const counters = {
    "_specific/vov":   91541361,
    "_specific/m45a":  91541194,
    "_specific/sss":   91541356,
    "_specific/stage": 91541356,
  };

  if (Object.hasOwn(counters, folder) && !window.ym)
  {
    window.ym   = function (...args)
    {
      (window.ym.a ||= []).push(args);
    };
    window.ym.l = Date.now();
    loadScript("https://mc.yandex.ru/metrika/tag.js");
    window.ym(counters[folder], "init", {clickmap: true, trackLinks: true, accurateTrackBounce: true});
  }

  if ((folder === "_specific/sss" || folder === "_specific/stage") && !window.gtag)
  {
    const id    = "UA-169301629-1";
    window.dataLayer ||= [];
    window.gtag = function ()
    {
      window.dataLayer.push(arguments);
    };
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${id}`);
    window.gtag("js", new Date());
    window.gtag("config", id);
  }
}

function loadScript(src)
{
  const script = document.createElement("script");
  script.async = true;
  script.src   = src;
  document.head.append(script);
}
