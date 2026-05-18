import { useEffect, useState } from "react";

function Home() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/bookings")
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch((err) => {
        console.log(err);
        setMessage("Backend not connected");
      });
  }, []);

  return (
    <div>
      <h1>Smart Garage</h1>
      <h2>{message}</h2>
    </div>
  );
}

export default Home;