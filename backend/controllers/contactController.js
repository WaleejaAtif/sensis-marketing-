
const Contact = require("../models/Contact");

// Submit Contact Form
const submitContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // 1. Check required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and message are required.",
      });
    }

    // 2. Remove unnecessary spaces
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone ? phone.trim() : "";
    const cleanSubject = subject ? subject.trim() : "";
    const cleanMessage = message.trim();

    // 3. Validate name
    if (cleanName.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Name must contain at least 2 characters.",
      });
    }

    // 4. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // 5. Validate message length
    if (cleanMessage.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Message must contain at least 8 characters.",
      });
    }

    // 6. Validate maximum lengths
    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanPhone.length > 20 ||
      cleanSubject.length > 150 ||
      cleanMessage.length > 2000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    // 7. Save validated contact in MongoDB
    const newContact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      subject: cleanSubject,
      message: cleanMessage,
    });

    // 8. Send success response
    return res.status(201).json({
      success: true,
      message: "Your message has been submitted successfully!",
      data: newContact,
    });

  } catch (error) {
    console.error("Contact Submission Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
};

module.exports = { submitContact };
