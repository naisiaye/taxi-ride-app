import { useState } from "react";

const BookRide = () => {
  const [formData, setFormData] = useState({
    name: "",
    pickup: "",
    drop: "",
    service: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.pickup) newErrors.pickup = "Pickup location is required";
    if (!formData.drop) newErrors.drop = "Drop location is required";
    if (!formData.service) newErrors.service = "Please select a service";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      alert("Ride booked successfully!");
      setFormData({ name: "", pickup: "", drop: "", service: "" });
    }
  };

  return (
    <div>
      <h1>Book a Ride</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <p style={{ color: "red" }}>{errors.name}</p>

        <input
          type="text"
          placeholder="Pickup Location"
          value={formData.pickup}
          onChange={(e) => setFormData({ ...formData, pickup: e.target.value })}
        />
        <p style={{ color: "red" }}>{errors.pickup}</p>

        <input
          type="text"
          placeholder="Drop Location"
          value={formData.drop}
          onChange={(e) => setFormData({ ...formData, drop: e.target.value })}
        />
        <p style={{ color: "red" }}>{errors.drop}</p>

        <select
          value={formData.service}
          onChange={(e) =>
            setFormData({ ...formData, service: e.target.value })
          }
        >
          <option value="">Select Service</option>
          <option value="city">City Taxi</option>
          <option value="airport">Airport Transfer</option>
          <option value="outstation">Outstation Ride</option>
        </select>
        <p style={{ color: "red" }}>{errors.service}</p>

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default BookRide;
