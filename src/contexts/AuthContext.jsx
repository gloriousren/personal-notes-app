import { createContext, useContext, useEffect, useState } from 'react';
import { getAccessToken, getUserLogged, login as apiLogin, putAccessToken } from '../utils/network-data';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [checking, setChecking] = useState(true);
    useEffect(() => {
        let active = true;
        async function restoreSession() {
            if (getAccessToken()) {
                const result = await getUserLogged();
                if (active && !result.error) setUser(result.data);
                if (result.error) putAccessToken(null);
            }
            if (active) setChecking(false);
        }
        restoreSession();
        return () => { active = false; };
    }, []);
    
    const signIn = async (credentials) => {
    const result = await apiLogin(credentials);
    if (!result.error) {
        putAccessToken(result.data.accessToken);
        const profile = await getUserLogged();
        setUser(profile.error ? result.data : profile.data);
    }
    return result;
};

const signOut = () => { putAccessToken(null); setUser(null); };
return <AuthContext.Provider value={{ user, checking, signIn, signOut }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
