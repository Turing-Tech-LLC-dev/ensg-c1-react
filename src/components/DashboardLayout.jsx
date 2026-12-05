import DashboardHeader from "./DashboardHeader";
import { Outlet } from "react-router";

function DashboardLayout() {
    return (
        <div className="flex flex-col gap-4 border">
            <DashboardHeader />
            <main className="grid grid-cols-2">
                <div className="border">Side Panel</div>
                <div className="border-3 ">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default DashboardLayout;