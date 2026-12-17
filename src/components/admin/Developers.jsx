import React, { useState, useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UploadCloud, Trash2, Plus, X } from "lucide-react";
import API from "../../api";
import { uploadMediaFile } from "../../utils/uploadMedia";

const EMPTY_DEVELOPER = {
  name: "",
  role: "",
  description: "",
  image: "",
  links: { github: "", linkedin: "", email: "", whatsapp: "", portfolio: "" },
  skills: [],
  order: 0,
};

// Superadmin-only panel (this view only ever renders inside AdminDashboard,
// which is already gated by AdminRoute) for managing the "Meet the team"
// section shown on the public homepage. See Backend/routes/developers.js —
// reads are public, every write here requires superadmin.
const Developers = () => {
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const fileInputRefs = useRef({});

  const loadDevelopers = async () => {
    try {
      const res = await API.get("/developers");
      setDevelopers(res.data);
    } catch (err) {
      toast.error("Failed to load developers");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDevelopers();
  }, []);

  const handleAddNew = () => {
    // A client-only placeholder with a temporary key; it becomes a real
    // document on first save (handleSave below posts instead of puts).
    setDevelopers((prev) => [...prev, { ...EMPTY_DEVELOPER, _id: `new-${Date.now()}` }]);
  };

  const handleChange = (id, field, value) => {
    setDevelopers((prev) =>
      prev.map((d) => (d._id === id ? { ...d, [field]: value } : d))
    );
  };

  const handleLinkChange = (id, linkField, value) => {
    setDevelopers((prev) =>
      prev.map((d) =>
        d._id === id ? { ...d, links: { ...d.links, [linkField]: value } } : d
      )
    );
  };

  // Skills are a free-form, open-ended list — superadmin can add as many as
  // they want, one at a time, rather than picking from a fixed set.
  const [skillDrafts, setSkillDrafts] = useState({}); // id -> text currently typed

  const handleAddSkill = (id) => {
    const value = (skillDrafts[id] || "").trim();
    if (!value) return;
    setDevelopers((prev) =>
      prev.map((d) =>
        d._id === id ? { ...d, skills: [...(d.skills || []), value] } : d
      )
    );
    setSkillDrafts((prev) => ({ ...prev, [id]: "" }));
  };

  const handleRemoveSkill = (id, index) => {
    setDevelopers((prev) =>
      prev.map((d) =>
        d._id === id
          ? { ...d, skills: d.skills.filter((_, i) => i !== index) }
          : d
      )
    );
  };

  const handleImageUpload = async (id, file) => {
    if (!file) return;
    try {
      const publicUrl = await uploadMediaFile(file, "images");
      handleChange(id, "image", publicUrl);
      toast.success("Image uploaded — remember to save");
    } catch (err) {
      toast.error("Failed to upload image");
      console.error(err);
    }
  };

  const handleSave = async (developer) => {
    try {
      const { _id, ...data } = developer;
      if (_id.startsWith("new-")) {
        const res = await API.post("/developers", data);
        setDevelopers((prev) => prev.map((d) => (d._id === _id ? res.data : d)));
      } else {
        const res = await API.put(`/developers/${_id}`, data);
        setDevelopers((prev) => prev.map((d) => (d._id === _id ? res.data : d)));
      }
      toast.success("Saved");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save developer");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (id.startsWith("new-")) {
      setDevelopers((prev) => prev.filter((d) => d._id !== id));
      return;
    }
    if (!window.confirm("Remove this developer from the team section?")) return;
    try {
      await API.delete(`/developers/${id}`);
      setDevelopers((prev) => prev.filter((d) => d._id !== id));
      toast.success("Removed");
    } catch (err) {
      toast.error("Failed to delete developer");
      console.error(err);
    }
  };

  if (loading) return <p className="text-spark text-center mt-8">Loading...</p>;

  return (
    <div className="bg-panel text-spark max-w-5xl mx-auto px-4 py-8">
      <ToastContainer />
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-spark">Meet the Team</h1>
        <button
          onClick={handleAddNew}
          className="flex items-center gap-2 bg-ember-core hover:bg-ember-core-dim px-4 py-2 rounded-lg text-spark font-medium transition-colors"
        >
          <Plus size={18} /> Add Developer
        </button>
      </div>

      <div className="space-y-6">
        {developers.map((dev) => (
          <div
            key={dev._id}
            className="bg-gradient-to-br from-panel-raised to-panel border border-ember-core/40 rounded-3xl p-6 shadow-lg space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-steel font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={dev.name}
                  onChange={(e) => handleChange(dev._id, "name", e.target.value)}
                  className="bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                  placeholder="Jane Doe"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-steel font-medium mb-1">Role</label>
                <input
                  type="text"
                  value={dev.role}
                  onChange={(e) => handleChange(dev._id, "role", e.target.value)}
                  className="bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                  placeholder="Founder & Full Stack Engineer"
                />
              </div>

              <div className="flex flex-col md:col-span-2">
                <label className="text-steel font-medium mb-1">Description</label>
                <textarea
                  value={dev.description}
                  onChange={(e) => handleChange(dev._id, "description", e.target.value)}
                  rows={2}
                  className="bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                  placeholder="A short bio shown on the homepage."
                />
              </div>

              <div className="flex flex-col">
                <label className="text-steel font-medium mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={dev.links?.github || ""}
                  onChange={(e) => handleLinkChange(dev._id, "github", e.target.value)}
                  className="bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                  placeholder="https://github.com/username"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-steel font-medium mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={dev.links?.linkedin || ""}
                  onChange={(e) => handleLinkChange(dev._id, "linkedin", e.target.value)}
                  className="bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-steel font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={dev.links?.email || ""}
                  onChange={(e) => handleLinkChange(dev._id, "email", e.target.value)}
                  className="bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                  placeholder="jane@skillforge.com"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-steel font-medium mb-1">WhatsApp number</label>
                <input
                  type="text"
                  value={dev.links?.whatsapp || ""}
                  onChange={(e) => handleLinkChange(dev._id, "whatsapp", e.target.value)}
                  className="bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                  placeholder="+15551234567"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-steel font-medium mb-1">Portfolio URL</label>
                <input
                  type="text"
                  value={dev.links?.portfolio || ""}
                  onChange={(e) => handleLinkChange(dev._id, "portfolio", e.target.value)}
                  className="bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                  placeholder="https://janedoe.dev"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-steel font-medium mb-1">Display order</label>
                <input
                  type="number"
                  value={dev.order || 0}
                  onChange={(e) => handleChange(dev._id, "order", parseInt(e.target.value) || 0)}
                  className="bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                />
              </div>

              <div className="flex flex-col md:col-span-2">
                <label className="text-steel font-medium mb-1">Skills</label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={skillDrafts[dev._id] || ""}
                    onChange={(e) =>
                      setSkillDrafts((prev) => ({ ...prev, [dev._id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSkill(dev._id);
                      }
                    }}
                    className="flex-1 bg-panel text-spark p-3 rounded-lg border border-line focus:ring-2 focus:ring-ember-core focus:border-ember-core placeholder-steel-dim"
                    placeholder="e.g. React, Node.js, MongoDB — press Enter to add"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddSkill(dev._id)}
                    className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg text-spark transition-colors"
                  >
                    <Plus size={16} /> Add
                  </button>
                </div>
                {dev.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {dev.skills.map((skill, i) => (
                      <span
                        key={`${skill}-${i}`}
                        className="flex items-center gap-1.5 bg-ember-core/15 text-ember-hot border border-ember-core/40 px-3 py-1 rounded-full text-sm"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(dev._id, i)}
                          className="hover:text-spark"
                          aria-label={`Remove ${skill}`}
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col md:col-span-2">
                <label className="text-steel font-medium mb-1">Photo / icon</label>
                <div className="flex items-center gap-3">
                  {dev.image && (
                    <img
                      src={dev.image}
                      alt={dev.name || "Developer"}
                      loading="lazy"
                      decoding="async"
                      className="w-16 h-16 rounded-full object-cover border border-line"
                    />
                  )}
                  <button
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-3 py-3 rounded-lg transition-colors text-spark"
                    onClick={() => fileInputRefs.current[dev._id]?.click()}
                  >
                    <UploadCloud size={18} /> Upload image
                  </button>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={(el) => (fileInputRefs.current[dev._id] = el)}
                    onChange={(e) => handleImageUpload(dev._id, e.target.files[0])}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => handleSave(dev)}
                className="bg-ember-core hover:bg-ember-core-dim px-5 py-2.5 rounded-lg text-spark font-semibold transition-colors"
              >
                💾 Save
              </button>
              <button
                onClick={() => handleDelete(dev._id)}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-5 py-2.5 rounded-lg text-spark font-semibold transition-colors"
              >
                <Trash2 size={16} /> Remove
              </button>
            </div>
          </div>
        ))}

        {developers.length === 0 && (
          <p className="text-steel-dim italic text-center">
            No developers added yet — click "Add Developer" to create the team section.
          </p>
        )}
      </div>
    </div>
  );
};

export default Developers;
