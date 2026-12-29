import React, { useEffect, useState } from 'react'
import { useGlobal } from '../../GlobalContext'
import { Timed, UserContactModel } from '../interfaces';

interface OutgoingContactButtonProps {
    t_contact: Timed<UserContactModel>
}

const OutgoingContactButton = ({ t_contact }: OutgoingContactButtonProps) => {
    const time = t_contact.time;
    const user = t_contact.item.user;
    const contact = t_contact.item.contact;

    return (
        <div className="group-button smart-row">
            <div className="row">
                <h3 className="no-margin">{contact.nickname ?? user.user_name}</h3>
                <p className="no-margin shadow-text">{user.email}</p>
                <div className="space"></div>
            </div>
            {
                user.status
                    ? <div className="row shrink-1">
                        <p className="no-margin shadow-text shrink-1 single-line-text">{user.status}</p>
                    </div>
                    : <div className="space"></div>
            }
            <div className="row">
                <div className="space"></div>
                <div className="shadow-text">{String(time).slice(0, 10)}</div>
            </div>
        </div>
    )
}

export const OutgoingContactList = () => {
    const { token, addError, signal } = useGlobal();
    const [list, setList] = useState<Timed<UserContactModel>[]>([]);

    const getContactsList = async (): Promise<void> => {
        if (token == null) {
            setList([]);
            return;
        }

        try {
            const res = await fetch(
                "http://127.0.0.1:8000/api/contact/get_contacts?list_type=outgoing",
                {
                    method: 'GET',
                    headers: {
                        "Content-type": "application/json",
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await res.json();
            if (!res.ok) throw new Error(data.detail);

            (data as Timed<UserContactModel>[])
                .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
            setList(data);
            return;
        } catch (e: unknown) { addError("Error fetching groups list: ", e); }
        setList([]);
    }

    useEffect(() => {
        getContactsList();
    }, [token])

    useEffect(() => {
        if (signal.type != "new-outgoing-request") return;

        setList(prev => [{ time: signal.contact.contact.requested_at, item: signal.contact }, ...prev])
    }, [signal])

    return (
        <div className="scroll-content">
            {
                list.length == 0
                    ? <div className="column">
                        <div className="space"></div>
                        <p className='row'>There are no sent requests</p>
                        <div className="space"></div>
                    </div>
                    : list.map(g => <OutgoingContactButton t_contact={g} />)
            }
        </div>
    )
}
