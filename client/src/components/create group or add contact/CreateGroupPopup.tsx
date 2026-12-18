import React from 'react'
import { useGlobal } from '../../GlobalContext';

interface CreateGroupPopupProps {
    closeFunc: () => void,
    triggerFunc: () => void,
}

const CreateGroupPopup = ({ closeFunc, triggerFunc }: CreateGroupPopupProps) => {

    const { addAlert, token, addError } = useGlobal();

    const onCreateGroup = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const formJSON = Object.fromEntries(formData.entries());
        if (formJSON.group_name == undefined || formJSON.group_name === "") {
            addAlert({
                style: "Error",
                children: "Please enter a valid group name."
            });
            return;
        }
        try {
            const res = await fetch("http://127.0.0.1:8000/api/group/create_group", {
                method: "POST",
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ ...formJSON })
            })

            const data = await res.json();
            if (!res.ok) throw new Error(data.detail);

            console.log(data);

            triggerFunc();  // trigger re-render of groups list in the main page
            closeFunc();

            addAlert({
                style: 'Success',
                children: "Successfully created group"
            })
        } catch (e: unknown) {
            addError("Error when creating group: ", e, "Please try again")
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
                        <input type="text" name="group_name" id="create_group_group_name" placeholder='group of friends' />
                    </div>
                    <div className="row">
                        <label htmlFor="description">Description</label>
                        <input type="text" name='description' id='create_group_description' placeholder='We do very questionable things here...' />
                    </div>
                    <button type='submit' className='btn'>Create Group</button>
                </form>
            </div>
        </div>
    )
}

export default CreateGroupPopup