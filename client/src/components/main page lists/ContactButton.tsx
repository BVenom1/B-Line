import React from 'react'
import { UserContactModel } from '../interfaces'

interface ContactButtonProps {
    contact: UserContactModel,
}

const ContactButton = ({ contact }: ContactButtonProps) => {
    return (
        <div>ContactButton</div>
    )
}

export default ContactButton