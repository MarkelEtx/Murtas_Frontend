import { createContext, useEffect, useState } from "react";
import type { User, LoginCredentials } from "../types/auth.types";
import * as authService from "../services/authService";

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;

    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => Promise<void>;
}

interface AuthProviderProps {
    children: React.ReactNode;
}

export const AuthContext = createContext<AuthContextType | null>(null);
/*los componentes hijos pueden consultar la información y utilizar los métodos para solicitar cambios.
 El Provider es quien ejecuta la lógica y actualiza el estado compartido. */
export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkSession = async () => {
            console.log("Comprobando sesión...");
            try {
                const response = await authService.getMe();
                setUser(response.data);
            } catch {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkSession();
    }, []);

    const login = async (credentials: LoginCredentials): Promise<void> => {
        const response = await authService.login(credentials);

        setUser(response.data.user);
    };

    const logout = async (): Promise<void> => {
        await authService.logout();

        setUser(null);
    };

    console.log("AuthContext:", {
        user,
        isAuthenticated: user !== null,
        loading,
        login,
        logout
    });

    return (
        <AuthContext.Provider
            value={{
                user, //Los datos del usuario.
                isAuthenticated: user !== null, //Indica si hay un usuario autenticado.
                loading, //	Indica si estamos comprobando la sesión.
                login, //Permite iniciar sesión.
                logout //Permite cerrar sesión.
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};