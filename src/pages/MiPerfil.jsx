import React, { useEffect } from "react";
import { useTravels } from "../context/TravelsContext";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UsersContext";
import SideBar from "../components/MainComponents/SideBar";
import TravelUsersCards from "../components/CardsComponents/TravelUsersCards";
import ReviewCard from "../components/CardsComponents/ReviewCard";
import { useNavigate, Link } from "react-router-dom";

import "../scss/MiPerfil.scss";
import { GiCommercialAirplane } from "react-icons/gi";

function MiPerfil() {
  const navigate = useNavigate();

  const { user } = useAuth();
  const { getTravelsComents, travelsAndComents } = useUser();

  useEffect(() => {
    getTravelsComents(user.id);
  }, []);

  const users = travelsAndComents?.users;
  const comentaries = travelsAndComents?.commentaries;

  const travels = travelsAndComents?.travels;
  const expenses = travelsAndComents?.expenses;
  const locations = travelsAndComents?.locations;
  const extras = travelsAndComents?.extras;
  console.log(travelsAndComents);

  return (
    <>
      <div className="generalContainerTodosViajes">
        <div className="sideBarTodosViajes">
          <SideBar />
        </div>
        <div className="divContentTodosViajes">
          <div className="divUserTodosViajes">
            <h2>{user?.userName}</h2>
            <div className="divProfilePictureTodosViajes">
              <img
                className="profilePictureTodosViajes"
                src={user?.profileImg}
              ></img>
            </div>
            <Link to="/editarperfil" className="link" state={{ user }}>
              <p>Editar perfil</p>
            </Link>
          </div>
          <div className="divTitleTodosViajes">
            <div className="divTitleIzquierda">
              <GiCommercialAirplane className="iconTodosViajes" />
              <p>Mi historial de viajes</p>
            </div>
            <div className="divTitleDerecha">
              {travels?.length > 0 ? (
                <Link to="/mihistorialviajes" className="link">
                  <p>Ver todo</p>
                </Link>
              ) : null}
            </div>
          </div>
          <div className="divTravelCardsTodosViajesOG">
            <div className="divTravelCardsTodosViajes">
              {travels?.length > 0 ? (
                travels?.map((travel, i) => {
                  if (i < 5) {
                    return (
                      <TravelUsersCards
                        key={i}
                        userName={locations[i].location_name}
                        expenses={expenses[i].quantity}
                        travelDate={travel.travel_date}
                        className="travelCardsTodosViajes"
                        personsCuantity={travel.companions}
                        sharedExpenses={expenses[i].expense}
                        onClick={() =>
                          navigate(`/vermiviaje`, { state: { travel } })
                        }
                      />
                    );
                  }
                })
              ) : (
                <p>No hay viajes</p>
              )}
            </div>
          </div>
          <p className="p-Reviews">Reseñas</p>
          <div className="divReviews">
            {comentaries?.length > 0 ? (
              comentaries?.map((comentary, i) => (
                <ReviewCard
                  key={i}
                  onClick={() =>
                    navigate(`/verperfil/${users[i].id}/${users[i].name}`)
                  }
                  comment={comentary.comentary_text}
                  date={comentary.createdAt}
                  punctuation={comentary.rate}
                  userName={users[i].userName}
                />
              ))
            ) : (
              <p>No hay reseñas</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default MiPerfil;
