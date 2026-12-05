import ContactDB from "../models/contact.model.js";

// SEND CONTACT MESSAGE (PUBLIC)
export const sendContactMessage = async (req, res) => {
    try {
        const {
            name,
            email,
            companyName,
            jobRole,
            subject,
            message
        } = req.body;

        // VALIDATION
        if (
            !name?.trim() ||
            !email?.trim() ||
            !companyName?.trim() ||
            !jobRole?.trim() ||
            !subject?.trim() ||
            !message?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        // EMAIL VALIDATION
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address"
            });
        }

        // LENGTH VALIDATION
        if (
            name.trim().length > 100 ||
            email.trim().length > 254 ||
            companyName.trim().length > 150 ||
            jobRole.trim().length > 150 ||
            subject.trim().length > 200 ||
            message.trim().length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length"
            });
        }

        // SAVE INQUIRY
        const contact = await ContactDB.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            companyName: companyName.trim(),
            jobRole: jobRole.trim(),
            subject: subject.trim(),
            message: message.trim()
        });

        return res.status(201).json({
            success: true,
            message: "Your inquiry has been submitted successfully. Thank you for contacting me!",
            contact
        });

    } catch (error) {
        console.error("Contact Form Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to submit your inquiry",
            error: error.message
        });
    }
};


// GET ALL CONTACT MESSAGES (ADMIN)
export const getAllContacts = async (req, res) => {
    try {
        const contacts = await ContactDB.find()
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalContacts: contacts.length,
            contacts
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch contact messages",
            error: error.message
        });
    }
};


// GET SINGLE CONTACT MESSAGE (ADMIN)
export const getSingleContact = async (req, res) => {
    try {
        const { id } = req.params;

        const contact = await ContactDB.findById(id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact message not found"
            });
        }

        return res.status(200).json({
            success: true,
            contact
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to fetch contact message",
            error: error.message
        });
    }
};


// DELETE CONTACT MESSAGE (ADMIN)
export const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;

        const contact = await ContactDB.findByIdAndDelete(id);

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: "Contact message not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Contact message deleted successfully"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to delete contact message",
            error: error.message
        });
    }
};
