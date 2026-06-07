import { useState } from "react";

function CreateEvent() {
  const [event, setEvent] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setEvent({
      ...event,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(event),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      alert("🎉 Event Created Successfully");

      setEvent({
        title: "",
        date: "",
        location: "",
        description: "",
        image: "",
      });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="create-event-page">
      <div className="event-form-card">
        <h2>Create New Event</h2>
        <p className="subtitle">
          Organize and publish your next amazing event.
        </p>

        <form onSubmit={submit}>
          <input
            name="title"
            placeholder="🎉 Event Title"
            value={event.title}
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            value={event.date}
            onChange={handleChange}
          />

          <input
            name="location"
            placeholder="📍 Event Location"
            value={event.location}
            onChange={handleChange}
          />

          <input
            name="image"
            placeholder="🖼️ Event Image URL"
            value={event.image}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="📝 Event Description"
            rows="5"
            value={event.description}
            onChange={handleChange}
          />

          <button type="submit">
            Create Event 🚀
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateEvent;