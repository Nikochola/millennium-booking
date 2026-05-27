import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  Armchair,
  Camera,
  CalendarDays,
  Check,
  CircleDollarSign,
  Clock,
  Download,
  Loader,
  Lock,
  MapPin,
  Plus,
  QrCode,
  ScanLine,
  Search,
  Ticket,
  Trash2,
  X,
} from "lucide-react";
import QRCode from "qrcode";
import {
  ADMIN_PASSWORD,
  deleteBookingRow,
  deleteEventRow,
  fetchBookings,
  fetchEvents,
  findBookingByCode,
  insertBooking,
  insertEvent,
  setBookingCheckedIn,
  supabase,
  updateEventBookingState,
} from "./supabase.js";
import { useRoute } from "./router.js";
import "./styles.css";

const t = {
  brand: "ათასწლეულის სკოლა",
  tagline: "ღონისძიებები და დაჯავშნა",
  events: "ღონისძიებები",
  upcoming: "მომავალი",
  free: "უფასო",
  paid: "ფასიანი",
  paidInPerson: "ადგილზე",
  all: "ყველა",
  facility: "სივრცე",
  capacity: "ტევადობა",
  time: "დრო",
  date: "თარიღი",
  bookingMap: "აირჩიე ადგილი",
  selectSeats: "მონიშნე სკამი",
  selectSection: "მონიშნე სექცია",
  selection: "შენი არჩევანი",
  noSeats: "სკამი არ არის არჩეული",
  noSection: "სექცია არ არის არჩეული",
  paymentNote: "გადახდა ხდება ადგილზე.",
  reserve: "დაჯავშნა",
  available: "თავისუფალი",
  selected: "არჩეული",
  booked: "დაკავებული",
  floor: "მთავარი სივრცე",
  leftStands: "მარცხენა ტრიბუნა",
  rightStands: "მარჯვენა ტრიბუნა",
  balcony: "აივანი",
  entrance: "შესასვლელი",
  stage: "სცენა",
  stageScreen: "სცენა / ეკრანი",
  sectionA: "სექცია A",
  sectionB: "სექცია B",
  sectionC: "სექცია C",
  field: "მოედანი",
  eventName: "ღონისძიების სახელი",
  georgianName: "ქართული სახელი",
  eventNamePlaceholder: "დრამის საღამო",
  georgianNamePlaceholder: "დრამის საღამო",
  descriptionPlaceholder: "მოკლე აღწერა",
  description: "აღწერა",
  newEvent: "ახალი ღონისძიება",
  createTitle: "ღონისძიების შექმნა",
  layoutSeat: "სკამების არჩევა",
  layoutSection: "სექციების არჩევა",
  savedMap: "ღონისძიება გამოიყენებს ამ სივრცის შენახულ რუკას.",
  price: "ფასი",
  cancel: "გაუქმება",
  back: "უკან",
  seats: "ადგილი",
  noEvents: "ღონისძიება არ მოიძებნა.",
  when: "როდის",
  where: "სად",
  tickets: "ბილეთები",
  reservationTitle: "დაჯავშნის დადასტურება",
  classLabel: "კლასი",
  nameLabel: "სრული სახელი",
  contactLabel: "ტელეფონი ან ელფოსტა",
  namePlaceholder: "შენი სახელი",
  contactPlaceholder: "+995 ... ან you@school.ge",
  classPlaceholder: "აირჩიე კლასი",
  confirm: "დადასტურება",
  forSelection: "ადგილი",
  reserved: "დაჯავშნა დადასტურდა",
  done: "მზადაა",
  admin: "ადმინი",
  adminLogin: "ადმინის შესვლა",
  adminPassword: "პაროლი",
  login: "შესვლა",
  wrongPassword: "არასწორი პაროლი.",
  backToSite: "საიტზე",
  adminEvents: "ღონისძიებები",
  adminBookings: "ჯავშნები",
  exportCsv: "ექსპორტი CSV",
  checkedIn: "შესული",
  checkIn: "შემოშვება",
  attendee: "სტუმარი",
  classCol: "კლასი",
  contactCol: "კონტაქტი",
  eventCol: "ღონისძიება",
  spotCol: "ადგილი",
  statusCol: "სტატუსი",
  searchPlaceholder: "ძებნა სახელით, კლასით ან კონტაქტით…",
  noBookings: "ჯავშანი ჯერ არ არის.",
  deleteEvent: "წაშლა",
  deleteBooking: "ჯავშნის წაშლა",
  confirmDelete: "წავშალო ღონისძიება და ყველა მისი ჯავშანი?",
  confirmDeleteBooking: "წავშალო ეს ჯავშანი?",
  allEvents: "ყველა ღონისძიება",
  ticket: "ბილეთი",
  ticketCode: "ბილეთის კოდი",
  showAtDoor: "აჩვენე QR კოდი შესასვლელთან.",
  heroTagline: "დაჯავშნე ადგილი მომავალ ღონისძიებებზე.",
  scanTitle: "ბილეთის სკანერი",
  startCamera: "კამერის ჩართვა",
  stopCamera: "გაჩერება",
  cameraError: "კამერაზე წვდომა ვერ მოხდა. დართე ნებართვა ბრაუზერში.",
  notFound: "ბილეთი ვერ მოიძებნა.",
  alreadyIn: "უკვე შესულია",
  markIn: "მონიშნე შესულად",
  markOut: "გააუქმე შესვლა",
  scanAnother: "სხვა ბილეთის სკანი",
  loading: "იტვირთება…",
  soldOut: "გაყიდულია",
  manualBooking: "ხელით დაჯავშნა",
  manualBookingTitle: "ხელით დაჯავშნის შექმნა",
  selectEvent: "აირჩიე ღონისძიება",
  spotPlaceholderSeat: "მაგ. B12",
  spotPlaceholderSection: "აირჩიე სექცია",
  spotField: "ადგილი",
  downloadQr: "QR-ის ჩამოტვირთვა",
  newQrReady: "ბილეთი მზადაა",
  noEventsCreate: "ჯერ ღონისძიება არ შეგიქმნია.",
  spotTaken: "ეს ადგილი უკვე დაჯავშნილია.",
  qrCol: "QR",
};

const MONTH_KA = {
  Jan: "იან", Feb: "თებ", Mar: "მარ", Apr: "აპრ", May: "მაი", Jun: "ივნ",
  Jul: "ივლ", Aug: "აგვ", Sep: "სექ", Oct: "ოქტ", Nov: "ნოე", Dec: "დეკ",
};

function splitDate(dateStr) {
  const parts = (dateStr || "").trim().split(/\s+/);
  if (parts.length < 2) return { month: "", day: dateStr || "" };
  const [month, day] = parts;
  return { month: MONTH_KA[month] || month, day };
}

