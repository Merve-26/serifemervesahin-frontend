
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useEvents } from "../context/EventsContext";
import type { CampusEvent, EventFormData } from "../types/campus-event";
import { inputDateToApiDate } from "../utils/date-converter";

function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  async function handleAdd(data: EventFormData) {
    setMessage("");

    try {
      await addEvent({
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

  return (
    <section>
      <h2>Yeni Etkinlik Ekle</h2>
      <EventForm onSubmit={handleAdd} />
      {message && <p role="alert">{message}</p>}
    </section>
  );
}

export default AddEventPage;
