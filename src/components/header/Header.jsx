import './Header.css';
function Header() {
  return (
    <header className="header">
      <div className="header__logo">MyLogo</div>

      <nav className="header__nav">
        <a className="header__link" href="#">Home</a>
        <a className="header__link" href="#">About</a>
        <a className="header__link" href="#">Services</a>
      </nav>

      <button className="header__button">Sign in</button>
    </header>
  );
}

export default Header;


