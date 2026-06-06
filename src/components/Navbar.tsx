export default function Navbar() {
  const links = ['Homepage', 'Gallery', 'Buy NFT', 'FAQ', 'Contact'];

  return (
    <nav className="hidden lg:flex items-center justify-center liquid-glass rounded-[28px] px-[52px] py-[24px]">
      <ul className="flex items-center gap-8">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              className="font-grotesk text-[13px] uppercase tracking-wider text-cream hover:text-neon transition-colors duration-300"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
