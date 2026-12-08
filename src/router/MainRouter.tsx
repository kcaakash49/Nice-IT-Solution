import { redirect, type LoaderFunctionArgs, type RouteObject } from "react-router-dom";
import { getProductCatalog } from "../content/products";
import { divisions } from "../content/site";
import ContactPage from "../components/Contact";
import MainLayout from "../layout/MainLayout";
import About from "../pages/About";
import DivisionHome from "../pages/DivisionHome";
import HomePage from "../pages/HomePage";
import PageNotFound from "../pages/PageNotFound";
import Services from "../pages/Services";
import { getSavedDivision, rememberDivision } from "./divisionPreference";
import { paths } from "./paths";

function resumeDivision() {
  const division = getSavedDivision();
  return division ? redirect(divisions[division].path) : null;
}

export function loadServices({ request }: LoaderFunctionArgs) {
  const catalog = new URL(request.url).searchParams.get("catalog");
  const division = catalog === "ftth" ? "ftth" : getSavedDivision() ?? "it";
  return { division, products: division === "ftth" ? getProductCatalog() : [] };
}

export const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    hydrateFallbackElement: <div className="sr-only" role="status">Loading Nice IT Solution</div>,
    children: [
      { path: paths.home, loader: resumeDivision, element: <HomePage /> },
      { path: paths.choose, element: <HomePage /> },
      {
        path: paths.it,
        loader: () => rememberDivision("it"),
        element: <DivisionHome key="it" division="it" />,
      },
      {
        path: paths.ftth,
        loader: () => {
          rememberDivision("ftth");
          return getProductCatalog();
        },
        element: <DivisionHome key="ftth" division="ftth" />,
      },
      { id: "services", path: paths.services, loader: loadServices, element: <Services /> },
      { path: paths.about, element: <About /> },
      { path: paths.contact, loader: getProductCatalog, element: <ContactPage /> },
      { path: "*", element: <PageNotFound /> },
    ],
  },
];
