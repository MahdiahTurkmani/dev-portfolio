import { motion } from "framer-motion";

function Header() {

  return (

    <motion.header
      id="home"
      className="hero"

      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}

      transition={{ duration: 1 }}
    >

      <div className="hero-content">

        <motion.h1

          initial={{ y: 60 }}
          animate={{ y: 0 }}

          transition={{ duration: 0.8 }}
        >

          Hi, I'm Mahdia 👋

        </motion.h1>

        <motion.h2

          initial={{ y: 60 }}
          animate={{ y: 0 }}

          transition={{
            duration: 1,
            delay: 0.2
          }}
        >

          Frontend React Developer

        </motion.h2>

        <motion.p

          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}

          transition={{
            duration: 1.4,
            delay: 0.4
          }}
        >

          I build beautiful,
          interactive,
          and modern web experiences.

        </motion.p>

        <motion.a

          href="#projects"
          className="hero-btn"

          whileHover={{
            scale: 1.07
          }}
        >

          View Projects

        </motion.a>

      </div>

    </motion.header>
  );
}

export default Header;