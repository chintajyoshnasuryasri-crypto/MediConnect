import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Doctors.css";

import doctor1 from "../assets/Doctor1.png";
import doctor2 from "../assets/Doctor2.png";
import doctor3 from "../assets/Doctor3.png";
import doctor4 from "../assets/Doctor4.png";
import doctor5 from "../assets/Doctor5.png";
import doctor6 from "../assets/Doctor6.png";

const doctors = [
  {
    id: 1,
    name: "Dr. Venkata Rao",
    specialization: "Cardiologist",
    experience: "12 Years",
    rating: "4.9 ⭐",
    image: doctor1,
  },
  {
    id: 2,
    name: "Dr. Lakshmi Priya",
    specialization: "Gynecologist",
    experience: "10 Years",
    rating: "4.8 ⭐",
    image: doctor2,
  },
  {
    id: 3,
    name: "Dr. Sandeep Kumar",
    specialization: "Orthopedic",
    experience: "8 Years",
    rating: "4.7 ⭐",
    image: doctor3,
  },
  {
    id: 4,
    name: "Dr. Anusha Reddy",
    specialization: "Pediatrician",
    experience: "9 Years",
    rating: "4.9 ⭐",
    image: doctor4,
  },
  {
    id: 5,
    name: "Dr. Ravi Teja",
    specialization: "Dermatologist",
    experience: "7 Years",
    rating: "4.8 ⭐",
    image: doctor5,
  },
  {
    id: 6,
    name: "Dr. Keerthi Devi",
    specialization: "Dentist",
    experience: "11 Years",
    rating: "4.9 ⭐",
    image: doctor6,
  },
];

function Doctors() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("All");

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesSpecialization =
      specialization === "All" ||
      doctor.specialization === specialization;

    return matchesSearch && matchesSpecialization;
  });

  return (
    <div className="doctors-page">
      <h1>Find Doctors 👨‍⚕️</h1>

      <input
        type="text"
        placeholder="Search doctors..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />

      <select
        className="filter-select"
        value={specialization}
        onChange={(e) => setSpecialization(e.target.value)}
      >
        <option value="All">All Specializations</option>
        <option value="Cardiologist">Cardiologist</option>
        <option value="Gynecologist">Gynecologist</option>
        <option value="Orthopedic">Orthopedic</option>
        <option value="Pediatrician">Pediatrician</option>
        <option value="Dermatologist">Dermatologist</option>
        <option value="Dentist">Dentist</option>
      </select>

      <div className="doctors-grid">
        {filteredDoctors.map((doctor) => (
          <div key={doctor.id} className="doctor-card">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="doctor-image"
            />

            <h3>{doctor.name}</h3>

            <p>{doctor.specialization}</p>

            <p>{doctor.experience}</p>

            <p>{doctor.rating}</p>

            <button
              className="book-btn"
              onClick={() => navigate("/book")}
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;