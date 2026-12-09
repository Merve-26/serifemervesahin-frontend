
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EventList from "../components/events/EventList";
import { getUpcomingEvents } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";

function HomePage() {
  const [upcomingEvents, setUpcomingEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUpcomingEvents() {
      try {
        const data = await getUpcomingEvents();
        setUpcomingEvents(data.slice(0, 2));
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }

    loadUpcomingEvents();
  }, []);

  return (
    <section>
      <h2>Ana Sayfa</h2>
      <h3>Yaklaşan Etkinlikler</h3>

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : (
        <EventList
          events={upcomingEvents}
          emptyText="Henüz yaklaşan etkinlik yok."
        />
      )}

      <Link to="/events" className="primary-button">
      Tüm etkinlikleri gör →
      </Link>
    </section>
  );
}

export default HomePage;
