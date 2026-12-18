const fs = require('fs');
const path = require('path');

const appRoot = path.resolve(__dirname, '..');
const buildDir = path.join(appRoot, 'build');
const appHtml = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');

const routes = [
  { path: '/', title: 'KRS Guest House | Rooms Near Sigandur Temple, Karnataka' },
  { path: '/attraction', title: 'Places to Visit Near Sigandur, Karnataka | KRS Guest House' },
  { path: '/rooms', title: 'KRS Guest House Location | Rooms Near Sigandur Temple' },
  { path: '/contact', title: 'Contact KRS Guest House | Book Rooms in Sigandur' },
  { path: '/policies', title: 'Rooms and Amenities | KRS Guest House, Sigandur Karnataka' },
  { path: '/enquiry', title: 'Room Enquiry | KRS Guest House Near Sigandur Temple' },
  {
    path: '/trip-planner',
    title: 'Sigandur Trip Planner | KRS Guest House',
    description: 'Plan a route to Sigandur from Bengaluru, Shivamogga, Sagar and nearby places. Open live Google Maps directions and enquire about rooms.',
    staticContent: `
      <main>
        <h1>Plan your route to Sigandur</h1>
        <p>Choose an origin and destination in the trip planner to open live driving directions. Routes and travel times can change; confirm local road conditions before travelling.</p>
        <h2>Route guides</h2>
        <ul>
          <li><a href="/how-to-reach-sigandur">How to reach Sigandur from Bengaluru, Shivamogga or Sagar</a></li>
          <li><a href="/stay-near-jog-falls">Plan a Jog Falls and Sigandur trip</a></li>
          <li><a href="/kollur-mookambika-to-sigandur">Kollur Mookambika Temple to Sigandur</a></li>
          <li><a href="/kodachadri-trek-stay">Kodachadri trip planning</a></li>
          <li><a href="/murudeshwara-to-sigandur">Murudeshwara to Sigandur</a></li>
          <li><a href="/vadanbailu-padmavathi-jain-temple-to-sigandur">Shri Vadanbailu Padmavathi Jain Temple to Sigandur</a></li>
        </ul>
        <p>KRS Guest House is about 350 metres from Sigandur Chowdeshwari Temple. <a href="/enquiry">Ask about room availability</a>.</p>
      </main>`,
  },
  {
    path: '/how-to-reach-sigandur',
    title: 'How to Reach Sigandur | Routes & Directions',
    description: 'Plan a route to Sigandur from Bengaluru, Shivamogga or Sagar. Open live directions and check current road conditions before travelling.',
    staticContent: `
      <main>
        <h1>How to reach Sigandur</h1>
        <p>Plan a route to Sigandur from Bengaluru, Shivamogga or Sagar. Use live directions for your exact starting point because route choice and travel time can change.</p>
        <h2>Arriving in Sigandur</h2>
        <p>KRS Guest House is in Sigandur, Sagar taluk, Shivamogga district, about 350 metres from Sigandur Chowdeshwari Temple. Open a current map for the final approach to the property.</p>
        <p><a href="/trip-planner">Choose an origin in the Sigandur trip planner</a> or <a href="/enquiry">contact the guest house</a>.</p>
      </main>`,
  },
  {
    path: '/stay-near-jog-falls',
    title: 'Jog Falls and Sigandur Trip Guide | KRS Guest House',
    description: 'KRS Guest House is in Sigandur, not at Jog Falls. Check live directions between the falls and Sigandur before planning your stay.',
    staticContent: `
      <main>
        <h1>Planning Jog Falls and Sigandur in one trip?</h1>
        <p>KRS Guest House is located in Sigandur, not at Jog Falls. Check the live route from your chosen point at Jog Falls to the guest house before planning an overnight stop.</p>
        <p>Route options and travel times can vary with road conditions. KRS Guest House has rooms for up to 2, 4 or 6 guests. <a href="/enquiry">Ask about availability and current rates</a>.</p>
        <p><a href="/trip-planner?origin=Jog%20Falls%2C%20Karnataka%2C%20India">Open the trip planner</a>.</p>
      </main>`,
  },
  {
    path: '/kollur-mookambika-to-sigandur',
    title: 'Kollur Mookambika to Sigandur | Route Guide',
    description: 'Plan a journey from Kollur Mookambika Temple to KRS Guest House in Sigandur with live directions and arrival information.',
    staticContent: `
      <main>
        <h1>Travel from Kollur Mookambika Temple to Sigandur</h1>
        <p>Set Kollur Mookambika Temple as your starting point and KRS Guest House, Sigandur as your destination in live directions. Confirm the route and travel conditions on the day of your visit.</p>
        <p>KRS Guest House is about 350 metres from Sigandur Chowdeshwari Temple. Room rates depend on room, season and availability. <a href="/enquiry">Enquire for your dates</a>.</p>
        <p><a href="/trip-planner?origin=Kollur%20Mookambika%20Temple%2C%20Kollur%2C%20Karnataka%2C%20India">Plan this route</a>.</p>
      </main>`,
  },
  {
    path: '/kodachadri-trek-stay',
    title: 'Kodachadri Trip Planning | Stay in Sigandur',
    description: 'Check live directions from your Kodachadri starting point to KRS Guest House in Sigandur and confirm local trek access.',
    staticContent: `
      <main>
        <h1>Planning a Kodachadri trip with a stay in Sigandur</h1>
        <p>KRS Guest House is in Sigandur. Check the live route from the exact Kodachadri trailhead or location you plan to use, and confirm local access and road conditions before departure.</p>
        <p>Rooms accommodate up to 2, 4 or 6 guests. <a href="/enquiry">Contact KRS Guest House about availability and rates</a>.</p>
        <p><a href="/trip-planner?origin=Kodachadri%2C%20Karnataka%2C%20India">Open the trip planner</a>.</p>
      </main>`,
  },
  {
    path: '/murudeshwara-to-sigandur',
    title: 'Murudeshwara to Sigandur | Route Guide',
    description: 'Check current directions from Murudeshwara to KRS Guest House in Sigandur using the supplied map pin.',
    staticContent: `
      <main>
        <h1>Travel from Murudeshwara to Sigandur</h1>
        <p>Open live directions from the supplied Murudeshwar location pin to KRS Guest House in Sigandur. Check current road conditions and the route on your travel day.</p>
        <p>KRS Guest House is about 350 metres from Sigandur Chowdeshwari Temple. Ask the property about room availability and current rates.</p>
        <p><a href="/trip-planner?origin=14.0946142%2C%2074.4882493">Open the trip planner with the Murudeshwar pin</a>.</p>
      </main>`,
  },
  {
    path: '/vadanbailu-padmavathi-jain-temple-to-sigandur',
    title: 'Vadanbailu Jain Temple to Sigandur | Route Guide',
    description: 'Plan a route from Shri Vadanbailu Padmavathi Jain Temple to KRS Guest House in Sigandur using its exact map pin.',
    staticContent: `
      <main>
        <h1>Shri Vadanbailu Padmavathi Jain Temple to Sigandur</h1>
        <p>Directions use the supplied temple pin at 14.2131376, 74.7657482. Check the current route and road conditions before travelling to KRS Guest House in Sigandur.</p>
        <p>KRS Guest House is about 350 metres from Sigandur Chowdeshwari Temple. Ask the property about room availability and current rates.</p>
        <p><a href="/trip-planner?origin=14.2131376%2C%2074.7657482">Open the trip planner with the temple pin</a>.</p>
      </main>`,
  },
];

function createPrerenderedPage(route) {
  let pageHtml = appHtml
    .replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${route.description || 'KRS Guest House in Sigandur, Karnataka offers clean rooms, hot water and free parking near Sigandur Chowdeshwari Temple.'}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${route.title}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${route.description || 'KRS Guest House in Sigandur, Karnataka offers clean rooms, hot water and free parking near Sigandur Chowdeshwari Temple.'}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${route.title}" />`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${route.description || 'KRS Guest House in Sigandur, Karnataka offers clean rooms, hot water and free parking near Sigandur Chowdeshwari Temple.'}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="https://krsguesthouse.com${route.path}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="https://krsguesthouse.com${route.path}" />`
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
const rootHtml = createPrerenderedPage({ path: '/', title: routes[0].title });
fs.writeFileSync(rootIndexPath, rootHtml, 'utf8');

console.log('Prerendered route pages:', routes.map((route) => route.path).join(', '));
