import ContactDB from "../models/contact.model.js";
import transport from "../config/mailer.js";

// SEND HIRING INQUIRY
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

        // SAVE INQUIRY IN DATABASE
        const contact = await ContactDB.create({

            name: name.trim(),

            email: email.trim().toLowerCase(),

            companyName: companyName.trim(),

            jobRole: jobRole.trim(),

            subject: subject.trim(),

            message: message.trim()

        });

        // SEND EMAIL TO ADMIN
        try {

            const info = await transport.sendMail({

                from: `Hamid Portfolio <${process.env.EMAIL_USER}>`,

                to: process.env.CONTACT_RECEIVER,

                replyTo: email.trim(),

                subject: `New Hiring Inquiry: ${jobRole.trim()}`,

                text: `
New Hiring Inquiry Received

Recruiter Details:

Name: ${name}
Email: ${email}
Company: ${companyName}
Job Role: ${jobRole}

Subject: ${subject}

Message:

${message}

--------------------------------
Received through Hamid's Portfolio
                `

            });

            console.log("Email sent successfully:", info.messageId);

        } catch (mailError) {

            console.error("Email sending failed:", mailError.message);

            return res.status(201).json({
                success: true,
                message: "Your inquiry was received, but email notification could not be sent.",
                emailSent: false
            });

        }

        return res.status(201).json({

            success: true,

            message: "Your inquiry has been submitted successfully. Thank you for contacting me!",

            emailSent: true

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