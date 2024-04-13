import { useEffect } from "react";
import { useUser } from "../context/UsersContext";
import { useNavigate } from "react-router-dom";

function GetAccountRequests() {
  const navigate = useNavigate();
  const {
    getAllRequests,
    acceptAccountReq,
    declineAccountReq,
    accountRequests,
  } = useUser();
  useEffect(() => {
    getAllRequests();
  }, []);
  const navigateToRequest = (position) => {
    navigate("/seeRequest", { state: accountRequests[position] });
  };
  return (
    <div>
      {accountRequests.length > 0 ? (
        accountRequests?.map((element, i) => (
          <div key={i} onClick={() => navigateToRequest(i)}>
            <p>Nombre del Usuario: {element.name}</p>
            <p>Apellido del usuario: {element.lastName}</p>
            <p>Segundo apellido del usuario: {element.secondLastName}</p>
            <p>Email del usuario: {element.email}</p>
            <br />
          </div>
        ))
      ) : (
        <div>No hay solicitudes</div>
      )}
    </div>
  );
}

export default GetAccountRequests;
