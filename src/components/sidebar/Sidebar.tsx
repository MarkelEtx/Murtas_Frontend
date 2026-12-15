import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { NavLink } from "react-router";
import {
    ChevronLeft,
    Euro,
    House,
    Users,
    RugbyBall,
    SquareArrowLeftExit,
    HandCoins,
    RotateCcwClock,
    ReceiptText,
    type LucideIcon,
} from "lucide-react";
import styles from "./Sidebar.module.css";

// const STORAGE_KEY = "rugbyapp:sidebar-collapsed";

type NavItem = {
    to: string;
    label: string;
    icon: LucideIcon;
    soloCapitan?: boolean;
};

const NAV_ITEMS: NavItem[] = [
    { to: "/dashboard", label: "Dashboard", icon: House, soloCapitan: true },
    { to: "/jugadores", label: "Jugadores", icon: Users },
    { to: "/tipos-multas", label: "Tipo de Multa", icon: HandCoins, soloCapitan: true },
    { to: "/multas", label: "Multas", icon: Euro, soloCapitan: true },
    { to: "/mis-multas", label: "Mis multas", icon: ReceiptText },
    { to: "/historial", label: "Historial", icon: RotateCcwClock, soloCapitan: true },
];

function Sidebar() {

    const { logout, user } = useAuth();

    // const [collapsed, setCollapsed] = useState(
    //     () => localStorage.getItem(STORAGE_KEY) === "true"
    // );

    // useEffect(() => {
    //     localStorage.setItem(STORAGE_KEY, String(collapsed));
    // }, [collapsed]);

    // const toggleLabel = collapsed ? "Expandir menú" : "Contraer menú";
    const esCapitan = user?.jugador?.capitan === true;
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
            <div className={styles.header}>
                <span className={styles.logo} aria-hidden="true"><RugbyBall /></span>
                <span className={styles.title}>Murtas App</span>
            </div>
            <div className={styles.saludo}>
                {!collapsed ? (
                    <>
                        <span>¡Hola! </span>
                        <strong>{user?.nombre || "Usuario"}</strong>
                    </>
                ) : (
                    <span title={`Hola ${user?.nombre || "Usuario"}`}>
                        {user?.nombre?.charAt(0).toUpperCase() || "U"}
                    </span>
                )}
            </div>
            <button
                type="button"
                className={styles.toggle}
                onClick={() => setCollapsed((prev) => !prev)}
                aria-expanded={!collapsed}
            >
                <ChevronLeft className={styles.icon} aria-hidden="true" />
            </button>

            <nav className={styles.nav} aria-label="Navegación principal">
                {NAV_ITEMS
                    .filter((item) => {
                        //comprueba que si la ventana es de solocapitan , mira el ususario y si es capi la muestra pero sino no
                        if (item.soloCapitan === true) {
                            if (esCapitan === false) {
                                return false;
                            }
                        }
                        return true;
                    })
                    .map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            title={collapsed ? label : undefined}
                            className={({ isActive }) =>
                                `${styles.link} ${isActive ? styles.active : ""}`
                            }
                        >
                            <Icon className={styles.icon} strokeWidth={1.8} aria-hidden="true" />
                            <span className={styles.label}>{label}</span>
                        </NavLink>
                    ))}
            </nav>
            <button
                type="button"
                className={`${styles.link} ${styles.logout}`}
                title={collapsed ? "Cerrar sesión" : undefined}
                onClick={logout}
            >
                <SquareArrowLeftExit className={styles.icon} />
                {!collapsed && (
                    <span className={styles.label}>Cerrar sesión</span>
                )}
            </button>
        </aside>
    );
}

export default Sidebar;