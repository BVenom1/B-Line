import React, { useEffect, useState } from 'react'
import { GroupMember, GroupModel } from '../interfaces'
import { useGlobal } from '../../GlobalContext'

interface GroupPageProps {
    group: GroupModel,
}

const GroupPage = ({ group }: GroupPageProps) => {
    const { user, setPage, token, addAlert } = useGlobal();
    const [members, setMembers] = useState<GroupMember[]>([]);

    useEffect(() => {
        if (user == undefined || user == null) return;
        fetch(`http://127.0.0.1:8000/api/group/group-${group.group_id}/get_group_members`, {
            method: 'GET',
            headers: {
                "Content-type": "application/json",
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                if (!res.ok) {
                    addAlert({ style: "Error", children: res.statusText });
                    throw new Error(res.statusText);
                }
                return res.json();
            })
            .then(res => {
                setMembers(res);
            })
    }, [])

    return (
        <div className="grouppage">
            <div className="row">
                <div className="column">
                    <p className="no-margin">{user?.user_name}</p>
                    <p className="no-margin">{user?.email}</p>
                </div>
                <div className="column">
                    <p className="no-margin">{group.group_name}</p>
                    <p className="no-margin">{group.description}</p>
                </div>
            </div>
            <div className="column">{
                members.map(m => <div className="row">
                    <p>{m.user.user_name}</p>
                    <p>{m.membership_type}</p>
                </div>)
            }</div>
            <button className="btn" onClick={() => setPage({ view: "main" })}>Go back to main page</button>
        </div>
    )
}

export default GroupPage