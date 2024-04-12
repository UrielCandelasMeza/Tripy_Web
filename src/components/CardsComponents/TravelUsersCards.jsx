import { IoPerson } from "react-icons/io5";
import { MdOutlineAttachMoney } from "react-icons/md";
import { useTravels } from "../../context/TravelsContext";
import "../../scss/TravelUsersCards.scss";

function TravelUsersCards({
  userName,
  expenses,
  travelDate,
  personsCuantity,
  sharedExpenses,
  className,
  onClick,
  myTravel = false,
  id_travel = null,
}) {
  const { deleteSomeTravel } = useTravels();

  const killSomeTravel = async (id) => {
    try {
      const res = await deleteSomeTravel(id);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="mainContainerTravelUsers" onClick={onClick}>
      <div className={`divTravelUserCard ${className}`}>
        <p className="pTravelUserCardUserName">{userName}</p>
        <div className="divOtherInfoTravelUsersCard">
          <div className="divSharedExpensesTravelUsersCard">
            <p className="pTravelUserExpensesP">
              Gastos iniciales a compartir: {sharedExpenses}
            </p>
          </div>
          <div className="divCantPersonasTravelUsersCard">
            <IoPerson className="iconTravelUserCard" />
            <p className="cantPersonasTravelUsers">{personsCuantity}</p>
          </div>
          <div className="divCostTravelUsersCard">
            <MdOutlineAttachMoney className="moneyIconTravelUserCard" />
            <p className="pTravelUserExpenses">{expenses}</p>
          </div>
          <p className="pTravelUserTravelDate">Fecha del viaje: {travelDate}</p>
        </div>
        {myTravel && (
          <div className="divBtnTravelUserCard">
            <button
              className="btnTravelUserCard"
              onClick={() => killSomeTravel(id_travel)}
            >
              Terminar viaje
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TravelUsersCards;
