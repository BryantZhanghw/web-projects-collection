import ThemeToggle from "./ThemeToggle";
export default function Navbar({ navigate, current }) {
    const linkClass = (id) =>
        `navbar__link${current === id ? " active" : ""}`;

    return (
        <nav className="navbar container">
            <h1 className="navbar__brand">Budget Buddy</h1>
            <div className="navbar__links">
                <button
                    className={linkClass("dashboard")}
                    onClick={() => navigate("dashboard")}
                >
                    dashdoor
                </button>
                <button
                    className={linkClass("transactions")}
                    onClick={() => navigate("transactions")}
                >
                    accounts
                </button>
                <button
                    className={linkClass("reports")}
                    onClick={() => navigate("reports")}
                >
                    statement
                </button>
                <ThemeToggle />
            </div>
        </nav>
    );
}
