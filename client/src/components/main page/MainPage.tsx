import { useEffect, useState } from "react";
import { useGlobal } from "../../GlobalContext";
import Taskbar from "./Taskbar";
import { GroupModel, MemberGroup, Timed } from "../interfaces";
import GroupButton from "./GroupButton";
import CreateGroupOrContactButton from "../create group or add contact/CreateGroupOrContactButton";

interface MainPageProps {
    onGroupButtonClick: (group: GroupModel) => void
}

const MainPage = ({ onGroupButtonClick }: MainPageProps) => {
    const { user, token, addAlert } = useGlobal();

    const [groups, setGroups] = useState<Timed<MemberGroup>[]>([]);
    const [sortedGroups, setSortedGroups] = useState<Timed<MemberGroup>[]>([]);
    const [trigger, setTrigger] = useState(false);

    useEffect(() => {
        if (user == null || user == undefined) {
            setGroups([]);
            return;
        }
        try {
            fetch("http://127.0.0.1:8000/api/group/get_groups", {
                method: 'GET',
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            })
                .then(res => {
                    if (!res.ok) {
                        addAlert({
                            style: "Error",
                            children: res.statusText
                        });
                        throw new Error(res.statusText)
                    }
                    return res.json()
                })
                .then(resJSON => {
                    console.log(resJSON);
                    setGroups(resJSON);
                })
        } catch (e: unknown) {
            if (e instanceof Error) {
                console.error("Failed to fetch groups: ", e.message)
            } else {
                console.error("Unknown error when fetching groups: ", String(e))
            }
        }

    }, [user, trigger])

    useEffect(() => {
        let t = [...groups];
        t.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
        setSortedGroups(t);
    }, [groups])

    return (
        <div className='main-page'>
            <Taskbar />
            <div className="scroll">
                {
                    sortedGroups.map(
                        g =>
                            <GroupButton
                                group={g.item.group}
                                time={g.time}
                                onClick={() => onGroupButtonClick(g.item.group)}
                            />
                    )
                }
            </div>
            {user && <CreateGroupOrContactButton triggerFunc={() => setTrigger(prev => !prev)} />}
        </div>
    )
}

export default MainPage