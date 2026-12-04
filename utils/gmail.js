const nodemailer = require("nodemailer");

let sendemail = async (email, username) => {
    if (!process.env.GMAILUSER || !process.env.GMAILPASS) {
        throw new Error("Email credentials are not configured");
    }

    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAILUSER,
            pass: process.env.GMAILPASS,
        },
    });

    // Compose the message format
let messageformat = {
    from: process.env.GMAILUSER,
    to: email,
    subject: "Welcome! Your Account Has Been Created Successfully",

    text: `Hello ${username},

Welcome!

Your account has been successfully created.

We are happy to have you onboard. You can now access your account and start exploring our services.

Thank you for registering with us.

Best Regards,
Support Team`,

    html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 25px; border: 1px solid #ddd; border-radius: 10px;">

        <h2 style="color: #2563eb; text-align: center;">Welcome!</h2>

        <h3 style="color: #333;">Account Created Successfully</h3>

        <p>Hello ${username},</p>

        <p>Your account has been successfully created.</p>

        <p>We are happy to have you onboard!</p>

        <p>You can now access your account and start exploring our services.</p>

        <div style="text-align: center; margin: 30px;">
            <span style="background-color: #2563eb; color: white; padding: 12px 25px; border-radius: 5px;">
                Registration Successful
            </span>
        </div>

        <p>Thank you for registering with us.</p>

        <p>
            Best Regards,<br>
            <b>Support Team</b>
        </p>

        <hr>

        <p style="font-size: 12px; color: gray; text-align: center;">
            This is an automated email. Please do not reply to this message.
        </p>

    </div>
    `
};

    // Send the email
    await transporter.sendMail(messageformat);
    return true;
};

module.exports = sendemail;
