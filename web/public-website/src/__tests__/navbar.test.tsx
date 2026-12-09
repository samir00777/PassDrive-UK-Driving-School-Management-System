import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { Navbar } from "@/components/layout/Navbar";

describe("Navbar", () => {
  it("renders brand logo, navigation links, and Get Started CTA", () => {
    render(
      <MemoryRouter initialEntries={["/lessons"]}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText("PassDrive")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    const lessonsLink = screen.getByRole("link", { name: "Lessons & Prices" });
    expect(lessonsLink).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Get Started" })).toHaveAttribute("href", "/book");
    expect(screen.getByRole("button", { name: /open navigation menu/i })).toBeInTheDocument();
  });
});
