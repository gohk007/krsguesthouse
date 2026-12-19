const fs = require('fs');
const path = require('path');

const appRoot = path.resolve(__dirname, '..');
const buildDir = path.join(appRoot, 'build');
const appHtml = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
const defaultImage =
  'https://res.cloudinary.com/dm0l1t1vk/image/upload/q_auto,w_1200/v1752135436/image1_a8nu2z.jpg';
const defaultImageAlt = 'KRS Guest House accommodation in Siganduru, Karnataka';

const routes = [
  {
    path: '/',
    title: 'Rooms Near Siganduru Temple, Sagar | KRS Guest House',
    description: 'Stay in Siganduru, Sagar (Sagara) taluk, near Siganduru Chowdeshwari Temple. Family rooms, hot water and free parking. Call +91 94487 34152.',
  },
  {
    path: '/attraction',
    title: 'Places to Visit Near Siganduru, Sagar | KRS Guest House',
    description: 'Explore temples, the Sharavathi River, Jog Falls and local places from Siganduru in Sagar taluk, Shivamogga. KRS Guest House is near Siganduru Temple.',
    language: 'kn-IN',
    image: 'https://krsguesthouse.com/balepadmavathi.png',
    imageAlt: 'Sri Bale Padmavathi Temple idol at Vadanbailu, Karnataka',
    imageType: 'image/png',
    staticContent: `
      <main>
        <h1>ಸಾಗರದ ಸಿಗಂದೂರು ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಪ್ರವಾಸಿ ತಾಣಗಳು</h1>
        <p>ಕೆಆರ್‌ಎಸ್ ಗೆಸ್ಟ್ ಹೌಸ್ (KRS Guest House) ಶಿವಮೊಗ್ಗ ಜಿಲ್ಲೆಯ ಸಾಗರ ತಾಲ್ಲೂಕಿನ ಸಿಗಂದೂರು (Siganduru) ಗ್ರಾಮದಲ್ಲಿದೆ. ಸಿಗಂದೂರು ಚೌಡೇಶ್ವರಿ ದೇವಸ್ಥಾನದಿಂದ ಸುಮಾರು 350 ಮೀಟರ್ ದೂರದಲ್ಲಿದೆ.</p>
        <h2>ಪ್ರವಾಸಿ ತಾಣಗಳು</h2>
        <ul>
          <li>ಶ್ರೀ ಸಿಗಂದೂರು ಚೌಡೇಶ್ವರಿ ದೇವಸ್ಥಾನ — ಅತಿಥಿಗೃಹದಿಂದ ಸುಮಾರು 350 ಮೀಟರ್</li>
          <li>ಶರಾವತಿ ನದಿ ಮತ್ತು ಸಿಗಂದೂರು ಸೇತುವೆ</li>
          <li>ಜೋಗ ಜಲಪಾತ</li>
          <li>ಶ್ರೀ ಬಳೆ ಪದ್ಮಾವತಿ ದೇವಸ್ಥಾನ, ವಡನಬೈಲು — ಅತಿಥಿಗೃಹದಿಂದ ಸುಮಾರು 79 ಕಿ.ಮೀ.</li>
          <li>ಕೊಡಚಾದ್ರಿ, ಕೊಲ್ಲೂರು ಮೂಕಾಂಬಿಕಾ ದೇವಸ್ಥಾನ, ಕೆಳದಿ ಮತ್ತು ಇಕ್ಕೇರಿ</li>
        </ul>
        <p>ಪ್ರಯಾಣದ ದೂರ ಮತ್ತು ಸಮಯವು ಮಾರ್ಗ ಹಾಗೂ ರಸ್ತೆ ಪರಿಸ್ಥಿತಿಯಂತೆ ಬದಲಾಗಬಹುದು. ಹೊರಡುವ ಮೊದಲು ಲೈವ್ ದಿಕ್ಕುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.</p>
        <p><a href="/rooms">ಸಿಗಂದೂರಿನ ಕೊಠಡಿಗಳನ್ನು ನೋಡಿ</a> ಅಥವಾ <a href="/enquiry">ಲಭ್ಯತೆ ವಿಚಾರಿಸಿ</a>.</p>
      </main>`,
  },
  {
    path: '/rooms',
    title: 'Family Rooms in Siganduru, Sagar | KRS Guest House',
    description: 'Choose 2-, 4- or 6-guest rooms in Siganduru, Sagar taluk, near Siganduru Chowdeshwari Temple. Ask us for current seasonal rates.',
    staticContent: `
      <main>
        <h1>Family rooms in Siganduru, Sagar</h1>
        <p>KRS Guest House is in Siganduru village, Sagar taluk, Shivamogga district, Karnataka, about 350 metres from Siganduru Chowdeshwari Temple.</p>
        <h2>Room options</h2>
        <ul>
          <li>2-occupancy room</li>
          <li>4-occupancy family room</li>
          <li>6-occupancy room</li>
        </ul>
        <p>Rooms have attached bathrooms and hot water. Free parking is available. Rates vary by room, dates and season; <a href="/enquiry">ask for availability and the current tariff</a>.</p>
        <p><a href="tel:+919448734152">Call +91 94487 34152</a> for booking assistance.</p>
      </main>`,
  },
  {
    path: '/contact',
    title: 'Contact KRS Guest House in Siganduru, Sagar',
    description: 'Contact KRS Guest House in Siganduru, Sagar taluk, near Siganduru Chowdeshwari Temple. Call +91 94487 34152 for room availability.',
    staticContent: `
      <main>
        <h1>Contact KRS Guest House, Siganduru</h1>
        <p>For room availability and current rates, contact KRS Guest House in Siganduru village, Sagar taluk, Shivamogga district, Karnataka.</p>
        <p>Phone: <a href="tel:+919448734152">+91 94487 34152</a></p>
        <p>Email: <a href="mailto:krsguesthouse26@gmail.com">krsguesthouse26@gmail.com</a></p>
        <p>The guest house is about 350 metres from Siganduru Chowdeshwari Temple. <a href="/rooms">See room options, photos and location</a>.</p>
      </main>`,
  },
  {
    path: '/policies',
    title: 'Guest Policies | KRS Guest House, Siganduru, Sagar',
    description: 'Read check-in, check-out, payment, cancellation, and guest rules for KRS Guest House in Siganduru, Sagar taluk.',
    staticContent: `
      <main>
        <h1>Guest policies at KRS Guest House, Siganduru</h1>
        <p>KRS Guest House is in Siganduru village, Sagar taluk, Shivamogga district. Check-in is after 4:00 PM and check-out is before 10:00 AM.</p>
        <ul>
          <li>Carry valid government-issued identification for check-in.</li>
          <li>UPI and cash are accepted; cards are not accepted.</li>
          <li>A refundable key deposit of ₹500 per room is collected at check-in.</li>
          <li>Cancellation is allowed up to 48 hours before check-in, subject to nominal charges.</li>
          <li>Pets, cooking in rooms, smoking, and alcohol are not permitted on the premises.</li>
        </ul>
        <p>For questions about your stay, <a href="/contact">contact KRS Guest House</a>.</p>
      </main>`,
  },
  {
    path: '/enquiry',
    title: 'Room Enquiry | KRS Guest House, Siganduru, Sagar',
    description: 'Enquire about room availability and current rates at KRS Guest House in Siganduru, Sagar taluk, near Siganduru Temple.',
    staticContent: `
      <main>
        <h1>Room enquiry for KRS Guest House, Siganduru</h1>
        <p>Ask about room availability and current rates for your travel dates. KRS Guest House is in Siganduru village, Sagar taluk, Shivamogga district, about 350 metres from Siganduru Chowdeshwari Temple.</p>
        <p>Rooms accommodate 2, 4, or 6 guests. Rates depend on room type, dates and season.</p>
        <p>Call <a href="tel:+919448734152">+91 94487 34152</a> if you need help with your enquiry.</p>
      </main>`,
  },
  {
    path: '/trip-planner',
    title: 'Siganduru Trip Planner | KRS Guest House',
    description: 'Plan a route to Siganduru from Bengaluru, Shivamogga, Sagar and nearby places. Open live Google Maps directions and enquire about rooms.',
    staticContent: `
      <main>
        <h1>Plan your route to Siganduru</h1>
        <p>Choose an origin and destination in the trip planner to open live driving directions. Routes and travel times can change; confirm local road conditions before travelling.</p>
        <h2>Route guides</h2>
        <ul>
          <li><a href="/how-to-reach-siganduru">How to reach Siganduru from Bengaluru, Shivamogga or Sagar</a></li>
          <li><a href="/stay-near-jog-falls">Plan a Jog Falls and Siganduru trip</a></li>
          <li><a href="/kollur-mookambika-to-siganduru">Kollur Mookambika Temple to Siganduru</a></li>
          <li><a href="/kodachadri-trek-stay">Kodachadri trip planning</a></li>
          <li><a href="/murudeshwara-to-siganduru">Murudeshwara to Siganduru</a></li>
          <li><a href="/vadanbailu-padmavathi-jain-temple-to-siganduru">Shri Vadanbailu Padmavathi Jain Temple to Siganduru</a></li>
        </ul>
        <p>KRS Guest House is about 350 metres from Siganduru Chowdeshwari Temple. <a href="/enquiry">Ask about room availability</a>.</p>
      </main>`,
  },
  {
    path: '/how-to-reach-siganduru',
    title: 'How to Reach Siganduru from Sagar | KRS Guest House',
    description: 'Plan a route to Siganduru from Bengaluru, Shivamogga or Sagar. Open live directions and check current road conditions before travelling.',
    staticContent: `
      <main>
        <h1>How to reach Siganduru</h1>
        <p>Plan a route to Siganduru from Bengaluru, Shivamogga or Sagar. Use live directions for your exact starting point because route choice and travel time can change.</p>
        <h2>Arriving in Siganduru</h2>
        <p>KRS Guest House is in Siganduru, Sagar taluk, Shivamogga district, about 350 metres from Siganduru Chowdeshwari Temple. Open a current map for the final approach to the property.</p>
        <p><a href="/trip-planner">Choose an origin in the Siganduru trip planner</a> or <a href="/enquiry">contact the guest house</a>.</p>
      </main>`,
  },
  {
    path: '/stay-near-jog-falls',
    title: 'Jog Falls and Siganduru Trip Guide | KRS Guest House',
    description: 'KRS Guest House is in Siganduru, not at Jog Falls. Check live directions between the falls and Siganduru before planning your stay.',
    staticContent: `
      <main>
        <h1>Planning Jog Falls and Siganduru in one trip?</h1>
        <p>KRS Guest House is located in Siganduru, not at Jog Falls. Check the live route from your chosen point at Jog Falls to the guest house before planning an overnight stop.</p>
        <p>Route options and travel times can vary with road conditions. KRS Guest House has rooms for up to 2, 4 or 6 guests. <a href="/enquiry">Ask about availability and current rates</a>.</p>
        <p><a href="/trip-planner?origin=Jog%20Falls%2C%20Karnataka%2C%20India">Open the trip planner</a>.</p>
      </main>`,
  },
  {
    path: '/kollur-mookambika-to-siganduru',
    title: 'Kollur Mookambika to Siganduru | Route Guide',
    description: 'Plan a journey from Kollur Mookambika Temple to KRS Guest House in Siganduru with live directions and arrival information.',
    staticContent: `
      <main>
        <h1>Travel from Kollur Mookambika Temple to Siganduru</h1>
        <p>Set Kollur Mookambika Temple as your starting point and KRS Guest House, Siganduru as your destination in live directions. Confirm the route and travel conditions on the day of your visit.</p>
        <p>KRS Guest House is about 350 metres from Siganduru Chowdeshwari Temple. Room rates depend on room, season and availability. <a href="/enquiry">Enquire for your dates</a>.</p>
        <p><a href="/trip-planner?origin=Kollur%20Mookambika%20Temple%2C%20Kollur%2C%20Karnataka%2C%20India">Plan this route</a>.</p>
      </main>`,
  },
  {
    path: '/kodachadri-trek-stay',
    title: 'Kodachadri Trip Planning | Stay in Siganduru',
    description: 'Check live directions from your Kodachadri starting point to KRS Guest House in Siganduru and confirm local trek access.',
    staticContent: `
      <main>
        <h1>Planning a Kodachadri trip with a stay in Siganduru</h1>
        <p>KRS Guest House is in Siganduru. Check the live route from the exact Kodachadri trailhead or location you plan to use, and confirm local access and road conditions before departure.</p>
        <p>Rooms accommodate up to 2, 4 or 6 guests. <a href="/enquiry">Contact KRS Guest House about availability and rates</a>.</p>
        <p><a href="/trip-planner?origin=Kodachadri%2C%20Karnataka%2C%20India">Open the trip planner</a>.</p>
      </main>`,
  },
  {
    path: '/murudeshwara-to-siganduru',
    title: 'Murudeshwara to Siganduru | Route Guide',
    description: 'Check current directions from Murudeshwara to KRS Guest House in Siganduru using the supplied map pin.',
    staticContent: `
      <main>
        <h1>Travel from Murudeshwara to Siganduru</h1>
        <p>Open live directions from the supplied Murudeshwar location pin to KRS Guest House in Siganduru. Check current road conditions and the route on your travel day.</p>
        <p>KRS Guest House is about 350 metres from Siganduru Chowdeshwari Temple. Ask the property about room availability and current rates.</p>
        <p><a href="/trip-planner?origin=14.0946142%2C%2074.4882493">Open the trip planner with the Murudeshwar pin</a>.</p>
      </main>`,
  },
  {
    path: '/vadanbailu-padmavathi-jain-temple-to-siganduru',
    title: 'Vadanbailu Jain Temple to Siganduru | Route Guide',
    description: 'Plan a route from Shri Vadanbailu Padmavathi Jain Temple to KRS Guest House in Siganduru using its exact map pin.',
    staticContent: `
      <main>
        <h1>Shri Vadanbailu Padmavathi Jain Temple to Siganduru</h1>
        <p>Directions use the supplied temple pin at 14.2131376, 74.7657482. Check the current route and road conditions before travelling to KRS Guest House in Siganduru.</p>
        <p>KRS Guest House is about 350 metres from Siganduru Chowdeshwari Temple. Ask the property about room availability and current rates.</p>
        <p><a href="/trip-planner?origin=14.2131376%2C%2074.7657482">Open the trip planner with the temple pin</a>.</p>
      </main>`,
  },
];

