import type { Page } from "@playwright/test";

/** Odpoví na všechny zobrazené otázky první (nebo poslední) možností, dokud nějaká nezbývá. */
export async function answerAll(
  page: Page,
  pick: "first" | "last" = "first",
  depth = 0,
): Promise<void> {
  if (depth > 50) {
    throw new Error("Otázky se nepodařilo zodpovědět.");
  }
  const open = page.locator("fieldset.question:not(:has(input:checked))");
  if ((await open.count()) === 0) {
    return;
  }
  const radios = open.first().locator("input[type=radio]");
  await (pick === "first" ? radios.first() : radios.last()).check({ force: true });
  await answerAll(page, pick, depth + 1);
}

export interface Traffic {
  readonly requests: string[];
  readonly problems: string[];
}

/** Zaznamená všechny síťové požadavky a chyby nebo varování v konzoli. */
export function recordTraffic(page: Page): Traffic {
  const traffic: Traffic = { requests: [], problems: [] };
  page.on("request", (request) => {
    traffic.requests.push(`${request.method()} ${request.url()}`);
  });
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") {
      traffic.problems.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    traffic.problems.push(String(error));
  });
  return traffic;
}
