// Older backends may not serve AlinaConfigurator yet.
const ConfigFrontend = window.ALINA_CONFIGURATOR ?? {
  VITE_APP_ALINA_FOLDER: `_specific/${import.meta.env.MODE}`,
};

export default ConfigFrontend;
