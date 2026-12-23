import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";
import { valleyDuration } from "./valley/render";
import { stories } from "./valley/stories";

describe("Trevisoft landing page", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("groups footer destinations and provides a route back to the top", () => {
    render(<App />);
    const footer = within(screen.getByRole("contentinfo"));
    const profile = within(footer.getByRole("navigation", { name: "Profile" }));
    const contact = within(footer.getByRole("navigation", { name: "Contact" }));
    expect(profile.getByRole("link", { name: "Personal site" })).toHaveAttribute(
      "href",
      "https://www.marcotrevisani.com",
    );
    expect(profile.getByRole("link", { name: "GitHub profile" })).toHaveAttribute(
      "href",
      "https://github.com/trevonerd",
    );
    expect(contact.getByRole("link", { name: "Join Discord" })).toHaveAttribute(
      "href",
      "https://discord.gg/NJa2feeRYU",
    );
    expect(contact.getByRole("button", { name: "Email Marco" })).toBeVisible();
    expect(footer.getByRole("link", { name: "Back to top" })).toHaveAttribute("href", "#top");
    expect(document.getElementById("top")).toContainElement(screen.getByRole("banner"));
  });

  it("hints on the second and fourth footer taps and resets after inactivity", () => {
    vi.useFakeTimers();
    render(<App />);
    const footer = within(screen.getByRole("contentinfo"));
    const tap = () => fireEvent.click(footer.getByRole("button", { name: "Tickle the moustache" }));
    const hint = footer.getByRole("status");
    tap();
    expect(hint).toBeEmptyDOMElement();
    tap();
    expect(hint).toHaveTextContent("You’re onto something…");
    tap();
    expect(hint).toBeEmptyDOMElement();
    tap();
    expect(hint).toHaveTextContent("One more, you’ve got this!");
    act(() => vi.advanceTimersByTime(8000));
    expect(hint).toBeEmptyDOMElement();
    tap();
    expect(hint).toBeEmptyDOMElement();
  });

  it("pauses both stages, then alternates sky and valley", () => {
    vi.useFakeTimers();
    const { container } = render(<App />);
    const current = () => container.querySelector(".performance");
    fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
    act(() => vi.advanceTimersByTime(17000));
    expect(current()).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Resume animation" }));
    act(() => vi.advanceTimersByTime(2300));
    expect(current()?.closest("button")).toHaveAccessibleName("Play a scene in the valley");
    const delay = valleyDuration(current()?.getAttribute("data-scene") ?? undefined) + 3000;
    act(() => vi.advanceTimersByTime(delay));
    expect(current()?.closest("button")).toHaveAccessibleName("Call a space visitor");
    fireEvent.click(screen.getByRole("button", { name: "Pause animation" }));
    const frozen = current();
    act(() => vi.advanceTimersByTime(32000));
    expect(current()).toBe(frozen);
  });

  it.each([
    ["Call a space visitor", 10],
    ["Play a scene in the valley", 89],
  ] as const)("shuffles distinct scenes for %s", (name, count) => {
    const { container } = render(<App />);
    const button = screen.getByRole("button", { name });
    const draw = () => {
      fireEvent.click(button);
      expect(container.querySelectorAll(".performance")).toHaveLength(1);
      return button.querySelector(".performance")?.getAttribute("data-scene");
    };
    const seen = Array.from({ length: count }, draw);
    expect(new Set(seen).size).toBe(count);
    expect(draw()).not.toBe(seen.at(-1));
  });

  it("places the moustache above the wordmark and groups projects by category", () => {
    render(<App />);

    const wordmark = screen.getByRole("heading", { name: "Trevisoft", level: 1 });
    const moustache = screen.getByRole("button", { name: "Trevisoft moustache mark" });

    expect(wordmark).toBeVisible();
    expect(
      moustache.compareDocumentPosition(wordmark) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    const directory = screen.getByRole("region", { name: "Projects" });
    expect(screen.getByRole("link", { name: "Skip to projects" })).toHaveAttribute(
      "href",
      `#${directory.id}`,
    );
    expect(directory).toHaveAttribute("tabindex", "-1");

    expect(
      within(directory)
        .getAllByRole("heading", { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual(["Latest projects", "Media tools", "Game tools", "Extensions & agent skills"]);
  });

  it("lists twelve projects and points the new and updated entries to the right destinations", () => {
    render(<App />);

    const projectNames = [
      "Tinami",
      "Talking Forever",
      "Junky Forever",
      "VinylPNG",
      "PixBatch",
      "VidBatch",
      "AudioBatch",
      "DropHunter",
      "SteamWatch",
      "ARC Raiders Build Planner",
      "CODLoadouts",
      "Anti-Slop",
    ];

    const directory = within(screen.getByRole("region", { name: "Projects" }));
    expect(directory.getAllByRole("heading", { level: 3 })).toHaveLength(projectNames.length);
    for (const projectName of projectNames) {
      expect(directory.getByRole("heading", { name: projectName, level: 3 })).toBeVisible();
    }

    expect(directory.getByText("Closed beta")).toBeVisible();
    expect(
      directory
        .getAllByRole("link", { name: "CurseForge" })
        .map((link) => link.getAttribute("href")),
    ).toEqual([
      "https://www.curseforge.com/wow/addons/talking-forever",
      "https://www.curseforge.com/wow/addons/junky-forever",
    ]);
    const destinations = {
      "tinami.app": "https://tinami.app/",
      Website: "https://trevonerd.github.io/talking-forever/",
      GitHub: "https://github.com/trevonerd/talking-forever",
      "Plan a skill tree": "https://arc-raiders.build",
      "Browse loadouts": "https://codloadouts.com/",
      "Visit DropHunter": "https://getdrophunter.com/",
      "Install DropHunter":
        "https://chromewebstore.google.com/detail/drophunter/nghbigapgpeicgcnolagdnnkdajjjgkj",
      "View source": "https://github.com/trevonerd/drophunter",
      "Get the skill on GitHub": "https://github.com/trevonerd/anti-slop-skill",
    };

    for (const [name, href] of Object.entries(destinations)) {
      expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
    }
  });

  it("toggles and persists the color theme", () => {
    render(<App />);

    const themeToggle = screen.getByRole("button", { name: "Switch to light theme" });

    expect(document.documentElement.dataset.theme).toBe("dark");

    fireEvent.click(themeToggle);

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem("trevisoft-theme")).toBe("light");
    expect(screen.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
  });

  it.each(["dark", "light"])(
    "reveals and dismisses the Papone dedication in the %s theme",
    (theme) => {
      localStorage.setItem("trevisoft-theme", theme);
      vi.useFakeTimers();
      render(<App />);

      const trigger = screen.getByRole("button", { name: /Trevisoft moustache mark/i });
      const moon = () => screen.queryByRole("img", { name: /Papone’s moon/ });
      expect(document.documentElement.dataset.theme).toBe(theme);

      expect(screen.getByRole("img", { name: "Trevisoft moustache mark" })).toBeVisible();
      expect(screen.queryByText("For my Papone <3")).not.toBeInTheDocument();

      for (let tapCount = 0; tapCount < 29; tapCount += 1) {
        fireEvent.click(trigger);
      }

      expect(trigger).toHaveAttribute("aria-expanded", "false");
      expect(moon()).not.toBeInTheDocument();
      expect(screen.queryByText("For my Papone <3")).not.toBeInTheDocument();

      fireEvent.click(trigger);

      expect(trigger).toHaveAttribute("aria-expanded", "true");
      const firstMoon = moon();
      expect(firstMoon).toBeVisible();
      const memory = () => document.querySelector("canvas")?.dataset.scene;
      const first = memory();
      expect(first).toBe("paponeRide");
      expect(stories).not.toHaveProperty("paponeRide");
      expect(screen.getByText("For my Papone <3")).toBeVisible();

      act(() => {
        vi.advanceTimersByTime(3000);
      });
      fireEvent.click(trigger);
      expect(memory()).toBe(first);
      act(() => {
        vi.advanceTimersByTime(1200);
      });

      expect(trigger).toHaveAttribute("aria-expanded", "false");
      expect(moon()).toBe(firstMoon);
      expect(screen.queryByText("For my Papone <3")).not.toBeInTheDocument();

      fireEvent.click(trigger);
      expect(memory()).toBe("paponeRide");
      expect(moon()).toBeVisible();
      expect(moon()).not.toBe(firstMoon);
      expect(screen.getByText("For my Papone <3")).toBeVisible();
    },
  );
});
