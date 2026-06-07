import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="card">
      <img src={event.image} alt={event.title} />

      <div className="card-body">
        <h3>{event.title}</h3>
        <p>{event.date}</p>

        <Link to={`/event/${event.id}`}>
          <button>View Details</button>
        </Link>
      </div>
    </div>
  );
}

export default EventCard;