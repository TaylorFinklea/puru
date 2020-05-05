export interface Vuetify {
  new (options: any): any;
  install: PluginFunction<VuetifyUseOptions>;
  version: string;
}
