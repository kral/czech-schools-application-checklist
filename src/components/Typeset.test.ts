import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Typeset } from "./Typeset.tsx";

const N = " ";

describe("Typeset", () => {
  it("typesets plain text, nested elements and keeps other nodes", () => {
    const html = renderToStaticMarkup(
      createElement(
        Typeset,
        undefined,
        "Odpovědi zůstávají v prohlížeči. ",
        createElement(
          "p",
          { className: "small" },
          "Uložte si je do PDF a ",
          createElement("a", { href: "https://example.com/a b" }, "předejte je k posouzení"),
          createElement("br"),
          7,
        ),
      ),
    );
    expect(html).toBe(
      `Odpovědi zůstávají v${N}prohlížeči. <p class="small">Uložte si je do PDF a ` +
        `<a href="https://example.com/a b">předejte je k${N}posouzení</a><br/>7</p>`,
    );
  });
});
