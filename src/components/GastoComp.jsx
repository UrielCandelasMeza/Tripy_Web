import { useAuth } from "../context/AuthContext";
import "../scss/GastoComp.scss";

import HeaderRoot from "./HeaderComponents/HeaderRoot";

import "../scss/Header.scss";
import GeneralButton from "./GeneralComponents/GeneralButton";

function Gasto({ expense, quantity }) {
  return (
    <div className="gastoComp">
      <p>Gasto: {expense}</p>
      <p className="simbolGasto">${quantity}</p>
    </div>
  );
}

export default Gasto;
