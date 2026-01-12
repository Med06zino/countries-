import React, { useState, useEffect } from "react";
// import { UilArrowUp } from "@iconscout/react-unicons";


const BackToTop = () => {
    const [visible, setVisible] = useState(false);

    //La fonction pour gérer l'affichage selon le scroll
    const toggleVisibility = () => {
        if (window.scrollY > 100) {
            setVisible(true);
        } else {
            setVisible(true);
        }
    };

    // Scroll vers le haut
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth", // remonte doucement
        });
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    return (
        <>
            {visible && (
                <button
                    onClick={scrollToTop}
                    style={{
                        position: "fixed",
                        display: "flex",
                        margin: " 2px 0 2px auto",
                        bottom: "20px",
                        right: "20px",
                        padding: "10px 15px",
                        fontSize: "18px",
                        border: "none",
                        borderRadius: "100px",
                        backgroundColor: "gold",
                        color: "#fff",
                        cursor: "pointer",
                        zIndex: 1000,
                    }}
                >
                    ⇯   
                    {/* <UilArrowUp size="24" /> */}
                </button>
            )}
        </>
    );
};

export default BackToTop;