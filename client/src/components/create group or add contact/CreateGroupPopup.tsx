import React from 'react'
import { useGlobal } from '../../GlobalContext';

interface CreateGroupPopupProps {
    closeFunc: () => void,
    triggerFunc: () => void,
}

const CreateGroupPopup = ({ closeFunc, triggerFunc }: CreateGroupPopupProps) => {

    const { addAlert, token } = useGlobal();

    const onCreateGroup = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        console.log(token)
        const formData = new FormData(event.currentTarget);
        const formJSON = Object.fromEntries(formData.entries());
        if (formJSON.group_name == undefined || formJSON.group_name === "") {
            addAlert({
                style: "Error",
                children: "Please enter a username or email."
            })
        }
        try {
            fetch("http://127.0.0.1:8000/api/group/create_group", {
                method: "POST",
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ ...formJSON })
            })
                .then(res => {
                    if (!res.ok) {
                        addAlert({
                            style: "Error",
                            children: res.statusText
                        })
                        console.log(res.status, res.statusText);
                    }
                    return res.json();
                })
                .then(res => {
                    console.log(res);

                    triggerFunc();  // trigger re-render of groups list in the main page

                    closeFunc();

                    addAlert({
                        style: 'Success',
                        children: "Successfully created group"
                    })
                })

        } catch (e: unknown) {
            addAlert({
                style: "Error",
                children: "Unexpected error when creating group, please try again"
            })
        }

    }

    return (
        <div className="popup-overlay">
            <div className="popup-box">
                <div className="row">
                    <h1 className="no-margin">Create Group</h1>
                    <div className="space"></div>
                    <button
                        className="btn circle-btn"
                        onClick={closeFunc}
                    >x</button>
                </div>
                <form className='form column' onSubmit={onCreateGroup}>
                    <div className="row">
                        <label htmlFor="group name">Group Name</label>
                        <input type="text" name="group_name" id="group_name" placeholder='group of friends' />
                    </div>
                    <div className="row">
                        <label htmlFor="description">Description</label>
                        <input type="text" name='description' id='description' placeholder='We do very questionable things here...' />
                    </div>
                    <button type='submit' className='btn'>Create Group</button>
                </form>
            </div>
        </div>
    )
}

export default CreateGroupPopup