import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { BookingForm } from "@/components/forms/BookingForm";

describe("BookingForm validation", () => {
  it("displays inline validation errors when submitted empty or with invalid UK fields", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <BookingForm />
      </MemoryRouter>
    );

    await user.type(screen.getByLabelText(/uk mobile number/i), "12345");
    await user.type(screen.getByLabelText(/uk postcode/i), "INVALID");
    await user.click(screen.getByRole("button", { name: /submit booking enquiry/i }));

    expect(await screen.findByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a valid uk mobile number/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a valid uk postcode/i)).toBeInTheDocument();
    expect(screen.getByText(/you must agree to the privacy policy/i)).toBeInTheDocument();
  });
});
