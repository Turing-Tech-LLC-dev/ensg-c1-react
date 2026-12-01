import Button from "./Button";
import toast from "react-hot-toast";
import Profile from "./Profile";
import { UserProvider } from "../context/user/UserProvider";

function MakeAnnoucement() {
    function announce() {
        toast.success("Announcement: Today we will be learning context API in React.");
    }

    return (
        <div>
            <h2>Today's Announcement</h2>

            <Button 
                styles="bg-blue-500 text-white rounded-3xl py-2 px-8 cursor-pointer"
                onClick={announce}
            >
                Make Annoucement
            </Button>

            <UserProvider>
                <Profile />
            </UserProvider>
        </div>
    )
}

export default MakeAnnoucement;