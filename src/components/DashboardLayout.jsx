import DashboardHeader from "./DashboardHeader";
import { Outlet } from "react-router";

function DashboardLayout() {
    return (
        <div className="flex flex-col gap-4 border">
            <DashboardHeader />
            <main className="grid grid-cols-[0.2fr_0.8fr] h-[calc(100vh-7.5rem)]">
                <div className="border h-full font-bold flex justify-center items-center">Side Panel</div>

                <div className="border-3 h-full overflow-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default DashboardLayout;