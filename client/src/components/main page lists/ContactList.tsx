import React, { useEffect, useState } from 'react'
import { useGlobal } from '../../GlobalContext'
import { Timed, UserContactModel } from '../interfaces';
import ContactButton from './ContactButton';

type ContactListType = "incoming" | "outgoing" | "accepted" | "blocked";

interface ContactsListProps {
    rerenderTrigger?: boolean,
    listType: ContactListType,
}

const ContactList = ({ rerenderTrigger, listType }: ContactsListProps) => {
    const { token, addError } = useGlobal();
    const [list, setList] = useState<Timed<UserContactModel>[]>([]);

    const getContactsList = async (list_type: ContactListType): Promise<void> => {
        if (token == null) {
            setList([]);
            return;
        }

        try {
            const res = await fetch(`http://127.0.0.1:8000/api/contact/get_contacts?list_type=${list_type}`, {
                method: 'GET',
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            });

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
        getContactsList(listType);
    }, [token, rerenderTrigger])

    const formatter = (l: ContactListType) => {
        switch (l) {
            case "accepted": return "contacts";
            case "blocked": return "blocked contacts";
            case "incoming": return "incoming requests";
            case "outgoing": return "sent requests";
        }
    }

    return (
        <div className="scroll-content">
            {
                list.length == 0
                    ? <div className="column">
                        <div className="space"></div>
                        <p className='row'>There are no {formatter(listType)}</p>
                        <div className="space"></div>
                    </div>
                    : list.map(g => <ContactButton contact={g.item} time={g.time} />)
            }
        </div>
    )
}

export default ContactList
