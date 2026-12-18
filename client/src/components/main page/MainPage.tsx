import { useState } from "react";
import { useGlobal } from "../../GlobalContext";
import Taskbar from "./Taskbar";
import CreateGroupOrContactButton from "../create group or add contact/CreateGroupOrContactButton";
import GroupsList from "../main page lists/GroupsList";
import TabBar from "../misc/TabBar";
import ContactList from "../main page lists/ContactList";

const MainPage = () => {
    const { user } = useGlobal();

    const [trigger, setTrigger] = useState(false);
    const [contactTrigger, setContactTrigger] = useState(false);

    return (
        <div className='main-page'>
            <Taskbar />
            {
                user && <TabBar
                    children={{
                        Groups: <GroupsList reRenderTrigger={trigger} />,
                        Contacts: <ContactList rerenderTrigger={contactTrigger} listType={"accepted"} />,
                        "Incoming Requests": <ContactList listType={"incoming"} />,
                        "Outgoing Requests": <ContactList rerenderTrigger={contactTrigger} listType={"outgoing"} />,
                        "Blocked Contacts": <ContactList listType={"blocked"} />
                    }}
                    defaultValue="Groups"
                />
            }
            {user && <CreateGroupOrContactButton triggerFunc={() => setTrigger(prev => !prev)} />}
        </div>
    )
}

export default MainPage