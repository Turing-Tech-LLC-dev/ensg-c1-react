import { NavLink } from "react-router";
import { navList } from "../../data/nav";

function HeaderNav() {
    return (
        <header className="h-18 border-b border-black/40 sticky top-0 z-50 flex items-center justify-center bg-white">
            <nav className="flex gap-10">
                {
                    navList.map(route => (
                        <NavLink
                            key={route.id}
                            to={route.href}
                            className={({ isActive }) =>
                            isActive ? "text-blue-600 font-bold text-3xl" : "font-bold text-3xl"
                            }
                        >
                            {route.linkText}
                        </NavLink>
                    ))
                }
            </nav>
        </header>
    )
}

export default HeaderNav;