import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import ChatBotPage from "./pages/chatBot/ChatBotPage.jsx";
import "./App.css";

const THEME_STORAGE_KEY = "mission4-theme";
function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const nextTheme = theme === "dark" ? "light" : "dark";

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  return (
    <main className="app-shell" data-theme={theme}>
      <button
        className="theme-toggle"
        type="button"
        onClick={() => setTheme(nextTheme)}
        aria-label={`Switch to ${nextTheme} mode`}
        title={`Switch to ${nextTheme} mode`}
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
      </button>
      <ChatBotPage />
    </main>
  );
}

export default App;
