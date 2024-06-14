import { createContext, useState, useContext, useEffect } from "react";
import {
	getComentariesByID,
	getContacts,
	getUserMessages,
	getUsersByRequest,
	registerCommentaries,
	sendMessage,
	getComentsAndTravelsInactive,
	acceptRequest,
	declineRequest,
	getAccountRequest,
	identitySender,
	addNewTicket,
	getAllTickets,
	getAllProgrammers,
	addTicketToProgrammer,
	changeTicketPriority,
	changeStatusTicket,
	getMyTickets,
	getClosedTickets,
	addNewUpdate,
	getUpdates,
} from "../api/users";

export const UserContext = createContext();

export const useUser = () => {
	const context = useContext(UserContext);
	if (!context) {
		throw new Error("useUser must be used within an UserProvider");
	}
	return context;
};

const UserProvider = ({ children }) => {
	const [errors, setErrors] = useState([]);
	const [usersByRequest, setUsersByRequest] = useState([]);
	const [commentaries, setCommentaries] = useState([]);
	const [contacts, setContacts] = useState([]);
	const [messages, setMessages] = useState([]);
	const [travelsAndComents, setTravelsAndComents] = useState([]);
	const [accountRequests, setAccountRequests] = useState([]);
	const [loading, setLoading] = useState(false);
	// const [message, setMessage] = useState("");
	const [redirect, setRedirect] = useState(false);
	const [tickets, setTickets] = useState([]);
	const [programmers, setProgrammers] = useState([]);
	const [updates, setUpdates] = useState([]);

	const getUserRequest = async (id) => {
		try {
			const res = await getUsersByRequest(id);
			setUsersByRequest(res.data);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const registerNewCommentary = async (commentary) => {
		try {
			const res = await registerCommentaries(commentary);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getComentaries = async (id) => {
		try {
			const res = await getComentariesByID(id);
			setCommentaries(res.data);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getUserContacts = async (id) => {
		setLoading(true);
		try {
			const res = await getContacts(id);
			setContacts(res.data);
			setLoading(false);
			return res.data;
		} catch (error) {
			console.log(error);
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
			setLoading(false);
		}
	};
	const registerNewMessage = async (data) => {
		try {
			const res = await sendMessage(data);
			return res.data;
		} catch (error) {
			console.log(error);
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getMessages = async (data) => {
		try {
			const res = await getUserMessages(data);
			setMessages(res.data);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getTravelsComents = async (data) => {
		setLoading(true);
		try {
			const res = await getComentsAndTravelsInactive(data);
			setTravelsAndComents(res.data);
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

	const sendIdentity = async (data) => {
		setLoading(true);
		try {
			const res = await identitySender(data);
			setLoading(false);
			setRedirect(true);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
			setLoading(false);
		}
	};

	const getAllRequests = async () => {
		setLoading(true);
		try {
			const res = await getAccountRequest();
			setAccountRequests(res.data);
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

	const acceptAccountReq = async (id) => {
		try {
			const res = await acceptRequest(id);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const declineAccountReq = async (data, id) => {
		try {
			const res = await declineRequest(data, id);
			return res.data;
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const addTicket = async (data) => {
		try {
			await addNewTicket(data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};
	const getTickets = async () => {
		try {
			const res = await getAllTickets();
			setTickets(res.data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getProgrammers = async () => {
		try {
			const res = await getAllProgrammers();
			setProgrammers(res.data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const addTicketProgrammer = async (data) => {
		try {
			await addTicketToProgrammer(data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const changePriority = async (data) => {
		try {
			await changeTicketPriority(data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getProgrammerTickets = async (id) => {
		try {
			const res = await getMyTickets(id);
			setTickets(res.data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const changeStatus = async (data) => {
		try {
			await changeStatusTicket(data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getTicketsClosed = async () => {
		try {
			const res = await getClosedTickets();
			setTickets(res.data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const createUpdate = async (data) => {
		try {
			await addNewUpdate(data);
		} catch (error) {
			if (Array.isArray(error.response.data)) {
				return setErrors(error.response.data);
			}
			setErrors([error.response.data.message]);
		}
	};

	const getAllUpdates = async () => {
		try {
			const res = await getUpdates();
			setUpdates(res.data);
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
		<UserContext.Provider
			value={{
				errors,
				usersByRequest,
				commentaries,
				contacts,
				messages,
				travelsAndComents,
				accountRequests,
				loading,
				redirect,
				tickets,
				programmers,
				updates,
				setMessages,
				getMessages,
				getUserRequest,
				registerNewMessage,
				getUserContacts,
				registerNewCommentary,
				getComentaries,
				getTravelsComents,
				sendIdentity,
				acceptAccountReq,
				declineAccountReq,
				getAllRequests,
				addTicket,
				getTickets,
				getProgrammers,
				addTicketProgrammer,
				changePriority,
				getProgrammerTickets,
				changeStatus,
				getTicketsClosed,
				createUpdate,
				getAllUpdates,
			}}
		>
			{children}
		</UserContext.Provider>
	);
};
export default UserProvider;
