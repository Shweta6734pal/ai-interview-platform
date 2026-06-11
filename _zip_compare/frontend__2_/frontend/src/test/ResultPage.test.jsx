import { describe, expect, test } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import ResultPage from "../pages/ResultPage";
import { AuthProvider } from "../context/AuthContext";

describe("ResultPage", () => {
  test("shows empty state when no result data is provided", () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={["/result"]}>
          <Routes>
            <Route path="/result" element={<ResultPage />} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );

    expect(screen.getByText("No result data")).toBeInTheDocument();
  });
});