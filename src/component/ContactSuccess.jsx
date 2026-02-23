import React from "react";
import { useLocation, Link } from "react-router-dom";

function ContactSuccess() {
  const { state } = useLocation();

  return (
    <div className="container mt-5 text-center">
      <h2>✅ Message Sent Successfully!</h2>
      <p>Thank you for contacting our travel team.</p>

      <div className="card p-3 mt-3">
        <p><strong>Name:</strong> {state?.name}</p>
        <p><strong>Email:</strong> {state?.email}</p>
        <p><strong>Message:</strong> {state?.message}</p>
      </div>

      <Link to="/home" className="btn btn-success mt-3">
        Back to Home
      </Link>
    </div>
  );
}

export default ContactSuccess;
