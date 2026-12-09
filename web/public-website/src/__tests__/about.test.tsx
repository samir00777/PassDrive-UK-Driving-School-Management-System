import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { BRAND_NAME } from "@/data/content";
import About from "@/pages/About";

describe("About Us page (/about)", () => {
  it("renders the 4 main section headings, breadcrumb, CTA, and external ADI link", () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/about"]}>
          <About />
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(
      screen.getByRole("heading", { level: 1, name: `About ${BRAND_NAME}` })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Our History in Ruislip" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Our Mission: Patient Tuition" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Our Commitment to the DVSA Code of Conduct",
      })
    ).toBeInTheDocument();

    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /book a lesson/i })).toHaveAttribute("href", "/book");

    const govLink = screen.getByRole("link", { name: /gov\.uk/i });
    expect(govLink).toHaveAttribute("target", "_blank");
    expect(govLink).toHaveAttribute("rel", "noopener noreferrer");
  });
});
