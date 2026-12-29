import React, { useEffect, useState } from 'react'
import { Timed, MemberGroup, MembershipTypes } from '../interfaces.ts';
import { useGlobal } from '../../GlobalContext';

interface GroupButtonProps {
    t_group: Timed<MemberGroup>
}

const GroupButton = ({ t_group }: GroupButtonProps) => {
    const { setPage } = useGlobal();

    const group = t_group.item.group;

    const format = (i: MembershipTypes): string | null => {
        switch (i) {
            case "member": return null;
            case "admin": return "Admin of";
            case "left": return "Left";
            case "banned": return "Banned from";
        }
    }

    return (
        <div className="group-button smart-row" onClick={() => setPage({ view: "group", group: group })}>
            <div className="row">
                {
                    t_group.item.membership_type != 'member' &&
                    <div className="shadow-text no-margin">{format(t_group.item.membership_type)}</div>
                }
                <h3 className="no-margin">{group.group_name}</h3>
                <div className="space"></div>
            </div>
            <div className="row shrink-1">
                <p className="no-margin shadow-text shrink-1 single-line-text">{group.description}</p>
            </div>
            <div className="row">
                <div className="space"></div>
                <div className='shadow-text'>{String(t_group.time).slice(0, 10)}</div>
            </div>
        </div>
    )
}


const GroupsList = () => {
    const { user, token, addError, signal } = useGlobal();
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

    useEffect(() => {
        if (signal.type != "new-group") return;

        setGroups(prev => [signal.group, ...prev])
    }, [signal])

    return (
        <div className='scroll-content'>
            {groups.map(g => <GroupButton t_group={g} />)}
        </div>
    )
}

export default GroupsList