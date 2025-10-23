import React from "react";

const Header = ({name, contacts}) => {
    return(
    <header className="cv-header">
        <h1 className="cv-name">
            {name}
        </h1>
        <p className="cv-contact">
            {contacts}
        </p>
        <img src="/profilovafotka.jpg" alt="profilovafotka" className="cv-photo" />
    </header>
    )
}

export default Header;