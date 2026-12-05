import express from "express";

import {
    sendContactMessage,
    getAllContacts,
    getSingleContact,
    deleteContact
} from "../controllers/contact.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const contactRouter = express.Router();

// PUBLIC ROUTE
contactRouter.post("/", sendContactMessage);

// ADMIN ROUTES
contactRouter.get("/", authMiddleware, getAllContacts);

contactRouter.get("/:id", authMiddleware, getSingleContact);

contactRouter.delete("/:id", authMiddleware, deleteContact);

export default contactRouter;
