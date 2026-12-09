
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import NotFoundPage from "./NotFoundPage";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getEventById } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import { apiDateToInputDate, inputDateToApiDate } from "../utils/date-converter";
import type { CampusEvent, EventFormData } from "../types/campus-event";

function EditEventPage() {
  const { id } = useParams<{ id: string }>();
  const { updateEvent } = useEvents();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadEvent() {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const data = await getEventById(id);
        setEvent(data);
      } catch (error) {
        setMessage(getApiErrorMessage(error));
      } finally {
        setLoading(false);
      }
    }

    loadEvent();
  }, [id]);

  async function handleUpdate(data: EventFormData) {
    if (!event) return;

    setMessage("");

    try {
      await updateEvent(event._id, {
        title: data.title,
        category: data.category as CampusEvent["category"],
        date: inputDateToApiDate(data.date),
        time: data.time,
        location: data.location,
        capacity: Number(data.capacity),
        description: data.description,
        image: data.image,
      });

      navigate("/admin");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Bir hata oluştu.",
      );
    }
  }

  if (authLoading || loading) {
    return <p>Yükleniyor...</p>;
  }

  if (!user) {
    return <p>Giriş yapmalısınız.</p>;
  }

  if (message && !event) {
  return <p role="alert">{message}</p>;
  }

  if (!event) {
    return <NotFoundPage />;
  }

  if (event.owner !== user._id) {
    return <p>Bu etkinlik size ait değil.</p>;
  }

  const initialData: EventFormData = {
    title: event.title,
    category: event.category,
    date: apiDateToInputDate(event.date),
    time: event.time,
    location: event.location,
    capacity: String(event.capacity),
    description: event.description,
    image: event.image ?? "",
  };

  return (
    <section>
      <h2>Etkinliği Düzenle</h2>

      <EventForm
        initialData={initialData}
        onSubmit={handleUpdate}
        onCancel={() => navigate("/admin")}
      />

      {message && <p role="alert">{message}</p>}
    </section>
  );
}

export default EditEventPage;
