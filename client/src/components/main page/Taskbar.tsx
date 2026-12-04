import { useGlobal } from '../../GlobalContext'
import SettingsButton from './SettingsButton';

const Taskbar = () => {
    const { user } = useGlobal();

    return (
        <div className='task-bar row'>
            {
                user != undefined
                    ? <div className="column">
                        <div className="row left-align">
                            <h2 className="no-margin">{user.user_name}</h2>
                            <p className='no-margin right-align shadow-text'>{user.email}</p>
                        </div>
                        <p className="no-margin left-align shadow-text">{user.status}</p>
                    </div>
                    : <h3 className='no-margin left-align'>Please log in</h3>
            }
            <div className="space"></div>
            <SettingsButton />
        </div>
    );
}

export default Taskbar;