import { useContext } from "react";
import { UserContext } from "../context/user/userContext";

function Profile() {
    const username = useContext(UserContext);
    return (
        <div>
            <h2>Welcome to React class!</h2>
            <p className="font-bold text-4xl">{username}</p>
        </div>
    )
}

export default Profile;