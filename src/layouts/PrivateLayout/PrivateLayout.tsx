import { Outlet } from "react-router";
import Sidebar from "../../components/sidebar/Sidebar";
import styles from "./PrivateLayout.module.css";
function PrivateLayout() {
    return (
        <div className={styles.container}>
            <Sidebar />

            <main className={styles.main}>
                <Outlet />
            </main>
        </div>
    );
}

export default PrivateLayout;