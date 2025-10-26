"use client";
import React, { useState } from "react";

function HomePage() {
  const [message, setMessage] = useState("Welcome to HomePage!");

  return (
    <div>
      <h1>{message}</h1>
      <button onClick={() => setMessage("You clicked the button!")}>
        Click Me
      </button>
    </div>
  );
}

export default HomePage;
