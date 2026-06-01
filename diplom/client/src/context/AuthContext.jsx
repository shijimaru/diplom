    import React, {
    createContext,
    useContext,
    useEffect,
    useState
    } from 'react';

    const AuthContext = createContext(null);

    export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');

        if (savedUser) {
        setUser(JSON.parse(savedUser));
        }

        setLoading(false);
    }, []);

    const loginUser = (userData) => {
        setUser(userData);

        localStorage.setItem(
        'user',
        JSON.stringify(userData)
        );
    };

    const logoutUser = () => {
        setUser(null);

        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider
        value={{
            user,
            loading,
            loginUser,
            logoutUser
        }}
        >
        {children}
        </AuthContext.Provider>
    );
    }

    export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
        'useAuth должен использоваться внутри AuthProvider'
        );
    }

    return context;
    }