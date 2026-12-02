import React, { useState } from 'react'
import { type Theme, THEME_OPTIONS, useGlobal } from '../../GlobalContext';

interface SettingsButtonProps {
    onUserButtonClicked: () => void,
}

const SettingsButton = ({ onUserButtonClicked }: SettingsButtonProps) => {
    const { token, clearUserAndToken, addAlert, themeSet, theme } = useGlobal();

    const [openSettings, setOpenSettings] = useState(false);

    const onSettingsButtonClicked = () => {
        setOpenSettings(prev => !prev);
    }

    const logout = () => {
        clearUserAndToken();
        addAlert({
            style: "Success",
            children: "successfuly logged out"
        })
    }

    const onThemeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const theme = event.currentTarget.value as Theme;
        console.log(theme);
        themeSet(theme);
    }

    const capitalize = (s: string) => {
        if (!s) return s;
        return s.charAt(0).toUpperCase() + s.slice(1);
    }

    return (
        <div className="relative-parent">
            <button
                className='btn circle-btn'
                onClick={onSettingsButtonClicked}
            >
                <span className={"settings-gear-mask rotate" + (openSettings ? " trigger-rotate" : "")}></span>
            </button>
            {
                openSettings &&
                <div className="column dark box slide-in-from-top" id="taskbar-settings">
                    <button
                        className="btn right-align"
                        onClick={onUserButtonClicked}
                    >{token ? "Switch user" : "Log in"}</button>
                    <div className="row">
                        <label htmlFor="theme">Theme</label>
                        <select
                            name="theme_select"
                            id="theme_select"
                            value={theme}
                            onChange={onThemeChange}>
                            {
                                THEME_OPTIONS.map(
                                    (v, index) => <option value={v} key={index}>{capitalize(v)}</option>
                                )
                            }
                        </select>
                    </div>
                    {
                        token &&
                        <button
                            className="btn right-align"
                            onClick={logout}
                        >Log out</button>
                    }
                </div>
            }
        </div>
    )
}

export default SettingsButton