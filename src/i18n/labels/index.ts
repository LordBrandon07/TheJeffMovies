import { auth } from "./auth";
import { collection } from "./collection";
import { common } from "./common";
import { detail } from "./detail";
import { errors } from "./errors";
import { home } from "./home";
import { navigation } from "./navigation";
import { profiles } from "./profiles";
import { ranking } from "./ranking";
import { watchlist } from "./watchlist";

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
  watchlist,
};

type Labels = typeof labels;

export { labels };
export type { Labels };
