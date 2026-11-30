const navigation = [
  { number: "01", label: "INTRODUCE", href: "#introduce" },
  { number: "02", label: "SKILLS", href: "#skills" },
  { number: "03", label: "WORKS", href: "#works" },
  { number: "04", label: "AWARDS", href: "#awards" },
  { number: "05", label: "CONTACT", href: "#contact" },
];

function Navbar() {
  return (
    <nav className="navbar">
      {navigation.map((item) => (
        <a key={item.number} href={item.href} className="navbar-link">
          <span>{item.number}</span>
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export default Navbar;
