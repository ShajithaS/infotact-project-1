import React, { useState } from "react";
import axios from "axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [response, setResponse] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/contact", formData);
    setResponse(res.data.message);
  };

  return (
    <div className="container my-5">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit} className="my-4">
        <input
          className="form-control mb-3"
          type="text"
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          required
        />
        <input
          className="form-control mb-3"
          type="email"
          name="email"
          placeholder="Your Email"
          onChange={handleChange}
          required
        />
        <textarea
          className="form-control mb-3"
          name="message"
          rows="4"
          placeholder="Your Message"
          onChange={handleChange}
          required
        ></textarea>
        <button className="btn btn-primary" type="submit">
          Send Message
        </button>
      </form>
      {response && <div className="alert alert-success">{response}</div>}
    </div>
  );
}

export default Contact;
