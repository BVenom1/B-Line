import React from 'react'
import { GroupModel } from '../interfaces'
import { useGlobal } from '../../GlobalContext'

interface GroupButtonProps {
    group: GroupModel,
    time: Date,
}

const GroupButton = ({ group, time }: GroupButtonProps) => {
    const { setPage } = useGlobal();

    return (
        <div className="group-button row" onClick={() => setPage({ view: "group", group: group })}>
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