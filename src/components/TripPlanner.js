import React, { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import "./TripPlanner.css";

const GUEST_HOUSE = "KRS Guest House, Siganduru, Karnataka, India";
const MURUDESHWAR = "14.0946142, 74.4882493";
const MURUDESHWAR_MAP =
  "https://www.google.com/maps/place/Murdeshwar,+Karnataka/@14.0920304,74.4720909,14z/data=!3m1!4b1!4m6!3m5!1s0x3bbc46d192e0edad:0x87c516bd6653efe1!8m2!3d14.0946142!4d74.4882493!16s%2Fm%2F02q6116?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D";
const VADANBAILU_TEMPLE = "14.2131376, 74.7657482";
const VADANBAILU_TEMPLE_MAP =
  "https://www.google.com/maps/place/Shri+Vadanbailu+Padmavathi+Jain+Temple/@13.7550205,76.1482381,8z/data=!4m10!1m2!2m1!1sbale+padmavathi+temple+shimoga!3m6!1s0x3bbc13a680ef53f9:0x715ba4936a867efe!8m2!3d14.2131376!4d74.7657482!15sCh5iYWxlIHBhZG1hdmF0aGkgdGVtcGxlIHNoaW1vZ2FaICIeYmFsZSBwYWRtYXZhdGhpIHRlbXBsZSBzaGltb2dhkgEMaGluZHVfdGVtcGxlmgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDJ4d05HUkVXbGRPVjJ4RFlUSmFiRll4UW5SV1JXeHBVMFZ3ZVdWclJSQULgAQD6AQQIABBM!16s%2Fg%2F11p5pw95_3?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D";

const origins = [
  { label: "Bengaluru", value: "Bengaluru, Karnataka, India" },
  { label: "Shivamogga", value: "Shivamogga, Karnataka, India" },
  { label: "Sagar", value: "Sagar, Karnataka, India" },
  { label: "Murudeshwara", value: MURUDESHWAR },
  { label: "Jog Falls", value: "Jog Falls, Karnataka, India" },
  {
    label: "Kollur Mookambika Temple",
    value: "Kollur Mookambika Temple, Kollur, Karnataka, India",
  },
  {
    label: "Shri Vadanbailu Padmavathi Jain Temple",
    value: VADANBAILU_TEMPLE,
  },
  { label: "Kodachadri", value: "Kodachadri, Karnataka, India" },
];

const destinations = [
  { label: "KRS Guest House, Siganduru", value: GUEST_HOUSE },
  {
    label: "Siganduru Chowdeshwari Temple",
    value: "Siganduru Chowdeshwari Temple, Siganduru, Karnataka, India",
  },
  { label: "Murudeshwara", value: MURUDESHWAR },
  { label: "Jog Falls", value: "Jog Falls, Karnataka, India" },
  {
    label: "Kollur Mookambika Temple",
    value: "Kollur Mookambika Temple, Kollur, Karnataka, India",
  },
  {
    label: "Shri Vadanbailu Padmavathi Jain Temple",
    value: VADANBAILU_TEMPLE,
  },
  { label: "Kodachadri", value: "Kodachadri, Karnataka, India" },
];

const routeGuides = [
  {
    path: "/how-to-reach-siganduru",
    title: "How to reach Siganduru",
    summary:
      "Open directions to Siganduru from Bengaluru, Shivamogga or Sagar. Choose your exact starting point for a current route.",
  },
  {
    path: "/stay-near-jog-falls",
    title: "Jog Falls and Siganduru",
    summary:
      "KRS Guest House is in Siganduru. Compare the live route from Jog Falls before planning both stops in one trip.",
  },
  {
    path: "/kollur-mookambika-to-siganduru",
    title: "Kollur Mookambika to Siganduru",
    summary:
      "Check directions from Kollur Mookambika Temple to KRS Guest House in Siganduru.",
  },
  {
    path: "/kodachadri-trek-stay",
    title: "Kodachadri trip planning",
    summary:
      "Check the route between Kodachadri and Siganduru and confirm local access details for your plans.",
  },
  {
    path: "/murudeshwara-to-siganduru",
    title: "Murudeshwara to Siganduru",
    summary:
      "Open directions from the supplied Murudeshwar location pin to KRS Guest House.",
  },
  {
    path: "/vadanbailu-padmavathi-jain-temple-to-siganduru",
    title: "Vadanbailu Jain Temple to Siganduru",
    summary:
      "Use the supplied temple location pin to check directions to KRS Guest House.",
  },
];

const guideDetails = {
  "/how-to-reach-siganduru": {
    eyebrow: "TRAVEL GUIDE",
    title: "How to reach Siganduru",
    description:
      "Plan a route to Siganduru from Bengaluru, Shivamogga or Sagar. Use live directions for your exact starting point because route choice and travel time can change.",
    origin: "",
    directionsLabel: "Choose your starting point",
    sections: [
      {
        heading: "Start from your exact location",
        text: "Choose Bengaluru, Shivamogga or Sagar in the trip planner, or enter your exact starting point in Google Maps. The suggested roads and arrival time depend on your departure point and current conditions.",
      },
      {
        heading: "Arriving in Siganduru",
        text: "KRS Guest House is in Siganduru, Sagar taluk, Shivamogga district. The guest house is about 350 metres from Siganduru Chowdeshwari Temple. Open the map for the final approach to the property.",
      },
      {
        heading: "Before you leave",
        text: "Check live navigation and local road or access updates on the day of travel. If you need help confirming your stay, contact KRS Guest House before setting out.",
      },
    ],
  },
  "/stay-near-jog-falls": {
    eyebrow: "JOG FALLS & SIGANDURU",
    title: "Planning Jog Falls and Siganduru in one trip?",
    description:
      "KRS Guest House is located in Siganduru, not at Jog Falls. Check current directions between the falls and the guest house before planning an overnight stop.",
    origin: "Jog Falls, Karnataka, India",
    directionsLabel: "Directions from Jog Falls to KRS Guest House",
    sections: [
      {
        heading: "Check the journey before booking",
        text: "Jog Falls and Siganduru are separate destinations. Use live directions from your chosen point at Jog Falls to KRS Guest House in Siganduru to decide whether the route fits your itinerary.",
      },
      {
        heading: "Plan for changing conditions",
        text: "Route options and travel times can vary with road conditions and the time of travel. Check current navigation and local updates rather than relying on a fixed estimate.",
      },
      {
        heading: "Stay in Siganduru",
        text: "KRS Guest House offers rooms for up to 2, 4 or 6 guests, with attached bathrooms, hot water and free parking. Contact the property to confirm availability and current rates.",
      },
    ],
  },
  "/kollur-mookambika-to-siganduru": {
    eyebrow: "KOLLUR TO SIGANDURU",
    title: "Travel from Kollur Mookambika Temple to Siganduru",
    description:
      "Plan a journey from Kollur Mookambika Temple to KRS Guest House in Siganduru with live directions and practical arrival information.",
    origin: "Kollur Mookambika Temple, Kollur, Karnataka, India",
    directionsLabel: "Directions from Kollur to KRS Guest House",
    sections: [
      {
        heading: "Open a current route",
        text: "Set Kollur Mookambika Temple as your starting point and KRS Guest House, Siganduru as your destination in Google Maps. Confirm the route and travel conditions on the day of your visit.",
      },
      {
        heading: "Arrival in Siganduru",
        text: "KRS Guest House is in Siganduru, Sagar taluk, Shivamogga district, about 350 metres from Siganduru Chowdeshwari Temple. Use the destination pin for the final approach.",
      },
      {
        heading: "Check room availability",
        text: "Room types accommodate up to 2, 4 or 6 guests. Rates depend on room, season and availability, so enquire for your dates before travelling.",
      },
    ],
  },
  "/kodachadri-trek-stay": {
    eyebrow: "KODACHADRI TRIP PLANNING",
    title: "Planning a Kodachadri trip with a stay in Siganduru",
    description:
      "KRS Guest House is in Siganduru. Check live directions from your Kodachadri starting point and confirm trek access and local conditions before choosing your stay.",
    origin: "Kodachadri, Karnataka, India",
    directionsLabel: "Directions from Kodachadri to KRS Guest House",
    sections: [
      {
        heading: "Check the distance for your itinerary",
        text: "Kodachadri routes and trek starting points can differ. Enter the exact trailhead or location you plan to use in Google Maps, then compare the live route to KRS Guest House in Siganduru.",
      },
      {
        heading: "Confirm local access",
        text: "Trek access and road conditions can change. Confirm current access details with local authorities or your trek operator before departure; do not rely on a fixed online travel-time estimate.",
      },
      {
        heading: "Room enquiries",
        text: "KRS Guest House has room options for 2, 4 or 6 guests, with attached bathrooms, hot water and free parking. Contact the property to ask about availability and rates for your dates.",
      },
    ],
  },
  "/murudeshwara-to-siganduru": {
    eyebrow: "MURUDESHWARA TO SIGANDURU",
    title: "Travel from Murudeshwara to Siganduru",
    description:
      "Check current directions from Murudeshwara to KRS Guest House in Siganduru. Route choices and travel times can change with road conditions.",
    origin: MURUDESHWAR,
    mapPinUrl: MURUDESHWAR_MAP,
    mapPinLabel: "View the Murudeshwar map pin",
    directionsLabel: "Directions from Murudeshwara to KRS Guest House",
    sections: [
      {
        heading: "Use live directions",
        text: "Open the current route from Murudeshwara to KRS Guest House in Siganduru. Confirm the route and travel conditions on the day of your journey rather than relying on a fixed estimate.",
      },
      {
        heading: "Arriving in Siganduru",
        text: "KRS Guest House is in Siganduru, Sagar taluk, Shivamogga district, about 350 metres from Siganduru Chowdeshwari Temple.",
      },
      {
        heading: "Ask about rooms",
        text: "Room types accommodate up to 2, 4 or 6 guests. Contact the property to confirm availability and current rates for your dates.",
      },
    ],
  },
  "/vadanbailu-padmavathi-jain-temple-to-siganduru": {
    eyebrow: "VADANBAILU TO SIGANDURU",
    title: "Shri Vadanbailu Padmavathi Jain Temple to Siganduru",
    description:
      "Plan a route from Shri Vadanbailu Padmavathi Jain Temple to KRS Guest House in Siganduru using the exact temple pin provided.",
    origin: VADANBAILU_TEMPLE,
    mapPinUrl: VADANBAILU_TEMPLE_MAP,
    mapPinLabel: "View the exact temple pin",
    directionsLabel:
      "Directions from Shri Vadanbailu Padmavathi Jain Temple to KRS Guest House",
    sections: [
      {
        heading: "Directions from the temple pin",
        text: "The route uses the Google Maps pin for Shri Vadanbailu Padmavathi Jain Temple at 14.2131376, 74.7657482. Check the current route and road conditions before travelling.",
      },
      {
        heading: "Arriving in Siganduru",
        text: "KRS Guest House is in Siganduru, Sagar taluk, Shivamogga district, about 350 metres from Siganduru Chowdeshwari Temple.",
      },
      {
        heading: "Check room availability",
        text: "Rooms accommodate up to 2, 4 or 6 guests. Rates depend on room, season and availability, so enquire for your dates.",
      },
    ],
  },
};

function directionsUrl(origin, destination) {
  const query = new URLSearchParams({
    api: "1",
    origin,
    destination,
    travelmode: "driving",
  });
  return `https://www.google.com/maps/dir/?${query.toString()}`;
}

function TripPlanner() {
  const [searchParams] = useSearchParams();
  const requestedOrigin = searchParams.get("origin") || "";
  const requestedDestination = searchParams.get("destination") || GUEST_HOUSE;
  const [origin, setOrigin] = useState(
    origins.some((place) => place.value === requestedOrigin)
      ? requestedOrigin
      : ""
  );
  const [destination, setDestination] = useState(
    destinations.some((place) => place.value === requestedDestination)
      ? requestedDestination
      : GUEST_HOUSE
  );
  const [submitted, setSubmitted] = useState(false);

  const submitPlanner = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="trip-planner-page">
      <header className="travel-hero">
        <p className="travel-eyebrow">SIGANDUR TRAVEL PLANNER</p>
        <h1>Plan your route to Siganduru</h1>
        <p>
          Choose where you are starting and where you want to go. Open live
          driving directions, then check current road conditions before travel.
        </p>
      </header>

      <section className="planner-panel" aria-labelledby="planner-title">
        <div className="planner-heading">
          <span className="planner-step">01</span>
          <div>
            <p className="travel-eyebrow">BUILD YOUR ROUTE</p>
            <h2 id="planner-title">Where are you travelling?</h2>
          </div>
        </div>

        <form className="planner-form" onSubmit={submitPlanner}>
          <label>
            Starting point
            <select
              value={origin}
              onChange={(event) => {
                setOrigin(event.target.value);
                setSubmitted(false);
              }}
              required
            >
              <option value="">Choose a starting point</option>
              {origins.map((place) => (
                <option key={place.value} value={place.value}>
                  {place.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Destination
            <select
              value={destination}
              onChange={(event) => {
                setDestination(event.target.value);
                setSubmitted(false);
              }}
              required
            >
              {destinations.map((place) => (
                <option key={place.value} value={place.value}>
                  {place.label}
                </option>
              ))}
            </select>
          </label>

          <button type="submit" className="planner-submit">
            Show directions
            <span aria-hidden="true">→</span>
          </button>
        </form>

        {submitted && (
          <p className="planner-result" role="status">
            <span>
              Directions are ready. Google Maps will show the current route and
              travel estimate.
            </span>
            <a
              href={directionsUrl(origin, destination)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open Google Maps
            </a>
          </p>
        )}

        <p className="planner-note">
          Map routes and travel times can change. Confirm the destination pin
          and local road conditions on your travel day.
        </p>
      </section>

      <section className="route-guides" aria-labelledby="route-guides-title">
        <div className="travel-section-heading">
          <p className="travel-eyebrow">LOCAL ROUTE INFORMATION</p>
          <h2 id="route-guides-title">Plan your Siganduru visit</h2>
          <p>
            Choose a guide for your journey. Each one opens live directions
            instead of relying on fixed travel-time estimates.
          </p>
        </div>

        <div className="route-guide-grid">
          {routeGuides.map((guide) => (
            <article className="route-guide-card" key={guide.path}>
              <h3>
                <Link to={guide.path}>{guide.title}</Link>
              </h3>
              <p>{guide.summary}</p>
              <Link className="route-guide-link" to={guide.path}>
                Read route guide <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="planner-local-facts" aria-labelledby="local-facts-title">
        <div>
          <p className="travel-eyebrow">KRS GUEST HOUSE</p>
          <h2 id="local-facts-title">A place to stay in Siganduru</h2>
          <p>
            KRS Guest House is about 350 metres from Siganduru Chowdeshwari
            Temple. Rooms accommodate up to 2, 4 or 6 guests, with attached
            bathrooms, hot water and free parking.
          </p>
        </div>
        <div className="planner-local-actions">
          <Link to="/rooms" className="planner-secondary">
            View room types
          </Link>
          <Link to="/enquiry" className="planner-primary">
            Ask about availability
          </Link>
        </div>
      </section>
    </main>
  );
}

export function RouteGuidePage() {
  const { pathname } = useLocation();
  const routePath = pathname.replace(/\/+$/, "") || "/";
  const guide = guideDetails[routePath];

  if (!guide) return null;

  return (
    <main className="trip-planner-page">
      <header className="travel-hero travel-hero-compact">
        <p className="travel-eyebrow">{guide.eyebrow}</p>
        <h1>{guide.title}</h1>
        <p>{guide.description}</p>
      </header>

      <nav className="travel-breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/trip-planner">Trip planner</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{guide.title}</span>
      </nav>

      <section className="guide-content">
        <div className="guide-intro-card">
          <p className="travel-eyebrow">CURRENT ROUTE</p>
          <h2>{guide.directionsLabel}</h2>
          <p>
            Use live directions for your exact departure point. Routes and
            travel times may change with road and local conditions.
          </p>
          {guide.mapPinUrl && (
            <a
              className="guide-map-pin-link"
              href={guide.mapPinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {guide.mapPinLabel}
            </a>
          )}
          {guide.origin ? (
            <a
              className="planner-primary"
              href={directionsUrl(guide.origin, GUEST_HOUSE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open directions in Google Maps
            </a>
          ) : (
            <Link to="/trip-planner" className="planner-primary">
              Choose a starting point
            </Link>
          )}
        </div>

        <div className="guide-sections">
          {guide.sections.map((section) => (
            <article key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="guide-bottom-cta">
        <div>
          <p className="travel-eyebrow">PLAN WITH CURRENT INFORMATION</p>
          <h2>Need a different starting point?</h2>
          <p>
            Choose an origin and destination in the trip planner, or contact
            KRS Guest House to ask about a room.
          </p>
        </div>
        <div className="planner-local-actions">
          <Link
            to={`/trip-planner?origin=${encodeURIComponent(guide.origin)}`}
            className="planner-primary"
          >
            Open trip planner
          </Link>
          <Link to="/enquiry" className="planner-secondary">
            Enquire about rooms
          </Link>
        </div>
      </section>
    </main>
  );
}

export default TripPlanner;
