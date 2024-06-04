import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { IoCamera } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useAuth } from "../context/AuthContext";
import { useUser } from "../context/UsersContext";
import LoadingPage from "../components/Loading/LoadingPage";
import "../scss/VerifyID.scss";

function VerifyID() {
	const { register, handleSubmit, setValue, getValues } = useForm();
	const navigate = useNavigate();
	const { provUser } = useAuth();
	const { sendIdentity, loading, redirect } = useUser();
	const videoRef = useRef(null);
	const canvasRef = useRef(null);
	const [photoFile, setPhotoFile] = useState(null);
	const [visibleSecondInput, setVisibleSecondInput] = useState(false);
	const [imagePreview1, setImagePreview1] = useState(null);
	const [imagePreview2, setImagePreview2] = useState(null);
	const [imagePreview3, setImagePreview3] = useState(null);

	const startCamera = async () => {
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ video: true });
			if (videoRef.current) {
				videoRef.current.srcObject = stream;
			}
			setVisibleSecondInput(false);
		} catch (err) {
			setVisibleSecondInput(true);
			// console.error("Error accessing camera:", err);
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
				id: Cookies.get("ID"),
			};
			return sendIdentity(dataToSend);
		}

		const image3 = getValues("image3");
		formData.append("image3", image3[0]);

		const dataToSend = {
			image1: formData.get("image1"),
			image2: formData.get("image2"),
			image3: formData.get("image3"),
			id: Cookies.get("ID"),
		};
		return sendIdentity(dataToSend);
	});
	const handleImage1Change = (e) => {
		const file = e.target.files[0];

		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImagePreview1(reader.result);
			};
			reader.readAsDataURL(file);
		}
	};
	const handleImage2Change = (e) => {
		const file = e.target.files[0];

		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImagePreview2(reader.result);
			};
			reader.readAsDataURL(file);
		}
	};

	const handleImage3Change = (e) => {
		const file = e.target.files[0];

		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImagePreview3(reader.result);
			};
			reader.readAsDataURL(file);
		}
	};

	useEffect(() => {
		if (redirect) {
			navigate("/success");
		}
	}, [redirect]);

	useEffect(() => {
		if (provUser) {
			Cookies.set("ID", provUser?.id);
		}
	}, []);

	return (
		<>
			{loading ? (
				<div className='divLoadingPage'>
					<LoadingPage />
				</div>
			) : (
				<div className='container_verifyID'>
					<p className='titleID'>Verifiquemos tu identidad</p>
					<p className='text_details'>
						Para verificar tu identidad es necesario que:
					</p>
					<img
						className='verifyID_img'
						src='../../images/verifyID.svg'
						alt=''
						srcSet=''
					/>
					<p className='text_details2'>Suba una foto que pruebe su identidad</p>
					<div className='btn_container2'>
						<button onClick={startCamera}>Iniciar Camara</button>
						<button onClick={takePhoto}>Tomar Fotografia</button>
					</div>
					<div className='video_container'>
						<video ref={videoRef} autoPlay />
						{photoFile && (
							<img
								className='photo'
								src={URL.createObjectURL(photoFile)}
								alt='Captured'
							/>
						)}
						<canvas
							ref={canvasRef}
							style={{ display: "none" }}
							height={300}
							width={400}
						/>
					</div>
					<div className='file_container'>
						<form onSubmit={onSubmit}>
							<p className='text_details3'>Frente de la tarjeta de identidad</p>
							<label className='labelFile'>
								<input
									type='file'
									{...register("image1", { required: true })}
									className='inputFile'
									onChange={handleImage1Change}
								/>
								{imagePreview1 && (
									<img
										src={imagePreview1}
										alt='Imagen preview'
										className='imageFile'
									/>
								)}
								<span>
									<IoCamera className='camIcon' />
								</span>
							</label>
							<p className='text_details3'>
								Parte trasera de la tarjeta de identidad
							</p>
							<label className='labelFile'>
								<input
									type='file'
									{...register("image2", { required: true })}
									className='inputFile'
									onChange={handleImage2Change}
								/>
								{imagePreview2 && (
									<img
										src={imagePreview2}
										alt='Imagen preview'
										className='imageFile'
									/>
								)}
								<span>
									<IoCamera className='camIcon' />
								</span>
							</label>
							{visibleSecondInput && (
								<label className='labelFile'>
									<p className='text_details3'>Fotografia del usuario</p>
									<input
										type='file'
										{...register("image3", { required: true })}
										className='inputFile'
										onChange={handleImage3Change}
									/>
									{imagePreview3 && (
										<img
											src={imagePreview3}
											alt='Imagen preview'
											className='imageFile'
										/>
									)}
									<span>
										<IoCamera className='camIcon' />
									</span>
								</label>
							)}
							<label>
								<input className='btn_submit' type='submit' value={"Enviar"} />
							</label>
						</form>
					</div>
					<img
						className='bottom_img2'
						src='../../images/Vector.png'
						alt=''
						srcSet=''
					/>
				</div>
			)}
		</>
	);
}

export default VerifyID;
