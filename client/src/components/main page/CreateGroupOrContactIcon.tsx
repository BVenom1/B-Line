import React, { useState } from 'react'

const CreateGroupOrContactIcon = () => {
    const [displayOptions, setDisplayOptions] = useState(false)

    return (
        <div className='column anchor-bottom-right'>
            {
                displayOptions &&
                <div className='dark-box column slide-in-from-bottom'>
                    <h1 className="no-margin">Create Group</h1>
                    <h1 className="no-margin">Add Contact</h1>
                </div>
            }
            <button
                className="btn circle-btn right-align"
                onClick={() => { setDisplayOptions(prev => !prev) }}
            >
                <span className="plus-icon-mask"></span>
            </button>
        </div>
    )
}

export default CreateGroupOrContactIcon