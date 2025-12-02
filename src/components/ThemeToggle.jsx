import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import {cn} from '@/lib/utils'; /* to add classname as cn on toggletheme */

export const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect( () => {
        const storedTheme = localStorage.getItem("theme")
        if (storedTheme === "dark") {
            setIsDarkMode(true)
            document.documentElement.classList.add("dark");
        }
        else {
            localStorage.setItem("theme","light");
            setIsDarkMode(false);
        }
    }, [])

    const toggleTheme = () => {
        if (isDarkMode) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme","light"); /*to store the theme light when reload*/
        setIsDarkMode(false);
        }
        else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme","dark"); /*to store the theme dark when reload*/
          setIsDarkMode(true);
        }
    };

    return (
        <button onClick={toggleTheme} className={cn(
            "fixed max-sm:hidden top-4 right-5 mr-[30px] z-50 p-2 rounded full transition-colors duration-300",
            "focus:outlin-hidden"
        )}>
            {isDarkMode ? (
                <Sun className="h-6 w-6 text-yellow-300" />
            ) : (
                <Moon className="h-6 w-6 text-blue-900" />
            )}
        </button>
    );
};