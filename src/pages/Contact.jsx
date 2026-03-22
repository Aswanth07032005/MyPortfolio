import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setStatusMessage("Thanks for reaching out. Your message is ready for email integration.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just log data. You can integrate email API later
    console.log(formData);
    alert("Message sent! 🚀");
    setFormData({ name: "", email: "", message: "" });
  };

  void handleSubmit;

  return (
    <section className="contact-section">
      <Container>
        <div className="contact-header text-center">
          <h2>Contact Me</h2>
          <p>Let's talk about frontend opportunities, freelance work, or collaboration</p>
        </div>

        <Row className="contact-content">

          {/* INFO */}
          <Col md={4} className="contact-info">
            <div className="info-box">
              <FaEnvelope />
              <h5>Email</h5>
              <p>aswanthmm60@gmail.com</p>
            </div>

            <div className="info-box">
              <FaPhone />
              <h5>Phone</h5>
              <p>+91 8590764979</p>
            </div>

            <div className="info-box">
              <FaMapMarkerAlt />
              <h5>Location</h5>
              <p>Calicut, Kerala, India</p>
            </div>
          </Col>

          {/* FORM */}
          <Col md={8}>
            <Form className="contact-form" onSubmit={handleFormSubmit}>
              <div className="contact-form-header">
                <h4>Send a message</h4>
                <p>Share a quick note and I will get back to you as soon as possible.</p>
              </div>

              <Form.Group className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Control
                  type="email"
                  placeholder="Your Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Control
                  as="textarea"
                  rows={5}
                  placeholder="Your Message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button type="submit" className="hire-btn">
                Send Message
              </Button>

              {statusMessage && <p className="contact-status">{statusMessage}</p>}
            </Form>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default Contact;
