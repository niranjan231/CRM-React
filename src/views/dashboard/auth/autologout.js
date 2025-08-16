import { useEffect } from "react";

const Autologout = ({ children }) => {
    const events = [
        "load",
        "mousemove",
        "mousedown",
        "click",
        "scroll",
        "keypress",
    ];
    let timer;

    const handleLogoutTimer = () => {
        // setTimeout(() => {
        //     alert("You are being logged out in 30 seconds due to inactivity")
        // }, 5*1000)
        timer = setTimeout(() => {
            // clears any pending timer.
            resetTimer();
            Object.values(events).forEach((item) => {
                window.removeEventListener(item, resetTimer);
            });
            logoutAction();
        }, 60*1000); // 10000ms = 10secs. You can change the time.
    };

    const resetTimer = () => {
        if (timer) clearTimeout(timer);
    };

    useEffect(() => {
        Object.values(events).forEach((item) => {
            window.addEventListener(item, () => {
                resetTimer();
                handleLogoutTimer();
            });
        });
    }, []);

    const logoutAction = () => {
        localStorage.clear();
        window.location.pathname = "/";
    };

    // return children;
    return(
        <>
            {children}
        </>
    )
};

export default Autologout;