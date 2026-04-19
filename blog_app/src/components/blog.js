import React from "react";
import "./blog.css"; // external CSS

function Blog() {

  // Static data
  const title = "10 Tips for Effective Time Management";
  const author = "John Doe";
  const description = "In today's fast-paced world, effective time management is crucial for success. Learn 10 tips to improve your time management skills and boost productivity.";
  const image = "https://via.placeholder.com/150";
  // Inline styles
  const containerStyle = {
    border: "1px solid #ccc",
    padding: "20px",
    width: "300px",
    margin: "20px auto",
    textAlign: "center",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9"
  };

  const titleStyle = {
    color: "#333",
    fontSize: "20px",
    fontWeight: "bold"
  };

  const authorStyle = {
    color: "#777",
    fontSize: "14px"
  };

  const descStyle = {
    fontSize: "15px",
    marginTop: "10px"
  };

  return (
    <div style={containerStyle} className="blog-container">
      <img src={image} alt="blog" className="blog-image" />
      
      <h2 style={titleStyle}>{title}</h2>
      <p style={authorStyle}>By {author}</p>
      <p style={descStyle}>{description}</p>
    </div>
  );
}

export default Blog;