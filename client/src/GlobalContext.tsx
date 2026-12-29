import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react'
import { AlertModel, GroupModel, MemberGroup, Timed, UserContactModel, UserModel } from "./components/interfaces"

interface AlertInputModel {
    style?: "Message" | "Error" | "Success" | "Info" | "Warning",
    children?: ReactNode,
}

export const THEME_OPTIONS = ["light", "dark", "forest"] as const;
export type Theme = (typeof THEME_OPTIONS)[number];

type Page = {
    view: "main"
} | {
    view: "group",
    group: GroupModel
} | {
    view: "contact",
    contact: UserContactModel
};

type ReactSetter<T> = React.Dispatch<React.SetStateAction<T>>;

type Signal = {
    type: "new-group",
    group: Timed<MemberGroup>
} | {
    type: "none"
} | {
    type: "new-outgoing-request",
    contact: UserContactModel
} | {
    type: "accepted-contact",
    contact: UserContactModel
} | {
    type: "rejected-contact",
    contact: UserContactModel
};

interface GlobalContextType {
    theme: Theme,
    themeSet: (t: Theme) => void,
    user: UserModel | null,
    token: string | null,
    setUserAndToken: (user: UserModel, token: string) => void,
    clearUserAndToken: () => void,
    alerts: AlertModel[],
    addAlert: (alert: AlertInputModel, duration?: number) => string,
    addError: (prefix: string, e: unknown, postfix?: string) => string,
    removeAlert: (uuid: string) => void,
    page: Page,
    setPage: ReactSetter<Page>,
    signal: Signal,
    setSignal: ReactSetter<Signal>,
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

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme])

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

    const addError = useCallback((prefix: string, e: unknown, postfix?: string) => {
        const e_string = (e instanceof Error) ? e.message : String(e);
        return addAlert({
            style: "Error",
            children: <div>
                <p>{prefix}<span className='color'>{e_string}</span></p>
                {postfix && <p>{postfix}</p>}
            </div>
        })
    }, [addAlert, removeAlert])

    // Page Navigation --------------------------------------------------------------------
    const [page, setPage] = useState<Page>({ view: "main" })

    // Signals ----------------------------------------------------------------------------
    const [signal, setSignal] = useState<Signal>({ type: "none" });

    // Context Provider -------------------------------------------------------------------
    return (
        <GlobalContext.Provider value={{
            theme, themeSet,
            user, token,
            setUserAndToken, clearUserAndToken,
            alerts, addAlert, addError, removeAlert,
            page, setPage,
            signal, setSignal,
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
