import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const API = "http://127.0.0.1:8000";

  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: "",
    km: "",
  });

  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    carBrand: "",
    carModel: "",
    service: "",
    date: "",
  });

  const [bookings, setBookings] = useState([]);
  const [issue, setIssue] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [soundResult, setSoundResult] = useState("");

  const health = (() => {
    let value = 96;
    if (Number(car.km) > 30000) value -= 8;
    if (Number(car.km) > 60000) value -= 12;
    if (Number(car.km) > 100000) value -= 22;
    if (car.year && Number(car.year) < 2020) value -= 8;
    if (car.year && Number(car.year) < 2016) value -= 14;
    return Math.max(42, value);
  })();

  const loadBookings = () => {
    fetch(`${API}/api/bookings`)
      .then((res) => res.json())
      .then((data) => setBookings(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCarChange = (e) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  const handleBookingChange = (e) => {
    setBooking({ ...booking, [e.target.name]: e.target.value });
  };

  const submitBooking = (e) => {
    e.preventDefault();

    fetch(`${API}/api/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(booking),
    })
      .then((res) => res.json())
      .then(() => {
        setBooking({
          name: "",
          phone: "",
          carBrand: "",
          carModel: "",
          service: "",
          date: "",
        });
        loadBookings();
      });
  };

  const diagnoseIssue = () => {
    fetch(`${API}/api/diagnose`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ issue }),
    })
      .then((res) => res.json())
      .then((data) => setDiagnosis(data.diagnosis));
  };

  const diagnoseSound = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("sound", file);

    setSoundResult("Analyzing sound...");

    fetch(`${API}/api/sound-diagnose`, {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => setSoundResult(data.diagnosis))
      .catch(() => setSoundResult("Sound diagnosis failed."));
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div>
          <h2>LuxDrive AI</h2>
          <p>Created by AJEESH SHIBANI</p>
        </div>

        <div className="nav-links">
          <a href="#health">Health</a>
          <a href="#booking">Booking</a>
          <a href="#ai">AI</a>
          <a href="#dashboard">Dashboard</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-left">
          <p className="badge">Premium Automotive Intelligence</p>
          <h1>Luxury AI Smart Garage Platform</h1>
          <p className="hero-text">
            Diagnose exhaust sounds, book premium services, track vehicle
            health, and manage car issues in one luxury dashboard.
          </p>

          <div className="hero-buttons">
            <a href="#booking">Book Service</a>
            <a href="#ai" className="secondary-btn">AI Diagnosis</a>
          </div>
        </div>

        <div className="luxury-card">
          <div className="car-visual">
            <div className="car-glow"></div>
            <div className="car-body"></div>
            <div className="car-roof"></div>
            <div className="wheel wheel-one"></div>
            <div className="wheel wheel-two"></div>
            <div className="headlight"></div>
          </div>

          <h3>AI Vehicle Status</h3>
          <h1>96%</h1>
          <p>Luxury Performance Mode</p>
        </div>
      </section>

      <section id="health" className="section grid">
        <div className="glass">
          <p className="small-title">Vehicle Health Report</p>
          <h2>Enter Car Details</h2>

          <input name="brand" placeholder="Car Brand: BMW" value={car.brand} onChange={handleCarChange} />
          <input name="model" placeholder="Model: M4 Competition" value={car.model} onChange={handleCarChange} />
          <input name="year" type="number" placeholder="Year: 2023" value={car.year} onChange={handleCarChange} />
          <input name="km" type="number" placeholder="Kilometers: 18000" value={car.km} onChange={handleCarChange} />
        </div>

        <div className="glass health-result">
          <div className="car-visual small-car">
            <div className="car-glow"></div>
            <div className="car-body"></div>
            <div className="car-roof"></div>
            <div className="wheel wheel-one"></div>
            <div className="wheel wheel-two"></div>
            <div className="headlight"></div>
          </div>

          <h2>{car.brand || "Your Luxury Car"} {car.model}</h2>
          <h1>{health}%</h1>
          <p>{health > 80 ? "Excellent Condition" : health > 60 ? "Good Condition" : "Service Required"}</p>

          <div className="progress">
            <div style={{ width: `${health}%` }}></div>
          </div>
        </div>
      </section>

      <section className="section">
        <p className="small-title">Premium Services</p>
        <h2 className="section-title">Garage Capabilities</h2>

        <div className="service-grid">
          <div>Engine Scan</div>
          <div>Brake Service</div>
          <div>Battery Check</div>
          <div>Luxury Detailing</div>
          <div>Tyre Replacement</div>
          <div>Oil Change</div>
        </div>
      </section>

      <section id="booking" className="section grid">
        <div className="glass">
          <p className="small-title">Service Booking</p>
          <h2>Book Premium Service</h2>

          <form onSubmit={submitBooking}>
            <input name="name" placeholder="Customer Name" value={booking.name} onChange={handleBookingChange} required />
            <input name="phone" placeholder="Phone Number" value={booking.phone} onChange={handleBookingChange} required />
            <input name="carBrand" placeholder="Car Brand" value={booking.carBrand} onChange={handleBookingChange} required />
            <input name="carModel" placeholder="Car Model" value={booking.carModel} onChange={handleBookingChange} required />

            <select name="service" value={booking.service} onChange={handleBookingChange} required>
              <option value="">Select Service</option>
              <option value="Engine Scan">Engine Scan</option>
              <option value="Brake Service">Brake Service</option>
              <option value="Battery Check">Battery Check</option>
              <option value="Luxury Detailing">Luxury Detailing</option>
              <option value="Tyre Replacement">Tyre Replacement</option>
              <option value="Oil Change">Oil Change</option>
            </select>

            <input type="date" name="date" value={booking.date} onChange={handleBookingChange} required />
            <button type="submit">Confirm Luxury Booking</button>
          </form>
        </div>

        <div id="dashboard" className="glass">
          <p className="small-title">Live Dashboard</p>
          <h2>Recent Bookings</h2>

          {bookings.length === 0 ? (
            <p className="muted">No bookings yet.</p>
          ) : (
            bookings.map((item) => (
              <div className="booking-card" key={item.id}>
                <h3>{item.name}</h3>
                <p>{item.carBrand} {item.carModel}</p>
                <span>{item.service}</span>
                <small>{item.date}</small>
              </div>
            ))
          )}
        </div>
      </section>

      <section id="ai" className="section grid">
        <div className="glass">
          <p className="small-title">AI Text Diagnosis</p>
          <h2>Describe Your Car Issue</h2>

          <textarea
            placeholder="Example: My car vibrates while braking"
            value={issue}
            onChange={(e) => setIssue(e.target.value)}
          ></textarea>

          <button onClick={diagnoseIssue}>Run AI Diagnosis</button>

          {diagnosis && <div className="result">{diagnosis}</div>}
        </div>

        <div className="glass">
          <p className="small-title">AI Sound Diagnosis</p>
          <h2>Upload Exhaust / Engine Sound</h2>

          <p className="muted">
            Upload audio named like exhaust-sound.mp3, engine-noise.wav,
            brake-sound.mp3, or belt-noise.wav.
          </p>

          <input type="file" accept="audio/*" onChange={diagnoseSound} />

          {soundResult && <div className="result">{soundResult}</div>}
        </div>
      </section>

      <section className="section">
        <div className="glass creator-card">
          <p className="small-title">Project Founder</p>
          <h2>AJEESH SHIBANI</h2>
          <p>
            Designed and developed this luxury AI Smart Garage Platform as a
            premium automotive software product.
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;