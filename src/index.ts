import { PluginDefinition } from "@yaakapp/api";

export const plugin: PluginDefinition = {
  themes: [
    {
      id: "srcery",
      label: "Srcery",
      dark: true,
      base: {
        surface: "#1C1B19",
        text: "#d0bfa1",
        textSubtle: "#918175",
        textSubtlest: "#585858",
        primary: "#2C78BF",
        secondary: "#4E4E4E",
        info: "#2C78BF",
        success: "#519F50",
        notice: "#FBB829",
        warning: "#D75F00",
        danger: "#EF2F27",
      },
      components: {
        dialog: {
          surface: "#121212",
        },
        sidebar: {
          surface: "#121212",
          border: "#1C1B19",
        },
        appHeader: {
          surface: "#262626",
          border: "#1C1B19",
        },
        responsePane: {
          surface: "#262626",
          border: "#1C1B19",
        },
        button: {
          primary: "#68A8E4",
          secondary: "#585858",
          info: "#0AAEB3",
          success: "#98BC37",
          notice: "#FED06E",
          warning: "#FF8700",
          danger: "#F75341",
        },
      },
    },
  ],
};
