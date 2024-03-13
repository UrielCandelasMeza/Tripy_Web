import React from "react";
import Header from "../components/Header";
import AdminMain from "../components/MainComponents/AdminMain";
import ConsultLocations from "../components/MainComponents/ConsultLocations";
import SideBar from "../components/MainComponents/SideBar";
import { useAuth } from "../context/AuthContext";
import "../scss/Main.scss";
import { IoSearchOutline } from "react-icons/io5";

function Main() {
  const { isAdmin } = useAuth();
  return (
    <>
      {isAdmin ? (
        <div className="generalContainer">
          <div className="sideBarMain">
            <SideBar />
          </div>
          <div className="divContentMain">
            <div className="searchBarMain">
              <h1>Bienvenido a Tripy</h1>
              <div className="divSearchInputMain">
                <IoSearchOutline className="iconSearchMain" />
                <input className="searchInputMain" placeholder="Buscar" />
              </div>
            </div>
            <div className="generalContentMain">
              <AdminMain />
              <div className="divConsultTravelCards">
                <ConsultLocations />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="generalContainer">
          <div className="sideBarMain">
            <SideBar />
          </div>
          <div className="divContentMain">
            <div className="searchBarMain">
              <h1>Bienvenido a Tripy</h1>
              <div className="divSearchInputMain">
                <IoSearchOutline className="iconSearchMain" />
                <input className="searchInputMain" placeholder="Buscar" />
              </div>
            </div>
            <div className="generalContentMain">
              <p className="pContentMain">Escoge un destino</p>
              <div className="divConsultTravelCards">
                <ConsultLocations />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Main;
