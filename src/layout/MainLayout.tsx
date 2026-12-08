import { useEffect, useRef } from "react";
import { Outlet, useLocation, useMatches } from "react-router-dom";
import Footer from "../components/Footer";
import NavBar from "../components/NavBar";
import { business, type Division } from "../content/site";
import { getSavedDivision } from "../router/divisionPreference";
import { paths } from "../router/paths";
import { useViewportReveals } from "../hooks/useViewportReveals";

const pageTitles: Record<string, string> = {
  [paths.it]: "IT Services",
  [paths.ftth]: "FTTH Products & Services",
  [paths.about]: "About",
  [paths.contact]: "Contact",
};

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  const services = useMatches().find((match) => match.id === "services")?.loaderData as { division: Division } | undefined;
  const currentPath = pathname.replace(/\/$/, "") || paths.home;
  const entry = currentPath === paths.home || currentPath === paths.choose;
  const homeActive = entry || currentPath === paths.it || currentPath === paths.ftth;
  const division = services?.division ?? getSavedDivision() ?? "it";
  const title = services
    ? (division === "ftth" ? "FTTH Catalog & Deployment" : "Explore IT Services")
    : pageTitles[currentPath] ?? "Page not found";
  const previousPath = useRef(currentPath);
  const siteFrame = useRef<HTMLDivElement>(null);
  useViewportReveals(siteFrame);

  useEffect(() => {
    document.title = entry ? business.name : `${title} | ${business.name}`;

    const pathChanged = previousPath.current !== currentPath;
    previousPath.current = currentPath;
    const main = document.getElementById("main-content");
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      if (pathChanged) {
        (target instanceof HTMLElement && target.tabIndex >= 0 ? target : main)?.focus({ preventScroll: true });
      }
      target.scrollIntoView();
    } else if (pathChanged) {
      main?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [currentPath, entry, hash, title]);

  return (
    <div className="site-frame" id="top" ref={siteFrame}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <NavBar homeActive={homeActive} />
      <main id="main-content" className={entry ? "entry-main" : undefined} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer division={division} />
    </div>
  );
}
