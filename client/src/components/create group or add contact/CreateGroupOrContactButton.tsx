import React, { useState } from 'react'
import CreateGroupPopup from './CreateGroupPopup'
import AddContactPopup from './AddContactPopup';

interface CreateGroupOrContactButtonProps {
    triggerFunc: () => void,
}

const CreateGroupOrContactButton = ({ triggerFunc }: CreateGroupOrContactButtonProps) => {
    type DisplayOptions = null | 'list' | 'create group' | 'add contact';

    const [displayOptions, setDisplayOptions] = useState<DisplayOptions>(null)

    const getDisplay = (d: DisplayOptions) => {
        switch (d) {
            case "list":
                return <div className='darker box column slide-in-from-bottom appear-on-top'>
                    <button
                        className="btn t-btn right-align"
                        onClick={() => setDisplayOptions('create group')}
                    >
                        Create Group
                    </button>
                    <button
                        className="btn t-btn right-align"
                        onClick={() => setDisplayOptions('add contact')}
                    >
                        Add Contact
                    </button>
                </div>

            case "create group":
                return <CreateGroupPopup
                    closeFunc={() => setDisplayOptions(null)}
                    triggerFunc={triggerFunc}
                />

            case "add contact":
                return <AddContactPopup
                    closeFunc={() => setDisplayOptions(null)}
                    triggerFunc={() => { }}
                />

            default:
                return <></>
        }
    }

    return (
        <div className='column anchor-bottom-right'>
            {getDisplay(displayOptions)}
            <button
                className={"btn circle-btn right-align rotate" + (displayOptions == 'list' ? " trigger-rotate" : "")}
                id="create-group-or-contact-btn"
                onClick={() => { setDisplayOptions(prev => (prev == null) ? 'list' : null) }}
            >
                <span className="plus-icon-mask"></span>
            </button>
        </div>
    )
}

export default CreateGroupOrContactButton