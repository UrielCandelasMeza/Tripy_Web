import SideBar from "../components/MainComponents/SideBar";
import RequestCards from "../components/CardsComponents/RequestCards";

import "../scss/Solicitudes.scss";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import { useAuth } from "../context/AuthContext";
import { useTravels } from "../context/TravelsContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CiGlass } from "react-icons/ci";

function Solicitudes() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    getUserRequest,
    setRequests,
    requests,
    addTravelSecondUser,
    deleteRequest,
  } = useTravels();
  useEffect(() => {
    if (user) {
      getUserRequest(user.id);
    }
  }, []);

  const request = requests?.request;
  const travels = requests?.travels;
  const locations = requests?.locations;
  const users = requests?.users;
  const images = requests?.images;

  const handlerAccept = (id_user2, id_travel, id_request) => {
    const data = {
      id_user2,
      id_request,
      id_travel,
    };
    addTravelSecondUser(data);
    navigate("/main");
  };

  const handlerDecline = (id) => {
    const data = {
      id_request: id,
    };
    deleteRequest(data);
    navigate("/main");
  };
  const handleNavigateUser = (id) => {
    navigate("/verperfil", { state: id });
  };

  return (
    <>
      <div className="generalContainerRequests">
        <div className="sideBarRequests">
          <SideBar />
        </div>
        <div className="divContentRequests">
          <div className="divTitleRequests">
            <MdOutlineMarkEmailUnread className="titleIconRequests" />
            <h1>Solicitudes</h1>
          </div>
          <div className="divCardsRequests">
            {request?.length > 0 ? (
              request?.map((request, i) => (
                <RequestCards
                  key={i}
                  location={locations[i].location_name}
                  date={travels[i].travel_date}
                  userName={users[i].name}
                  usersImg={images[i].image}
                  className="requestCardsRequests"
                  Accept={() =>
                    handlerAccept(users[i].id, travels[i].id, request.id)
                  }
                  Decline={() => handlerDecline(request.id)}
                  navigateUser={() => handleNavigateUser(users[i].id)}
                />
              ))
            ) : (
              <p>No hay solicitudes pendientes</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Solicitudes;
