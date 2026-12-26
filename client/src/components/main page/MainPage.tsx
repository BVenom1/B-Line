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
    const [requestTrigger, setRequestTrigger] = useState(false);

    return (
        <div className='main-page'>
            <Taskbar />
            {
                user && <TabBar
                    children={{
                        Groups: <GroupsList reRenderTrigger={trigger} />,
                        Contacts: <ContactList listType={"accepted"} />,
                        "Incoming Requests": <ContactList listType={"incoming"} />,
                        "Outgoing Requests": <ContactList rerenderTrigger={requestTrigger} listType={"outgoing"} />,
                        "Blocked Contacts": <ContactList listType={"blocked"} />
                    }}
                    defaultValue="Groups"
                />
            }
            {/* {
                user && <CreateGroupOrContactButton
                    groupTriggerFunc={() => setTrigger(prev => !prev)}
                    contactTriggerFunc={() => setRequestTrigger(prev => !prev)}
                />
            } */}
        </div>
    )
}

export default MainPage