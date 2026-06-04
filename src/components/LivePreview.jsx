function LivePreview({ name, email, message }) {
  return (
    <div className="preview-box">

      <h3>📌 Live Preview</h3>

      <p>
        <strong>Name:</strong>{" "}
        {name || "Your Name"}
      </p>

      <p>
        <strong>Email:</strong>{" "}
        {email || "your@email.com"}
      </p>

      <p>
        <strong>Message:</strong>{" "}
        {message || "Your message will appear here..."}
      </p>

    </div>
  );
}

export default LivePreview;