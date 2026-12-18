import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaGlobe } from "react-icons/fa";

// One place defining every social/contact link a developer profile can
// have, instead of five near-identical <a> blocks copy-pasted into every
// layout that shows a developer. Add a new link type here once and both
// the featured profile and the team grid pick it up automatically.
const LINK_DEFS = [
  { key: "github", icon: FaGithub, label: "GitHub", resolve: (l) => l.github },
  { key: "linkedin", icon: FaLinkedin, label: "LinkedIn", resolve: (l) => l.linkedin },
  { key: "portfolio", icon: FaGlobe, label: "Portfolio", resolve: (l) => l.portfolio },
  { key: "email", icon: FaEnvelope, label: "Email", resolve: (l) => `mailto:${l.email}` },
  {
    key: "whatsapp",
    icon: FaWhatsapp,
    label: "WhatsApp",
    resolve: (l) => `https://wa.me/${l.whatsapp.replace(/[^0-9]/g, "")}`,
  },
];

// variant "labeled": text + icon buttons (the featured single-developer
// profile). variant "icon": icon-only, for the compact team grid card.
const DeveloperLinks = ({ links, name, variant = "labeled" }) => {
  if (!links) return null;
  const active = LINK_DEFS.filter((def) => links[def.key]);
  if (active.length === 0) return null;

  if (variant === "icon") {
    return (
      <div className="flex items-center gap-4 text-steel-dim">
        {active.map((def) => (
          <a
            key={def.key}
            href={def.resolve(links)}
            target={def.key === "email" ? undefined : "_blank"}
            rel={def.key === "email" ? undefined : "noopener noreferrer"}
            aria-label={def.key === "email" ? `Email ${name}` : `${name} on ${def.label}`}
            className="hover:text-spark transition-colors"
          >
            <def.icon size={18} />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-3">
      {active.map((def) => (
        <a
          key={def.key}
          href={def.resolve(links)}
          target={def.key === "email" ? undefined : "_blank"}
          rel={def.key === "email" ? undefined : "noopener noreferrer"}
          className={
            def.key === "email"
              ? "flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ember-core hover:bg-ember-core-dim text-spark transition-colors"
              : "flex items-center gap-2 px-4 py-2.5 rounded-lg border border-line text-steel hover:text-spark hover:border-steel-dim transition-colors"
          }
        >
          <def.icon size={16} /> {def.label}
        </a>
      ))}
    </div>
  );
};

export default DeveloperLinks;
