import React, { useState } from "react";

function Feedback() {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Feedback submitted: ${feedback}`);
  };

  return (
    <div style={{ padding: "20px" }}>
        <center>
      <h2>Feedback</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Write your feedback..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          required
          rows="5"
          cols="40"
        />
        <br /><br />
        <button type="submit">Submit</button>
      </form>
      </center>
    </div>
  );
}

export default Feedback;
