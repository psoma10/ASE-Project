export const routes = {
  dashboard: "/",
  ciRuns: "/ci-runs",
  ciRunDetails: (id: string) => `/ci-runs/${id}`,
  ciRunDetailsPattern: "/ci-runs/:id",
  tests: "/tests",
  dependencies: "/dependencies",
  cache: "/cache",
  ml: "/ml",
  experiments: "/experiments",
  resources: "/resources",
  settings: "/settings",
} as const;

export const navItems = [
  { label: "Dashboard", path: routes.dashboard },
  { label: "CI Runs", path: routes.ciRuns },
  { label: "Test Selection", path: routes.tests },
  { label: "Dependency Graph", path: routes.dependencies },
  { label: "Cache", path: routes.cache },
  { label: "ML Analytics", path: routes.ml },
  { label: "Experiments", path: routes.experiments },
  { label: "Resources", path: routes.resources },
  { label: "Settings", path: routes.settings },
];
