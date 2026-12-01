import express from 'express';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

//create a transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});


//test email connection
transporter.verify()
    .then(() => {
        console.log("Email server is ready")
    })
    .catch((error) => {
        console.log("Email connection failed!", error.message);
    })


//send email route
app.post('/send-email', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        if (!name || !email || !message) {
            return res.status(400).json({
                message: "All fields are required"
            })
        }



        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `New Message from ${name}`,
            text: `
            Name:${name},
            Email:${email},
            Message:${message}
            `,

            html: `
            <div style="font-family:Arial; padding:20px">
                <h2>New Contact Message</h2>
                <p><strong>Name:</strong>${escapeHtml(name)}</p>
                <p><strong>Email:</strong>${escapeHtml(email)}</p>
                <p><strong>Message:</strong>${escapeHtml(message)}</p>
            </div>
            `
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent', info.messageId);

        res.status(200).json({
            message: "Email sent successfuly"
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Failed to send email"
        })
    }
});


function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
        '&': '&amp',
        '<': '&lt',
        '>': '&gt',
        '"': '&quot',
        "'": '&#39'
    })[char]);
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})