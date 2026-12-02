import React from 'react'
import { GroupModel, MemberGroup } from '../interfaces'

interface GroupButtonProps {
    group: GroupModel,
    time: Date,
    onClick: () => void
}

const GroupButton = ({ group, time, onClick }: GroupButtonProps) => {
    return (
        <div className="group-button row" onClick={onClick}>
            <div className="column">
                <h3 className="no-margin left-align">{group.group_name}</h3>
                <p className="no-margin left-align shadow-text">{group.description}</p>
            </div>
            <div className="space"></div>
            <div className='shadow-text'>{String(time).slice(0, 10)}</div>
        </div>
    )
}

export default GroupButton