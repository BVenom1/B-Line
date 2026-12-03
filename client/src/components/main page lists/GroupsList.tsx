import React, { useEffect, useState } from 'react'
import { Timed, MemberGroup, GroupModel } from '../interfaces.ts';
import { useGlobal } from '../../GlobalContext';
import GroupButton from './GroupButton.tsx';

interface GroupsListProps {
    reRenderTrigger: boolean,
}

const GroupsList = ({ reRenderTrigger }: GroupsListProps) => {

    const { user, token, addAlert } = useGlobal();

    const [groups, setGroups] = useState<Timed<MemberGroup>[]>([]);

    useEffect(() => {
        if (user == null || user == undefined) {
            setGroups([]);
            return;
        }
        try {
            fetch("http://127.0.0.1:8000/api/group/get_groups", {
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
                    return res.json()
                })
                .then(resJSON => {
                    console.log(resJSON);
                    (resJSON as Timed<MemberGroup>[])
                        .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
                    setGroups(resJSON);
                })
        } catch (e: unknown) {
            if (e instanceof Error) {
                console.error("Failed to fetch groups: ", e.message)
            } else {
                console.error("Unknown error when fetching groups: ", String(e))
            }
        }

    }, [user, reRenderTrigger])

    return (
        <div className="scroll">
            {groups.map(g => <GroupButton group={g.item.group} time={g.time} />)}
        </div>
    )
}

export default GroupsList