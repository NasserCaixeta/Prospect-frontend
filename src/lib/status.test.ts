import { describe, expect, it } from "vitest";
import { digitalPresenceLabel, leadStatusLabel, potentialLevelLabel } from "./status";

describe("status labels", () => {
  it("formats backend enum values for display", () => {
    expect(leadStatusLabel("a_contatar")).toBe("A contatar");
    expect(digitalPresenceLabel("site_ruim")).toBe("Site ruim");
    expect(potentialLevelLabel("alto")).toBe("Alto");
  });
});
