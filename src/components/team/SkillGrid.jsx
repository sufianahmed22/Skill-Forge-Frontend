import React from "react";

// Each skill gets its own box — a flat, bordered tile with a thin
// ember-gradient accent bar on the left, rather than a pill/badge. Tiles
// sit in a grid instead of flex-wrapping, so the list reads as a set of
// discrete, equally-weighted items (a toolkit) instead of one run-on
// line of tags.
const SkillGrid = ({ skills, dense = false }) => {
  if (!skills?.length) return null;

  return (
    <div className={`grid grid-cols-2 sm:grid-cols-3 ${dense ? "gap-1.5" : "gap-2"}`}>
      {skills.map((skill, i) => (
        <div
          key={`${skill}-${i}`}
          className={`relative overflow-hidden rounded-md border border-line bg-panel-raised/60 pl-3 pr-2.5 font-mono text-steel ${
            dense ? "py-1.5 text-xs" : "py-2.5 text-sm"
          }`}
        >
          <span
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-ember-hot to-ember-core"
            aria-hidden="true"
          />
          {skill}
        </div>
      ))}
    </div>
  );
};

export default SkillGrid;
