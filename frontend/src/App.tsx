import { Route, Routes } from "react-router-dom";
import { AppLayout } from "@/layouts/AppLayout";
import { routes } from "@/router/routes";
import Dashboard from "@/pages/Dashboard";
import CIRuns from "@/pages/CIRuns";
import CIRunDetails from "@/pages/CIRunDetails";
import Tests from "@/pages/Tests";
import Dependencies from "@/pages/Dependencies";
import Cache from "@/pages/Cache";
import ML from "@/pages/ML";
import Experiments from "@/pages/Experiments";
import Resources from "@/pages/Resources";
import Settings from "@/pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={routes.dashboard} element={<Dashboard />} />
        <Route path={routes.ciRuns} element={<CIRuns />} />
        <Route path={routes.ciRunDetailsPattern} element={<CIRunDetails />} />
        <Route path={routes.tests} element={<Tests />} />
        <Route path={routes.dependencies} element={<Dependencies />} />
        <Route path={routes.cache} element={<Cache />} />
        <Route path={routes.ml} element={<ML />} />
        <Route path={routes.experiments} element={<Experiments />} />
        <Route path={routes.resources} element={<Resources />} />
        <Route path={routes.settings} element={<Settings />} />
      </Route>
    </Routes>
  );
}
