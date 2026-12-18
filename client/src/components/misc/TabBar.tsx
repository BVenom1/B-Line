import { ReactNode, useState } from 'react'

interface TabBarProps {
    children: Record<string, ReactNode>,
    defaultValue?: string,
}

const TabBar = ({ children, defaultValue }: TabBarProps) => {
    const [openTab, setOpenTab] = useState<string | undefined>(defaultValue)

    return (
        <div className="tab-bar">
            <div className="tab-btn-row">
                {
                    Object.entries(children).map(
                        (value: [string, ReactNode], index: number) =>
                            <button
                                key={index}
                                className={"tab-btn" + (openTab == value[0] ? " tab-btn-active" : "")}
                                onClick={() => setOpenTab(value[0])}
                            >{value[0]}</button>
                    )
                }
                <div className="space"></div>
            </div>
            <div className="tab-content">
                {
                    Object.entries(children).map(
                        (value: [string, ReactNode], index: number) =>
                            <div key={index} className={"tab-element" + (openTab == value[0] ? "" : " hidden")}>
                                {value[1]}
                            </div>
                    )
                }
            </div>
        </div>
    )
}

export default TabBar