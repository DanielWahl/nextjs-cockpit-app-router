// useLocalStorage.ts
import { useState } from "react";

export default function useLocalStorage<T>(
    key: string,
    initialValue: T,
): [T, (value: T) => void] {
    // Lazy initialization to read from localStorage only once
    const [storedValue, setStoredValue] = useState<T>(() => {
        if (typeof window !== "undefined") {
            try {
                const item = window.localStorage.getItem(key);
                return item ? JSON.parse(item) : initialValue;
            } catch (error) {
                console.error("Error reading from localStorage", error);
                return initialValue;
            }
        }
        return initialValue;
    });

    const setValue = (value: T) => {
        try {
            setStoredValue(value);
            if (typeof window !== "undefined") {
                window.localStorage.setItem(key, JSON.stringify(value));
            }
        } catch (error) {
            console.error("Error writing to localStorage", error);
        }
    };

    return [storedValue, setValue];
}
