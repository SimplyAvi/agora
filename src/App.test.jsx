import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "./App.jsx";

describe("Agora MVP app", () => {
  it("renders the main demo surfaces and opens the Student join flow", () => {
    render(<App />);

    expect(screen.getByText("Agora")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Teacher console/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    fireEvent.click(screen.getByRole("tab", { name: /Student play/i }));

    expect(
      screen.getByRole("heading", { name: /Join the classroom session/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Join code/i)).toHaveValue("RIDE42");
  });
});
