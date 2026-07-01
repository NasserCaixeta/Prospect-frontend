import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import type { User } from "../lib/types";
import { AppShell } from "./AppShell";

vi.mock("../features/auth/AuthContext", () => ({
  useAuth: () => ({
    user: {
      id: 1,
      email: "admin@example.com",
      name: "Admin",
      role: "admin",
      is_active: true
    } satisfies User,
    logout: vi.fn()
  })
}));

describe("AppShell", () => {
  it("shows admin navigation for admin users", () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<div>Dashboard content</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Usuarios")).toBeInTheDocument();
    expect(screen.getByText("Dashboard content")).toBeInTheDocument();
  });
});
