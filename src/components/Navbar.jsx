import "./Navbar.css";

function Navbar() {
    return(
        <nav className="navbar navbar-expand-lg px-lg-5">
            <div className="container-fluid">
                <a href="#" className="navbar-brand"><img src="/ailogo.svg" alt="ailogo" style={{height:"50px"}}/></a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <i className="bi bi-list a-white"></i>
                </button>
                <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
                    <div className="navbar-nav gap-3">
                        <a href="#work" className="a-link">WORK</a>
                        <a href="#about" className="a-link">ABOUT</a>
                        <a href="#contact" className="a-link">CONTACT</a>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar