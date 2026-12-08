import { Link } from "react-router-dom";
import { paths } from "../router/paths";

export default function PageNotFound() {
  return (
    <div className="shell inner-page not-found">
      <h1>Page not found</h1>
      <p>Choose a section to continue exploring Nice IT Solution.</p>
      <Link className="button button-primary" to={paths.choose}>Choose a homepage</Link>
    </div>
  );
}
