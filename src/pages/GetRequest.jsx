import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUser } from "../context/UsersContext";
import GeneralZoomedImage from "../components/GeneralComponents/GeneralZoomedImage";
import { useForm } from "react-hook-form";
import "../scss/GetAccountRequest.scss";

function GetRequest() {
  const [show, setShow] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { acceptAccountReq, declineAccountReq } = useUser();
  const { register, handleSubmit } = useForm();

  const element = location?.state;

  const onSubmit = handleSubmit((data) => {
    const dataToSend = {
      reason: data.reason,
      id: element?.id,
    };
    declineAccountReq(dataToSend, element?.id);
  });

  return (
    <div>
      <p>{element?.name}</p>
      <p>{element?.lastName}</p>
      <p>{element?.secondLastName}</p>
      <p>{element?.email}</p>
      <div className="gallery">
        <GeneralZoomedImage src={element?.imageUser} alt={"imagenUsuario"} />
        <GeneralZoomedImage
          src={element?.IDImageFront}
          alt={"imagenIDFrente"}
        />
        <GeneralZoomedImage
          src={element?.IDImageBack}
          alt={"imagenIDReverso"}
        />
      </div>
      <label>
        <button onClick={() => acceptAccountReq(element?.id)}>
          Aceptar Solicitud
        </button>
      </label>
      <label>
        <button onClick={() => setShow(!show)}>Rechazar Solicitud</button>
      </label>
      {show && (
        <form onSubmit={onSubmit}>
          <label>
            <textarea
              cols="30"
              rows="10"
              placeholder="Por que no ha sido aceptada esta solicitud??"
              {...register("reason", { required: true })}
            ></textarea>
          </label>
          <label>
            <input type="submit" value="Enviar" />
          </label>
        </form>
      )}
    </div>
  );
}

export default GetRequest;
