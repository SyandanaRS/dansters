import './css/Header.css'

function Header() {
    return (
        <header className="header">
            <a href="/" className="logo">Dansters</a>

            <nav>
                <a href="#about">About</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </nav>
        </header>
    )
}

export default Header