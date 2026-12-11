import { readFileSync } from "node:fs"
import { resolve } from "node:path"

import { describe, expect, it } from "vitest"

describe("Vercel config", () => {
  it("rewrites public routes to the app shell", () => {
    const config = JSON.parse(readFileSync(resolve("vercel.json"), "utf8")) as {
      rewrites?: Array<{ source: string; destination: string }>
    }

    expect(config.rewrites).toContainEqual({
      source: "/(.*)",
      destination: "/index.html",
    })
  })
})
