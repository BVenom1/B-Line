import React, { useState } from 'react'
import GenericButton from '../misc/GenericButton'
import { useGlobal } from '../../GlobalContext';
import { UserContactModel } from '../interfaces';

export const AddButton = () => {
    const { addError, token, addAlert, setSignal } = useGlobal();

    type ShowOptions = null | "list" | "create-group" | "friend-request";
    const [showOptions, setShowOptions] = useState<ShowOptions>(null)

    const onCreateGroup = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const f_data = Object.fromEntries(formData.entries());

        if (f_data.group_name == null || f_data.group_name == undefined || f_data.group_name == "") {
            addError("Error creating group: ", new Error("Empty group name"), "Please provide a valid group name");
            setShowOptions(null);
            return;
        }

        try {
            const res = await fetch(
                "http://127.0.0.1:8000/api/group/create_group",
                {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ ...f_data })
                }
            );

            const data = await res.json();
            if (!res.ok) throw new Error(data.detail);

            setSignal({
                type: "new-group",
                group: data
            })

            addAlert({
                style: "Success",
                children: "Successfully created group"
            })

        } catch (e: unknown) {
            addError("Error creating group", e, "Please try again");
        }

        setShowOptions(null);
    };

    const onFriendRequest = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const f_data = Object.fromEntries(formData.entries());

        console.log(f_data)

        if (f_data.email_or_uname == undefined || f_data.email_or_uname === "") {
            addAlert({
                style: "Error",
                children: "Please enter a username or email."
            })
            return;
        }

        try {
            const res = await fetch("http://127.0.0.1:8000/api/contact/send_contact_request", {
                method: "POST",
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ ...f_data })
            })

            const data = await res.json();
            if (!res.ok) throw new Error(data.detail);

            setSignal({
                type: "new-outgoing-request",
                contact: data as UserContactModel,
            })

            addAlert({
                style: "Success",
                children: `Sent friend request to ${f_data.email_or_uname}`
            })

        } catch (e: unknown) {
            addError("Error sending friend request: ", e, "Please try again")
        }

        setShowOptions(null);
    };

    return (
        <div className="column anchor-bottom-right" style={{ zIndex: 100 }}>
            {
                showOptions == "list" && <div className="dark box column">
                    <button
                        className="btn t-btn right-align"
                        onClick={() => setShowOptions("create-group")}
                    >Create Group</button>
                    <button
                        className="btn t-btn right-align"
                        onClick={() => setShowOptions("friend-request")}
                    >Send Friend Request</button>
                </div>
            }
            {
                showOptions == "create-group" && <div className="popup-overlay">
                    <div className="popup-box">
                        <div className="row">
                            <h1 className="no-margin">Create Group</h1>
                            <div className="space"></div>
                            <button className="btn" onClick={() => setShowOptions(null)}>x</button>
                        </div>
                        <form className='form column' onSubmit={onCreateGroup}>
                            <div className="row">
                                <label htmlFor="group_name">Group Name</label>
                                <input type="text" id='group_name' name='group_name' placeholder='group name' />
                            </div>
                            <div className="row">
                                <label htmlFor="description">Description</label>
                                <input type="text" id='description' name='description' placeholder='description' />
                            </div>
                            <button className="btn" type='submit'>Create Group</button>
                        </form>
                    </div>
                </div>
            }
            {
                showOptions == "friend-request" && <div className="popup-overlay">
                    <div className="popup-box">
                        <div className="row">
                            <h1 className="no-margin">Send Friend Request</h1>
                            <div className="space"></div>
                            <button className="btn" onClick={() => setShowOptions(null)}>x</button>
                        </div>
                        <form className="form column" onSubmit={onFriendRequest}>
                            <div className="row">
                                <label htmlFor="email_or_uname">Email or Username</label>
                                <input type="text" id='friend_request_email_or_uname' name='email_or_uname' placeholder='john_doe123' />
                            </div>
                            <div className="row">
                                <label htmlFor="nickname">Nickname</label>
                                <input type="text" name="nickname" id="contact_request_nickname" placeholder='John Doe' />
                            </div>
                            <button type='submit' className='btn'>Send Friend Request</button>
                        </form>
                    </div>
                </div>
            }
            <GenericButton
                buttonContent={<span className='plus-icon-mask'></span>}
                onClick={() => setShowOptions(prev => prev != "list" ? "list" : null)}
                state={showOptions == "list"}
            />
        </div>
    )
}
