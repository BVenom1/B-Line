import React, { useState } from 'react'
import { useGlobal } from '../../GlobalContext';

interface SettingsButtonProps {
    onUserButtonClicked: () => void,
}

const SettingsButton = ({ onUserButtonClicked }: SettingsButtonProps) => {
    const { token, clearUserAndToken, addAlert } = useGlobal();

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
                        <select name="theme_select" id="theme_select">
                            <option value="dark">Dark</option>
                            <option value="light">Light</option>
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