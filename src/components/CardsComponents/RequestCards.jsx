import "../../scss/RequestCards.scss";
import { IoCheckmarkCircle } from "react-icons/io5";
import { IoCloseCircle } from "react-icons/io5";

function RequestCards({
  location,
  date,
  userName,
  usersImg,
  Accept,
  Decline,
  navigateUser,
}) {
  return (
    <div className="generalContainerRequestsCards">
      <div className="divImgRequestsCards">
        <img src={usersImg} className="imgRequestsCards" />
      </div>
      <div className="divDetailsRequestsCards">
        <p className="pUserNameRequestsCards" onClick={navigateUser}>
          {userName}
        </p>
        <p className="pLocationRequestsCards">Destino: {location}</p>
        <p className="pDateRequestsCards">Fecha: {date}</p>
      </div>
      <div className="divButtonRequestsCards">
        <IoCheckmarkCircle
          className="checkIconRequestsCards"
          onClick={Accept}
        />
        <IoCloseCircle className="closeIconRequestsCards" onClick={Decline} />
      </div>
    </div>
  );
}

export default RequestCards;
