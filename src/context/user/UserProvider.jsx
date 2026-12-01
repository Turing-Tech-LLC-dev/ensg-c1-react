import { UserContext } from "./userContext";

export function UserProvider({children}) {
    const username = "John Doe";
    
    return (
        <UserContext.Provider value={username}>
            {children}
        </UserContext.Provider>
    )
}