export function initSiteAnalytics({yandexMetrika, googleAnalytics} = {})
{
  if (yandexMetrika && !window.ym)
  {
    window.ym   = function (...args)
    {
      (window.ym.a ||= []).push(args);
    };
    window.ym.l = Date.now();
    loadScript("https://mc.yandex.ru/metrika/tag.js");
    window.ym(yandexMetrika, "init", {clickmap: true, trackLinks: true, accurateTrackBounce: true});
  }

  if (googleAnalytics && !window.gtag)
  {
    window.dataLayer ||= [];
    window.gtag = function ()
    {
      window.dataLayer.push(arguments);
    };
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${googleAnalytics}`);
    window.gtag("js", new Date());
    window.gtag("config", googleAnalytics);
  }
}

function loadScript(src)
{
  const script = document.createElement("script");
  script.async = true;
  script.src   = src;
  document.head.append(script);
}
