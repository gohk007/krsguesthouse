const SITE = "https://krsguesthouse.com";
const DEFAULT_IMAGE =
  "https://res.cloudinary.com/dm0l1t1vk/image/upload/q_auto,w_1200/v1752135436/image1_a8nu2z.jpg";
const DEFAULT_IMAGE_ALT = "KRS Guest House accommodation in Siganduru, Karnataka";
const DEFAULT_IMAGE_TYPE = "image/jpeg";

// Keep titles under ~60 characters and descriptions under ~155.
// "keywords" is removed on purpose: Google ignores it.
export const pageMetadata = {
  "/": {
    title: "Rooms Near Siganduru Temple, Sagar | KRS Guest House",
    description:
      "Stay in Siganduru, Sagar (Sagara) taluk, near Siganduru Chowdeshwari Temple. Family rooms, hot water and free parking. Call +91 94487 34152.",
  },
  "/rooms": {
    title: "Family Rooms in Siganduru, Sagar | KRS Guest House",
    description:
      "Choose 2-, 4- or 6-guest rooms in Siganduru, Sagar taluk, near Siganduru Chowdeshwari Temple. Ask us for current seasonal rates.",
  },
  "/how-to-reach-siganduru": {
    title: "How to Reach Siganduru from Sagar | KRS Guest House",
    description:
      "Plan a route to Siganduru from Bengaluru, Shivamogga or Sagar. Open live directions and check current road conditions before travelling.",
  },
  "/trip-planner": {
    title: "Siganduru Trip Planner | KRS Guest House",
    description:
      "Plan a route to Siganduru from Bengaluru, Shivamogga, Sagar and nearby places. Open live Google Maps directions and enquire about rooms.",
  },
  "/stay-near-jog-falls": {
    title: "Jog Falls and Siganduru Trip Guide | KRS Guest House",
    description:
      "KRS Guest House is in Siganduru, not at Jog Falls. Check live directions between the falls and Siganduru before planning your stay.",
  },
  "/kollur-mookambika-to-siganduru": {
    title: "Kollur Mookambika to Siganduru | Route Guide",
    description:
      "Plan a journey from Kollur Mookambika Temple to KRS Guest House in Siganduru with live directions and arrival information.",
  },
  "/kodachadri-trek-stay": {
    title: "Kodachadri Trip Planning | Stay in Siganduru",
    description:
      "Check live directions from your Kodachadri starting point to KRS Guest House in Siganduru and confirm local trek access.",
  },
  "/murudeshwara-to-siganduru": {
    title: "Murudeshwara to Siganduru | Route Guide",
    description:
      "Check current directions from Murudeshwara to KRS Guest House in Siganduru using the supplied map pin.",
  },
  "/vadanbailu-padmavathi-jain-temple-to-siganduru": {
    title: "Vadanbailu Jain Temple to Siganduru | Route Guide",
    description:
      "Plan a route from Shri Vadanbailu Padmavathi Jain Temple to KRS Guest House in Siganduru using its exact map pin.",
  },
  "/attraction": {
    title: "Places to Visit Near Siganduru, Sagar | KRS Guest House",
    description:
      "Explore temples, the Sharavathi River, Jog Falls and local places from Siganduru in Sagar taluk, Shivamogga. KRS Guest House is near Siganduru Temple.",
    language: "kn-IN",
    image: `${SITE}/balepadmavathi.png`,
    imageAlt: "Sri Bale Padmavathi Temple idol at Vadanbailu, Karnataka",
    imageType: "image/png",
  },
  "/contact": {
    title: "Contact KRS Guest House in Siganduru, Sagar",
    description:
      "Call +91 94487 34152 or message KRS Guest House to check room availability near Siganduru Chowdeshwari Temple, Karnataka.",
  },
  "/enquiry": {
    title: "Room Enquiry | KRS Guest House, Siganduru, Sagar",
    description:
      "Send a room enquiry to KRS Guest House for your visit to Siganduru Chowdeshwari Temple. We reply with availability and current rates.",
  },
  "/policies": {
    title: "Guest Policies | KRS Guest House, Siganduru, Sagar",
    description:
      "Check-in and check-out times, ID requirements, cancellation and house rules at KRS Guest House, Siganduru, Karnataka.",
  },
};

export function getRouteMetadata(pathname) {
  const clean =
    !pathname || pathname === "/"
      ? "/"
      : pathname.replace(/\/+$/, "").toLowerCase();

  const knownPage = pageMetadata[clean];
  const page = knownPage || {
    title: "Page Not Found | KRS Guest House",
    description: "This page could not be found. Visit KRS Guest House for rooms and directions in Siganduru, Sagar.",
    robots: "noindex, follow",
  };

  return {
    ...page,
    image: page.image || DEFAULT_IMAGE,
    imageAlt: page.imageAlt || DEFAULT_IMAGE_ALT,
    imageType: page.imageType || DEFAULT_IMAGE_TYPE,
    canonical: knownPage ? `${SITE}${clean === "/" ? "/" : clean}` : undefined,
  };
}