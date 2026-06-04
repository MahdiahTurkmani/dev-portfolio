import { useState, useEffect } from "react";
import LivePreview from "./LivePreview";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });


const [emailError, setEmailError] =
useState("");

useEffect(() => {

  const timer = setTimeout(() => {

    if (
      formData.email &&
      !/\S+@\S+\.\S+/.test(formData.email)
    ) {
      setEmailError(
        "Invalid Email Format"
      );
    } else {
      setEmailError("");
    }

  }, 400);

  return () => clearTimeout(timer);

}, [formData.email]);


  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem("contactForm");

    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  // Auto Save
  useEffect(() => {
    localStorage.setItem(
      "contactForm",
      JSON.stringify(formData)
    );
  }, [formData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/\S+@\S+\.\S+/.test(formData.email)
    ) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    localStorage.removeItem("contactForm");

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <section id="contact">
      <h2>Contact Me</h2>

      {success && (
        <div className="toast">
          Message Sent Successfully 🚀
        </div>
      )}

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
        />

        {errors.name && (
          <small>{errors.name}</small>
        )}

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
        />

        {errors.email && (
          <small>{errors.email}</small>
        )}

        {emailError && (
  <small className="error">
    {emailError}
  </small>
)}

        <textarea
          rows="5"
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
        />

        {errors.message && (
          <small>{errors.message}</small>
        )}

        <button type="submit">
          Send Message
        </button>
      </form>

<LivePreview class="LivePreview"
  name={formData.name}
  email={formData.email}
  message={formData.message}
/>

    </section>
  );
}

export default Contact;