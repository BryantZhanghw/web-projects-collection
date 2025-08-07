import React, { useState } from "react";
import "./App.css";
import ThemeProvider from "./context/ThemeContext";
import SkipLink from "./components/SkipLink";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Reports from "./pages/Reports";
export default function App() {
    const [page, setPage] = useState("dashboard");

    const renderPage = () => {
        switch (page) {
            case "transactions":
                return <Transactions />;
            case "reports":
                return <Reports />;
            default:
                return <Dashboard />;
        }
    };

    return (
        <ThemeProvider>
            <SkipLink />

            <header>
                <Navbar navigate={setPage} current={page} />
            </header>

            <main id="main-content" className="container py-4">
                {renderPage()}
            </main>

            <footer className="container py-4" aria-label="Footer">
                <p className="footer__text">
                © 2025 Budget Buddy
                </p>
            </footer>
        </ThemeProvider>
    );
}

