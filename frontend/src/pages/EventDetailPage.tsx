
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";
import EventDetail from "../components/events/EventDetail";
import NotFoundPage from "./NotFoundPage";

function EventDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEvent() {
      if (!id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");
      setEvent(null);

      try {
        const data = await getEventById(id);
        setEvent(data);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }

    loadEvent();
  }, [id]);

  if (loading) {
    return <p>Yükleniyor...</p>;
  }

  if (error) {
    return error === "Kayıt bulunamadı." ? (
      <NotFoundPage />
    ) : (
      <p role="alert">{error}</p>
    );
  }

  if (!event) {
    return <NotFoundPage />;
  }

  return <EventDetail event={event} />;
}

export default EventDetailPage;
