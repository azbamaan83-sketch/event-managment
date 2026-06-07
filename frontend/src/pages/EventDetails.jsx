import { useParams } from "react-router-dom";

function EventDetails() {
  const { id } = useParams();

  const events = [
    {
      id: "1",
      title: "Tech Conference 2026",
      date: "20 June 2026",
      location: "Islamabad Convention Center",
      organizer: "EventHub Team",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200",
      description:
        "Join industry leaders, software engineers, and technology enthusiasts for a day filled with innovation, networking, and inspiring discussions about the future of technology.",
    },
    {
      id: "2",
      title: "Wedding Expo",
      date: "25 June 2026",
      location: "Pearl Continental Hotel",
      organizer: "Wedding Planners Association",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200",
      description:
        "Explore the latest wedding trends, meet top vendors, and discover everything you need to make your special day unforgettable.",
    },
    {
      id: "3",
      title: "Business Summit",
      date: "1 July 2026",
      location: "Serena Hotel Islamabad",
      organizer: "Business Leaders Forum",
      image:
        "https://images.unsplash.com/photo-1540317580384-e5d43616b9aa?w=1200",
      description:
        "A premier business event bringing together entrepreneurs, investors, and corporate executives to discuss growth strategies and market opportunities.",
    },
  ];

  const event = events.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="container">
        <h2>Event Not Found</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="event-details-card">
        <img
          src={event.image}
          alt={event.title}
          className="event-details-image"
        />

        <div className="event-details-content">
          <h1>{event.title}</h1>

          <p>
            <strong>📅 Date:</strong> {event.date}
          </p>

          <p>
            <strong>📍 Location:</strong> {event.location}
          </p>

          <p>
            <strong>👨‍💼 Organizer:</strong> {event.organizer}
          </p>

          <p>
            <strong>🆔 Event ID:</strong> {event.id}
          </p>

          <h3>About Event</h3>

          <p>{event.description}</p>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;