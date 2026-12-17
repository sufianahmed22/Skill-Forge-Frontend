import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaGlobe, FaUser } from "react-icons/fa";
import API from "../api";

// "Meet the team" section — content managed by superadmin from the admin
// dashboard (components/admin/Developers.jsx). Shared between Home.jsx and
// About.jsx so both stay in sync automatically. Renders nothing if nobody
// has been added yet. A single developer gets a featured "About the
// creator" treatment instead of a sparse one-card grid; adding a second
// developer switches this back to a grid automatically.
const TeamSection = () => {
  const [developers, setDevelopers] = useState([]);

  useEffect(() => {
    const fetchDevelopers = async () => {
      try {
        const res = await API.get("/developers");
        setDevelopers(res.data);
      } catch (err) {
        console.error(err);
        // Non-critical — the rest of the page still works without it.
      }
    };
    fetchDevelopers();
  }, []);

  if (developers.length === 0) return null;

  if (developers.length === 1) {
    const dev = developers[0];
    return (
      <section className="px-6 py-24 border-t border-line relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-ember-core/15 blur-3xl rounded-full" aria-hidden="true" />
        <div className="max-w-5xl mx-auto relative">
          <p className="text-ember-hot font-mono text-sm mb-3">Who's behind this</p>
          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-center">
            {dev.image ? (
              <img
                src={dev.image}
                alt={dev.name}
                loading="lazy"
                decoding="async"
                className="w-40 h-40 md:w-56 md:h-56 rounded-2xl object-cover border border-line shadow-2xl mx-auto md:mx-0"
              />
            ) : (
              <div className="w-40 h-40 md:w-56 md:h-56 rounded-2xl bg-panel-raised border border-line flex items-center justify-center text-steel-dim mx-auto md:mx-0">
                <FaUser size={56} />
              </div>
            )}

            <div>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-spark mb-1">
                {dev.name}
              </h2>
              <p className="text-ember-hot font-medium mb-5">{dev.role}</p>

              {dev.description && (
                <p className="text-steel leading-relaxed mb-6 max-w-2xl">{dev.description}</p>
              )}

              {dev.skills?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {dev.skills.map((skill, i) => (
                    <span
                      key={`${skill}-${i}`}
                      className="bg-ember-core/10 text-ember-hot border border-ember-core/30 px-3 py-1.5 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {dev.links?.github && (
                  <a
                    href={dev.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-line text-steel hover:text-spark hover:border-steel-dim transition-colors"
                  >
                    <FaGithub size={16} /> GitHub
                  </a>
                )}
                {dev.links?.linkedin && (
                  <a
                    href={dev.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-line text-steel hover:text-spark hover:border-steel-dim transition-colors"
                  >
                    <FaLinkedin size={16} /> LinkedIn
                  </a>
                )}
                {dev.links?.portfolio && (
                  <a
                    href={dev.links.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-line text-steel hover:text-spark hover:border-steel-dim transition-colors"
                  >
                    <FaGlobe size={16} /> Portfolio
                  </a>
                )}
                {dev.links?.email && (
                  <a
                    href={`mailto:${dev.links.email}`}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ember-core hover:bg-ember-core-dim text-spark transition-colors"
                  >
                    <FaEnvelope size={16} /> Email
                  </a>
                )}
                {dev.links?.whatsapp && (
                  <a
                    href={`https://wa.me/${dev.links.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-line text-steel hover:text-spark hover:border-steel-dim transition-colors"
                  >
                    <FaWhatsapp size={16} /> WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-20 border-t border-line">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-3xl font-semibold text-spark mb-2">Meet the team</h2>
        <p className="text-steel mb-12">The people building Skill Forge.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {developers.map((dev) => (
            <div
              key={dev._id}
              className="bg-panel border border-line rounded-xl p-6 hover:border-ember-core/60 transition-colors"
            >
              <div className="flex items-center gap-4 mb-4">
                {dev.image ? (
                  <img
                    src={dev.image}
                    alt={dev.name}
                    loading="lazy"
                    decoding="async"
                    className="w-16 h-16 rounded-full object-cover border border-line"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-panel-raised border border-line flex items-center justify-center text-steel-dim">
                    <FaUser size={22} />
                  </div>
                )}
                <div>
                  <h3 className="text-spark font-medium">{dev.name}</h3>
                  <p className="text-sm text-ember-hot">{dev.role}</p>
                </div>
              </div>

              {dev.description && (
                <p className="text-sm text-steel leading-relaxed mb-4">{dev.description}</p>
              )}

              {dev.skills?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {dev.skills.map((skill, i) => (
                    <span
                      key={`${skill}-${i}`}
                      className="bg-ember-core/10 text-ember-hot border border-ember-core/30 px-2.5 py-1 rounded-full text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-4 text-steel-dim">
                {dev.links?.github && (
                  <a
                    href={dev.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dev.name} on GitHub`}
                    className="hover:text-spark transition-colors"
                  >
                    <FaGithub size={18} />
                  </a>
                )}
                {dev.links?.linkedin && (
                  <a
                    href={dev.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dev.name} on LinkedIn`}
                    className="hover:text-spark transition-colors"
                  >
                    <FaLinkedin size={18} />
                  </a>
                )}
                {dev.links?.email && (
                  <a
                    href={`mailto:${dev.links.email}`}
                    aria-label={`Email ${dev.name}`}
                    className="hover:text-spark transition-colors"
                  >
                    <FaEnvelope size={18} />
                  </a>
                )}
                {dev.links?.whatsapp && (
                  <a
                    href={`https://wa.me/${dev.links.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Message ${dev.name} on WhatsApp`}
                    className="hover:text-spark transition-colors"
                  >
                    <FaWhatsapp size={18} />
                  </a>
                )}
                {dev.links?.portfolio && (
                  <a
                    href={dev.links.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${dev.name}'s portfolio`}
                    className="hover:text-spark transition-colors"
                  >
                    <FaGlobe size={18} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
