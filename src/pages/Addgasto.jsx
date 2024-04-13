import SideBar from "../components/MainComponents/SideBar";
import GeneralInput from "../components/GeneralComponents/GeneralInput";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { IoCashOutline } from "react-icons/io5";
import { useTravels } from "../context/TravelsContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../scss/Addgasto.scss";

function Addgasto() {
  const { user } = useAuth();
  const { getTravelsActive, travelsActive, registerExpense } = useTravels();
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  useEffect(() => {
    getTravelsActive(user?.id);
  }, []);

  const onSubmit = handleSubmit(async (data) => {
    const obj = {
      id_travel: data.id_travel,
      id_user1: travels.find((travel) => travel.id === data.id_travel).id_user1,
      id_user2: travels.find((travel) => travel.id === data.id_travel).id_user2,
      expense: data.expense,
      quantity: data.quantity,
    };
    try {
      await registerExpense(obj);
      navigate("/main");
    } catch (error) {
      alert(error);
    }
  });
  console.log(travelsActive);
  const travels = travelsActive?.travels;
  const locations_user1 = travelsActive?.locations_user1;
  const locations_user2 = travelsActive?.locations_user2;
  const users1 = travelsActive?.usersU1;
  const users2 = travelsActive?.usersU2;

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
              <select
                id="lang"
                required
                {...register("id_travel", { required: true })}
              >
                <option value="">Seleccionar</option>
                {locations_user1?.map((location, i) => (
                  <option value={travels[i].id} key={i}>
                    {location.location_name}
                  </option>
                ))}
                {locations_user2?.map((location, i) => (
                  <option value={travels[i].id} key={i}>
                    {location.location_name}
                  </option>
                ))}
              </select>

              <div className="numusuAddGasto">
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
