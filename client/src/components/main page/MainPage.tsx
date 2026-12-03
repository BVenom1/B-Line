import { useState } from "react";
import { useGlobal } from "../../GlobalContext";
import Taskbar from "./Taskbar";
import CreateGroupOrContactButton from "../create group or add contact/CreateGroupOrContactButton";
import GroupsList from "../main page lists/GroupsList";

const MainPage = () => {
    const { user } = useGlobal();

    const [trigger, setTrigger] = useState(false);

    return (
        <div className='main-page'>
            <Taskbar />
            <GroupsList reRenderTrigger={trigger} />
            {user && <CreateGroupOrContactButton triggerFunc={() => setTrigger(prev => !prev)} />}
        </div>
    )
}

export default MainPage