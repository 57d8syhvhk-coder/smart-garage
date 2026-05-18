import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/bookings")
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch((error) => {
        console.log(error);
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