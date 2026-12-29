// @vitest-environment jsdom

import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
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
import { ThemeToggle } from "./theme-toggle"
import { SiteShell } from "./site-shell"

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

let container: HTMLDivElement
let root: Root

async function render(ui: React.ReactElement) {
  await act(async () => {
    root.render(ui)
  })
}

function click(element: Element) {
  act(() => {
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }))
  })
}

function clickCancelable(element: Element) {
  let defaultPrevented = false
  act(() => {
    defaultPrevented = !element.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true })
    )
  })
  return defaultPrevented
}

function mockHistory(length: number, referrer = "") {
  const backMock = vi.fn()
  Object.defineProperty(window.history, "back", {
    configurable: true,
    writable: true,
    value: backMock,
  })
  Object.defineProperty(window.history, "length", {
    configurable: true,
    value: length,
  })
  Object.defineProperty(document, "referrer", {
    configurable: true,
    value: referrer,
  })
  return backMock
}

function restoreHistory() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  delete (window.history as any).back
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  delete (window.history as any).length
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  delete (document as any).referrer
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
  restoreHistory()
  await act(async () => {
    root.unmount()
  })
  container.remove()
})

function renderShell() {
  return render(
    <ThemeProvider disableTransitionOnChange={false}>
      <SiteShell
        language="en"
        onLanguageChange={() => {}}
        homeHref="/"
        contactHref="/#contact"
      >
        <div>Public content</div>
      </SiteShell>
    </ThemeProvider>
  )
}

describe("ThemeToggle", () => {
  it("shows a moon with a 'switch to dark' label in light mode and flips to dark on click", async () => {
    await render(
      <ThemeProvider defaultTheme="light" disableTransitionOnChange={false}>
        <ThemeToggle language="en" />
      </ThemeProvider>
    )

    const button = container.querySelector("button")
    expect(button).not.toBeNull()
    expect(button!.getAttribute("aria-label")).toBe("Switch to dark theme")

    click(button!)

    expect(localStorage.getItem("theme")).toBe("dark")
    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(button!.getAttribute("aria-label")).toBe("Switch to light theme")
  })

  it("shows a sun with a 'switch to light' label in dark mode and flips to light on click", async () => {
    localStorage.setItem("theme", "dark")

    await render(
      <ThemeProvider disableTransitionOnChange={false}>
        <ThemeToggle language="en" />
      </ThemeProvider>
    )

    const button = container.querySelector("button")
    expect(button!.getAttribute("aria-label")).toBe("Switch to light theme")

    click(button!)

    expect(localStorage.getItem("theme")).toBe("light")
    expect(document.documentElement.classList.contains("light")).toBe(true)
    expect(document.documentElement.classList.contains("dark")).toBe(false)
  })

  it("resolves the system theme when no explicit theme is stored", async () => {
    mockMatchMedia(true)

    await render(
      <ThemeProvider disableTransitionOnChange={false}>
        <ThemeToggle language="en" />
      </ThemeProvider>
    )

    const button = container.querySelector("button")
    expect(document.documentElement.classList.contains("dark")).toBe(true)
    expect(button!.getAttribute("aria-label")).toBe("Switch to light theme")

    click(button!)

    expect(localStorage.getItem("theme")).toBe("light")
  })
})

describe("MobileNavigation sheet", () => {
  it("removes the helper sentence and keeps only the close button in the sheet header", async () => {
    await renderShell()

    const trigger = container.querySelector(
      'button[aria-label="Open navigation menu"]'
    )
    expect(trigger).not.toBeNull()
    click(trigger!)

    expect(document.body.textContent).not.toContain(
      "Jump to a section or switch language."
    )
    expect(
      document.body.querySelector('[aria-label="Close navigation menu"]')
    ).not.toBeNull()
  })

  it("places the language switcher and theme toggle after the Contact button with centered button text", async () => {
    await renderShell()

    const trigger = container.querySelector(
      'button[aria-label="Open navigation menu"]'
    )
    click(trigger!)

    const sheet = document.getElementById("primary-navigation-sheet")
    expect(sheet).not.toBeNull()

    const contact = Array.from(sheet!.querySelectorAll("a")).find(
      (link) => link.textContent === "Contact"
    )
    expect(contact).not.toBeNull()

    const languageSelect = sheet!.querySelector('select[aria-label="Language"]')
    const themeButton = sheet!.querySelector(
      'button[aria-label="Switch to dark theme"], button[aria-label="Switch to light theme"]'
    )
    expect(languageSelect).not.toBeNull()
    expect(themeButton).not.toBeNull()

    expect(
      contact!.compareDocumentPosition(languageSelect!) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()
    expect(
      languageSelect!.compareDocumentPosition(themeButton!) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy()

    const navLinks = Array.from(sheet!.querySelectorAll("nav a"))
    expect(navLinks.length).toBeGreaterThan(0)
    for (const link of navLinks) {
      expect(link.className).toContain("justify-center")
    }
  })
})

describe("SiteShell back chrome", () => {
  function renderBackShell(showFooter = false) {
    return render(
      <ThemeProvider disableTransitionOnChange={false}>
        <SiteShell
          language="en"
          onLanguageChange={() => {}}
          homeHref="/"
          contactHref="/#contact"
          chrome="back"
          showFooter={showFooter}
        >
          <div>Catalog content</div>
        </SiteShell>
      </ThemeProvider>
    )
  }

  function findBackLink() {
    return Array.from(container.querySelectorAll("a")).find((link) =>
      link.textContent?.includes("Back")
    )
  }

  it("renders only the Back button in the header and hides the footer when showFooter is false", async () => {
    await renderBackShell(false)

    const backLink = findBackLink()
    expect(backLink).not.toBeNull()
    expect(backLink!.getAttribute("href")).toBe("/")

    const header = container.querySelector("header")!
    expect(header.querySelector("img")).toBeNull()
    expect(header.querySelector("select")).toBeNull()
    expect(header.querySelector("button")).toBeNull()
    expect(header.querySelectorAll("nav").length).toBe(0)

    expect(container.querySelector("main#content")).not.toBeNull()
    expect(container.querySelector("footer")).toBeNull()
    expect(container.textContent).toContain("Skip to content")
  })

  it("keeps the footer for catalog routes when showFooter is true", async () => {
    await renderBackShell(true)

    expect(container.querySelector("footer")).not.toBeNull()
    expect(findBackLink()).not.toBeNull()
  })

  it("calls history.back() and prevents the fallback navigation after an in-site visit", async () => {
    const backMock = mockHistory(2, `${window.location.origin}/`)
    await renderBackShell()

    const backLink = findBackLink()!
    const defaultPrevented = clickCancelable(backLink)

    expect(defaultPrevented).toBe(true)
    expect(backMock).toHaveBeenCalledTimes(1)
  })

  it("lets the link navigate to the homepage when there is no usable history", async () => {
    const backMock = mockHistory(1)
    await renderBackShell()

    const backLink = findBackLink()!
    const defaultPrevented = clickCancelable(backLink)

    expect(defaultPrevented).toBe(false)
    expect(backMock).not.toHaveBeenCalled()
  })

  it("falls back to the homepage link when the visitor arrived from an external site", async () => {
    const backMock = mockHistory(2, "https://www.google.com/")
    await renderBackShell()

    const backLink = findBackLink()!
    const defaultPrevented = clickCancelable(backLink)

    expect(defaultPrevented).toBe(false)
    expect(backMock).not.toHaveBeenCalled()
    expect(backLink.getAttribute("href")).toBe("/")
  })
})
