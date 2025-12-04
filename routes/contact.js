const nodemailer = require("nodemailer");

app.post("/contact", async (req, res) => {
  const { email, subject, message } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "vshyam721@gmail.com",
        pass: "obaw ihbv sxaf cusu", 
      },
    });

    const mailOptions = {
      from: email,
      to: "YOUR_EMAIL@gmail.com",
      subject: subject,
      text: message,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error sending email" });
  }
});
