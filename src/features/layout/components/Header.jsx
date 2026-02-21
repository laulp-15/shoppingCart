import React from "react";
import { NavLink } from "react-router-dom";

export const Header = () => {
  return (
    <header className="bg-dark text-white py-3">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between">

          {/* Título */}
          <h4 className="m-0">Carrito de Compras</h4>

          {/* Navegación centrada */}
          <ul className="nav mx-auto">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link text-white ${
                    isActive ? "fw-bold border-bottom border-light" : ""
                  }`
                }
              >
                Inicio
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/articles"
                className={({ isActive }) =>
                  `nav-link text-white ${
                    isActive ? "fw-bold border-bottom border-light" : ""
                  }`
                }
              >
                Articles
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/props"
                className={({ isActive }) =>
                  `nav-link text-white ${
                    isActive ? "fw-bold border-bottom border-light" : ""
                  }`
                }
              >
                Props
              </NavLink>
            </li>
          </ul>

          {/* Buscador */}
          <form className="d-flex">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Buscar productos..."
            />
            <button className="btn btn-primary">Buscar</button>
          </form>

        </div>
      </div>
    </header>
  );
};