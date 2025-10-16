import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [active, setActive] = useState("inicio");

  return (
    <nav className="navbar">
      <a
        href="#"
        className={active === "inicio" ? "active" : ""}
        onClick={() => setActive("inicio")}
      >
        Inicio
      </a>
      <a
        href="#"
        className={active === "grupos" ? "active" : ""}
        onClick={() => setActive("grupos")}
      >
        Grupos
      </a>
      <a
        href="#"
        className={active === "basetec" ? "active" : ""}
        onClick={() => setActive("basetec")}
      >
        BaseTec
      </a>
      <a
        href="#"
        className={active === "forotec" ? "active" : ""}
        onClick={() => setActive("forotec")}
      >
        ForoTec
      </a>
    </nav>
  );
}

export default Navbar;
