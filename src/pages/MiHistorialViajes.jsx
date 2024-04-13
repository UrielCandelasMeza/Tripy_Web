import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

import SideBar from "../components/MainComponents/SideBar";
import TravelUsersCards from "../components/CardsComponents/TravelUsersCards";

import "../scss/MiHistorialViajes.scss";
import { GiCommercialAirplane } from "react-icons/gi";

function MiHistorialViajes() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const allTravels = location?.state;

  const travels = allTravels?.travels;
  const sharedTravels = allTravels?.sharedTravels;

  return (
    <>
      <div className="generalContainerMiHistorial">
        <div className="sideBarMiHistorial">
          <SideBar />
        </div>
        <div className="divContentMiHistorial">
          <div className="divUserMiHistorial">
            <h2>{user.name}</h2>
            <div className="divProfilePictureMiHistorial">
              <img
                className="profilePictureMiHistorial"
                src={user.profileImg}
              ></img>
            </div>
          </div>
          <div className="divTitleMiHistorial">
            <GiCommercialAirplane className="iconMiHistorial" />
            <p>Mi historial de viajes</p>
          </div>
          <div className="divTravelCardsMiHistorialOG">
            <div className="divTravelCardsMiHistorial">
              {travels?.map((travel, i) => (
                <TravelUsersCards
                  key={i}
                  userName={travel?.location?.location_name}
                  expenses={travel?.quantity}
                  travelDate={travel?.travel?.travel_date}
                  className="travelCardsTodosViajes"
                  personsCuantity={travel?.travel?.companions}
                  sharedExpenses={travel?.expense}
                  onClick={() => navigate(`/vermiviaje`, { state: { travel } })}
                />
              ))}
              {sharedTravels?.map((travel, i) => (
                <TravelUsersCards
                  key={i}
                  userName={travel?.location?.location_name}
                  expenses={travel?.quantity}
                  travelDate={travel?.travel?.travel_date}
                  className="travelCardsTodosViajes"
                  personsCuantity={travel?.travel?.companions}
                  sharedExpenses={travel?.expense}
                  onClick={() => navigate(`/vermiviaje`, { state: { travel } })}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MiHistorialViajes;
