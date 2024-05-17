import { createContext, useState, useContext, useEffect } from "react";
import Cookies from "js-cookie";
import {
	registerUser,
	editUserAcount,
	login,
	logout,
	verifyToken,
	getAuthorizedURL,
	verifyOTP,
	changeEmail,
	resendOTP,
	verifyIsActive,
} from "../api/auth";

export const AuthContext = createContext();

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
};

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [loading, setLoading] = useState(true);
	const [errors, setErrors] = useState([]);
	const [isAdmin, setIsAdmin] = useState(false);
	const [isOnProcessing, setIsOnProcessing] = useState(false);
	const [provUser, setProvUser] = useState(null);

	const signup = async (user) => {
		const confirmPassword = user.confirmPassword;
		const password = user.password;
		if (password != confirmPassword) {
			return setErrors(["No coninciden las 2 contraseñas"]);
		}
		const data = {
			name: user.name,
			lastName: user.lastName,
			secondLastName: user.secondLastName,
			userName: user.userName,
			email: user.email,
			password: user.password,
		};
		try {
			const res = await registerUser(data);
			setIsOnProcessing(true);
			setProvUser(res.data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};
	const signin = async (user) => {
		try {
			const res = await login(user);
			setIsAuthenticated(true);
			setUser(res.data);
			if (res.data.isAdmin) {
				setIsAdmin(true);
			}
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const logoutFunc = async () => {
		try {
			await logout();
			setIsAuthenticated(false);
			setUser(null);
			setLoading(false);
			setIsAdmin(false);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const editAcount = async (user) => {
		try {
			const password = user.password;
			const confirmPassword = user.confirmPassword;
			if (password != confirmPassword) {
				return setErrors(["No coninciden las 2 contraseñas"]);
			}
			const data = {
				userName: user.userName,
				email: user.email,
				newPassword: user.password,
				oldPassword: user.oldPassword,
				image: user.image,
				id: user.id,
			};
			const res = await editUserAcount(data);
			return res.data;
		} catch (error) {
			setErrors([error.response.data]);
		}
	};

	const verifyOTPFunc = async (otp) => {
		try {
			const res = await verifyOTP(otp);
			if (res.status == 200) {
				// setIsAuthenticated(true);
				setIsOnProcessing(true);
				// setProvUser(null);
				// setUser(res.data);
			}
			return res.status;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const resendOTPFunc = async (data) => {
		try {
			const email = {
				email: data,
			};
			await resendOTP(email);
			setIsOnProcessing(true);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const changeEmailFunc = async (data, id) => {
		try {
			await changeEmail(data, id);
			setIsOnProcessing(true);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const googleAuthFunc = async () => {
		try {
			const res = await getAuthorizedURL();
			const data = res.data;
			window.location.href = data.url;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	useEffect(() => {
		if (errors.length > 0) {
			const timmer = setTimeout(() => {
				setErrors([]);
			}, 3000);
			return () => clearTimeout(timmer);
		}
	}, [errors]);

	useEffect(() => {
		async function checklogin() {
			const token = Cookies.get("token");
			if (!token) {
				setIsAuthenticated(false);
				setUser(null);
				setLoading(false);
				setIsAdmin(false);
				return;
			}

			try {
				const res = await verifyToken(token);
				if (!res.data) {
					setUser(null);
					setIsAuthenticated(false);
					setLoading(false);
					setIsAdmin(false);
					return;
				}
				setUser(res.data);
				setIsAuthenticated(true);
				setLoading(false);
				if (res.data.isAdmin) {
					setIsAdmin(true);
				}
			} catch (error) {
				setIsAuthenticated(false);
				setUser(null);
				setLoading(false);
				setIsAdmin(false);
			}
		}
		checklogin();
	}, []);

	useEffect(() => {
		async function checkVerified() {
			const token = Cookies.get("verify");
			if (!token) {
				setIsOnProcessing(false);
				setProvUser(null);
				setLoading(false);
				setIsAdmin(false);
				return;
			}

			try {
				const res = await verifyIsActive(token);
				if (!res.data) {
					setProvUser(null);
					setIsAuthenticated(false);
					setLoading(false);
					setIsAdmin(false);
					return;
				}
				setProvUser(res.data);
				setIsOnProcessing(true);
				setLoading(false);
			} catch (error) {
				setIsOnProcessing(false);
				setUser(null);
				setLoading(false);
				setIsAdmin(false);
			}
		}
		checkVerified();
	}, []);
	return (
		<AuthContext.Provider
			value={{
				user,
				isAuthenticated,
				loading,
				errors,
				isAdmin,
				isOnProcessing,
				provUser,
				changeEmailFunc,
				resendOTPFunc,
				verifyOTPFunc,
				setIsOnProcessing,
				signup,
				signin,
				logout,
				editAcount,
				logoutFunc,
				googleAuthFunc,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};
