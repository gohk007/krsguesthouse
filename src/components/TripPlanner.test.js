import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import TripPlanner, { RouteGuidePage } from "./TripPlanner";

test("builds a directions link from the selected origin and destination", () => {
  render(
    <MemoryRouter>
      <TripPlanner />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText("Starting point"), {
    target: { value: "Bengaluru, Karnataka, India" },
  });
  fireEvent.click(screen.getByRole("button", { name: /show directions/i }));

  const directionsLink = screen.getByRole("link", { name: /open google maps/i });
  expect(directionsLink.href).toContain("maps/dir/");
  expect(decodeURIComponent(directionsLink.href)).toContain(
    "origin=Bengaluru, Karnataka, India"
  );
  expect(decodeURIComponent(directionsLink.href)).toContain(
    "destination=KRS Guest House, Siganduru, Karnataka, India"
  );
});

test("renders the requested route guide with current-directions guidance", () => {
  render(
    <MemoryRouter initialEntries={["/kollur-mookambika-to-siganduru"]}>
      <RouteGuidePage />
    </MemoryRouter>
  );

  expect(
    screen.getByRole("heading", {
      name: /travel from kollur mookambika temple to siganduru/i,
    })
  ).toBeInTheDocument();
  const directionsLink = screen.getByRole("link", {
    name: /open directions in google maps/i,
  });
  expect(directionsLink.href).toContain("maps/dir/");
});

test("uses the supplied Jain temple coordinates for directions", () => {
  render(
    <MemoryRouter>
      <TripPlanner />
    </MemoryRouter>
  );

  fireEvent.change(screen.getByLabelText("Starting point"), {
    target: { value: "14.2131376, 74.7657482" },
  });
  fireEvent.click(screen.getByRole("button", { name: /show directions/i }));

  const directionsLink = screen.getByRole("link", { name: /open google maps/i });
  expect(decodeURIComponent(directionsLink.href)).toContain(
    "origin=14.2131376, 74.7657482"
  );
  expect(
    screen.getAllByRole("option", { name: "Murudeshwara" })
  ).toHaveLength(2);
});
