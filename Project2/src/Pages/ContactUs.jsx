import { useState } from "react";
import "./ContactUs.css";

const ContactUs = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [comments, setComments] = useState([]);

  const addComment = () => {
    if (name === "" || message === "") {
      alert("Please fill all fields");
      return;
    }

    const newComment = {
      id: Date.now(),
      user: name,
      text: message,
    };

    setComments([...comments, newComment]);

    setName("");
    setMessage("");
  };

  return (
    <div className="contact">
      <h1>Contact Us</h1>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="Write your comment"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>

      <button onClick={addComment}>Send</button>

      <div className="comments">
        {comments.map((comment) => (
          <div key={comment.id} className="comment">
            <h3>{comment.user}</h3>
            <p>{comment.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactUs;