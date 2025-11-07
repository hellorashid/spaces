"use client"
import { createContext, useContext, useEffect, useState } from 'react'

type Theme = { 
    appearance: string,
    [key: string]: any
    
}


export const AppContext = createContext<{ 
    unicorn: string, 
    theme: Theme,
    setTheme?: (theme: Theme) => void
}>({
    unicorn: "🦄", 
    theme: {appearance: "dark"},
    setTheme: () => {}
});



export function AppProvider({children, project_id}: {children: React.ReactNode, project_id: string}) {
    const [isLoaded, setIsLoaded] = useState(false)
    const [theme, setTheme] = useState<Theme>({appearance: "dark"})

    // Load theme from localStorage on mount
    useEffect(() => {
        const savedTheme = localStorage.getItem('spaces_theme')
        if (savedTheme) {
            try {
                const parsedTheme = JSON.parse(savedTheme)
                setTheme(parsedTheme)
            } catch (error) {
                console.error('Error parsing saved theme:', error)
            }
        }
    }, [])

    // Save theme to localStorage whenever it changes
    const updateTheme = (newTheme: Theme) => {
        setTheme(newTheme)
        localStorage.setItem('spaces_theme', JSON.stringify(newTheme))
    }

    return (
    <AppContext.Provider value={{
        unicorn: "🦄",
        theme: theme,
        setTheme: updateTheme
    }}>
    {children}
    </AppContext.Provider>
    )
  }

export function useAppContext() {
    return useContext(AppContext);
  }
