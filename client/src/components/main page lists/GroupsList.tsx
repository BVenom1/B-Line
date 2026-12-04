import React, { useEffect, useState } from 'react'
import { Timed, MemberGroup, GroupModel } from '../interfaces.ts';
import { useGlobal } from '../../GlobalContext';
import GroupButton from './GroupButton.tsx';

interface GroupsListProps {
    reRenderTrigger: boolean,
}

const GroupsList = ({ reRenderTrigger }: GroupsListProps) => {

    const { user, token, addError } = useGlobal();

    const [groups, setGroups] = useState<Timed<MemberGroup>[]>([]);

    const getGroupsList = async () => {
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
        } catch (e: unknown) {
            addError("Error fetching groups list: ", e);
        }
    }

    useEffect(() => {
        if (user == null || user == undefined) {
            setGroups([]);
            return;
        }
        getGroupsList();

    }, [user, reRenderTrigger])

    return (
        <div className="scroll">
            {groups.map(g => <GroupButton group={g.item.group} time={g.time} />)}
        </div>
    )
}

export default GroupsList