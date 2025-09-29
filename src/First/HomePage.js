import React from "react";

const HomePage = () => {
  return (
    <div>
      
      <header style={{ backgroundColor: "pink", color: "grey", padding: "20px" }}>
        <center><h1>My LIFE</h1></center>
      </header>

      
      <main style={{ backgroundColor:"grey",textAlign: "center", padding: "20px" }}>
        <h2>Welcome to My Life!</h2>
        <p><b>This is a simple Life.</b></p>
        <p>Life about is a broad philosophical question with varied answers, it involves a personal journey of experiences, learning, growth, and connection, defined by individuals' unique values, challenges, and pursuit of happiness, purpose, and well-being. While there is a biological definition of life as a system with self-sustaining processes, the human experience of life is about navigating relationships, facing adversity with resilience, and seeking personal fulfillment. </p>
      </main>

      <footer style={{ backgroundColor: "lightgray", textAlign: "center", padding: "15px" }}>
        <p>© nithyasri@gmail.com</p>
      </footer>
    </div>
  );
};

export default HomePage;