import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../redux/authSlice';
import styles from './Pages.module.scss';

const AuthPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loginInput, setLoginInput] = useState('');
    const [password, setPassword] = useState('');
    
    const status = useSelector(state => state.auth.status);
    const error = useSelector(state => state.auth.error);
    const isAuthenticated = useSelector(state => state.auth.isAuthenticated);

    React.useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!loginInput.trim() || !password.trim()) {
            return;
        }

        const result = await dispatch(loginUser({ login: loginInput.trim(), password }));
        
        if (loginUser.fulfilled.match(result)) {
            navigate('/');
        }
    };

    return (
        <div className={styles.pageContainer}>
            <h1 className={styles.title}>Авторизация</h1>
            
            <form onSubmit={handleSubmit} className={styles.authForm}>
                <div className={styles.formGroup}>
                    <label htmlFor="login">Логин:</label>
                    <input
                        id="login"
                        type="text"
                        value={loginInput}
                        onChange={(e) => setLoginInput(e.target.value)}
                        required
                        disabled={status === 'loading'}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="password">Пароль:</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={status === 'loading'}
                    />
                </div>

                {error && (
                    <div className={styles.errorMessage}>
                        {error}
                    </div>
                )}

                <button 
                    type="submit" 
                    className={styles.homeButton}
                    disabled={status === 'loading'}
                >
                    {status === 'loading' ? 'Вход...' : 'Войти'}
                </button>
            </form>
        </div>
    );
};

export default AuthPage;

