import { Link, NavLink } from "react-router-dom";
import { paths } from "../router/paths";
import ThemeToggle from "./ThemeToggle";

export function Brand() {
  return (
    <Link className="brand" to={paths.home} aria-label="Nice IT Solution home">
      <span className="brand-mark" aria-hidden="true"><img src="/logonit.png" alt="" /></span>
      <span>Nice<span className="brand-emphasis"> IT Solution</span></span>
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
