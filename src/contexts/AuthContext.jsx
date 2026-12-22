import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "../services/firebase";

const AuthContext = createContext(); // Criando o contexto

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Função Login
    async function loginWithGoogle() {
        await signInWithPopup(auth, googleProvider);
    }

    // Função de Logout
    async function logout() {
        await signOut(auth);
    }

    return (
        <AuthContext.Provider value={{ user, loading, loginWithGoogle, logout }}>
            {children}
        </AuthContext.Provider >
    )
}

export function useAuth() { //Em vez de ter que importar useContext e AuthContext em toda tela que precisar do usuário, agora só vai precisar chamar useAuth()

    return (
        useContext(AuthContext)
    )
}