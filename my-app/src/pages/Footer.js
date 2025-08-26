import React from 'react';

function Footer() {
  const resourcesLinks = [
    { href: "#", text: "Documentation" },
    { href: "#", text: "API Reference" },
    { href: "#", text: "Tutorials" },
    { href: "#", text: "GitHub Repository" }
  ];

  const platformLinks = [
    { href: "#", text: "Features" },
    { href: "#", text: "Pricing" },
    { href: "#", text: "FAQs" },
    { href: "#", text: "Roadmap" }
  ];

  const communityLinks = [
    { href: "#", text: "Discord" },
    { href: "#", text: "Telegram" },
    { href: "#", text: "Twitter" },
    { href: "#", text: "Reddit" }
  ];

  return (
    <footer className="mt-20 border-t py-10 border-neutral-700">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <div>
          <h3 className="text-md font-semibold mb-4">Resources</h3>
          <ul>
            {resourcesLinks.map((link, index) => (
              <li key={index}>
                <a
                  className="text-neutral-300 hover:text-white"
                  href={link.href}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-md font-semibold mb-4">Platform</h3>
          <ul>
            {platformLinks.map((link, index) => (
              <li key={index}>
                <a
                  className="text-neutral-300 hover:text-white"
                  href={link.href}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-md font-semibold mb-4">Community</h3>
          <ul>
            {communityLinks.map((link, index) => (
              <li key={index}>
                <a
                  className="text-neutral-300 hover:text-white"
                  href={link.href}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
