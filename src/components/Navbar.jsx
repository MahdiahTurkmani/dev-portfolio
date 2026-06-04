import { motion } from "framer-motion";

function Navbar() {

  return (

    <motion.nav
      className="navbar"

      initial={{ y: -100 }}
      animate={{ y: 0 }}

      transition={{ duration: 0.7 }}
    >

      <h2 className="logo">
        MT.
      </h2>

      <ul className="nav-links">

        <li>
          <a href="#home">
            Home
          </a>
        </li>

        <li>
          <a href="#about">
            About
          </a>
        </li>

        <li>
          <a href="#skills">
            Skills
          </a>
        </li>

        <li>
          <a href="#projects">
            Projects
          </a>
        </li>

        <li>
          <a href="#contact">
            Contact
          </a>
        </li>

      </ul>

    </motion.nav>
  );
}

export default Navbar;