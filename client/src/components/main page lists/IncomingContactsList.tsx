import React, { useEffect, useState } from 'react'
import { useGlobal } from '../../GlobalContext'
import { Timed, UserContactModel } from '../interfaces';

interface IncomingContactButtonProps {
    t_contact: Timed<UserContactModel>,
    removeFunc: () => void,
    rejectFunc: (t: Timed<UserContactModel>) => void,
}

const IncomingContactButton = ({ t_contact, removeFunc, rejectFunc }: IncomingContactButtonProps) => {
    const { token, addError, addAlert, setSignal } = useGlobal();

    const time = t_contact.time;
    const user = t_contact.item.user;
    const contact = t_contact.item.contact;

    const acceptRequest = async () => {
        if (token == null) return;

        try {
            const res = await fetch(
                "http://127.0.0.1:8000/api/contact/accept_contact_request",
                {
                    method: "PATCH",
                    headers: {
                        "Content-type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ contact_id: contact.contact_id })
                }
            )
            const data = await res.json();
            console.log(data);
            if (!res.ok) throw new Error(data.detail);

            addAlert({
                style: 'Success',
                children: "Accepted friend request from " + user.user_name
            })

            setSignal({
                type: "accepted-contact",
                contact: data as UserContactModel
            })

            removeFunc();
        } catch (e: unknown) { addError("Error accepting a friend request: ", e); }
    };

    const rejectrequest = async () => {
        if (token == null) return;

        try {
            const res = await fetch(
                "http://127.0.0.1:8000/api/contact/reject_contact_request",
                {
                    method: "PATCH",
                    headers: {
                        "Content-type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ contact_id: contact.contact_id })
                }
            )

            const data = await res.json();
            console.log(data);

            if (!res.ok) throw new Error(data.detail);

            setSignal({
                type: "rejected-contact",
                contact: data
            })

            rejectFunc({
                time: (data as UserContactModel).contact.responded_at ?? new Date,
                item: data
            })

        } catch (e: unknown) { addError("Error rejecting a friend request: ", e); }
    }

    return (
        <div className="group-button smart-row">
            <div className="row">
                <h3 className="no-margin">{user.user_name}</h3>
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
                <button className='btn green-btn' onClick={acceptRequest}>Accept</button>
                <button className='btn red-btn' onClick={rejectrequest}>Reject</button>
            </div>
        </div>
    )
}

interface RejectedContactButtonProps {
    t_contact: Timed<UserContactModel>,
}

export const RejectedContactButton = ({ t_contact }: RejectedContactButtonProps) => {
    const time = t_contact.time;
    const user = t_contact.item.user;
    return (
        <div className="group-button smart-row">
            <div className="row">
                <h3 className="no-margin">{user.user_name}</h3>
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
                <div className="red-text">Rejected</div>
            </div>
        </div>
    )
}


export const IncomingContactsList = () => {
    const { token, addError } = useGlobal();
    const [list, setList] = useState<Timed<UserContactModel>[]>([])

    const getIncomingContacts = async (): Promise<void> => {
        if (token == null) {
            setList([]);
            return;
        }

        try {
            const res = await fetch("http://127.0.0.1:8000/api/contact/get_contacts?list_type=incoming", {
                method: 'GET',
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            })
            const data = await res.json();
            if (!res.ok) throw new Error(data.detail);

            console.log(data);

            (data as Timed<UserContactModel>[])
                .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());
            setList(data);
            return;
        } catch (e: unknown) { addError("Error fetching incoming friend requests: ", e); }
        setList([]);
    }

    useEffect(() => {
        getIncomingContacts();
    }, [token]);

    return (
        <div className="scroll-content">
            {
                list.length == 0
                    ? <div className="column">
                        <div className="space"></div>
                        <p className="row">There are no incoming contacts</p>
                    </div>
                    : list.map((g, index) => g.item.contact.contact_status == "requested"
                        ? <IncomingContactButton
                            t_contact={g}
                            removeFunc={() => setList(prev => prev.filter((_, i) => i !== index))}
                            rejectFunc={(t) => setList(prev => prev.map((g, i) => i == index ? t : g))}
                        />
                        : <RejectedContactButton t_contact={g} />
                    )
            }
        </div>
    )
}
