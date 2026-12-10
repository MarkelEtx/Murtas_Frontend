import styles from "./Dashboard.module.css";
import { useAuth } from "../../hooks/useAuth";

function Dashboard() {
    const { user, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Error al cerrar sesión:", error);
        }
    };

    return (
        <main className={styles.container}>
            <div className={styles.card}>
                <h1>Dashboard</h1>

                <p>¡Bienvenido, {user?.nombre}!</p>
                <p>{user?.email}</p>

                <button onClick={handleLogout}>
                    Cerrar sesión
                </button>
            </div>
        </main>
    );
}

export default Dashboard;