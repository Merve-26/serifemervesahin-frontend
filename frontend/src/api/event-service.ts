import client from "./client";
import type { CampusEvent, EventFormData, Category } from "../types/campus-event";

export interface EventFilters {
  search?: string;
  category?: Category | "";
}

export async function getEvents(filters?: EventFilters): Promise<CampusEvent[]> {
  const response = await client.get("/events", { params: filters });
  return response.data;
}

export async function getUpcomingEvents(): Promise<CampusEvent[]> {
  const response = await client.get("/events/upcoming");
  return response.data;
}

export async function getEventById(id: string): Promise<CampusEvent> {
  const response = await client.get(`/events/${id}`);
  return response.data;
}

export async function createEvent(data: Omit<EventFormData, "capacity"> & { capacity: number }): Promise<CampusEvent> {
  const response = await client.post("/events", data);
  return response.data;
}

export async function updateEvent(
  id: string,
  data: Omit<EventFormData, "capacity"> & { capacity: number },
): Promise<CampusEvent> {
  const response = await client.patch(`/events/${id}`, data);
  return response.data;
}

export async function deleteEvent(id: string): Promise<void> {
  await client.delete(`/events/${id}`);
}