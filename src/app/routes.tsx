import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { HomePage } from "./components/HomePage";
import { ChatPage } from "./components/ChatPage";
import { AnalysisPage } from "./components/AnalysisPage";
import { CatalogPage } from "./components/CatalogPage";
import { StatsPage } from "./components/StatsPage";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      {
        path: "chat",
        children: [
          { index: true, Component: ChatPage },
          { path: "analysis", Component: AnalysisPage },
        ],
      },
      { path: "catalog", Component: CatalogPage },
      { path: "stats", Component: StatsPage },
      { path: "*", Component: NotFound },
    ],
  },
]);
