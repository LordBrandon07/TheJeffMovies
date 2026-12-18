import { auth } from "./auth";
import { collection } from "./collection";
import { common } from "./common";
import { detail } from "./detail";
import { errors } from "./errors";
import { home } from "./home";
import { navigation } from "./navigation";
import { profiles } from "./profiles";
import { ranking } from "./ranking";

const labels = {
  auth,
  collection,
  common,
  detail,
  errors,
  home,
  navigation,
  profiles,
  ranking,
};

type Labels = typeof labels;

export { labels };
export type { Labels };
