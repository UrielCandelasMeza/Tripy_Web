import React, { useEffect } from "react";
import SideBar from "../components/MainComponents/SideBar";
import { useAuth } from "../context/AuthContext";
import { useTravels } from "../context/TravelsContext";
import Gasto from "../components/GastoComp";
import { IoCashOutline } from "react-icons/io5";
import { useLocation } from "react-router-dom";
import "../scss/Gastos.scss";

function Gastos() {
  const { isAdmin } = useAuth();
  const { getExpensesFunc, expenses } = useTravels();
  const location = useLocation();

  const state = location.state;
  const expensesArr = state.expenses;
  console.log(state.id);
  if (!expensesArr) {
    useEffect(() => {
      getExpensesFunc(state.id);
    }, [state]);
  }
  return (
    <>
      <div className="generalContainer">
        <div className="sideBarGastos">
          <SideBar userName="Janik" />
        </div>
        <div className="divContentGastos">
          <div className="contentGastos">
            <div className="titleContent">
              <p className="titleGastos">
                <IoCashOutline className="iconGastos" />
                Gastos
              </p>
            </div>

            <div className="gastos">
              {expensesArr ? (
                expensesArr?.length > 0 ? (
                  expensesArr?.map((expense, i) => (
                    <Gasto
                      key={i}
                      expense={expense.expense}
                      quantity={expense.quantity}
                    />
                  ))
                ) : (
                  <p>No hay gastos</p>
                )
              ) : expenses?.length > 0 ? (
                expenses?.map((expense, i) => (
                  <Gasto
                    key={i}
                    expense={expense.expense}
                    quantity={expense.quantity}
                  />
                ))
              ) : (
                <p>No hay gastos</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Gastos;
