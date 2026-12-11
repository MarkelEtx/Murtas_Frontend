import { createContext, useEffect, useState } from "react";
import type { User, LoginCredentials } from "../types/auth.types";
import * as authService from "../services/authService";

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;

    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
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
        const controller = new AbortController();
        const checkSession = async () => {
            console.log("Comprobando sesión...");
            try {
                const response = await authService.getMe(controller.signal);
                setUser(response.data);
            } catch (e) {
                if (e instanceof Error && e.name === "AbortError") {
                    return;
                }
                setUser(null);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        checkSession();
        return () => {
            controller.abort();
        };
    }, []);

    const login = async (credentials: LoginCredentials): Promise<void> => {
        const response = await authService.login(credentials);

        setUser(response.data.user);
    };

    const logout = async (): Promise<void> => {
        await authService.logout();

        setUser(null);
    };

    const refreshUser = async (): Promise<void> => {
        const response = await authService.getMe();
        setUser(response.data);
    };

    console.log("AuthContext:", {
        user,
        isAuthenticated: user !== null,
        loading,
        login,
        logout,
        refreshUser
    });

    return (
        <AuthContext.Provider
            value={{
                user, //Los datos del usuario.
                isAuthenticated: user !== null, //Indica si hay un usuario autenticado.
                loading, //	Indica si estamos comprobando la sesión.
                login, //Permite iniciar sesión.
                logout, //Permite cerrar sesión.
                refreshUser //refresca el usuario del context (para despues de una modificacion del de la bbdd)
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};