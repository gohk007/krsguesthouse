import React, { useState, useEffect } from "react";
import "./Calendar.css";

/* ---------- DATE HELPERS ---------- */
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const pad = (n) => String(n).padStart(2, "0");
const toKey = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parseKey = (k) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const localToday = () => {
  const t = new Date();
  return toKey(t.getFullYear(), t.getMonth(), t.getDate());
};
export const prettyDate = (k) =>
  k
    ? parseKey(k).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })
    : "Select date";
export const nightsBetween = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 86400000);
export const addDays = (k, n) => {
  const d = parseKey(k);
  d.setDate(d.getDate() + n);
  return toKey(d.getFullYear(), d.getMonth(), d.getDate());
};

/* Guests can enquire from today up to this many days ahead */
export const MAX_DAYS_AHEAD = 30;

/* =========================================================
   ROOM STATUS ("YYYY-MM-DD"). Red wins over yellow.
   ========================================================= */
const dateRange = (from, to) => {
  const list = [];
  for (let k = from; k <= to; k = addDays(k, 1)) list.push(k);
  return list;
};

// RED: all rooms booked
const FULL_DATES = ["2026-12-25"];

// YELLOW: extra dates you choose
const FILLING_DATES = [
  ...dateRange("2026-12-22", "2027-01-03"),
  "2027-01-13",
  "2027-01-14",
];

// Day before each of these turns yellow ("MM-DD")
const NATIONAL_HOLIDAYS = ["01-26", "08-15", "10-02"];

// Day before each Amavasya turns yellow. Add 2028 dates before December 2027.
const AMAVASYA_DATES = [
  "2027-01-07", "2027-02-06", "2027-03-08", "2027-04-06",
  "2027-05-06", "2027-06-04", "2027-07-04", "2027-08-02",
  "2027-08-31", "2027-09-30", "2027-10-29", "2027-11-28",
  "2027-12-27",
];

const isFull = (k) => FULL_DATES.includes(k);
const isFilling = (k) =>
  !isFull(k) &&
  (FILLING_DATES.includes(k) ||
    parseKey(k).getDay() === 6 || // every Saturday
    NATIONAL_HOLIDAYS.includes(addDays(k, 1).slice(5)) ||
    AMAVASYA_DATES.includes(addDays(k, 1)));

/* True if any night from check-in up to (not including) check-out is full */
export const hasFullNight = (from, to) => FULL_DATES.some((d) => d >= from && d < to);

/* ---------- CALENDAR ---------- */
const useIsMobile = (query = "(max-width: 600px)") => {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return isMobile;
};

const Month = ({ year, month, today, maxDate, checkin, checkout, hover, onPick, onHover, onFull }) => {
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);

  const end =
    checkout || (checkin && hover > checkin && !hasFullNight(checkin, hover) ? hover : "");

  return (
    <div className="cal-month">
      <div className="cal-month-title">{MONTHS[month]} {year}</div>
      <div className="cal-grid" role="grid">
        {WEEKDAYS.map((w) => (
          <span key={w} className="cal-dow">{w}</span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const key = toKey(year, month, d);
          const past = key < today || key > maxDate;
          const isStart = key === checkin;
          const isEnd = key === checkout;
          const inRange = checkin && end && key > checkin && key < end;
          const full = isFull(key);
          const filling = isFilling(key);
          // A full date can still be the check-out day
          const canLeave =
            checkin && key > checkin && (!checkout || key === checkout) &&
            !hasFullNight(checkin, key);
          const cls = [
            "cal-day",
            past && "is-past",
            full && !past && "is-full",
            filling && !past && "is-filling",
            key === today && "is-today",
            isStart && "is-start",
            isEnd && "is-end",
            inRange && "is-range",
            isStart && end && "has-range",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <button
              type="button"
              key={key}
              className={cls}
              disabled={past}
              aria-disabled={full && !canLeave}
              onClick={() => (full && !canLeave ? onFull(key) : onPick(key))}
              onMouseEnter={() => onHover(key)}
              aria-label={`${prettyDate(key)}${full ? ", fully booked" : filling ? ", filling fast" : ""}`}
              aria-pressed={isStart || isEnd}
            >
              {d}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const RangeCalendar = ({ today, maxDate, checkin, checkout, onChange }) => {
  const t = parseKey(today);
  const isMobile = useIsMobile();
  const [view, setView] = useState({ y: t.getFullYear(), m: t.getMonth() });
  const [hover, setHover] = useState("");
  const [fullDate, setFullDate] = useState("");

  const shift = (delta) =>
    setView((v) => {
      const d = new Date(v.y, v.m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });

  const nextMonth = new Date(view.y, view.m + 1, 1);
  const atMin = view.y === t.getFullYear() && view.m === t.getMonth();
  const mx = parseKey(maxDate);
  const lastVisible = isMobile
    ? view.y * 12 + view.m
    : nextMonth.getFullYear() * 12 + nextMonth.getMonth();
  const atMax = lastVisible >= mx.getFullYear() * 12 + mx.getMonth();

  const pick = (key) => {
    setFullDate("");
    if (!checkin || checkout || key <= checkin || hasFullNight(checkin, key)) {
      if (isFull(key)) setFullDate(key);
      else onChange(key, "");
    } else {
      onChange(checkin, key);
    }
  };

  const shared = {
    today, maxDate, checkin, checkout, hover,
    onPick: pick, onHover: setHover, onFull: setFullDate,
  };

  return (
    <div className="calendar" onMouseLeave={() => setHover("")}>
      <div className="cal-nav">
        <button type="button" onClick={() => shift(-1)} disabled={atMin} aria-label="Previous month">‹</button>
        <button type="button" onClick={() => shift(1)} disabled={atMax} aria-label="Next month">›</button>
      </div>
      {fullDate && (
        <p className="cal-full-msg" role="alert">
          Full: no rooms on {prettyDate(fullDate)}. Please choose another date.
        </p>
      )}
      <div className="cal-months">
        <Month year={view.y} month={view.m} {...shared} />
        {!isMobile && (
          <Month year={nextMonth.getFullYear()} month={nextMonth.getMonth()} {...shared} />
        )}
      </div>
      <div className="cal-legend">
        <span><i className="dot-full" /> Rooms full</span>
        <span><i className="dot-filling" /> Filling fast</span>
      </div>
    </div>
  );
};

export default RangeCalendar;