const CLASS_OPTIONS = [
  "7ა", "7ბ", "7გ", "7დ",
  "8ა", "8ბ", "8გ", "8დ",
  "9ა", "9ბ", "9გ",
  "10ა",
  "კვლევითი ინსტიტუტი",
  "11",
  "hiX",
  "12",
  "მასწავლებელი",
];

const facilities = [
  {
    id: "auditorium",
    name: "Grand Auditorium",
    georgianName: "მთავარი დარბაზი",
    capacity: 144,
    mode: "seats",
    rows: ["A", "B", "C", "D", "E", "F"],
    seatsPerRow: 24,
    aislesAfter: [6, 18],
  },
  {
    id: "gym",
    name: "Sports Hall",
    georgianName: "სპორტული დარბაზი",
    capacity: 420,
    mode: "sections",
    sections: [
      { id: "floor", name: "Main Floor", capacity: 250 },
      { id: "left", name: "Left Stands", capacity: 80 },
      { id: "right", name: "Right Stands", capacity: 80 },
      { id: "balcony", name: "Balcony", capacity: 10 },
    ],
  },
  {
    id: "blackbox",
    name: "Black Box Studio",
    georgianName: "შავი ყუთის სტუდია",
    capacity: 72,
    mode: "seats",
    rows: ["A", "B", "C", "D"],
    seatsPerRow: 18,
    aislesAfter: [9],
  },
  {
    id: "stadium",
    name: "Stadium",
    georgianName: "სტადიონი",
    capacity: 75,
    mode: "stadium",
    sections: [
      { id: "a", name: "სექცია A", capacity: 25 },
      { id: "b", name: "სექცია B", capacity: 25 },
      { id: "c", name: "სექცია C", capacity: 25 },
    ],
  },
];

function getFacility(event) {
  return facilities.find((facility) => facility.id === event.facilityId);
}

function bookedCount(event) {
  const facility = getFacility(event);
  if (!facility) return 0;
  if (facility.mode === "sections" || facility.mode === "stadium") {
    return Object.values(event.sectionBookings || {}).reduce(
      (total, count) => total + count,
      0,
    );
  }
  return event.bookedSeats?.length || 0;
}

function makeTicketCode() {
  return (
    "MS-" +
    Math.random().toString(36).slice(2, 6).toUpperCase() +
    "-" +
    Math.random().toString(36).slice(2, 6).toUpperCase()
  );
}

// =================== App ===================

function App() {
  const { path, navigate } = useRoute();
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load data
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [evts, bks] = await Promise.all([fetchEvents(), fetchBookings()]);
        if (cancelled) return;
        setEvents(evts);
        setBookings(bks);
      } catch (e) {
        if (!cancelled) setError(e.message || String(e));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Realtime
  useEffect(() => {
    const channel = supabase
      .channel("public-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "events" }, async () => {
        try {
          const evts = await fetchEvents();
          setEvents(evts);
        } catch {}
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "bookings" }, async () => {
        try {
          const bks = await fetchBookings();
          setBookings(bks);
        } catch {}
      })
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Route detection
  const isAdminScan = path === "/admin/scan" || path === "/admin/scan/";
  const isAdmin = path === "/admin" || path === "/admin/";

  return (
    <div className="app">
      <Nav onHome={() => navigate("/")} isAdminRoute={isAdmin || isAdminScan} />

      <main className="container">
        {error && <div className="banner error">{error}</div>}
        {loading ? (
          <FullLoader />
        ) : isAdminScan ? (
          <AdminScanGate
            bookings={bookings}
            onToggleCheckedIn={async (id, val) => {
              await setBookingCheckedIn(id, val);
              setBookings((curr) =>
                curr.map((b) => (b.id === id ? { ...b, checkedIn: val } : b)),
              );
            }}
          />
        ) : isAdmin ? (
          <AdminGate
            events={events}
            bookings={bookings}
            onCreateEvent={async (event) => {
              const created = await insertEvent(event);
              setEvents((curr) => [created, ...curr]);
            }}
            onDeleteEvent={async (id) => {
              await deleteEventRow(id);
              setEvents((curr) => curr.filter((e) => e.id !== id));
              setBookings((curr) => curr.filter((b) => b.eventId !== id));
            }}
            onToggleCheckedIn={async (id, val) => {
              await setBookingCheckedIn(id, val);
              setBookings((curr) =>
                curr.map((b) => (b.id === id ? { ...b, checkedIn: val } : b)),
              );
            }}
            onDeleteBooking={async (id) => {
              const booking = bookings.find((b) => b.id === id);
              await deleteBookingRow(id);
              if (booking) {
                const event = events.find((e) => e.id === booking.eventId);
                if (event) {
                  const facility = getFacility(event);
                  let updatedEvent = event;
                  if (facility.mode === "seats") {
                    updatedEvent = {
                      ...event,
                      bookedSeats: (event.bookedSeats || []).filter(
                        (s) => s !== booking.spotId,
                      ),
                    };
                  } else {
                    const taken = event.sectionBookings?.[booking.spotId] || 0;
                    updatedEvent = {
                      ...event,
                      sectionBookings: {
                        ...(event.sectionBookings || {}),
                        [booking.spotId]: Math.max(0, taken - 1),
                      },
                    };
                  }
                  try {
                    await updateEventBookingState(updatedEvent);
                    setEvents((curr) =>
                      curr.map((e) => (e.id === updatedEvent.id ? updatedEvent : e)),
                    );
                  } catch (e) {
                    console.warn("Failed to free capacity after delete", e);
                  }
                }
              }
              setBookings((curr) => curr.filter((b) => b.id !== id));
            }}
            onManualBooking={async ({ event, spotId, name, contact, className }) => {
              const facility = getFacility(event);
              let selectionLabel = "";
              let updatedEvent = { ...event };
              if (facility.mode === "seats") {
                if ((event.bookedSeats || []).includes(spotId)) {
                  throw new Error(t.spotTaken);
                }
                selectionLabel = spotId;
                updatedEvent = {
                  ...updatedEvent,
                  bookedSeats: [...(event.bookedSeats || []), spotId],
                };
              } else {
                const section = facility.sections.find((s) => s.id === spotId);
                if (!section) throw new Error(t.spotTaken);
                const taken = event.sectionBookings?.[spotId] || 0;
                if (taken >= section.capacity) throw new Error(t.spotTaken);
                selectionLabel = section.name;
                updatedEvent = {
                  ...updatedEvent,
                  sectionBookings: {
                    ...(event.sectionBookings || {}),
                    [spotId]: taken + 1,
                  },
                };
              }
              await updateEventBookingState(updatedEvent);
              const ticketCode = makeTicketCode();
              const booking = await insertBooking({
                ticketCode,
                eventId: event.id,
                eventTitle: event.title,
                eventGeorgianTitle: event.georgianTitle,
                eventDate: event.date,
                eventTime: event.time,
                name,
                contact,
                className,
                selectionLabel,
                spotId,
              });
              setEvents((curr) =>
                curr.map((e) => (e.id === updatedEvent.id ? updatedEvent : e)),
              );
              setBookings((curr) => [booking, ...curr]);
              return booking;
            }}
            onGoScan={() => navigate("/admin/scan")}
          />
        ) : (
          <SiteView
            events={events}
            bookings={bookings}
            setEvents={setEvents}
            setBookings={setBookings}
          />
        )}
      </main>

      <footer className="foot">
        <span className="georgian">© {new Date().getFullYear()} {t.brand}</span>
      </footer>
    </div>
  );
}

function Nav({ onHome, isAdminRoute }) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <button className="brand brand-button" onClick={onHome} aria-label={t.brand}>
          <img src="/logo.svg" alt="" className="brand-logo" />
        </button>
        {isAdminRoute && (
          <button className="btn btn-ghost" onClick={onHome}>
            <ArrowLeft size={16} />
            <span>{t.backToSite}</span>
          </button>
        )}
      </div>
    </header>
  );
}

