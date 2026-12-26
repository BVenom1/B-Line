import React, { ReactNode } from 'react'

interface GenericButtonProps {
    buttonContent: ReactNode,
    onClick: () => void,
    state: boolean,

}

const genericButton = ({ buttonContent, onClick, state }: GenericButtonProps) => {

    return (
        <button
            className={"btn circle-btn right-align rotate" + (state ? " trigger-rotate" : "")}
            onClick={onClick}
        >
            {buttonContent}
        </button>
    )
}

export default genericButton