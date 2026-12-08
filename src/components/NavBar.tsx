import { Link, NavLink } from "react-router-dom";
import { paths } from "../router/paths";
import ThemeToggle from "./ThemeToggle";

export function Brand() {
  return (
    <Link className="brand" to={paths.home} aria-label="Nice IT Solution home">
      <img src="/logo.svg" width={2735} height={479} alt="" />
    </Link>
  );
}

export default function NavBar({ homeActive }: { homeActive: boolean }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Brand />
        <nav className="site-nav" aria-label="Main navigation">
          <Link className={homeActive ? "active" : undefined} aria-current={homeActive ? "page" : undefined} to={paths.home}>Home</Link>
          <NavLink to={paths.services}>Services</NavLink>
          <NavLink to={paths.about}>About</NavLink>
          <NavLink to={paths.contact}>Contact</NavLink>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
