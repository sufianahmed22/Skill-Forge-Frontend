import React, { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import API from "../api";
import SkillGrid from "./team/SkillGrid";
import DeveloperLinks from "./team/DeveloperLinks";

// "Meet the team" section — content managed by superadmin from the admin
// dashboard (components/admin/Developers.jsx). Shared between Home.jsx and
// About.jsx so both stay in sync automatically. Renders nothing if nobody
// has been added yet. A single developer gets a featured "About the
// creator" treatment instead of a sparse one-card grid; adding a second
// developer switches this back to a grid automatically. Per-skill boxes
// (SkillGrid) and social links (DeveloperLinks) are shared subcomponents
// so both layouts below stay in sync rather than duplicating five <a>
// blocks apiece.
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

          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-10 md:gap-14">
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

            <div className="md:border-l md:border-line md:pl-14">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-spark mb-1">
                {dev.name}
              </h2>
              <p className="text-ember-hot font-medium mb-5">{dev.role}</p>

              {dev.description && (
                <p className="text-steel leading-relaxed mb-8 max-w-2xl">{dev.description}</p>
              )}

              {dev.skills?.length > 0 && (
                <div className="mb-8">
                  <p className="text-steel-dim text-sm mb-3">Works with</p>
                  <SkillGrid skills={dev.skills} />
                </div>
              )}

              <DeveloperLinks links={dev.links} name={dev.name} variant="labeled" />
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
                <div className="mb-4">
                  <SkillGrid skills={dev.skills} dense />
                </div>
              )}

              <DeveloperLinks links={dev.links} name={dev.name} variant="icon" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
