import { useEffect, useState } from "react";
import { useGlobal } from "../../GlobalContext";
import Taskbar from "./Taskbar";
import GroupsList from "../main page lists/GroupsList";
import TabBar from "../misc/TabBar";
import ContactList from "../main page lists/ContactList";
import { IncomingContactsList } from "../main page lists/IncomingContactsList";
import { AddButton } from "./AddButton";
import { OutgoingContactList } from "../main page lists/OutgoingContactsList";
import { AcceptedContactsList } from "../main page lists/AcceptedContactsList";

const MainPage = () => {
    const { user, signal } = useGlobal();

    useEffect(() => {
        console.log(signal);
    }, [signal])

    return (
        <div className='main-page'>
            <Taskbar />
            {
                user && <TabBar
                    children={{
                        Groups: <GroupsList />,
                        Contacts: <AcceptedContactsList />,
                        "Incoming Requests": <IncomingContactsList />,
                        "Outgoing Requests": <OutgoingContactList />,
                        "Blocked Contacts": <ContactList listType={"blocked"} />
                    }}
                    defaultValue="Groups"
                />
            }
            {user && <AddButton />}
        </div>
    )
}

export default MainPage