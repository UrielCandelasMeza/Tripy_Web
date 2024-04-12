import React, { useMemo } from "react";
import AdminMain from "../components/MainComponents/AdminMain";
import ConsultLocations from "../components/MainComponents/ConsultLocations";
import SideBar from "../components/MainComponents/SideBar";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
import "../scss/Vermiviaje.scss";

function Vermiviaje() {
  const { isAdmin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const travel = location.state.travel;
  const image = useMemo(() => travel.image, [travel]);
  return (
    <>
      {isAdmin ? (
        <AdminMain />
      ) : (
        <div className="generalContainerVermiviaje">
          <div className="sideBarVermiviaje">
            <SideBar userName="Janik" />
          </div>
          <div className="divContentVermiviaje">
            <div className="destino-picture-container">
              <img src={image} className="destino-pictureVermiviaje" />
            </div>

            <div className="contentVermiviaje">
              <p className="titleVermiviaje">{travel.location.location_name}</p>

              <div>
                <p className="info">
                  Se comparten los gatos de{" "}
                  <a className="text1">{travel.expense}</a>
                </p>
                <p className="info">
                  Usuario con el cual se realizo el viaje{" "}
                  <a className="text1">{travel.user.userName}</a>
                </p>
                <p className="info">
                  Máximo de personas en el viaje{" "}
                  <a className="text1">#{travel.travel.companions}</a>
                </p>
                <p className="info">
                  Gastos totales hasta el momento:{" "}
                  <a className="text1">${travel.quantity}</a>
                </p>
                <p className="info">
                  <button
                    onClick={() =>
                      navigate("/gastos", { state: { id: travel.travel.id } })
                    }
                  >
                    Registro de gastos
                  </button>
                </p>
                <p className="info2">Requisitos extra:</p>

                <div className="rounded-container">
                  {travel?.extras
                    ? travel?.extras?.extra_commentary
                    : "No se registro ningun extra"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Vermiviaje;
