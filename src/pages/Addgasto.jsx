import SideBar from "../components/MainComponents/SideBar";
import GeneralInput from "../components/GeneralComponents/GeneralInput";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { IoCashOutline } from "react-icons/io5";
import "../scss/Addgasto.scss";

function Addgasto() {
  const { isAdmin } = useAuth();
  const { register, handleSubmit } = useForm();

  const onSubmit = handleSubmit((data) => {
    console.log(data);
  });

  return (
    <>
      <div className="generalContainerAddGasto">
        <div className="sideBarAddGasto">
          <SideBar userName="Janik" />
        </div>
        <div className="divContentAddGasto">
          <div className="titleAddGastosContent">
            <p className="titleGastos">
              <IoCashOutline className="iconGastos" />
              Añadir gasto
            </p>
          </div>

          <div className="formAddGasto">
            <p className="spacetextAddGasto">
              ¿A qué viaje deseas añadir el gasto?
            </p>

            <form onSubmit={onSubmit}>
              <select id="lang" {...register("id_travel", { required: true })}>
                <option value="viaje1">Viaje 1</option>
                <option value="viaje2">Viaje 2</option>
                <option value="viaje3">Viaje 3</option>
              </select>

              <div className="numusuAddGasto">
                <p className="spacetextAddGasto">
                  Usuario al que deseas añadir el gasto
                </p>
                <select id="lang" {...register("id_user", { required: true })}>
                  <option value="miID">Yo</option>
                  <option value="IDusuario2">Nombre de otro usuario</option>
                </select>
                <p className="spacetextAddGasto">Cantidad del gasto</p>
                <span>$</span>
                <GeneralInput
                  dataType="number"
                  hookFormFunc={register}
                  name="quantity"
                  placeholder={"0"}
                />

                <p className="spacetextAddGasto">Nombre del gasto</p>
                <GeneralInput
                  dataType="text"
                  hookFormFunc={register}
                  name="expense"
                  placeholder={"Cargar gasolina..."}
                />
              </div>
              <button className="rounded-buttonAddGasto" type="submit">
                Añadir gasto
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Addgasto;
