import { useContext, createContext, useEffect, useState } from "react";

import {
	addSecondUser,
	addTravelRequest,
	declineRequest,
	// deleteSecondUser,
	addNewExpense,
	deleteTravel,
	getRegisterComent,
	getRequest,
	getTravel,
	getTravelsA,
	getTravelsI,
	registerNewTravel,
	getExpenses,
	buscador,
} from "../api/travels.js";

export const TravelContext = createContext();

export const useTravels = () => {
	const context = useContext(TravelContext);
	if (!context) {
		throw new Error("useTravels must be used within an TravelProvider");
	}
	return context;
};

const TravelProvider = ({ children }) => {
	const [errors, setErrors] = useState([]);
	const [travel, setTravel] = useState({});
	const [expenses, setExpenses] = useState([]);
	const [travelsInactive, setTravelsInactive] = useState([]);
	const [travelsActive, setTravelsActive] = useState([]);
	const [requests, setRequests] = useState([]);
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState("");
	const [busqueda, setBusqueda] = useState([]);
	const getSomeTravel = async (id) => {
		try {
			const res = await getTravel(id);
			setTravel(res.data);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getTravelsInactive = async (id) => {
		try {
			const res = await getTravelsI(id);
			setTravelsInactive(res.data);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getTravelsActive = async (id) => {
		setLoading(true);
		try {
			const res = await getTravelsA(id);
			setTravelsActive(res.data);
			setLoading(false);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
			setLoading(false);
		}
	};

	const registerNewTravelFunc = async (travel) => {
		setLoading(true);
		try {
			const newTravel = {
				id_user1: travel.id_user1,
				id_location: travel.id_location,
				travel_date: travel.travel_date,
				id_transportation: travel.id_transportation,
				expense: travel.expense,
				quantity: travel.quantity,
				extra: travel.extra,
				companions: travel.companions,
			};
			const res = await registerNewTravel(newTravel);
			setLoading(false);
			setMessage(res?.data);
			return res;
		} catch (error) {
			// console.log(error);
			setLoading(false);
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const addRequest = async (data) => {
		setLoading(true);
		try {
			const res = await addTravelRequest(data);
			setMessage(res.data);
			setLoading(false);
			return res.data;
		} catch (error) {
			setLoading(false);
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const addTravelSecondUser = async (data) => {
		try {
			const res = await addSecondUser(data);
			getUserRequest(data.id_user1);
			setMessage(res.data);
		} catch (error) {
			setErrors([error.response.data]);
		}
	};

	const deleteRequest = async (data) => {
		try {
			const res = await declineRequest({ id_request: data.id_request });
			getUserRequest(data.id_user);
			setMessage(res.data);
		} catch (error) {
			setErrors([error.response.data]);
		}
	};

	const getUserRequest = async (id) => {
		setLoading(true);
		try {
			const res = await getRequest(id);
			setRequests(res.data);
			setLoading(false);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
			setLoading(false);
		}
	};
	const deleteSomeTravel = async (obj) => {
		setLoading(true);
		try {
			const res = await deleteTravel(obj.id_travel);
			setMessage(res.data);
			setLoading(false);
			getTravelsActive(obj.id_user);
			return res;
		} catch (error) {
			setLoading(false);
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const registerComent = async (data) => {
		try {
			await getRegisterComent(data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const registerExpense = async (data) => {
		setLoading(true);
		try {
			const res = await addNewExpense(data);
			setMessage(res.data);
			setLoading(false);
		} catch (error) {
			setLoading(false);
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getExpensesFunc = async (id) => {
		try {
			const res = await getExpenses(id);
			setExpenses(res.data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const buscarPalabra = async (word) => {
		try {
			const res = await buscador(word);
			setBusqueda(res.data);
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

	return (
		<TravelContext.Provider
			value={{
				registerNewTravelFunc,
				getSomeTravel,
				deleteSomeTravel,
				getTravelsInactive,
				addRequest,
				addTravelSecondUser,
				deleteRequest,
				getTravelsActive,
				getUserRequest,
				setRequests,
				registerExpense,
				getExpensesFunc,
				registerComent,
				setMessage,
				buscarPalabra,
				requests,
				travelsActive,
				travelsInactive,
				expenses,
				errors,
				travel,
				loading,
				message,
				busqueda,
			}}
		>
			{children}
		</TravelContext.Provider>
	);
};
export default TravelProvider;
