import TabBar from "./components/misc/TabBar";
import "./App.css";

const Test = () => {

    return (
        <div className="container">
            <div className="margin-box">
                <h1 className="no-margin">Test</h1>
                <TabBar
                    children={{
                        Groups: <div>
                            Groups
                        </div>,
                        Contacts: <div>
                            Contacts
                        </div>,
                        Requests: <div>
                            Requests
                        </div>
                    }}
                ></TabBar>
            </div>
        </div>
    )
}

export default Test