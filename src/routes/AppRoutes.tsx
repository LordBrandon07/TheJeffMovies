import { Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "@components/layout/AppLayout";
import { Collection } from "@pages/collection";
import { Detail } from "@pages/detail";
import { Home } from "@pages/home";
import { Movies } from "@pages/movies";
import { Profiles } from "@pages/profiles";
import { Ranking } from "@pages/ranking";
import { Series } from "@pages/series";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/series" element={<Series />} />
        <Route path="/detail/:mediaType/:id" element={<Detail />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/profiles" element={<Profiles />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export { AppRoutes };
