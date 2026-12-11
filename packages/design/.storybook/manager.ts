import { addons } from "storybook/manager-api";
import { beskar7ManagerTheme } from "./theme.ts";

addons.setConfig({ theme: beskar7ManagerTheme, sidebar: { showRoots: true } });
