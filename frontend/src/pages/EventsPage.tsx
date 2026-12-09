
import { useEffect, useState } from "react";
import type { Category, CampusEvent } from "../types/campus-event";
import { getEvents } from "../api/event-service";
import { getApiErrorMessage } from "../api/client";
import EventList from "../components/events/EventList";
import EventFilter from "../components/events/EventFilter";

function EventsPage() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "">("");
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories: Category[] = [
  "Seminer",
  "Atölye",
  "Söyleşi",
  "Yarışma",
  "Konser",
  "Spor",
  ];

  useEffect(() => {
    async function loadEvents() {
      setLoading(true);
      setError("");

      try {
        const data = await getEvents({
          search: searchText,
          category: selectedCategory,
        });

        setEvents(data);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, [searchText, selectedCategory]);

  return (
    <section>
      <h2>Etkinlikler</h2>

      <EventFilter
        searchText={searchText}
        category={selectedCategory}
        categories={categories}
        onSearchChange={setSearchText}
        onCategoryChange={setSelectedCategory}
      />

      {loading ? (
       <p>Yükleniyor...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : (
        <>
          {events.length > 0 && (
  <p>{events.length} etkinlik bulundu.</p>
)}

          <EventList
  events={events}
  emptyText="Aramanızla eşleşen etkinlik bulunamadı."
/>
        </>
      )}
    </section>
  );
}

export default EventsPage;
