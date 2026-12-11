import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { NavLink } from "react-router";
import {
    ChartColumn,
    ChevronLeft,
    Euro,
    House,
    Shield,
    Users,
    RugbyBall,
    SquareArrowLeftExit,
    HandCoins,
    RotateCcwClock,
    type LucideIcon,
} from "lucide-react";
import styles from "./Sidebar.module.css";

// const STORAGE_KEY = "rugbyapp:sidebar-collapsed";

type NavItem = {
    to: string;
    label: string;
    icon: LucideIcon;
};

const NAV_ITEMS: NavItem[] = [
    { to: "/dashboard", label: "Dashboard", icon: House },
    { to: "/jugadores", label: "Jugadores", icon: Users },
    { to: "/tipos-multas", label: "Tipo de Multa", icon: HandCoins },
    { to: "/multas", label: "Multas", icon: Euro },
    { to: "/equipos", label: "Equipos", icon: Shield },
    { to: "/estadisticas", label: "Estadísticas", icon: ChartColumn },
    { to: "/historial", label: "Historial", icon: RotateCcwClock },
];

function Sidebar() {

    const { logout } = useAuth();

    // const [collapsed, setCollapsed] = useState(
    //     () => localStorage.getItem(STORAGE_KEY) === "true"
    // );

    // useEffect(() => {
    //     localStorage.setItem(STORAGE_KEY, String(collapsed));
    // }, [collapsed]);

    // const toggleLabel = collapsed ? "Expandir menú" : "Contraer menú";
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
            <div className={styles.header}>
                <span className={styles.logo} aria-hidden="true"><RugbyBall /></span>
                <span className={styles.title}>RugbyApp</span>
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
                {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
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
                <SquareArrowLeftExit />
                {!collapsed && (
                    <span className={styles.label}>Cerrar sesión</span>
                )}
            </button>
        </aside>
    );
}

export default Sidebar;