import React, { useEffect } from "react";
import GeneralInput from "../GeneralComponents/GeneralInput";
import GeneralButton from "../GeneralComponents/GeneralButton";
import { useForm } from "react-hook-form";
import { useLocations } from "../../context/LocationsContext";
import { useNavigate, useParams } from "react-router-dom";

function EditLocation() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

  const navigate = useNavigate();
  const { id } = useParams();

  const {
    editSomeLocation,
    getSomeLocation,
    errors: locationAdminErrors,
  } = useLocations();

  const onSubmit = handleSubmit(async (values) => {
    editSomeLocation(values, id);
    navigate("/main");
  });

  useEffect(() => {
    async function loadLocation() {
      if (id) {
        const loc = await getSomeLocation(id);
        setValue("location_name", loc.location_name);
        setValue("location", loc.location);
        setValue("description", loc.description);
        setValue("cost", loc.cost);
        setValue("schedule", loc.schedule);
      }
    }
    loadLocation();
  }, []);
  return (
    <>
      {locationAdminErrors.map((error, i) => (
        <div key={i}>{error}</div>
      ))}
      <GeneralButton text={"Volver"} onClickHandler={() => navigate(-1)} />
      <h1>Editar la locacion: {id}</h1>
      <form onSubmit={onSubmit}>
        <GeneralInput
          placeholder="Nombre de la locacion"
          dataType="text"
          hookFormFunc={register}
          name="location_name"
        />

        {errors.location_name && <p>El nombre de la locacion es requerido</p>}

        <GeneralInput
          placeholder="Locacion"
          dataType="text"
          hookFormFunc={register}
          name="location"
        />

        {errors.location && <p>La ubicacion es requerida es requerido</p>}

        <GeneralInput
          dataType="text"
          hookFormFunc={register}
          name="description"
          placeholder="Descripcion"
        />

        {errors.description && <p>La descripcion es requerida</p>}

        <GeneralInput
          dataType="text"
          hookFormFunc={register}
          name="cost"
          placeholder="Costo"
        />

        {errors.cost && <p>El costo es requerido</p>}

        <GeneralInput
          dataType="text"
          hookFormFunc={register}
          name="schedule"
          placeholder="Horarios"
        />

        {errors.schedule && <p>El horario es requerido</p>}

        <GeneralButton text="Editar Datos" type="submit" />
      </form>
    </>
  );
}

export default EditLocation;
