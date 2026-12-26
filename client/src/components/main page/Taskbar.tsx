import { useGlobal } from '../../GlobalContext'
import SettingsButton from './SettingsButton';

const Taskbar = () => {
    const { user } = useGlobal();

    return (
        <div className='task-bar row'>
            {
                user != undefined
                    ? <div className="column">
                        <div className="row">
                            <h2 className="no-margin">{user.user_name}</h2>
                            <p className='no-margin shadow-text'>{user.email}</p>
                            <div className="space"></div>
                        </div>
                        <div className="row">
                            <p className="no-margin shadow-text">{user.status}</p>
                            <div className="space"></div>
                        </div>
                    </div>
                    : <h3 className='no-margin'>Please log in</h3>
            }
            <div className="space"></div>
            <SettingsButton />
        </div>
    );
}

export default Taskbar;