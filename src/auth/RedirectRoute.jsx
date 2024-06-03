import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
// import axios from '../../api/axios';
import Cookies from "js-cookie";

function RedirectRoute() {
	const searchParams = new URLSearchParams(window.location.search);
	const tokenParam = searchParams.get("token");
	const navigate = useNavigate();
	if (!tokenParam) {
		return navigate("/login");
	}
	useEffect(() => {
		const setCookie = () => {
			try {
				Cookies.set("token", tokenParam, {
					secure: true,
					sameSite: "Strict",
					path: "/",
				});
			} catch (error) {
				console.error("Error al setear la cookie:", error);
			}
		};

		setCookie();
		navigate("/login");
	}, []);

	return (
		<div>
			<h1>Loading...</h1>
		</div>
	);
}

export default RedirectRoute;
