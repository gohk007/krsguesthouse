import React, { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import "./TripPlanner.css";

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const SITE_URL = "https://krsguesthouse.com";
const PHONE_DISPLAY = "+91 94487 34152";
const PHONE_TEL = "+919448734152";
const WHATSAPP_URL = `https://wa.me/919448734152?text=${encodeURIComponent(
  "Hello, I would like to check room availability at KRS Guest House, Siganduru."
)}`;

const GEO_LABEL = "My current location";

const MODES = [
  { id: "driving", label: "Drive" },
  { id: "transit", label: "Public transport" },
];

/* One list drives the start chips, the destination menu, the guides and
   the URL parameters. `value` is what Google Maps receives. */
const PLACES = [
  {
    id: "krs",
    label: "KRS Guest House, Siganduru",
    value: "KRS Guest House, Siganduru, Karnataka, India",
  },
  {
    id: "chowdeshwari",
    label: "Siganduru Chowdeshwari Temple",
    value: "Siganduru Chowdeshwari Temple, Siganduru, Karnataka, India",
  },
  { id: "bengaluru", label: "Bengaluru", value: "Bengaluru, Karnataka, India" },
  {
    id: "shivamogga",
    label: "Shivamogga",
    value: "Shivamogga, Karnataka, India",
  },
  { id: "sagar", label: "Sagar", value: "Sagar, Karnataka, India" },
  { id: "murudeshwara", label: "Murudeshwara", value: "14.0946142,74.4882493" },
  {
    id: "jog-falls",
    label: "Jog Falls",
    value: "Jog Falls, Karnataka, India",
  },
  {
    id: "kollur",
    label: "Kollur Mookambika Temple",
    value: "Kollur Mookambika Temple, Kollur, Karnataka, India",
  },
  {
    id: "vadanbailu",
    label: "Shri Vadanbailu Padmavathi Jain Temple",
    value: "14.2131376,74.7657482",
  },
  {
    id: "kodachadri",
    label: "Kodachadri",
    value: "Kodachadri, Karnataka, India",
  },
];

const KRS = PLACES[0];

const placeById = (id) => PLACES.find((place) => place.id === id);
const placeByLabel = (text) => {
  const needle = text.trim().toLowerCase();
  return PLACES.find((place) => place.label.toLowerCase() === needle);
};

const isCoordinates = (value) => /^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/.test(value);

/* ------------------------------------------------------------------ */
/* Route guides (one source for the cards and the guide pages)         */
/* ------------------------------------------------------------------ */

const GUIDES = {
  "/how-to-reach-siganduru": {
    cardTitle: "How to reach Siganduru",
    summary:
      "Get directions from Bengaluru, Shivamogga or Sagar, or enter your own starting point.",
    eyebrow: "Travel guide",
    title: "How to reach Siganduru",
    description:
      "Plan a route to Siganduru from Bengaluru, Shivamogga or Sagar. Open live directions for your exact starting point, because route choice and travel time change.",
    quickOrigins: ["bengaluru", "shivamogga", "sagar"],
    directionsLabel: "Choose where you are starting",
    sections: [
      {
        heading: "Start from your exact location",
        text: "Pick Bengaluru, Shivamogga or Sagar, or enter your own starting point in the trip planner. The suggested roads and arrival time depend on where you leave from and on current conditions.",
      },
      {
        heading: "Arriving in Siganduru",
        text: "KRS Guest House is in Siganduru, Sagar taluk, Shivamogga district, about 350 metres from Siganduru Chowdeshwari Temple. Open the map for the final approach to the property.",
      },
      {
        heading: "Before you leave",
        text: "Check live navigation and local road updates on the day of travel. If you want to confirm your stay first, call or message KRS Guest House before setting out.",
      },
    ],
  },
  "/stay-near-jog-falls": {
    cardTitle: "Jog Falls and Siganduru",
    summary:
      "KRS Guest House is in Siganduru, not at Jog Falls. Check the route before planning both in one trip.",
    eyebrow: "Jog Falls and Siganduru",
    title: "Planning Jog Falls and Siganduru in one trip?",
    description:
      "KRS Guest House is in Siganduru, not at Jog Falls. Check current directions between the falls and the guest house before planning an overnight stop.",
    originId: "jog-falls",
    directionsLabel: "Directions from Jog Falls to KRS Guest House",
    sections: [
      {
        heading: "Check the journey before booking",
        text: "Jog Falls and Siganduru are separate destinations. Open live directions from Jog Falls to KRS Guest House to decide whether the route fits your itinerary.",
      },
      {
        heading: "Plan for changing conditions",
        text: "Route options and travel times vary with road conditions and the time of day. Check current navigation and local updates rather than relying on a fixed estimate.",
      },
      {
        heading: "Stay in Siganduru",
        text: "KRS Guest House has rooms for up to 2, 4 or 6 guests, with attached bathrooms, hot water and free parking. Contact us to confirm availability and current rates.",
      },
    ],
  },
  "/kollur-mookambika-to-siganduru": {
    cardTitle: "Kollur Mookambika to Siganduru",
    summary:
      "Directions from Kollur Mookambika Temple to KRS Guest House in Siganduru.",
    eyebrow: "Kollur to Siganduru",
    title: "Travel from Kollur Mookambika Temple to Siganduru",
    description:
      "Plan a journey from Kollur Mookambika Temple to KRS Guest House in Siganduru with live directions and practical arrival information.",
    originId: "kollur",
    directionsLabel: "Directions from Kollur to KRS Guest House",
    sections: [
      {
        heading: "Open a current route",
        text: "The button opens Google Maps with Kollur Mookambika Temple as the start and KRS Guest House as the destination. Confirm the route and conditions on the day you travel.",
      },
      {
        heading: "Arriving in Siganduru",
        text: "KRS Guest House is in Siganduru, Sagar taluk, Shivamogga district, about 350 metres from Siganduru Chowdeshwari Temple. Use the destination pin for the final approach.",
      },
      {
        heading: "Check room availability",
        text: "Rooms take up to 2, 4 or 6 guests. Rates depend on the room, season and availability, so ask for your dates before you travel.",
      },
    ],
  },
  "/kodachadri-trek-stay": {
    cardTitle: "Kodachadri trip planning",
    summary:
      "Check the route between Kodachadri and Siganduru, and confirm local access before you go.",
    eyebrow: "Kodachadri trip planning",
    title: "Planning a Kodachadri trip with a stay in Siganduru",
    description:
      "KRS Guest House is in Siganduru. Check live directions from your Kodachadri starting point and confirm trek access and local conditions before choosing your stay.",
    originId: "kodachadri",
    directionsLabel: "Directions from Kodachadri to KRS Guest House",
    sections: [
      {
        heading: "Check the distance for your itinerary",
        text: "Kodachadri routes and trek starting points differ. Enter the exact trailhead you plan to use in the trip planner, then compare the live route to KRS Guest House.",
      },
      {
        heading: "Confirm local access",
        text: "Trek access and road conditions change. Confirm current access with local authorities or your trek operator before departure, and do not rely on a fixed travel-time estimate.",
      },
      {
        heading: "Room enquiries",
        text: "KRS Guest House has rooms for 2, 4 or 6 guests, with attached bathrooms, hot water and free parking. Ask about availability and rates for your dates.",
      },
    ],
  },
  "/murudeshwara-to-siganduru": {
    cardTitle: "Murudeshwara to Siganduru",
    summary: "Directions from Murudeshwara to KRS Guest House in Siganduru.",
    eyebrow: "Murudeshwara to Siganduru",
    title: "Travel from Murudeshwara to Siganduru",
    description:
      "Check current directions from Murudeshwara to KRS Guest House in Siganduru. Route choices and travel times change with road conditions.",
    originId: "murudeshwara",
    showPin: true,
    directionsLabel: "Directions from Murudeshwara to KRS Guest House",
    sections: [
      {
        heading: "Use live directions",
        text: "Open the current route from Murudeshwara to KRS Guest House. Confirm the route and conditions on the day of your journey rather than relying on a fixed estimate.",
      },
      {
        heading: "Arriving in Siganduru",
        text: "KRS Guest House is in Siganduru, Sagar taluk, Shivamogga district, about 350 metres from Siganduru Chowdeshwari Temple.",
      },
      {
        heading: "Ask about rooms",
        text: "Rooms take up to 2, 4 or 6 guests. Contact us to confirm availability and current rates for your dates.",
      },
    ],
  },
  "/vadanbailu-padmavathi-jain-temple-to-siganduru": {
    cardTitle: "Vadanbailu Jain Temple to Siganduru",
    summary:
      "Directions from Shri Vadanbailu Padmavathi Jain Temple to KRS Guest House.",
    eyebrow: "Vadanbailu to Siganduru",
    title: "Shri Vadanbailu Padmavathi Jain Temple to Siganduru",
    description:
      "Plan a route from Shri Vadanbailu Padmavathi Jain Temple to KRS Guest House in Siganduru using the exact temple location.",
    originId: "vadanbailu",
    showPin: true,
    directionsLabel:
      "Directions from Shri Vadanbailu Padmavathi Jain Temple to KRS Guest House",
    sections: [
      {
        heading: "Directions from the temple",
        text: "The route starts from the temple’s Google Maps location (14.2131376, 74.7657482). Check the current route and road conditions before you travel.",
      },
      {
        heading: "Arriving in Siganduru",
        text: "KRS Guest House is in Siganduru, Sagar taluk, Shivamogga district, about 350 metres from Siganduru Chowdeshwari Temple.",
      },
      {
        heading: "Check room availability",
        text: "Rooms take up to 2, 4 or 6 guests. Rates depend on the room, season and availability, so ask for your dates.",
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function directionsUrl(origin, destination, mode = "driving") {
  const query = new URLSearchParams({
    api: "1",
    origin,
    destination,
    travelmode: mode,
  });
  return `https://www.google.com/maps/dir/?${query.toString()}`;
}

function pinUrl(value) {
  return `https://www.google.com/maps/search/?${new URLSearchParams({
    api: "1",
    query: value,
  }).toString()}`;
}

/* Sets the page title and meta description while the page is mounted. */
function useDocumentMeta(title, description) {
  useEffect(() => {
    if (!title) return undefined;
    const previousTitle = document.title;
    document.title = title;

    let tag = document.querySelector('meta[name="description"]');
    const created = !tag;
    const previousDescription = tag ? tag.getAttribute("content") : null;
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "description");
      document.head.appendChild(tag);
    }
    if (description) tag.setAttribute("content", description);

    return () => {
      document.title = previousTitle;
      if (created) tag.remove();
      else if (previousDescription !== null)
        tag.setAttribute("content", previousDescription);
    };
  }, [title, description]);
}

function ContactActions() {
  return (
    <div className="planner-local-actions">
      <a className="planner-primary" href={`tel:${PHONE_TEL}`}>
        Call {PHONE_DISPLAY}
      </a>
      <a
        className="planner-whatsapp"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp
      </a>
      <Link to="/enquiry" className="planner-secondary">
        Send an enquiry
      </Link>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Trip planner                                                        */
/* ------------------------------------------------------------------ */

function TripPlanner() {
  const [searchParams, setSearchParams] = useSearchParams();

  useDocumentMeta(
    "Siganduru Trip Planner: Directions to KRS Guest House",
    "Get driving or public transport directions to KRS Guest House in Siganduru from Bengaluru, Shivamogga, Sagar, Murudeshwara, Jog Falls, Kollur and Kodachadri."
  );

  const [fromText, setFromText] = useState(() => {
    const byId = placeById(searchParams.get("from") || "");
    if (byId) return byId.label;
    // Older links used the raw Maps value in ?origin=
    const legacy = searchParams.get("origin") || "";
    const byValue = PLACES.find((place) => place.value === legacy);
    return byValue ? byValue.label : "";
  });

  const [toId, setToId] = useState(() => {
    const byId = placeById(searchParams.get("to") || "");
    if (byId) return byId.id;
    const legacy = searchParams.get("destination") || "";
    const byValue = PLACES.find((place) => place.value === legacy);
    return byValue ? byValue.id : KRS.id;
  });

  const [mode, setMode] = useState(() => {
    const requested = searchParams.get("mode");
    return MODES.some((item) => item.id === requested) ? requested : "driving";
  });

  const [geoValue, setGeoValue] = useState("");
  const [geoMessage, setGeoMessage] = useState("");

  const fromPlace = placeByLabel(fromText);
  const toPlace = placeById(toId) || KRS;
  const fromId = fromPlace ? fromPlace.id : "";

  const fromValue =
    fromText === GEO_LABEL && geoValue
      ? geoValue
      : fromPlace
      ? fromPlace.value
      : fromText.trim();

  const sameStop = Boolean(fromPlace) && fromPlace.id === toPlace.id;
  const canOpen = Boolean(fromValue) && !sameStop;
  const mapsHref = canOpen
    ? directionsUrl(fromValue, toPlace.value, mode)
    : undefined;

  // Keep the address bar in sync so a planned route can be shared.
  // Free text and GPS coordinates are never written to the URL.
  useEffect(() => {
    const next = new URLSearchParams();
    if (fromId) next.set("from", fromId);
    if (toId !== KRS.id) next.set("to", toId);
    if (mode !== "driving") next.set("mode", mode);
    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true });
    }
  }, [fromId, toId, mode, searchParams, setSearchParams]);

  const handleFromChange = (event) => {
    setFromText(event.target.value);
    setGeoValue("");
    setGeoMessage("");
  };

  const handleUseLocation = () => {
    if (!("geolocation" in navigator)) {
      setGeoMessage(
        "This browser can’t share your location. Type your starting point instead."
      );
      return;
    }
    setGeoMessage("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setGeoValue(
          `${coords.latitude.toFixed(6)},${coords.longitude.toFixed(6)}`
        );
        setFromText(GEO_LABEL);
        setGeoMessage("");
      },
      () =>
        setGeoMessage(
          "We couldn’t get your location. Allow location access, or type your starting point."
        ),
      { timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (mapsHref) window.open(mapsHref, "_blank", "noopener,noreferrer");
  };

  const statusMessage = sameStop
    ? "Your starting point and destination are the same. Change one of them."
    : geoMessage;

  return (
    <main className="trip-planner-page">
      <header className="travel-hero">
        <h1>Plan your route to Siganduru</h1>
        <p className="travel-lead">
          Choose where you are starting from and where you are going. We open
          live directions in Google Maps, so the route and travel time are
          always current.
        </p>
      </header>

      <section className="planner-panel" aria-labelledby="planner-title">
        <h2 id="planner-title" className="planner-title">
          Where are you travelling?
        </h2>

        <form className="planner-form" onSubmit={handleSubmit}>
          <div className="planner-field">
            <label htmlFor="planner-from">Starting point</label>
            <input
              id="planner-from"
              type="text"
              list="planner-places"
              value={fromText}
              onChange={handleFromChange}
              placeholder="Type a place or pick one below"
              autoComplete="off"
              maxLength={120}
            />
            <datalist id="planner-places">
              {PLACES.map((place) => (
                <option key={place.id} value={place.label} />
              ))}
            </datalist>
          </div>

          <div className="planner-field">
            <label htmlFor="planner-to">Destination</label>
            <select
              id="planner-to"
              value={toId}
              onChange={(event) => setToId(event.target.value)}
            >
              {PLACES.map((place) => (
                <option key={place.id} value={place.id}>
                  {place.label}
                </option>
              ))}
            </select>
          </div>

          {canOpen ? (
            <a
              className="planner-submit"
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open directions in Google Maps
            </a>
          ) : (
            <button type="submit" className="planner-submit" disabled>
              Open directions in Google Maps
            </button>
          )}
        </form>

        <div className="planner-options">
          <div
            className="planner-chips"
            role="group"
            aria-label="Popular starting points"
          >
            {PLACES.filter((place) => place.id !== toPlace.id).map((place) => (
              <button
                key={place.id}
                type="button"
                className="planner-chip"
                aria-pressed={fromId === place.id}
                onClick={() => {
                  setFromText(place.label);
                  setGeoValue("");
                  setGeoMessage("");
                }}
              >
                {place.label}
              </button>
            ))}
            <button
              type="button"
              className="planner-chip planner-chip-location"
              aria-pressed={fromText === GEO_LABEL && Boolean(geoValue)}
              onClick={handleUseLocation}
            >
              Use my location
            </button>
          </div>

          <div className="planner-modes" role="group" aria-label="Travel by">
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="planner-mode"
                aria-pressed={mode === item.id}
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <p className="planner-status" role="status" aria-live="polite">
          {statusMessage}
        </p>

        <p className="planner-note">
          Map routes and travel times change. Check the destination pin and
          local road conditions on the day you travel.
        </p>
      </section>

      <section className="route-guides" aria-labelledby="route-guides-title">
        <div className="travel-section-heading">
          <h2 id="route-guides-title">Guides for your Siganduru visit</h2>
          <p>
            Each guide opens live directions, so you never rely on an outdated
            travel-time estimate.
          </p>
        </div>

        <div className="route-guide-grid">
          {Object.entries(GUIDES).map(([path, guide]) => (
            <article className="route-guide-card" key={path}>
              <h3>
                <Link to={path}>{guide.cardTitle}</Link>
              </h3>
              <p>{guide.summary}</p>
              <Link className="route-guide-link" to={path}>
                Read the guide
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        className="planner-local-facts"
        aria-labelledby="local-facts-title"
      >
        <div>
          <h2 id="local-facts-title">A place to stay in Siganduru</h2>
          <p>
            KRS Guest House is about 350 metres from Siganduru Chowdeshwari
            Temple. Rooms take up to 2, 4 or 6 guests, with attached bathrooms,
            hot water and free parking.
          </p>
        </div>
        <div className="planner-local-actions">
          <Link to="/rooms" className="planner-secondary">
            View room types
          </Link>
          <a className="planner-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
          <Link to="/enquiry" className="planner-primary">
            Ask about availability
          </Link>
        </div>
      </section>
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Route guide page                                                    */
/* ------------------------------------------------------------------ */

export function RouteGuidePage() {
  const { pathname } = useLocation();
  const routePath = pathname.replace(/\/+$/, "") || "/";
  const guide = GUIDES[routePath];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [routePath]);

  useDocumentMeta(
    guide
      ? `${guide.title} | KRS Guest House`
      : "Guide not found | KRS Guest House",
    guide ? guide.description : ""
  );

  if (!guide) {
    return (
      <main className="trip-planner-page">
        <header className="travel-hero">
          <h1>We couldn’t find that guide</h1>
          <p className="travel-lead">
            The page may have moved. The trip planner has directions from every
            starting point we cover.
          </p>
          <Link to="/trip-planner" className="planner-primary">
            Open the trip planner
          </Link>
        </header>
      </main>
    );
  }

  const origin = guide.originId ? placeById(guide.originId) : null;
  const keys = Object.keys(GUIDES);
  const index = keys.indexOf(routePath);
  const related = [1, 2, 3].map((step) => keys[(index + step) % keys.length]);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Trip planner",
        item: `${SITE_URL}/trip-planner`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: `${SITE_URL}${routePath}`,
      },
    ],
  };

  return (
    <main className="trip-planner-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="travel-hero travel-hero-compact">
        <p className="travel-eyebrow">{guide.eyebrow}</p>
        <h1>{guide.title}</h1>
        <p className="travel-lead">{guide.description}</p>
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
          <h2>{guide.directionsLabel}</h2>
          <p>
            Directions open in Google Maps with the current route. Travel times
            change with road and local conditions.
          </p>

          {origin && (
            <>
              <a
                className="planner-primary"
                href={directionsUrl(origin.value, KRS.value)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open directions in Google Maps
              </a>
              {guide.showPin && isCoordinates(origin.value) && (
                <a
                  className="guide-map-pin-link"
                  href={pinUrl(origin.value)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View {origin.label} on the map
                </a>
              )}
            </>
          )}

          {guide.quickOrigins && (
            <ul className="guide-quick-links">
              {guide.quickOrigins.map((id) => {
                const place = placeById(id);
                return (
                  <li key={id}>
                    <a
                      href={directionsUrl(place.value, KRS.value)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      From {place.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}

          <Link
            className="guide-planner-link"
            to={origin ? `/trip-planner?from=${origin.id}` : "/trip-planner"}
          >
            {origin ? "Change the starting point" : "Use your own starting point"}
          </Link>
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
          <h2>Want to confirm a room first?</h2>
          <p>
            Tell us your dates and the number of guests. We reply with
            availability and current rates.
          </p>
        </div>
        <ContactActions />
      </section>

      <section className="route-guides guide-related" aria-labelledby="related-title">
        <div className="travel-section-heading">
          <h2 id="related-title">More routes to Siganduru</h2>
        </div>
        <div className="route-guide-grid">
          {related.map((path) => (
            <article className="route-guide-card" key={path}>
              <h3>
                <Link to={path}>{GUIDES[path].cardTitle}</Link>
              </h3>
              <p>{GUIDES[path].summary}</p>
              <Link className="route-guide-link" to={path}>
                Read the guide
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default TripPlanner;