import { getStorage, setStorage } from "@/lib/utils/localStorage";
import { createContext, use, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

type ThemeProviderStore = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
};

const ThemeProviderContext = createContext<ThemeProviderStore>({
    theme: "light",
    setTheme: () => { },
});
interface ThemeProviderProps {
    children: React.ReactNode;
    defaultTheme?: Theme;
    storageKey?: string;
}

export const ThemeProvider = ({
    children,
    defaultTheme = "system",
    storageKey = "advanced-react-theme"
}: ThemeProviderProps) => {
    const [theme, setTheme] = useState<Theme>(getStorage(storageKey) ?? defaultTheme);

    useEffect(() => {
        const root = document.documentElement;
        root.classList.remove("light", "dark");

        if (theme === "system") {
            const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
            root.classList.add(systemTheme);
            setStorage(storageKey, systemTheme);
            return;
        }
        root.classList.add(theme);
        setStorage(storageKey, theme);
    }, [theme, storageKey]);

    return (
        <ThemeProviderContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeProviderContext.Provider>
    );
};

export const useTheme = () => {
    const context = use(ThemeProviderContext)

    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider")
    }

    return context
}