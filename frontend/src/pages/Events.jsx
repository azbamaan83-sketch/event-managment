import { useState } from "react";
import EventCard from "../components/EventCard";

function Events() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const events = [
    {
      id: 1,
      title: "Tech Conference",
      date: "20 June 2026",
      category: "Tech",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1000",
    },
    {
      id: 2,
      title: "Wedding Expo",
      date: "25 June 2026",
      category: "Lifestyle",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?w=1000",
    },
    {
      id: 3,
      title: "Business Summit",
      date: "1 July 2026",
      category: "Business",
      image:
        "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?w=1000",
    },
    {
      id: 4,
      title: "Music Festival",
      date: "5 July 2026",
      category: "Entertainment",
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1000",
    },
    {
      id: 5,
      title: "Food Carnival",
      date: "10 July 2026",
      category: "Food",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000",
    },
    {
      id: 6,
      title: "Art Exhibition",
      date: "15 July 2026",
      category: "Art",
      image:
        "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1000",
    },
    {
      id: 7,
      title: "Startup Meetup",
      date: "20 July 2026",
      category: "Business",
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1000",
    },
  ];

  const categories = [
    "All",
    "Tech",
    "Business",
    "Lifestyle",
    "Entertainment",
    "Food",
    "Art",
  ];

  const filteredEvents =
    selectedCategory === "All"
      ? events
      : events.filter((e) => e.category === selectedCategory);

  return (
    <div className="events-page">
      <div className="container">

        {/* Header */}
        <div className="header">
          <h2>Upcoming Events</h2>
          <p>Discover latest events happening around you</p>
        </div>

        {/* 🔥 ATTRACTIVE CATEGORY BUTTONS */}
        <div className="categories">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`category-btn ${
                selectedCategory === cat ? "active" : ""
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <p>No events found</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default Events;