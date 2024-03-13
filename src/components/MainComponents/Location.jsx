import React, { useEffect } from "react";
import { useLocations } from "../../context/LocationsContext";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import GeneralButton from "../GeneralComponents/GeneralButton";
import TravelUsersCards from "../CardsComponents/TravelUsersCards";
import SideBar from "./SideBar";
import "../../scss/Location.scss";
import { CiLocationOn } from "react-icons/ci";
import { useTravels } from "../../context/TravelsContext";

function Location() {
  const navigate = useNavigate();
  const locationHook = useLocation();

  const element = locationHook.state;

  const { locationTravels, getAllExpensesFunc, expenses } = useTravels();
  const { isAdmin, user } = useAuth();
  const { getTravelsImg2, travels: arrTrav } = useLocations();
  useEffect(() => {
    getTravelsImg2(element.id);
  }, []);

  //console.log(arrTrav);
  const image = arrTrav.image?.image;
  const travels = arrTrav.travelsFound;
  return (
    <>
      <div className="generalContainerLocation">
        <div className="sideBarLocation">
          <SideBar />
        </div>
        <div className="divContentLocation">
          <div className="divImgLocation">
            <img className="imgLocation" src={image} alt="imagen" />
            <div className="divLocationName">
              <CiLocationOn className="locationIconLocation" />
              <h1>{element.location_name}</h1>
              <p>{element.location}</p>
            </div>
          </div>
          <div className="divContentLocation2">
            <div className="divDetailsLocation">
              <div className="divDetailsLocation2">
                <div className="divDescriptionLocation">
                  <h3>Descripción</h3>
                  <p>{element.description}</p>
                </div>
                <div className="divRateLocation">
                  <h3>Calificación</h3>
                  {element.rate != null ? (
                    <p>{element.rate}</p>
                  ) : (
                    <p>No se ha calificado esta locación</p>
                  )}
                </div>
                <div className="divCostLocation">
                  <h3>Costo</h3>
                  <p>${element.cost}</p>
                </div>
                <div className="divScheduleLocation">
                  <h3>Horario</h3>
                  <p>{element.schedule}</p>
                </div>
              </div>
              {isAdmin ? (
                <GeneralButton
                  text={"Editar la locación"}
                  onClickHandler={() => navigate(`/location/edit/${id}`)}
                />
              ) : null}
            </div>
            <div className="divTravelCardsLocationOG">
              <div className="divTravelCardsLocation">
                {travels?.length > 0 ? (
                  travels?.map((travel, i) => {
                    if (
                      user.id != travel.id_user1 &&
                      travel.isActive == true &&
                      travel != null
                    ) {
                      return (
                        <TravelUsersCards
                          key={i}
                          userName={"name"}
                          expenses={"expenses"}
                          travelDate={travel.travel_date}
                          className="travelCardsTodosViajes"
                          personsCuantity={travel.companions}
                          sharedExpenses={exName[i]}
                          onClick={() =>
                            navigate(
                              `/verviaje/${travel.id}/${travel.id_user1}/${myId}/${names[i]}/${travel.companions}/${ex[i]}/${exName[i]}/${travel.id_extras}/${location.location_name}`
                            )
                          }
                        />
                      );
                    }
                  })
                ) : (
                  <p>No hay viajes creados para esta locacion</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Location;
