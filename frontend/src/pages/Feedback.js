import React, { useState, useEffect } from "react";
import { toast } from 'react-toastify';

function Feedback() {
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  const handleSubmit = e => {
    e.preventDefault();
    // TODO: Send feedback to backend
    toast.success("Feedback submitted");
    setFeedback("");
  };
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <div className="card shadow p-4 w-100" style={{ maxWidth: 500, borderRadius: '1.5rem' }}>
        <h2 className="text-center mb-4">Feedback</h2>
        <form onSubmit={handleSubmit}>
          <textarea
            value={feedback}
            onChange={e => setFeedback(e.target.value)}
            placeholder="Your feedback..."
            required
            rows={5}
            className="form-control mb-3"
            style={{ resize: 'none', borderRadius: '0.5rem' }}
          />
          <button type="submit" className="btn w-100" style={{ background: '#a2d9ce', border: 'none', color: '#222' }}>Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Feedback; 