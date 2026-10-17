import { Link } from "react-router-dom";
import Projects from "../Sections/Projects";

function Navlinks() {
  return (
    <div className="w-full flex items-center sm:justify-around justify-evenly h-full  ">
      <Link className="hover:text-neon " to="/AboutMe">
        About
      </Link>
      <Link className="hover:text-neon " to="/Resume">
        Resume
      </Link>
      <Link className="hover:text-neon " to="/Projects">
        Projects
      </Link>

      <Link className="hover:text-neon " to="/Contact">
        Contact
      </Link>
    </div>
  );
}

export default Navlinks;
