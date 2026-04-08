import { useAppSelector } from "../store/hook";
import { useAppDispatch } from "../store/hook";
import { authSlice } from "../store/authSlice";

const WelcomePage = () => {
    const { userData, loading } = useAppSelector(state => state.auth);
    const dispatch = useAppDispatch();

    const handleLogout = () => {
        localStorage.removeItem('token');
        dispatch(authSlice.actions.logOut());
    };

    const getFullName = () => {
        if (!userData) return "Пользователь";
        const { firstname, middlename, lastname } = userData;
        const nameParts = [lastname, firstname, middlename].filter(Boolean);
        return nameParts.length > 0 ? nameParts.join(' ') : "Пользователь";
    };

    return (
        <div className="welcome-container">
            <div className="user-info">
                <h1>Добро пожаловать!</h1>
                {loading ? (
                    <p style={{ textAlign: 'center', color: '#999' }}>Загрузка...</p>
                ) : userData ? (
                    <>
                        <p style={{ fontSize: '18px', fontWeight: '600', marginBottom: '12px' }}>
                            {getFullName()}
                        </p>
                        {userData.phone && (
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid #eee' }}>
                                <span style={{ color: '#999', fontSize: '13px' }}>Телефон</span>
                                <span style={{ fontSize: '14px' }}>{userData.phone}</span>
                            </div>
                        )}
                        {userData.email && (
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid #eee' }}>
                                <span style={{ color: '#999', fontSize: '13px' }}>Email</span>
                                <span style={{ fontSize: '14px' }}>{userData.email}</span>
                            </div>
                        )}
                        {userData.city && (
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid #eee' }}>
                                <span style={{ color: '#999', fontSize: '13px' }}>Город</span>
                                <span style={{ fontSize: '14px' }}>{userData.city}</span>
                            </div>
                        )}
                    </>
                ) : (
                    <p style={{ textAlign: 'center', color: '#999' }}>Данные не загружены</p>
                )}
            </div>
            <button onClick={handleLogout} className="logout-button">
                Выйти
            </button>
        </div>
    );
};

export default WelcomePage;
