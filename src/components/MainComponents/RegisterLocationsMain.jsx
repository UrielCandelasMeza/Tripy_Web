import React from "react";
import GeneralInput from "../GeneralComponents/GeneralInput";
import GeneralButton from "../GeneralComponents/GeneralButton";
import { useForm } from "react-hook-form";
import { useLocations } from "../../context/LocationsContext";
import { useNavigate } from "react-router-dom";

function RegisteLocationsMain() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const { registerNewLocation, errors: locationAdminErrors } = useLocations();

  const onSubmit = async (values) => {
    const formData = new FormData();
    formData.append("image1", values.image1[0]);
    formData.append("image2", values.image2[0]);
    const data = {
      location_name: values.location_name,
      location: values.location,
      description: values.description,
      cost: values.cost,
      schedule: values.schedule,
      image1: formData.get("image1"),
      image2: formData.get("image2"),
    };
    const res = await registerNewLocation(data);
    //navigate("/main");
  };
  return (
    <>
      {locationAdminErrors.map((error, i) => (
        <div key={i}>{error}</div>
      ))}
      <h1>Registro de Locaciones</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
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

        <textarea
          cols="30"
          rows="10"
          {...register("description", { required: true })}
          placeholder="Descripcion"
        ></textarea>

        {errors.description && <p>La descripcion es requerida</p>}

        <GeneralInput
          dataType="number"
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
        <GeneralInput
          dataType="file"
          hookFormFunc={register}
          name="image1"
          placeholder="Primera Imagen"
        />

        {errors.schedule && <p>la primera imagen es requerida</p>}
        <GeneralInput
          dataType="file"
          hookFormFunc={register}
          name="image2"
          placeholder="Segunda Imagen"
        />

        {errors.schedule && <p>la segunda imagen es requerida</p>}

        <GeneralButton text="Registrar Datos" type="submit" />
      </form>
    </>
  );
}

export default RegisteLocationsMain;
