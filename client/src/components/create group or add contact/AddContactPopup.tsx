import React from 'react'
import { useGlobal } from '../../GlobalContext'

interface AddContactPopupProps {
    closeFunc: () => void,
    triggerFunc: () => void,
}

const AddContactPopup = ({ closeFunc, triggerFunc }: AddContactPopupProps) => {

    const { token, addAlert, addError } = useGlobal();

    const onAddContact = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const formJSON = Object.fromEntries(formData.entries());

        if (formJSON.email_or_uname == undefined || formJSON.email_or_uname === "") {
            addAlert({
                style: "Error",
                children: "Please enter a username or email."
            })
            return;
        }

        try {
            const res = await fetch("http://127.0.0.1:8000/api/contact/add_contact", {
                method: "POST",
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ ...formJSON })
            })

            const data = await res.json();
            if (!res.ok) throw new Error(data.detail);

            console.log(data)
            triggerFunc();
            closeFunc();
            addAlert({
                style: "Success",
                children: `Sent friend request to ${formJSON.email_or_uname}`
            })

        } catch (e: unknown) {
            addError("Error when sending friend request: ", e, "Please try again")
        }

        closeFunc();
    }

    return (
        <div className="popup-overlay">
            <div className="popup-box">
                <div className="row">
                    <h1 className="no-margin">Send Friend Request</h1>
                    <div className="space"></div>
                    <button
                        className="btn circle-btn"
                        onClick={closeFunc}
                    >x</button>
                </div>
                <form className='form column' onSubmit={onAddContact}>
                    <div className="row">
                        <label htmlFor="email_or_uname">Email or Username</label>
                        <input type="text" name="email_or_uname" id="contact_request_email_or_uname" placeholder='john_doe123' />
                    </div>
                    <div className="row">
                        <label htmlFor="nickname">Nickname</label>
                        <input type="text" name="nickname" id="contact_request_nickname" placeholder='John Doe' />
                    </div>
                    <button type='submit' className='btn'>Send Request</button>
                </form>
            </div>
        </div>
    )
}

export default AddContactPopup