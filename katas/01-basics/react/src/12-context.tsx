// API: createContext · <Context value={...}> · useContext
// Context gives a value to every component below, without passing props at each level.
import { createContext, type ReactNode, useContext, useState } from "react";

// A context for the current language, "en" by default.
export const LanguageContext = null; // TODO

// <p>Hello</p>, or <p>Bonjour</p> if the language is "fr".
export function Hello(): ReactNode {
  throw new Error("TODO");
}

// Gives the language "fr" to its children.
export function French({ children }: { children: ReactNode }): ReactNode {
  throw new Error("TODO");
}

// given
type Theme = { theme: "light" | "dark"; toggle: () => void };
const ThemeContext = createContext<Theme | null>(null);

// Keeps the theme in a state ("light" first), and shares { theme, toggle } with ThemeContext.
// toggle() changes "light" ↔ "dark".
export function ThemeProvider({ children }: { children: ReactNode }): ReactNode {
  const [theme, setTheme] = useState<Theme["theme"]>("light");
  const toggle = () => setTheme(theme === "light" ? "dark" : "light");
  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>;
}

// Returns { theme, toggle }. Throws an Error if there is no ThemeProvider above.
export function useTheme(): Theme {
  throw new Error("TODO");
}