function createPrerenderedPage(route) {
  let pageHtml = appHtml
    .replace(
      /<html lang="[^"]*">/i,
      `<html lang="${route.language || 'en-IN'}">`
    )
    .replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${route.description || 'KRS Guest House in Siganduru, Karnataka offers clean rooms, hot water and free parking near Siganduru Chowdeshwari Temple.'}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${route.title}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${route.description || 'KRS Guest House in Siganduru, Karnataka offers clean rooms, hot water and free parking near Siganduru Chowdeshwari Temple.'}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${route.title}" />`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${route.description || 'KRS Guest House in Siganduru, Karnataka offers clean rooms, hot water and free parking near Siganduru Chowdeshwari Temple.'}" />`
    )
    .replace(
      /<meta property="og:image" content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${route.image || defaultImage}" />`
    )
    .replace(
      /<meta property="og:image:alt" content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${route.imageAlt || defaultImageAlt}" />`
    )
    .replace(
      /<meta property="og:image:type" content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:type" content="${route.imageType || 'image/jpeg'}" />`
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${route.image || defaultImage}" />`
    )
    .replace(
      /<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image:alt" content="${route.imageAlt || defaultImageAlt}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="https://krsguesthouse.com${route.path}" />`
    )
    .replace(
      /<meta name="twitter:url" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:url" content="https://krsguesthouse.com${route.path}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="https://krsguesthouse.com${route.path}" />`
    );

  const schemaMatch = pageHtml.match(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/i
  );
  if (!schemaMatch) {
    throw new Error(`Missing structured data in source HTML for ${route.path}`);
  }

  const schema = JSON.parse(schemaMatch[2]);
  const webPage = schema["@graph"].find((item) => item["@type"] === "WebPage");
  if (!webPage) {
    throw new Error(`Missing WebPage structured data for ${route.path}`);
  }

  const pageUrl = `https://krsguesthouse.com${route.path}`;
  webPage["@id"] = `${pageUrl}#webpage`;
  webPage.url = pageUrl;
  webPage.name = route.title;
  webPage.inLanguage = route.language || "en-IN";
  webPage.primaryImageOfPage = {
    "@type": "ImageObject",
    url: route.image || defaultImage,
    caption: route.imageAlt || defaultImageAlt,
  };
  pageHtml = pageHtml.replace(
    schemaMatch[0],
    `${schemaMatch[1]}${JSON.stringify(schema, null, 2)}${schemaMatch[3]}`
  );

  if (route.staticContent) {
    pageHtml = pageHtml.replace(
      /<div id="root">[\s\S]*?<\/div>/i,
      `<div id="root">${route.staticContent}</div>`
    );
  }

  return pageHtml;
}

for (const route of routes) {
  const targetDir = path.join(buildDir, route.path.replace(/^\//, ''));
  const targetFile = path.join(targetDir, 'index.html');

  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(targetFile, createPrerenderedPage(route), 'utf8');
}

const rootIndexPath = path.join(buildDir, 'index.html');
const rootHtml = createPrerenderedPage({
  path: '/',
  title: routes[0].title,
  description: routes[0].description,
});
fs.writeFileSync(rootIndexPath, rootHtml, 'utf8');

console.log('Prerendered route pages:', routes.map((route) => route.path).join(', '));
