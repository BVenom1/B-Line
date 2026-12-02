import React, { useState } from 'react'
import CreateGroupPopup from './CreateGroupPopup'

interface CreateGroupOrContactButtonProps {
    triggerFunc: () => void,
}

const CreateGroupOrContactButton = ({ triggerFunc }: CreateGroupOrContactButtonProps) => {
    type DisplayOptions = null | 'list' | 'create group' | 'add contact'

    const [displayOptions, setDisplayOptions] = useState<DisplayOptions>(null)

    return (
        <div className='column anchor-bottom-right'>
            {
                displayOptions == 'list' &&
                <div className='dark box column slide-in-from-bottom'>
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
            }
            {
                displayOptions == 'create group' &&
                <CreateGroupPopup
                    closeFunc={() => setDisplayOptions(null)}
                    triggerFunc={triggerFunc}
                />
            }
            <button
                className={"btn circle-btn right-align rotate" + (displayOptions == 'list' ? " trigger-rotate" : "")}
                onClick={() => { setDisplayOptions(prev => (prev == null) ? 'list' : null) }}
            >
                <span className="plus-icon-mask"></span>
            </button>
        </div>
    )
}

export default CreateGroupOrContactButton