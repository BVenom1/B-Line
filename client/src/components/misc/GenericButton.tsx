import React, { ReactNode } from 'react'

interface GenericButtonProps {
    buttonContent: ReactNode,
    onClick: () => void,
    state: boolean,

}

const GenericButton = ({ buttonContent, onClick, state = false }: GenericButtonProps) => {

    return (
        <button
            className={"btn circle-btn right-align rotate" + (state ? " trigger-rotate" : "")}
            onClick={onClick}
        >
            {buttonContent}
        </button>
    )
}

export default GenericButton