import { useState } from 'react';
import Signup from './Signup';
import Login from './Login';

interface AccountManagerProps {
    onCloseButtonClick: () => void;
}

const AccountManager = ({ onCloseButtonClick }: AccountManagerProps) => {

    const [loginToggle, setLoginToggle] = useState<"login" | "signup">("login")

    return (
        <div className="popup-overlay">
            <div className='popup-box'>
                <div className="row">
                    <h1 className='no-margin'>{loginToggle === "login" ? "Login" : "Signup"}</h1>
                    <div className="space"></div>
                    <button className='btn circle-btn right-align' onClick={onCloseButtonClick}>x</button>
                </div>
                <div className="space-10"></div>
                {loginToggle === "login"
                    ? <Login />
                    : <Signup goToLoginFunc={() => setLoginToggle("login")} />
                }
                <button className='btn t-btn right-align' onClick={
                    () => setLoginToggle(p => p === "login" ? "signup" : "login")
                }>
                    {loginToggle === "login" ? "don't have an accout yet? Signup" : "have an account aleady? Login"}
                </button>
            </div>
        </div >
    )
}

export default AccountManager