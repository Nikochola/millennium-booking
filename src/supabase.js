import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!url || !key) {
  console.warn("Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in env.");
}

export const supabase = createClient(url, key, {
  auth: { persistSession: false },
});

export const ADMIN_PASSWORD =
  import.meta.env.VITE_ADMIN_PASSWORD || "millennium-admin";

// ----- Mappers between DB row and UI shape -----

export function eventFromRow(row) {
  return {
    id: row.id,
    title: row.title,
    georgianTitle: row.georgian_title,
    description: row.description || "",
    date: row.date,
    time: row.time,
    facilityId: row.facility_id,
    ticketType: row.ticket_type,
    price: row.price,
    bookedSeats: row.booked_seats || [],
    sectionBookings: row.section_bookings || {},
  };
}

export function bookingFromRow(row) {
  return {
    id: row.id,
    ticketCode: row.ticket_code,
    eventId: row.event_id,
    eventTitle: row.event_title,
    eventGeorgianTitle: row.event_georgian_title,
    eventDate: row.event_date,
    eventTime: row.event_time,
    name: row.name,
    contact: row.contact,
    className: row.class_name,
    selectionLabel: row.selection_label,
    spotId: row.spot_id,
    checkedIn: row.checked_in,
    createdAt: new Date(row.created_at).getTime(),
  };
}

// ----- Data helpers -----

export async function fetchEvents() {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(eventFromRow);
}

export async function fetchBookings() {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data || []).map(bookingFromRow);
}

export async function insertEvent(event) {
  const row = {
    title: event.title,
    georgian_title: event.georgianTitle,
    description: event.description,
    date: event.date,
    time: event.time,
    facility_id: event.facilityId,
    ticket_type: event.ticketType,
    price: event.price,
    booked_seats: event.bookedSeats || [],
    section_bookings: event.sectionBookings || {},
  };
  const { data, error } = await supabase
    .from("events")
    .insert(row)
    .select()
    .single();
  if (error) throw error;
  return eventFromRow(data);
}

export async function updateEventBookingState(event) {
  const { error } = await supabase
    .from("events")
    .update({
      booked_seats: event.bookedSeats || [],
      section_bookings: event.sectionBookings || {},
    })
    .eq("id", event.id);
  if (error) throw error;
}

export async function deleteEventRow(id) {
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw error;
}

export async function insertBooking(booking) {
  const row = {
    ticket_code: booking.ticketCode,
    event_id: booking.eventId,
    event_title: booking.eventTitle,
    event_georgian_title: booking.eventGeorgianTitle,
    event_date: booking.eventDate,
    event_time: booking.eventTime,
    name: booking.name,
    contact: booking.contact,
    class_name: booking.className,
    selection_label: booking.selectionLabel,
    spot_id: booking.spotId,
  };
  const { data, error } = await supabase
    .from("bookings")
    .insert(row)
    .select()
    .single();
  if (error) throw error;
  return bookingFromRow(data);
}

export async function setBookingCheckedIn(id, checkedIn) {
  const { error } = await supabase
    .from("bookings")
    .update({ checked_in: checkedIn })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteBookingRow(id) {
  const { error } = await supabase.from("bookings").delete().eq("id", id);
  if (error) throw error;
}

export async function findBookingByCode(code) {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("ticket_code", code)
    .maybeSingle();
  if (error) throw error;
  return data ? bookingFromRow(data) : null;
}
