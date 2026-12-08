import { Link } from "react-router";

function DashboardHeader() {
    return (
        <header className="h-30 flex flex-col gap-4 justify-center items-center font-bold text-3xl">
            <h1>Dashboard Header</h1>
            <nav className="flex gap-8">
                <Link to="/">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/dashboard/profile">Profile</Link>
                <Link to="/dashboard/products">Products</Link>
            </nav>
        </header>
    )
}

export default DashboardHeader;