import "./App.css";
import "./assets/IconMasks.css"
import MainPage from "./components/main page/MainPage";
import AlertHandler from "./components/alerts/AlertHandler";
import { ReactNode, useState } from "react";
import { GroupModel } from "./components/interfaces";
import GroupPage from "./components/group page/GroupPage";
import ErrorPage from "./components/misc/ErrorPage";
import { useGlobal } from "./GlobalContext";

function App() {
    const { page, setPage } = useGlobal();

    // const pageMap: Record<string, ReactNode> = {
    //     "main": <MainPage />,
    //     "group": 
    //         ? <GroupPage group={group} onReturnButtonClick={() => setPage(DisplayedPage.main)} />
    //         
    // }

    const pageMap = () => {
        switch (page.view) {
            case "main":
                return <MainPage />
            case "group":
                return <GroupPage group={page.group} />
            default: <ErrorPage onReturnButtonClick={() => setPage({ view: "main" })}>
                <div className="column">
                    <h1 className="no-margin left-align alert-heading-Error">Error:</h1>
                    <p className="no-margin left-align">Could not load group</p>
                </div>
            </ErrorPage>

        }
    }

    return (
        <div>
            {pageMap()}
            <AlertHandler />
        </div>
    )

}

export default App;
