import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <main className="not-found-page">
    <div>
      <p>404 · Page not found</p>
      <h1>This page isn’t here</h1>
      <p>
        Find rooms, directions, and guest information for KRS Guest House in
        Siganduru, Sagar.
      </p>
      <nav className="not-found-page__links" aria-label="Helpful pages">
        <Link to="/">Go to homepage</Link>
        <Link to="/rooms">View rooms</Link>
      </nav>
    </div>
  </main>
);

export default NotFound;
