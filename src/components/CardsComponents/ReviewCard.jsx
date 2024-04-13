import "../../scss/ReviewCard.scss";
import { IoCheckmarkCircle } from "react-icons/io5";
import { IoCloseCircle } from "react-icons/io5";
import { FaStar } from "react-icons/fa6";

function ReviewCard({
  date,
  userName,
  comment,
  punctuation,
  usersImg,
  onClick,
}) {
  return (
    <div className="generalContainerRequestsCards">
      <div className="divImgRequestsCards">
        <img src={usersImg} className="imgRequestsCards" />
      </div>
      <div className="divDetailsRequestsCards">
        <p className="pUserNameRequestsCards" onClick={onClick}>
          {userName}
        </p>
        <p className="pDateRequestsCards">Fecha: {date}</p>
        <p className="pDateRequestsCards">{comment}</p>
      </div>
      <div className="divButtonRequestsCards">
        <p className="punctuationP">{punctuation}</p>
        <FaStar className="checkIconRequestsCards" />
      </div>
    </div>
  );
}

export default ReviewCard;
