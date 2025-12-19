import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <h3 className="logo">Rizka</h3>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#project">Project</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
