import React, { useEffect, useState } from 'react'
import { Timed, MemberGroup, GroupModel } from '../interfaces.ts';
import { useGlobal } from '../../GlobalContext';
import GenericButton from '../misc/GenericButton.tsx';

interface GroupButtonProps {
    group: GroupModel,
    time: Date,
}

const GroupButton = ({ group, time }: GroupButtonProps) => {
    const { setPage } = useGlobal();

    return (
        <div className="group-button row" onClick={() => setPage({ view: "group", group: group })}>
            <div className="row">
                <h3 className="no-margin">{group.group_name}</h3>
                <p className="no-margin right-align shadow-text">{group.description}</p>
            </div>
            <div className="space"></div>
            <div className='shadow-text'>{String(time).slice(0, 10)}</div>
        </div>
    )
}


const GroupsList = () => {

    const { user, token, addError, addAlert } = useGlobal();

    const [popup, setPopup] = useState(false);
    const [groups, setGroups] = useState<Timed<MemberGroup>[]>([]);

    const getGroupsList = async () => {
        if (token == null) {
            setGroups([]);
            return;
        }
        try {
            const res = await fetch("http://127.0.0.1:8000/api/group/get_groups", {
                method: 'GET',
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.detail);

            (data as Timed<MemberGroup>[])
                .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
            setGroups(data);
            return;
        } catch (e: unknown) {
            addError("Error fetching groups list: ", e);
        }
        setGroups([]);
    }

    useEffect(() => {
        if (user == null || user == undefined) {
            setGroups([]);
            return;
        }
        getGroupsList();

    }, [user])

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

            setGroups(prev => [data, ...prev]);

            setPopup(false);

            addAlert({
                style: 'Success',
                children: "Successfully created group"
            })
        } catch (e: unknown) {
            addError("Error when creating group: ", e, "Please try again")
        }
    }

    return (
        <div>
            <div className="scroll">
                {groups.map(g => <GroupButton group={g.item.group} time={g.time} />)}
            </div>

            <div className="anchor-bottom-right">
                <GenericButton
                    buttonContent={<span className="plus-icon-mask"></span>}
                    onClick={() => setPopup(true)}
                    state={popup}
                />
            </div>

            {
                popup && <div className="popup-overlay">
                    <div className="popup-box">
                        <div className="row">
                            <h1 className='no-margin'>Create a New Group</h1>
                            <div className="space"></div>
                            <button className='btn circle-btn right-align' onClick={() => setPopup(false)}>x</button>
                        </div>
                        <div className="space-10"></div>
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
            }
        </div>
    )
}

export default GroupsList