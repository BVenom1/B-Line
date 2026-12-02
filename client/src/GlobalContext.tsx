import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react'
import { AlertModel, UserModel } from "./components/interfaces"

interface AlertInputModel {
    style?: "Message" | "Error" | "Success" | "Info" | "Warning",
    children?: ReactNode,
}

export const THEME_OPTIONS = ["light", "dark", "forest"] as const;
export type Theme = (typeof THEME_OPTIONS)[number];

interface GlobalContextType {
    theme: Theme,
    themeSet: (t: Theme) => void,
    user: UserModel | null,
    token: string | null,
    setUserAndToken: (user: UserModel, token: string) => void,
    clearUserAndToken: () => void,
    alerts: AlertModel[],
    addAlert: (alert: AlertInputModel, duration?: number) => string,
    removeAlert: (uuid: string) => void,
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

interface GlobalProviderProps {
    children: ReactNode,
}

// GlobalProvider react node as wrapper to provide global context
export const GlobalProvider = ({ children }: GlobalProviderProps) => {

    // Theme ------------------------------------------------------------------------------
    const [theme, setTheme] = useState<Theme>("dark");

    const themeSet = useCallback((t: Theme) => {
        setTheme(t);
        document.documentElement.setAttribute('data-theme', t);
    }, [])


    // User and token ---------------------------------------------------------------------
    const [user, setUser] = useState<UserModel | null>(null);
    const [token, setToken] = useState<string | null>(null);

    const setUserAndToken = useCallback((user: UserModel, token: string) => {
        setUser(user);
        setToken(token);
    }, [])

    const clearUserAndToken = useCallback(() => {
        setUser(null);
        setToken(null);
    }, [])

    // Alerts -----------------------------------------------------------------------------
    const [alerts, setAlerts] = useState<AlertModel[]>([])

    const removeAlert = useCallback((uuid: string) => {
        setAlerts(prev => prev.filter(v => v.alert_id != uuid));
    }, [])

    const addAlert = useCallback((alert: AlertInputModel, duration: number = 3000) => {
        const alert_id = window.crypto.randomUUID();
        setAlerts(prev => [...prev, {
            alert_id: alert_id,
            style: alert.style,
            children: alert.children
        }])
        setTimeout(() => {
            removeAlert(alert_id)
        }, duration);

        return alert_id;
    }, [removeAlert])

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme])

    return (
        <GlobalContext.Provider value={{
            theme, themeSet,
            user, token,
            setUserAndToken, clearUserAndToken,
            alerts, addAlert, removeAlert
        }}>
            {children}
        </GlobalContext.Provider>
    )
}

// useGlobal hook to get variables from global context
export const useGlobal = (): GlobalContextType => {
    const context = useContext(GlobalContext);
    if (!context) throw new Error("useGlobal must be used within a GlobalProvider");
    return context;
}
