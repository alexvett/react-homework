const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const users = [
    { id: 1, login: 'admin', password: 'admin123', name: 'Администратор' },
    { id: 2, login: 'user', password: 'user123', name: 'Пользователь' }
];

const hashString = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(36);
};

export const login = async (credentials) => {
    await delay(500);
    
    const { login: loginInput, password } = credentials;
    const user = users.find(u => u.login === loginInput && u.password === password);
    
    if (!user) {
        throw new Error('Неверный логин или пароль');
    }
    
    const token = hashString(`${user.id}-${user.login}-${Date.now()}`);
    const authData = {
        userId: user.id,
        userName: user.name,
        token: token
    };
    
    window.localStorage.setItem('authToken', token);
    window.localStorage.setItem('authData', JSON.stringify(authData));
    
    return authData;
};

export const logout = () => {
    window.localStorage.removeItem('authToken');
    window.localStorage.removeItem('authData');
};

export const getCurrentUser = () => {
    const authData = window.localStorage.getItem('authData');
    if (authData) {
        try {
            return JSON.parse(authData);
        } catch (e) {
            return null;
        }
    }
    return null;
};

export const isAuthenticated = () => {
    const token = window.localStorage.getItem('authToken');
    const authData = window.localStorage.getItem('authData');
    return !!(token && authData);
};

