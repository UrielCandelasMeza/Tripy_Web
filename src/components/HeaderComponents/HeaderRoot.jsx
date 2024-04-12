import React from "react";
import { Link } from "react-router-dom";
import "../../scss/Header.scss";

function HeaderRoot() {
  return (
    <div className="headerRoot">
      <div className="nav">
        <Link to="/register" className="link">
          <p className="navP">Crear Cuenta</p>
        </Link>
      </div>
      <div className="nav">
        <Link to="/login" className="link">
          <p className="navP">Iniciar Sesión</p>
        </Link>
      </div>
    </div>
  );
}

export default HeaderRoot;
