
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { CampusEvent, EventFormData } from "../types/campus-event";
import {
  getEvents,
  createEvent,
  updateEvent as updateEventApi,
  deleteEvent as deleteEventApi,
} from "../api/event-service";
import { getApiErrorMessage } from "../api/client";

interface EventsContextType {
  events: CampusEvent[];
  loading: boolean;
  error: string | null;
  addEvent: (data: Omit<EventFormData, "capacity"> & { capacity: number }) => Promise<CampusEvent>;
  updateEvent: (id: string, data: Omit<EventFormData, "capacity"> & { capacity: number }) => Promise<CampusEvent>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

interface EventsProviderProps {
  children: ReactNode;
}

export function EventsProvider({ children }: EventsProviderProps) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (err) {
        setError(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  const addEvent = async (
    data: Omit<EventFormData, "capacity"> & { capacity: number },
  ) => {
    try {
      const newEvent = await createEvent(data);
      setEvents((prevEvents) => [...prevEvents, newEvent]);
      return newEvent;
    } catch (err) {
      throw new Error(getApiErrorMessage(err));
    }
  };

  const updateEvent = async (
    id: string,
    data: Omit<EventFormData, "capacity"> & { capacity: number },
  ) => {
    try {
      const updatedEvent = await updateEventApi(id, data);
      setEvents((prevEvents) =>
        prevEvents.map((event) => event._id === id ? updatedEvent : event),
      );
      return updatedEvent;
    } catch (err) {
      throw new Error(getApiErrorMessage(err));
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      await deleteEventApi(id);
      setEvents((prevEvents) =>
        prevEvents.filter((event) => event._id !== id),
      );
    } catch (err) {
      throw new Error(getApiErrorMessage(err));
    }
  };

  return (
    <EventsContext.Provider
      value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);

  if (!context) {
    throw new Error("useEvents must be used within EventsProvider");
  }

  return context;
}
