import React from 'react'
import { UserContactModel } from '../interfaces'

interface ContactButtonProps {
    contact: UserContactModel,
    time: Date,
}

const ContactButton = ({ contact, time }: ContactButtonProps) => {


    return (
        <div className="group-button row">
            <div className="column">
                <div className="row left-align">
                    <h3 className="no-margin">{contact.contact.nickname ?? contact.user.user_name}</h3>
                    <p className="no-margin right-align shadow-text">{contact.user.email}</p>
                </div>
                <p className="no-margin left-align shadow-text">{contact.user.status}</p>
            </div>
            <div className="space"></div>
            <div className='shadow-text'>{String(time).slice(0, 10)}</div>
        </div>
    )
}

export default ContactButton