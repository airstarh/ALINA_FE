// Older backends may not serve AlinaConfigurator yet.
const ConfigFrontend = window.ALINA_CONFIGURATOR ?? {
  ALINA_FE_FOLDER: `_specific/${import.meta.env.MODE}`,
};

export default ConfigFrontend;
