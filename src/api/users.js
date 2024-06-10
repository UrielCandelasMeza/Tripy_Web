import axios from "./axios.js";

export const registerCommentaries = (data) =>
	axios.post("/user/commentary", data);

export const getComentariesByID = (id) =>
	axios.get(`/user/commentary/all-commentaries/${id}`);

export const getUsersByRequest = (id) => axios.get(`/user/request/${id}`);

export const getContacts = (id) => axios.get(`/user/contacts/${id}`);

export const sendMessage = (data) => axios.post("/user/message", data);

export const getUserMessages = (data) => axios.post("/user/get/messages", data);

export const getComentsAndTravelsInactive = (data) =>
	axios.post("/user/coments/travels", data);

export const identitySender = (data) =>
	axios.post("/user/send/data", data, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});

export const getAccountRequest = () => axios.get("/admin/get/requests");

export const acceptRequest = (id) => axios.put(`/admin/accept/requests/${id}`);

export const declineRequest = (data, id) =>
	axios.put(`/admin/decline/requests/${id}`, data);

export const addNewTicket = (data) =>
	axios.post("/ticket/new", data, {
		headers: {
			"Content-Type": "multipart/form-data",
		},
	});

export const getAllTickets = () => axios.get("/ticket/all");

export const getAllProgrammers = () => axios.get("/programmers/all");

export const changeTicketPriority = (data) =>
	axios.put("/ticket/priority", data);

export const changeStatusTicket = (data) => axios.put("/ticket/status", data);

export const addTicketToProgrammer = (data) =>
	axios.post("/ticket/programmer", data);

export const getMyTickets = (id) => axios.get("/programmer/tickets/all", id);

export const getClosedTickets = () => axios.get("/tickets/closed/all");

export const addNewUpdate = (data) => axios.post("/update/new", data);

export const getUpdates = () => axios.get("/update/all");
