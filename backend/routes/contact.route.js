import express from "express";

import {
    sendContactMessage
} from "../controllers/contact.controller.js";

const contactRouter = express.Router();

// PUBLIC ROUTE
contactRouter.post("/", sendContactMessage);

export default contactRouter;