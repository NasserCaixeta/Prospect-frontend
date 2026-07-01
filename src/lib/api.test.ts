import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, api, setAccessToken } from "./api";

afterEach(() => {
  vi.restoreAllMocks();
  setAccessToken(null);
});

describe("api client", () => {
  it("injects bearer token", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      })
    );
    vi.stubGlobal("fetch", fetchMock);
    setAccessToken("abc");

    await api.get<{ ok: boolean }>("/auth/me");

    expect(fetchMock).toHaveBeenCalledWith(
      "/auth/me",
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: "Bearer abc" })
      })
    );
  });

  it("normalizes FastAPI detail errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ detail: "Invalid token" }), {
          status: 401,
          headers: { "Content-Type": "application/json" }
        })
      )
    );

    await expect(api.get("/auth/me")).rejects.toMatchObject({
      status: 401,
      message: "Invalid token"
    });
  });

  it("throws ApiError instances", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("Nope", { status: 500 })));

    await expect(api.get("/x")).rejects.toBeInstanceOf(ApiError);
  });
});
