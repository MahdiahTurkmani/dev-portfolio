import { useState } from "react";

function FeedbackWall() {

  const [feedbacks, setFeedbacks] = useState([
    {
      name: "Zahra",
      rating: 5,
      comment: "Amazing portfolio!"
    }
  ]);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const addFeedback = () => {

    if (!name || !comment) return;

    const newFeedback = {
      name,
      rating: Number(rating),
      comment
    };

    setFeedbacks([
      ...feedbacks,
      newFeedback
    ]);

    setName("");
    setRating(5);
    setComment("");
  };

  return (
    <section>

      <h2>Feedback Wall</h2>

      <div className="feedback-form">

        <input
          value={name}
          onChange={(e)=>setName(e.target.value)}
          placeholder="Your Name"
        />

        <select
          value={rating}
          onChange={(e)=>setRating(e.target.value)}
        >
          <option value="1">1 ⭐</option>
          <option value="2">2 ⭐</option>
          <option value="3">3 ⭐</option>
          <option value="4">4 ⭐</option>
          <option value="5">5 ⭐</option>
        </select>

        <textarea
          value={comment}
          onChange={(e)=>setComment(e.target.value)}
          placeholder="Your Comment"
        />

        <button onClick={addFeedback}>
          Add Feedback
        </button>

      </div>

      <div className="feedback-container">

        {feedbacks.map((item,index)=>(
          <div key={index} className="feedback-card">

            <h4>{item.name}</h4>

            {item.rating === 5 && (
              <span className="featured-badge">
                🌟 Featured
              </span>
            )}

            <div>
              {"⭐".repeat(item.rating)}
            </div>

            <p>{item.comment}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FeedbackWall;