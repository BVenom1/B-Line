import { useState } from "react";
import { useGlobal } from "../../GlobalContext";
import Taskbar from "./Taskbar";
import GroupsList from "../main page lists/GroupsList";
import TabBar from "../misc/TabBar";
import ContactList from "../main page lists/ContactList";
import { IncomingContactsList } from "../main page lists/IncomingContactsList";
import { AddButton } from "./AddButton";

const MainPage = () => {
    const { user } = useGlobal();

    return (
        <div className='main-page'>
            <Taskbar />
            {
                user && <TabBar
                    children={{
                        Groups: <GroupsList />,
                        Contacts: <ContactList listType={"accepted"} />,
                        "Incoming Requests": <IncomingContactsList />,
                        "Outgoing Requests": <ContactList rerenderTrigger={false} listType={"outgoing"} />,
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