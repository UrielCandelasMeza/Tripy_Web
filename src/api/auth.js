import axios from "./axios.js";

export const registerUser = (data) => axios.post("/register", data);

export const login = (data) => axios.post("/login", data);

export const logout = () => axios.post("/logout");

export const editUserAcount = (data) =>
	axios.put("/edit/acount", data, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});

export const verifyToken = (data) => axios.post("/auth/verify", data);

export const googleAuth = () => axios.get("/oauth");

export const getAuthorizedURL = () => axios.post("/request");

export const verifyOTP = (otp) => axios.post("/auth/otp", otp);

export const verifyIsActive = (data) => axios.get(`/auth/active`, data);

export const changeEmail = (data, id) => axios.put(`/email/change/${id}`, data);

export const resendOTP = (data) => axios.post("/resend/otp", data);