function FullLoader() {
  return (
    <div className="full-loader">
      <Loader className="spin" size={28} />
      <span className="georgian">{t.loading}</span>
    </div>
  );
}

// =================== Site (events + detail + booking) ===================

function SiteView({ events, bookings, setEvents, setBookings }) {
  const [selectedId, setSelectedId] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedSections, setSelectedSections] = useState([]);
  const [isReservationOpen, setReservationOpen] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState(null);
  const [busy, setBusy] = useState(false);

  const selectedEvent = events.find((e) => e.id === selectedId);

  const filteredEvents = events;

  function openEvent(event) {
    setSelectedId(event.id);
    setSelectedSeats([]);
    setSelectedSections([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function confirmReservation(formData) {
    if (!selectedEvent || busy) return;
    setBusy(true);
    try {
      const facility = getFacility(selectedEvent);
      const className = formData.get("className");
      const name = formData.get("name");
      const contact = formData.get("contact");

      let selectionLabel = "";
      let spotId = "";
      let updatedEvent = { ...selectedEvent };

      if (facility.mode === "seats") {
        const seat = selectedSeats[0];
        selectionLabel = seat;
        spotId = seat;
        updatedEvent = {
          ...updatedEvent,
          bookedSeats: [...(updatedEvent.bookedSeats || []), seat],
        };
      } else {
        const sectionId = selectedSections[0];
        const section = facility.sections.find((s) => s.id === sectionId);
        selectionLabel = section?.name || sectionId;
        spotId = sectionId;
        updatedEvent = {
          ...updatedEvent,
          sectionBookings: {
            ...(updatedEvent.sectionBookings || {}),
            [sectionId]: (updatedEvent.sectionBookings?.[sectionId] || 0) + 1,
          },
        };
      }

      await updateEventBookingState(updatedEvent);

      const ticketCode = makeTicketCode();
      const booking = await insertBooking({
        ticketCode,
        eventId: selectedEvent.id,
        eventTitle: selectedEvent.title,
        eventGeorgianTitle: selectedEvent.georgianTitle,
        eventDate: selectedEvent.date,
        eventTime: selectedEvent.time,
        name,
        contact,
        className,
        selectionLabel,
        spotId,
      });

      setEvents((curr) =>
        curr.map((e) => (e.id === updatedEvent.id ? updatedEvent : e)),
      );
      setBookings((curr) => [booking, ...curr]);
      setSelectedSeats([]);
      setSelectedSections([]);
      setReservationOpen(false);
      setConfirmedReservation(booking);
    } catch (e) {
      alert(e.message || String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {selectedEvent ? (
        <EventDetail
          event={selectedEvent}
          facility={getFacility(selectedEvent)}
          selectedSeats={selectedSeats}
          selectedSections={selectedSections}
          onBack={() => setSelectedId(null)}
          onToggleSeat={(seatId) =>
            setSelectedSeats((curr) => (curr.includes(seatId) ? [] : [seatId]))
          }
          onToggleSection={(id) =>
            setSelectedSections((curr) => (curr.includes(id) ? [] : [id]))
          }
          onReserve={() => setReservationOpen(true)}
        />
      ) : (
        <EventsView events={filteredEvents} onOpen={openEvent} />
      )}

      {isReservationOpen && selectedEvent && (
        <ReservationModal
          event={selectedEvent}
          facility={getFacility(selectedEvent)}
          selectedSeats={selectedSeats}
          selectedSections={selectedSections}
          busy={busy}
          onClose={() => setReservationOpen(false)}
          onConfirm={confirmReservation}
        />
      )}

      {confirmedReservation && (
        <ConfirmationModal
          info={confirmedReservation}
          onClose={() => setConfirmedReservation(null)}
        />
      )}
    </>
  );
}

function EventsView({ events, onOpen }) {
  return (
    <div className="events-view">
      <section className="hero">
        <h1 className="georgian-display">{t.events}</h1>
        <p className="hero-tagline georgian">{t.heroTagline}</p>
      </section>

      {events.length === 0 ? (
        <div className="empty georgian">{t.noEvents}</div>
      ) : (
        <div className="event-grid">
          {events.map((event) => {
            const facility = getFacility(event);
            const booked = bookedCount(event);
            const remaining = facility.capacity - booked;
            const { month, day } = splitDate(event.date);
            const soldOut = remaining <= 0;
            return (
              <button
                key={event.id}
                className={`event-card ${soldOut ? "sold-out" : ""}`}
                onClick={() => !soldOut && onOpen(event)}
                disabled={soldOut}
              >
                <div className="event-card-date">
                  <span className="month georgian">{month}</span>
                  <span className="day">{day}</span>
                  <span className="time">
                    <Clock size={11} />
                    {event.time}
                  </span>
                </div>
                <div className="event-card-body">
                  <span className={`pill ${event.ticketType}`}>
                    {event.ticketType === "paid" ? `${event.price}₾` : t.free}
                  </span>
                  <h3 className="georgian-display">{event.georgianTitle}</h3>
                  <p className="event-desc georgian">{event.description}</p>
                  <div className="event-card-foot">
                    <span className="meta georgian">
                      <MapPin size={13} />
                      {facility.georgianName}
                    </span>
                    <span className="meta georgian">
                      {soldOut ? t.soldOut : `${remaining} ${t.seats}`}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function EventDetail({
  event,
  facility,
  selectedSeats,
  selectedSections,
  onBack,
  onToggleSeat,
  onToggleSection,
  onReserve,
}) {
  const booked = bookedCount(event);
  const remaining = facility.capacity - booked;

  return (
    <div className="detail-view">
      <button className="back-link georgian" onClick={onBack}>
        <ArrowLeft size={16} />
        {t.back}
      </button>

      <div className="detail-head">
        <div className="detail-head-main">
          <span className={`pill ${event.ticketType}`}>
            {event.ticketType === "paid"
              ? `${event.price}₾ · ${t.paidInPerson}`
              : t.free}
          </span>
          <h1 className="georgian-display">{event.georgianTitle}</h1>
          <p className="detail-desc georgian">{event.description}</p>
        </div>
        <dl className="detail-facts">
          <div>
            <dt className="georgian">{t.when}</dt>
            <dd>{event.date} · {event.time}</dd>
          </div>
          <div>
            <dt className="georgian">{t.where}</dt>
            <dd className="georgian">{facility.georgianName}</dd>
          </div>
          <div>
            <dt className="georgian">{t.tickets}</dt>
            <dd>{remaining} / {facility.capacity}</dd>
          </div>
        </dl>
      </div>

      <section className="booking">
        <div className="booking-head">
          <div>
            <p className="kicker">{t.bookingMap}</p>
            <h2 className="georgian-display">
              {facility.mode === "seats" ? t.selectSeats : t.selectSection}
            </h2>
          </div>
        </div>

        <div className={`map-frame ${facility.mode === "stadium" ? "map-frame-bare" : ""}`}>
          {facility.mode === "seats" ? (
            <SeatMap
              facility={facility}
              event={event}
              selectedSeats={selectedSeats}
              onToggle={onToggleSeat}
            />
          ) : facility.mode === "stadium" ? (
            <StadiumMap
              facility={facility}
              event={event}
              selectedSections={selectedSections}
              onToggle={onToggleSection}
            />
          ) : (
            <SectionMap
              facility={facility}
              event={event}
              selectedSections={selectedSections}
              onToggle={onToggleSection}
            />
          )}
        </div>

        <div className="summary">
          <div className="summary-text">
            <span className="kicker">{t.selection}</span>
            <strong className="georgian">
              {facility.mode === "seats"
                ? selectedSeats.length
                  ? selectedSeats.join(", ")
                  : t.noSeats
                : selectedSections.length
                  ? selectedSections
                      .map((id) => facility.sections.find((s) => s.id === id)?.name)
                      .join(", ")
                  : t.noSection}
            </strong>
            {event.ticketType === "paid" && (
              <span className="note georgian">{t.paymentNote}</span>
            )}
          </div>
          <button
            className="btn btn-accent"
            onClick={onReserve}
            disabled={
              facility.mode === "seats"
                ? selectedSeats.length === 0
                : selectedSections.length === 0
            }
          >
            <Check size={16} />
            {t.reserve}
          </button>
        </div>
      </section>
    </div>
  );
}

function Legend({ mode }) {
  return (
    <div className="legend">
      <span><i className="dot avail" /> <span className="georgian">{t.available}</span></span>
      <span><i className="dot sel" /> <span className="georgian">{t.selected}</span></span>
      {mode === "seats" && (
        <span><i className="dot taken" /> <span className="georgian">{t.booked}</span></span>
      )}
    </div>
  );
}

function SeatMap({ facility, event, selectedSeats, onToggle }) {
  const booked = new Set(event.bookedSeats || []);
  return (
    <div className="seat-map" aria-label={`${facility.name} seat map`}>
      <div className="screen-line georgian">{t.stageScreen}</div>
      <div className="seat-grid-wrap">
        <div className="seat-grid" style={{ "--seat-count": facility.seatsPerRow }}>
          {facility.rows.map((row) => (
            <React.Fragment key={row}>
              <span className="row-label">{row}</span>
              {Array.from({ length: facility.seatsPerRow }).map((_, index) => {
                const number = index + 1;
                const seatId = `${row}${number}`;
                const isBooked = booked.has(seatId);
                const isSelected = selectedSeats.includes(seatId);
                const isAisle = facility.aislesAfter.includes(number);
                return (
                  <button
                    aria-label={`Seat ${seatId}`}
                    className={`seat ${isBooked ? "booked" : ""} ${isSelected ? "selected" : ""} ${
                      isAisle ? "aisle-after" : ""
                    }`}
                    disabled={isBooked}
                    key={seatId}
                    onClick={() => onToggle(seatId)}
                    title={seatId}
                  >
                    <Armchair size={12} />
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div className="entrance-label georgian">{t.entrance}</div>
    </div>
  );
}

function SectionMap({ facility, event, selectedSections, onToggle }) {
  const bookings = event.sectionBookings || {};
  const labels = { floor: t.floor, left: t.leftStands, right: t.rightStands, balcony: t.balcony };

  function block(id) {
    const section = facility.sections.find((s) => s.id === id);
    const taken = bookings[id] || 0;
    const isSelected = selectedSections.includes(id);
    const isFull = section.capacity - taken <= 0;
    return (
      <button
        key={id}
        className={`section-block ${id} ${isSelected ? "selected" : ""}`}
        onClick={() => !isFull && onToggle(id)}
        disabled={isFull}
      >
        <span className="section-name georgian">{labels[id]}</span>
        <span className="section-count">{section.capacity - taken} / {section.capacity}</span>
      </button>
    );
  }

  return (
    <div className="section-map" aria-label={`${facility.name} section map`}>
      <div className="stage-block georgian">{t.stage}</div>
      {block("floor")}
      {block("left")}
      {block("right")}
      {block("balcony")}
    </div>
  );
}

function StadiumMap({ facility, event, selectedSections, onToggle }) {
  const bookings = event.sectionBookings || {};
  const labels = { a: t.sectionA, b: t.sectionB, c: t.sectionC };

  const sections = {
    a: { points: "1489.75,351.41 631.64,351.41 1123.12,54.72", labelX: 1059, labelY: 230 },
    b: { points: "490.17,845.76 82.8,845.76 82.8,672.3 490.17,432.88", labelX: 290, labelY: 720 },
    c: { points: "1871.62,843.7 1511.06,843.7 1511.06,429.36 1871.62,703.14", labelX: 1690, labelY: 738 },
  };

  return (
    <svg className="stadium-svg" viewBox="0 0 1920 1067.46" role="img">
      <polygon className="stadium-ground" points="0,669.36 1139.53,0 1920,598.94 1920,1067.46 0,1067.46" />
      <rect className="stadium-field" x="518.38" y="429.36" width="964.24" height="528.4" />
      <rect className="stadium-track" y="969.34" width="1920" height="98.12" />

      {["a", "b", "c"].map((id) => {
        const section = facility.sections.find((s) => s.id === id);
        const taken = bookings[id] || 0;
        const remaining = section.capacity - taken;
        const isSelected = selectedSections.includes(id);
        const isFull = remaining <= 0;
        return (
          <g
            key={id}
            className={`stadium-section ${isSelected ? "selected" : ""} ${isFull ? "full" : ""}`}
            onClick={() => !isFull && onToggle(id)}
            role="button"
            tabIndex={isFull ? -1 : 0}
            onKeyDown={(e) => {
              if (!isFull && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onToggle(id);
              }
            }}
            aria-pressed={isSelected}
            aria-label={`${labels[id]} — ${remaining} / ${section.capacity}`}
          >
            <polygon points={sections[id].points} />
            <text className="stadium-label georgian" x={sections[id].labelX} y={sections[id].labelY} textAnchor="middle">
              {labels[id]}
            </text>
            {isFull ? (
              <text className="stadium-count stadium-sold georgian" x={sections[id].labelX} y={sections[id].labelY + 50} textAnchor="middle">
                ადგილი არ არის
              </text>
            ) : (
              <text className="stadium-count" x={sections[id].labelX} y={sections[id].labelY + 50} textAnchor="middle">
                {remaining}/{section.capacity}
              </text>
            )}
          </g>
        );
      })}

      <text className="stadium-field-label georgian" x={1000} y={715} textAnchor="middle">
        {t.field}
      </text>
    </svg>
  );
}

// =================== Reservation + confirmation modals ===================

function ReservationModal({
  event, facility, selectedSeats, selectedSections, busy, onClose, onConfirm,
}) {
  const selectionLabel =
    facility.mode === "seats"
      ? selectedSeats[0]
      : facility.sections.find((s) => s.id === selectedSections[0])?.name;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <form
        className="modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          onConfirm(new FormData(e.currentTarget));
        }}
      >
        <div className="modal-head">
          <div>
            <p className="kicker">{t.reserve}</p>
            <h2 className="georgian-display">{t.reservationTitle}</h2>
          </div>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="reservation-summary">
          <div>
            <span className="kicker">{event.georgianTitle}</span>
            <strong>{event.date} · {event.time}</strong>
          </div>
          <div className="reservation-spot">
            <span className="kicker">{t.forSelection}</span>
            <strong className="georgian">{selectionLabel}</strong>
          </div>
        </div>

        <div className="form-grid">
          <label className="wide">
            <span className="georgian">{t.classLabel}</span>
            <select name="className" required defaultValue="">
              <option value="" disabled>{t.classPlaceholder}</option>
              {CLASS_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </label>
          <label className="wide">
            <span className="georgian">{t.nameLabel}</span>
            <input name="name" placeholder={t.namePlaceholder} required />
          </label>
          <label className="wide">
            <span className="georgian">{t.contactLabel}</span>
            <input name="contact" placeholder={t.contactPlaceholder} required />
          </label>
        </div>

        {event.ticketType === "paid" && <p className="hint georgian">{t.paymentNote}</p>}

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            {t.cancel}
          </button>
          <button className="btn btn-accent" type="submit" disabled={busy}>
            {busy ? <Loader size={16} className="spin" /> : <Check size={16} />}
            {t.confirm}
          </button>
        </div>
      </form>
    </div>
  );
}

function ConfirmationModal({ info, onClose }) {
  const [qrUrl, setQrUrl] = useState(null);

  useEffect(() => {
    QRCode.toDataURL(info.ticketCode, {
      margin: 1,
      width: 360,
      color: { dark: "#191827", light: "#ffffff" },
    })
      .then(setQrUrl)
      .catch(() => setQrUrl(null));
  }, [info.ticketCode]);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal modal-confirm" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon"><Check size={26} /></div>
        <h2 className="georgian-display">{t.reserved}</h2>
        <p className="confirm-note georgian">{t.showAtDoor}</p>

        <div className="ticket-stub">
          <div className="ticket-stub-head">
            <span className="kicker">{t.ticket}</span>
            <strong className="georgian-display">{info.eventGeorgianTitle}</strong>
            <span className="ticket-when">{info.eventDate} · {info.eventTime}</span>
          </div>
          <div className="ticket-stub-perf" aria-hidden />
          <div className="ticket-stub-body">
            {qrUrl && (
              <div className="ticket-qr">
                <img src={qrUrl} alt={info.ticketCode} />
              </div>
            )}
            <dl>
              <div>
                <dt className="georgian">{t.nameLabel}</dt>
                <dd>{info.name}</dd>
              </div>
              <div>
                <dt className="georgian">{t.classLabel}</dt>
                <dd>{info.className}</dd>
              </div>
              <div>
                <dt className="georgian">{t.forSelection}</dt>
                <dd className="georgian">{info.selectionLabel}</dd>
              </div>
            </dl>
            <div className="ticket-code">
              <span className="kicker">{t.ticketCode}</span>
              <code>{info.ticketCode}</code>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>{t.done}</button>
          <button
            className="btn btn-primary"
            onClick={() => downloadQrPng(info.ticketCode)}
          >
            <Download size={16} />
            <span className="georgian">{t.downloadQr}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// =================== Admin ===================

const ADMIN_AUTH_KEY = "ms-admin-auth-v1";

function isAdminAuthed() {
  try {
    return sessionStorage.getItem(ADMIN_AUTH_KEY) === "1";
  } catch {
    return false;
  }
}

function setAdminAuthed(v) {
  try {
    if (v) sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
    else sessionStorage.removeItem(ADMIN_AUTH_KEY);
  } catch {}
}

function AdminGate(props) {
  const [authed, setAuthed] = useState(isAdminAuthed());
  if (!authed) {
    return (
      <AdminLogin
        onSuccess={() => {
          setAdminAuthed(true);
          setAuthed(true);
        }}
      />
    );
  }
  return <AdminDashboard {...props} />;
}

function AdminScanGate(props) {
  const [authed, setAuthed] = useState(isAdminAuthed());
  if (!authed) {
    return (
      <AdminLogin
        onSuccess={() => {
          setAdminAuthed(true);
          setAuthed(true);
        }}
      />
    );
  }
  return <AdminScan {...props} />;
}

function AdminLogin({ onSuccess }) {
  const [error, setError] = useState(false);
  return (
    <div className="admin-login">
      <form
        className="admin-login-card"
        onSubmit={(e) => {
          e.preventDefault();
          const pw = new FormData(e.currentTarget).get("password");
          if (pw === ADMIN_PASSWORD) onSuccess();
          else setError(true);
        }}
      >
        <div className="admin-login-icon">
          <Lock size={20} />
        </div>
        <h1 className="georgian-display">{t.adminLogin}</h1>
        <label>
          <span className="georgian">{t.adminPassword}</span>
          <input
            name="password"
            type="password"
            autoFocus
            onChange={() => setError(false)}
            required
          />
        </label>
        {error && <p className="form-error georgian">{t.wrongPassword}</p>}
        <div className="modal-actions">
          <button type="submit" className="btn btn-primary">{t.login}</button>
        </div>
      </form>
    </div>
  );
}

async function downloadQrPng(code) {
  try {
    const url = await QRCode.toDataURL(code, {
      margin: 1,
      width: 600,
      color: { dark: "#191827", light: "#ffffff" },
    });
    const a = document.createElement("a");
    a.href = url;
    a.download = `ticket-${code}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } catch (e) {
    alert(e.message || String(e));
  }
}

function AdminDashboard({
  events, bookings, onCreateEvent, onDeleteEvent, onToggleCheckedIn, onDeleteBooking, onManualBooking, onGoScan,
}) {
  const [tab, setTab] = useState("events");
  const [eventFilter, setEventFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [isManualOpen, setManualOpen] = useState(false);
  const [manualResult, setManualResult] = useState(null);
  const [busy, setBusy] = useState(false);

  const filteredBookings = useMemo(() => {
    const term = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (eventFilter !== "all" && b.eventId !== eventFilter) return false;
      if (!term) return true;
      return (
        b.name.toLowerCase().includes(term) ||
        b.className.toLowerCase().includes(term) ||
        b.contact.toLowerCase().includes(term) ||
        b.ticketCode.toLowerCase().includes(term)
      );
    });
  }, [bookings, eventFilter, search]);

  function exportCsv() {
    const headers = ["ticket", "event", "date", "time", "name", "class", "contact", "spot", "checked_in", "created_at"];
    const rows = filteredBookings.map((b) => [
      b.ticketCode, b.eventGeorgianTitle, b.eventDate, b.eventTime, b.name, b.className, b.contact,
      b.selectionLabel, b.checkedIn ? "yes" : "no", new Date(b.createdAt).toISOString(),
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleCreate(event) {
    setBusy(true);
    try {
      await onCreateEvent(event);
      setCreateOpen(false);
    } catch (e) {
      alert(e.message || String(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin">
      <div className="admin-head">
        <div>
          <p className="kicker">{t.admin}</p>
          <h1 className="georgian-display">
            {tab === "events" ? t.adminEvents : t.adminBookings}
          </h1>
        </div>
        <div className="admin-actions">
          <button className="btn btn-ghost" onClick={onGoScan}>
            <ScanLine size={16} />
            <span className="georgian">{t.scanTitle}</span>
          </button>
        </div>
      </div>

      <div className="admin-tabs" role="tablist">
        <button className={tab === "events" ? "active" : ""} onClick={() => setTab("events")}>
          <span className="georgian">{t.adminEvents}</span>
          <span className="count">{events.length}</span>
        </button>
        <button className={tab === "bookings" ? "active" : ""} onClick={() => setTab("bookings")}>
          <span className="georgian">{t.adminBookings}</span>
          <span className="count">{bookings.length}</span>
        </button>
      </div>

      {tab === "events" ? (
        <div className="admin-events">
          <div className="admin-toolbar">
            <span className="kicker">{events.length} {t.adminEvents}</span>
            <button className="btn btn-primary" onClick={() => setCreateOpen(true)}>
              <Plus size={16} />
              <span className="georgian">{t.newEvent}</span>
            </button>
          </div>
          <div className="admin-event-list">
            {events.map((event) => {
              const facility = getFacility(event);
              const booked = bookedCount(event);
              const eventBookingCount = bookings.filter((b) => b.eventId === event.id).length;
              return (
                <div key={event.id} className="admin-event-row">
                  <div className="admin-event-info">
                    <strong className="georgian-display">{event.georgianTitle}</strong>
                    <span className="muted georgian">
                      {event.date} · {event.time} · {facility.georgianName}
                    </span>
                  </div>
                  <div className="admin-event-stats">
                    <span><strong>{eventBookingCount}</strong> <span className="georgian">{t.adminBookings}</span></span>
                    <span><strong>{booked}</strong>/{facility.capacity}</span>
                    <span className={`pill ${event.ticketType}`}>
                      {event.ticketType === "paid" ? `${event.price}₾` : t.free}
                    </span>
                  </div>
                  <button
                    className="icon-btn danger"
                    title={t.deleteEvent}
                    onClick={() => {
                      if (window.confirm(t.confirmDelete)) onDeleteEvent(event.id);
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="admin-bookings">
          <div className="admin-toolbar">
            <div className="search">
              <Search size={14} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
              />
            </div>
            <select
              className="event-filter"
              value={eventFilter}
              onChange={(e) => setEventFilter(e.target.value)}
            >
              <option value="all">{t.allEvents}</option>
              {events.map((event) => (
                <option key={event.id} value={event.id}>{event.georgianTitle}</option>
              ))}
            </select>
            <button className="btn btn-ghost" onClick={exportCsv} disabled={filteredBookings.length === 0}>
              <Download size={16} />
              <span className="georgian">{t.exportCsv}</span>
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setManualOpen(true)}
              disabled={events.length === 0}
            >
              <Plus size={16} />
              <span className="georgian">{t.manualBooking}</span>
            </button>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="empty georgian">{t.noBookings}</div>
          ) : (
            <div className="bookings-table-wrap">
              <table className="bookings-table">
                <thead>
                  <tr>
                    <th>{t.ticketCode}</th>
                    <th className="georgian">{t.attendee}</th>
                    <th className="georgian">{t.classCol}</th>
                    <th className="georgian">{t.contactCol}</th>
                    <th className="georgian">{t.eventCol}</th>
                    <th className="georgian">{t.spotCol}</th>
                    <th className="georgian">{t.statusCol}</th>
                    <th>{t.qrCol}</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((b) => (
                    <tr key={b.id} className={b.checkedIn ? "in" : ""}>
                      <td><code>{b.ticketCode}</code></td>
                      <td>{b.name}</td>
                      <td>{b.className}</td>
                      <td>{b.contact}</td>
                      <td className="georgian">{b.eventGeorgianTitle}</td>
                      <td className="georgian">{b.selectionLabel}</td>
                      <td>
                        <label className="check-toggle">
                          <input
                            type="checkbox"
                            checked={b.checkedIn}
                            onChange={() => onToggleCheckedIn(b.id, !b.checkedIn)}
                          />
                          <span className="georgian">{b.checkedIn ? t.checkedIn : t.checkIn}</span>
                        </label>
                      </td>
                      <td>
                        <button
                          className="icon-btn"
                          title={t.downloadQr}
                          onClick={() => downloadQrPng(b.ticketCode)}
                        >
                          <QrCode size={16} />
                        </button>
                      </td>
                      <td>
                        <button
                          className="icon-btn danger"
                          title={t.deleteBooking}
                          onClick={() => {
                            if (window.confirm(t.confirmDeleteBooking)) onDeleteBooking(b.id);
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {isCreateOpen && (
        <CreateEventModal
          onClose={() => setCreateOpen(false)}
          onCreate={handleCreate}
          busy={busy}
        />
      )}

      {isManualOpen && (
        <ManualBookingModal
          events={events}
          onClose={() => setManualOpen(false)}
          onSubmit={async (payload) => {
            setBusy(true);
            try {
              const booking = await onManualBooking(payload);
              setManualOpen(false);
              setManualResult(booking);
            } catch (e) {
              alert(e.message || String(e));
            } finally {
              setBusy(false);
            }
          }}
          busy={busy}
        />
      )}

      {manualResult && (
        <ManualBookingResultModal
          booking={manualResult}
          onClose={() => setManualResult(null)}
        />
      )}
    </div>
  );
}

function CreateEventModal({ onClose, onCreate, busy }) {
  const [ticketType, setTicketType] = useState("free");
  const [facilityId, setFacilityId] = useState(facilities[0].id);
  const facility = facilities.find((item) => item.id === facilityId);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <form
        className="modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const fac = facilities.find((f) => f.id === fd.get("facilityId"));
          const tType = fd.get("ticketType");
          onCreate({
            title: fd.get("title") || "Untitled Event",
            georgianTitle: fd.get("georgianTitle") || fd.get("title") || "ახალი ღონისძიება",
            description: fd.get("description") || "",
            date: fd.get("date") || "Soon",
            time: fd.get("time") || "16:00",
            facilityId: fac.id,
            ticketType: tType,
            price: tType === "paid" ? Number(fd.get("price") || 5) : 0,
            bookedSeats: [],
            sectionBookings:
              fac.mode === "sections" || fac.mode === "stadium"
                ? Object.fromEntries(fac.sections.map((s) => [s.id, 0]))
                : {},
          });
        }}
      >
        <div className="modal-head">
          <div>
            <p className="kicker">{t.newEvent}</p>
            <h2 className="georgian-display">{t.createTitle}</h2>
          </div>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="form-grid">
          <label>
            <span className="georgian">{t.georgianName}</span>
            <input name="georgianTitle" placeholder={t.georgianNamePlaceholder} required />
          </label>
          <label>
            <span className="georgian">{t.eventName} (EN)</span>
            <input name="title" placeholder={t.eventNamePlaceholder} />
          </label>
          <label className="wide">
            <span className="georgian">{t.description}</span>
            <textarea name="description" placeholder={t.descriptionPlaceholder} />
          </label>
          <label>
            <span className="georgian">{t.date}</span>
            <input name="date" placeholder="June 12" required />
          </label>
          <label>
            <span className="georgian">{t.time}</span>
            <input name="time" placeholder="16:30" required />
          </label>
          <label className="wide">
            <span className="georgian">{t.facility}</span>
            <select
              name="facilityId"
              value={facilityId}
              onChange={(e) => setFacilityId(e.target.value)}
            >
              {facilities.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.georgianName} — {item.mode === "seats" ? t.layoutSeat : t.layoutSection}, {item.capacity}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="hint georgian">{t.savedMap}</p>

        <div className="ticket-options">
          <label className={ticketType === "free" ? "checked" : ""}>
            <input
              type="radio" name="ticketType" value="free"
              checked={ticketType === "free"}
              onChange={() => setTicketType("free")}
            />
            <Ticket size={16} />
            <span className="georgian">{t.free}</span>
          </label>
          <label className={ticketType === "paid" ? "checked" : ""}>
            <input
              type="radio" name="ticketType" value="paid"
              checked={ticketType === "paid"}
              onChange={() => setTicketType("paid")}
            />
            <CircleDollarSign size={16} />
            <span className="georgian">{t.paid}</span>
          </label>
          {ticketType === "paid" && (
            <label className="price-field">
              <span className="georgian">{t.price} (₾)</span>
              <input name="price" type="number" min="1" defaultValue="5" />
            </label>
          )}
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>{t.cancel}</button>
          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? <Loader size={16} className="spin" /> : <Plus size={16} />}
            <span className="georgian">{t.createTitle}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

// =================== Admin scanner (mobile camera) ===================

function AdminScan({ bookings, onToggleCheckedIn }) {
  const [running, setRunning] = useState(false);
  const [error, setError] = useState(null);
  const [match, setMatch] = useState(null); // { booking } | { notFound: code }
  const [lookupBusy, setLookupBusy] = useState(false);
  const containerId = "qr-reader-target";

  useEffect(() => {
    let scanner;
    let cancelled = false;
    if (!running) return;
    setError(null);

    (async () => {
      try {
        const { Html5Qrcode } = await import("html5-qrcode");
        if (cancelled) return;
        scanner = new Html5Qrcode(containerId, { verbose: false });
        const cameras = await Html5Qrcode.getCameras();
        if (!cameras || cameras.length === 0) {
          throw new Error("No camera");
        }
        const back =
          cameras.find((c) => /back|rear|environment/i.test(c.label)) ||
          cameras[cameras.length - 1];
        await scanner.start(
          back.id,
          { fps: 10, qrbox: { width: 260, height: 260 }, aspectRatio: 1 },
          async (decoded) => {
            // Pause briefly to avoid double-fires
            try { await scanner.pause(true); } catch {}
            handleDecoded(decoded);
          },
          () => {},
        );
      } catch (e) {
        setError(e.message || t.cameraError);
        setRunning(false);
      }
    })();

    return () => {
      cancelled = true;
      if (scanner) {
        scanner.stop().catch(() => {}).finally(() => {
          try { scanner.clear(); } catch {}
        });
      }
    };
  }, [running]);

  async function handleDecoded(code) {
    setLookupBusy(true);
    try {
      // First try local cache
      const local = bookings.find((b) => b.ticketCode === code);
      if (local) {
        setMatch({ booking: local });
        return;
      }
      const remote = await findBookingByCode(code);
      if (remote) setMatch({ booking: remote });
      else setMatch({ notFound: code });
    } catch (e) {
      setError(e.message || String(e));
    } finally {
      setLookupBusy(false);
    }
  }

  function reset() {
    setMatch(null);
    setRunning(true);
  }

  async function toggle(b) {
    setLookupBusy(true);
    try {
      await onToggleCheckedIn(b.id, !b.checkedIn);
      setMatch({ booking: { ...b, checkedIn: !b.checkedIn } });
    } catch (e) {
      setError(e.message || String(e));
    } finally {
      setLookupBusy(false);
    }
  }

  return (
    <div className="scan-view">
      <div className="page-head">
        <div>
          <p className="kicker">{t.admin}</p>
          <h1 className="georgian-display">{t.scanTitle}</h1>
        </div>
      </div>

      {error && <div className="banner error georgian">{error}</div>}

      {!match && (
        <div className="scanner-wrap">
          <div id={containerId} className={`scanner ${running ? "live" : ""}`} />
          {!running && (
            <button className="btn btn-primary scanner-start" onClick={() => setRunning(true)}>
              <Camera size={18} />
              <span className="georgian">{t.startCamera}</span>
            </button>
          )}
          {running && (
            <button className="btn btn-ghost scanner-stop" onClick={() => setRunning(false)}>
              <X size={18} />
              <span className="georgian">{t.stopCamera}</span>
            </button>
          )}
        </div>
      )}

      {match?.booking && (
        <div className={`scan-result ${match.booking.checkedIn ? "in" : "out"}`}>
          <div className="scan-result-head">
            {match.booking.checkedIn ? (
              <span className="status-pill in"><Check size={14} /> <span className="georgian">{t.alreadyIn}</span></span>
            ) : (
              <span className="status-pill out"><QrCode size={14} /> <code>{match.booking.ticketCode}</code></span>
            )}
            <h2 className="georgian-display">{match.booking.eventGeorgianTitle}</h2>
            <span className="muted">{match.booking.eventDate} · {match.booking.eventTime}</span>
          </div>
          <dl className="scan-info">
            <div>
              <dt className="georgian">{t.nameLabel}</dt>
              <dd>{match.booking.name}</dd>
            </div>
            <div>
              <dt className="georgian">{t.classLabel}</dt>
              <dd>{match.booking.className}</dd>
            </div>
            <div>
              <dt className="georgian">{t.forSelection}</dt>
              <dd className="georgian">{match.booking.selectionLabel}</dd>
            </div>
          </dl>
          <div className="scan-actions">
            <button className="btn btn-ghost" onClick={reset}>
              <ScanLine size={16} />
              <span className="georgian">{t.scanAnother}</span>
            </button>
            <button
              className={`btn ${match.booking.checkedIn ? "btn-ghost" : "btn-accent"}`}
              onClick={() => toggle(match.booking)}
              disabled={lookupBusy}
            >
              {lookupBusy ? <Loader size={16} className="spin" /> : <Check size={16} />}
              <span className="georgian">{match.booking.checkedIn ? t.markOut : t.markIn}</span>
            </button>
          </div>
        </div>
      )}

      {match?.notFound && (
        <div className="scan-result not-found">
          <h2 className="georgian-display">{t.notFound}</h2>
          <p><code>{match.notFound}</code></p>
          <button className="btn btn-primary" onClick={reset}>
            <ScanLine size={16} />
            <span className="georgian">{t.scanAnother}</span>
          </button>
        </div>
      )}
    </div>
  );
}

function ManualBookingModal({ events, onClose, onSubmit, busy }) {
  const [eventId, setEventId] = useState(events[0]?.id || "");
  const event = events.find((e) => e.id === eventId);
  const facility = event ? getFacility(event) : null;

  // Compute available spots for the chosen event
  let availableSpots = [];
  if (event && facility) {
    if (facility.mode === "seats") {
      const taken = new Set(event.bookedSeats || []);
      availableSpots = facility.rows.flatMap((row) =>
        Array.from({ length: facility.seatsPerRow }, (_, i) => `${row}${i + 1}`),
      ).filter((seat) => !taken.has(seat));
    } else {
      availableSpots = facility.sections
        .filter((s) => (event.sectionBookings?.[s.id] || 0) < s.capacity)
        .map((s) => ({ id: s.id, label: s.name }));
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <form
        className="modal"
        onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          onSubmit({
            event,
            spotId: fd.get("spotId"),
            name: fd.get("name"),
            className: fd.get("className"),
            contact: fd.get("contact"),
          });
        }}
      >
        <div className="modal-head">
          <div>
            <p className="kicker">{t.manualBooking}</p>
            <h2 className="georgian-display">{t.manualBookingTitle}</h2>
          </div>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="form-grid">
          <label className="wide">
            <span className="georgian">{t.eventCol}</span>
            <select
              name="eventId"
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              required
            >
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.georgianTitle} — {ev.date} {ev.time}
                </option>
              ))}
            </select>
          </label>

          <label className="wide">
            <span className="georgian">{t.spotField}</span>
            {facility?.mode === "seats" ? (
              <select name="spotId" required defaultValue="">
                <option value="" disabled>{t.spotPlaceholderSeat}</option>
                {availableSpots.map((seat) => (
                  <option key={seat} value={seat}>{seat}</option>
                ))}
              </select>
            ) : (
              <select name="spotId" required defaultValue="">
                <option value="" disabled>{t.spotPlaceholderSection}</option>
                {availableSpots.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            )}
          </label>

          <label className="wide">
            <span className="georgian">{t.nameLabel}</span>
            <input name="name" placeholder={t.namePlaceholder} required />
          </label>
          <label>
            <span className="georgian">{t.classLabel}</span>
            <select name="className" required defaultValue="">
              <option value="" disabled>{t.classPlaceholder}</option>
              {CLASS_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="georgian">{t.contactLabel}</span>
            <input name="contact" placeholder={t.contactPlaceholder} required />
          </label>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>{t.cancel}</button>
          <button className="btn btn-primary" type="submit" disabled={busy || !event}>
            {busy ? <Loader size={16} className="spin" /> : <Plus size={16} />}
            <span className="georgian">{t.confirm}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

function ManualBookingResultModal({ booking, onClose }) {
  const [qrUrl, setQrUrl] = useState(null);

  useEffect(() => {
    QRCode.toDataURL(booking.ticketCode, {
      margin: 1,
      width: 480,
      color: { dark: "#191827", light: "#ffffff" },
    })
      .then(setQrUrl)
      .catch(() => setQrUrl(null));
  }, [booking.ticketCode]);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal modal-confirm" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon"><Check size={26} /></div>
        <h2 className="georgian-display">{t.newQrReady}</h2>

        <div className="ticket-stub">
          <div className="ticket-stub-head">
            <span className="kicker">{t.ticket}</span>
            <strong className="georgian-display">{booking.eventGeorgianTitle}</strong>
            <span className="ticket-when">{booking.eventDate} · {booking.eventTime}</span>
          </div>
          <div className="ticket-stub-perf" aria-hidden />
          <div className="ticket-stub-body">
            {qrUrl && (
              <div className="ticket-qr">
                <img src={qrUrl} alt={booking.ticketCode} />
              </div>
            )}
            <dl>
              <div>
                <dt className="georgian">{t.nameLabel}</dt>
                <dd>{booking.name}</dd>
              </div>
              <div>
                <dt className="georgian">{t.classLabel}</dt>
                <dd>{booking.className}</dd>
              </div>
              <div>
                <dt className="georgian">{t.forSelection}</dt>
                <dd className="georgian">{booking.selectionLabel}</dd>
              </div>
            </dl>
            <div className="ticket-code">
              <span className="kicker">{t.ticketCode}</span>
              <code>{booking.ticketCode}</code>
            </div>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>{t.done}</button>
          <button className="btn btn-primary" onClick={() => downloadQrPng(booking.ticketCode)}>
            <Download size={16} />
            <span className="georgian">{t.downloadQr}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
