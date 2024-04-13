import SideBar from "../components/MainComponents/SideBar";
import TravelUsersCards from "../components/CardsComponents/TravelUsersCards";
import { useAuth } from "../context/AuthContext";
import { useTravels } from "../context/TravelsContext";
import { useParams, useNavigate, Link } from "react-router-dom";

import "../scss/VerTodosMisViajes.scss";
import { GiCommercialAirplane } from "react-icons/gi";
import { useEffect } from "react";

function VerTodosMisViajes() {
  const navigate = useNavigate();

  const { user } = useAuth();

  const { getTravelsActive, travelsActive } = useTravels();

  useEffect(() => {
    getTravelsActive(user.id);
  }, []);

  const myTravels = travelsActive.travels;
  const myLocations = travelsActive.locations_user1;
  const myExpenses = travelsActive.expenses_user1;
  console.log();
  //

  const sharedTravels = travelsActive.sharedTravels;
  const sharedLocations = travelsActive.locations_user2;
  const sharedExpenses = travelsActive.expenses_user2;

  return (
    <>
      <div className="generalContainerMisViajes">
        <div className="sideBarMisViajes">
          <SideBar />
        </div>
        <div className="divContentMisViajes">
          <div className="divTitleMisViajes">
            <GiCommercialAirplane className="iconMisViajes" />
            <h1>Mis viajes</h1>
          </div>
          <div className="divTravelCardsMisViajesOG">
            <div className="divTravelCardsMisViajes">
              <h3>Mis viajes</h3>
              {myTravels?.length > 0 ? (
                myTravels?.map((travel, i) => (
                  <TravelUsersCards
                    key={i}
                    userName={
                      myLocations ? (
                        myLocations[i].location_name
                      ) : (
                        <p>Cargando</p>
                      )
                    }
                    expenses={
                      myExpenses ? myExpenses[i].totalExpenses : <p>Cargando</p>
                    }
                    myTravel={true}
                    travelDate={travel.travel_date}
                    id_travel={travel.id}
                    className="travelUsersCardMisViajes"
                    personsCuantity={travel.companions}
                    sharedExpenses={
                      myExpenses ? (
                        myExpenses[i]?.expenses?.find(
                          (expense) => expense.id_user2 === null
                        ).expense
                      ) : (
                        <p>Cargando</p>
                      )
                    }
                    onClick={() =>
                      navigate(`/gastos`, {
                        state: { expenses: myExpenses[i]?.expenses },
                      })
                    }
                  />
                ))
              ) : (
                <p>No tiene viajes pendientes</p>
              )}
            </div>
            <div className="divTravelCardsMisViajesCompartidos">
              <h3>Mis viajes compartidos</h3>
              {sharedTravels?.length > 0 ? (
                sharedTravels?.map((travel, i) => (
                  <TravelUsersCards
                    key={i}
                    userName={
                      sharedLocations ? (
                        sharedLocations[i].location_name
                      ) : (
                        <p>Cargando</p>
                      )
                    }
                    expenses={
                      sharedExpenses ? (
                        sharedExpenses[i].quantity
                      ) : (
                        <p>Cargando</p>
                      )
                    }
                    travelDate={sharedTravels.travel_date}
                    className="travelUsersCardMisViajes"
                    personsCuantity={travel.companions}
                    sharedExpenses={
                      sharedExpenses ? (
                        sharedExpenses[i].expense
                      ) : (
                        <p>Cargando</p>
                      )
                    }
                  />
                ))
              ) : (
                <p>No tiene viajes compartidos pendientes</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default VerTodosMisViajes;
