import {
    signInWithPopup,
    signOut
} from "firebase/auth";

import {
    auth,
    provider
} from "../../services/firebase";

import { useAuth } from "../../context/AuthContext";

const GoogleLogin = () => {
    const { user, setUser } = useAuth();

    const login = async () => {
        try {
            const result = await signInWithPopup(
                auth,
                provider
            );

            setUser(result.user);
        } catch (error) {
            console.log(error);
        }
    };

    const logout = async () => {
        await signOut(auth);
        setUser(null);
    };

    return (
        <>
            {user ? (
                <div className="flex items-center gap-4">

                    <img
                        src={user.photoURL}
                        alt=""
                        className="w-10 h-10 rounded-full"
                    />

                    <button
                        onClick={logout}
                        className="bg-red-500 px-4 py-2 rounded-full"
                    >
                        Logout
                    </button>

                </div>
            ) : (
                <button
                    onClick={login}
                    className="bg-orange-500 px-5 py-2 rounded-full"
                >
                    Google Login
                </button>
            )}
        </>
    );
};

export default GoogleLogin;