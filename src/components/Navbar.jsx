function Navbar() {
  const navLinks = [
    { number: "01", label: "INTRODUCE", href: "#introduce" },
    { number: "02", label: "SKILLS", href: "#skills" },
    { number: "03", label: "EXPERIENCE", href: "#experience" },
    { number: "04", label: "AWARDS", href: "#awards" },
    { number: "05", label: "CONTACT", href: "#contact" },
  ];

  return (
    <nav aria-label="Main navigation">
      <a href="#introduce" aria-label="Go to introduction">
        DK
      </a>

      <ul>
        {navLinks.map((link) => (
          <li key={link.number}>
            <a href={link.href}>
              <span>{link.number}</span> {link.label}
            </a>
          </li>
        ))}
      </ul>

      <div>
        <button type="button" aria-label="Select Hungarian language">
          HU
        </button>
        <button type="button" aria-label="Select English language">
          EN
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
