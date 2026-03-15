import express from "express";
import { saveMeeting, getAllMeetings } from "../controller/meeting.controller.js";
import {isAuth} from "../middlewares/isAuth.js";
const historyRouter = express.Router();

// Apply isAuth here
historyRouter.post("/", isAuth, saveMeeting);
historyRouter.get("/", isAuth, getAllMeetings);

export default historyRouter;