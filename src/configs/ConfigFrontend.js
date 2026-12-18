// The classic configurator script runs before the SPA modules.
const runtime = window.ALINA_CONFIGURATOR ?? {};

const ConfigFrontend = {
  VITE_APP_ALINA_TITLE:             runtime.VITE_APP_ALINA_TITLE ?? import.meta.env.VITE_APP_ALINA_TITLE,
  VITE_APP_ALINA_NAME:              runtime.VITE_APP_ALINA_NAME ?? import.meta.env.VITE_APP_ALINA_NAME,
  VITE_APP_ALINA_NAME_SHORT:        runtime.VITE_APP_ALINA_NAME_SHORT ?? import.meta.env.VITE_APP_ALINA_NAME_SHORT,
  VITE_APP_ALINA_NAME_DESCRIPTION:  runtime.VITE_APP_ALINA_NAME_DESCRIPTION ?? import.meta.env.VITE_APP_ALINA_NAME_DESCRIPTION,
  VITE_APP_ALINA_API_KEY_YANDEX:    runtime.VITE_APP_ALINA_API_KEY_YANDEX ?? import.meta.env.VITE_APP_ALINA_API_KEY_YANDEX,
  VITE_APP_ALINA_MENU_TOOL:         runtime.VITE_APP_ALINA_MENU_TOOL ?? import.meta.env.VITE_APP_ALINA_MENU_TOOL,
  VITE_APP_ALINA_MENU_REGISTRATION: runtime.VITE_APP_ALINA_MENU_REGISTRATION ?? import.meta.env.VITE_APP_ALINA_MENU_REGISTRATION,
  VITE_APP_ALINA_FOOTER:            runtime.VITE_APP_ALINA_FOOTER ?? null,
};

export default ConfigFrontend;
