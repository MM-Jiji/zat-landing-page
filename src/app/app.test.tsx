// @vitest-environment jsdom

import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { MemoryRouter, useLocation } from "react-router"
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest"

import { ThemeProvider } from "@/components/theme-provider"
import App from "./App"

function mockMatchMedia(matchesDark: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: matchesDark,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }))
}

function LocationProbe() {
  const location = useLocation()
  return <div data-testid="location">{location.pathname}</div>
}

let container: HTMLDivElement
let root: Root

async function renderAt(entry: string) {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[entry]}>
        <ThemeProvider disableTransitionOnChange={false}>
          <App />
        </ThemeProvider>
        <LocationProbe />
      </MemoryRouter>
    )
  })
}

function currentPath() {
  return container.querySelector('[data-testid="location"]')?.textContent
}

function header() {
  return container.querySelector("header")!
}

function click(element: Element | null | undefined) {
  expect(element).not.toBeNull()
  act(() => {
    element!.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true })
    )
  })
}

function findBackLink() {
  return Array.from(header().querySelectorAll("a")).find((link) =>
    link.textContent?.includes("Back")
  )
}

beforeAll(() => {
  ;(
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true
})

beforeEach(() => {
  container = document.createElement("div")
  document.body.appendChild(container)
  root = createRoot(container)
  localStorage.clear()
  document.documentElement.classList.remove("light", "dark")
  mockMatchMedia(false)
})

afterEach(async () => {
  await act(async () => {
    root.unmount()
  })
  container.remove()
})

describe("routed app", () => {
  it("renders the homepage with full chrome and footer at /", async () => {
    await renderAt("/")

    expect(container.textContent).toContain(
      "Your Trusted Sourcing & Export Partner"
    )
    expect(header().textContent).toContain("ZAT.SOURCING")
    expect(header().querySelector("nav")).not.toBeNull()
    expect(container.querySelector("footer")).not.toBeNull()
    expect(currentPath()).toBe("/")
  })

  it("renders the catalog landing with back chrome and footer at /catalog", async () => {
    await renderAt("/catalog")

    expect(container.textContent).toContain("Choose a vertical to start")
    expect(header().textContent).toContain("Back")
    expect(header().querySelector("nav")).toBeNull()
    expect(container.querySelector("footer")).not.toBeNull()
    expect(currentPath()).toBe("/catalog")
  })

  it("renders a catalog vertical page at /catalog/:vertical", async () => {
    await renderAt("/catalog/cosmetics")

    expect(container.textContent).toContain("Skincare")
    expect(header().textContent).toContain("Back")
    expect(currentPath()).toBe("/catalog/cosmetics")
  })

  it("renders a product page without footer at the full product path", async () => {
    await renderAt(
      "/catalog/vehicles/suv-crossovers/premium-suv/toyota-land-cruiser-2021"
    )

    expect(container.textContent).toContain("Toyota Land Cruiser 2021")
    expect(header().textContent).toContain("Back")
    expect(container.querySelector("footer")).toBeNull()
    expect(currentPath()).toBe(
      "/catalog/vehicles/suv-crossovers/premium-suv/toyota-land-cruiser-2021"
    )
  })

  it("keeps the feature not-found state for unknown catalog slugs", async () => {
    await renderAt("/catalog/not-a-vertical")

    expect(container.textContent).toContain("Vertical not found")
    expect(currentPath()).toBe("/catalog/not-a-vertical")
  })

  it("redirects legacy locale-prefixed home URLs to /", async () => {
    await renderAt("/fr")

    expect(container.textContent).toContain(
      "Your Trusted Sourcing & Export Partner"
    )
    expect(currentPath()).toBe("/")
  })

  it("redirects deeper legacy locale-prefixed URLs to the canonical path", async () => {
    await renderAt("/en/catalog/cosmetics")

    expect(container.textContent).toContain("Skincare")
    expect(currentPath()).toBe("/catalog/cosmetics")
  })

  it("redirects unknown paths to /", async () => {
    await renderAt("/bogus")

    expect(container.textContent).toContain(
      "Your Trusted Sourcing & Export Partner"
    )
    expect(currentPath()).toBe("/")
  })

  it("returns to the previous in-app page via the Back button", async () => {
    await renderAt("/")

    const catalogLink = Array.from(container.querySelectorAll("a")).find(
      (link) => link.getAttribute("href") === "/catalog"
    )
    click(catalogLink)
    expect(currentPath()).toBe("/catalog")

    click(findBackLink())
    expect(currentPath()).toBe("/")
  })

  it("sends direct entries on catalog pages back to the homepage", async () => {
    await renderAt("/catalog")

    click(findBackLink())
    expect(currentPath()).toBe("/")
  })
})
