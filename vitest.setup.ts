import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// "server-only" throws when imported outside React Server Components.
// Tests run server modules directly, so treat it as a no-op here.
vi.mock("server-only", () => ({}));
