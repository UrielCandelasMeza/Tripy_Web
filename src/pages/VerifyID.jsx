import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UsersContext";

function VerifyID() {
  const { register, handleSubmit, setValue, getValues } = useForm();
  const { provUser } = useAuth();
  const { sendIdentity } = useUser();

  console.log(provUser);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [photoFile, setPhotoFile] = useState(null);
  const [visibleSecondInput, setVisibleSecondInput] = useState(false);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setVisibleSecondInput(false);
    } catch (err) {
      setVisibleSecondInput(true);
      //console.error("Error accessing camera:", err);
    }
  };

  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      const file = new File([blob], "photo.jpg", { type: "image/jpeg" });
      setPhotoFile(file);
      setValue("image3", file);
    }, "image/jpeg");
  };

  const onSubmit = handleSubmit((data) => {
    const formData = new FormData();
    formData.append("image1", data.image1[0]);
    formData.append("image2", data.image2[0]);

    if (data.image2) {
      formData.append("image3", data.image3);
      const dataToSend = {
        image1: formData.get("image1"),
        image2: formData.get("image2"),
        image3: formData.get("image3"),
        id: provUser?.id,
      };
      return sendIdentity(dataToSend);
    }

    const image3 = getValues("image3");
    formData.append("image3", image3[0]);

    const dataToSend = {
      image1: formData.get("image1"),
      image2: formData.get("image2"),
      image3: formData.get("image3"),
      id: provUser?.id,
    };
    return sendIdentity(dataToSend);
  });

  return (
    <div>
      <button onClick={startCamera}>Iniciar Camara</button>
      <button onClick={takePhoto}>Tomar Fotografia</button>
      <video ref={videoRef} autoPlay />
      {photoFile && <img src={URL.createObjectURL(photoFile)} alt="Captured" />}
      <canvas
        ref={canvasRef}
        style={{ display: "none" }}
        height={300}
        width={400}
      />
      <form onSubmit={onSubmit}>
        <label>
          <p>Frente de la tarjeta de identidad</p>
          <input type="file" {...register("image1", { required: true })} />
        </label>
        <label>
          <p>Parte trasera de la tarjeta de identidad</p>
          <input type="file" {...register("image2", { required: true })} />
        </label>
        {visibleSecondInput && (
          <label>
            <p>Fotografia del usuario</p>
            <input type="file" {...register("image3", { required: true })} />
          </label>
        )}
        <label>
          <input type="submit" value={"Submit"} />
        </label>
      </form>
    </div>
  );
}

export default VerifyID;
