import { describe, expect, it } from "vitest";

import { DISCLAIMER, DISCLAIMER_SHORT } from "./legal.ts";
import { cz } from "./typography.ts";

describe("disclaimer", () => {
  const text = DISCLAIMER.join(" ");

  it.each([
    "Není to právní poradenství",
    "není schválením aplikace",
    "nezaručuje",
    "zdarma jako obecnou informaci",
    "ověřte si ho",
    "nenese odpovědnost",
    "na vlastní odpovědnost",
    "Není to ani oficiální materiál",
  ])("explicitly says: %s", (phrase) => {
    expect(text.toLowerCase()).toContain(cz(phrase).toLowerCase());
  });

  it("short version for the PDF keeps the key points", () => {
    expect(DISCLAIMER_SHORT).toContain(cz("není právní poradenství"));
    expect(DISCLAIMER_SHORT).toContain(cz("bezplatná"));
    expect(DISCLAIMER_SHORT).toContain(cz("nenese odpovědnost"));
  });
});
