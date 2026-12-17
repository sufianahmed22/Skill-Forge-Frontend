import React from "react"; // Ensure React is imported early for hooks
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedCourse, saveCourse } from "../../redux/slices/coursesSlice";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Trash2,
  Plus,
  ChevronDown,
  ChevronUp,
  UploadCloud,
} from "lucide-react";
import API from "../../api";
import { uploadMediaFile } from "../../utils/uploadMedia";

// ✅ FIX: Define ALL sub-components FIRST (before main EditCourse) to avoid TDZ
// Reusable component for simple arrays like learning points, deliverables
const EditableArray = ({ title, items = [], onChange, fields = ["value"] }) => {
  const handleItemChange = (index, field, value) => {
    const newArray = [...items];
    if (fields.length === 1) newArray[index] = value;
    else newArray[index] = { ...newArray[index], [field]: value };
    onChange(newArray);
  };
  const handleDelete = (index) => {
    const newArray = [...items];
    newArray.splice(index, 1);
    onChange(newArray);
  };
  const handleAdd = () => {
    const newArray = [
      ...items,
      fields.length === 1 ? "" : Object.fromEntries(fields.map((f) => [f, ""])),
    ];
    onChange(newArray);
  };

  return (
    <div className="space-y-2 bg-gradient-to-br from-panel-raised to-panel border border-ember-core/40 rounded-3xl p-4 shadow-lg hover:shadow-xl transition">
      <h4 className="font-semibold text-spark">{title}</h4>
      {items.map((item, i) => (
        <div key={i} className="flex gap-2 items-center">
          {fields.map((f, idx) => (
            <input
              key={idx}
              className="flex-1 p-2 rounded-lg bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
              placeholder={f}
              value={fields.length === 1 ? item : item[f]}
              onChange={(e) => handleItemChange(i, f, e.target.value)}
            />
          ))}
          <button
            className="text-red-400 p-2 hover:bg-red-500/15 rounded transition"
            onClick={() => handleDelete(i)}
          >
            <Trash2 />
          </button>
        </div>
      ))}
      <button
        className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-spark"
        onClick={handleAdd}
      >
        <Plus /> Add
      </button>
    </div>
  );
};

// Fixed LabEditor component with full fields
const LabEditor = ({ labs = [], onChange }) => {
  const [expandedLabs, setExpandedLabs] = useState({}); // ✅ useState from import

  const handleLabChange = (index, field, value) => {
    const newLabs = [...labs];
    newLabs[index] = { ...newLabs[index], [field]: value };
    onChange(newLabs);
  };

  const handleNestedArrayChange = (labIndex, nestedField, newArr) => {
    const newLabs = [...labs];
    newLabs[labIndex] = { ...newLabs[labIndex], [nestedField]: newArr };
    onChange(newLabs);
  };

  const handleResourceChange = (labIndex, resIndex, field, value) => {
    const newLabs = [...labs];
    newLabs[labIndex].resources = [...(newLabs[labIndex].resources || [])];
    newLabs[labIndex].resources[resIndex] = {
      ...newLabs[labIndex].resources[resIndex],
      [field]: value,
    };
    onChange(newLabs);
  };

  const handleAddResource = (labIndex) => {
    const newLabs = [...labs];
    newLabs[labIndex].resources = [
      ...(newLabs[labIndex].resources || []),
      { label: "", url: "" },
    ];
    onChange(newLabs);
  };

  const handleDeleteResource = (labIndex, resIndex) => {
    const newLabs = [...labs];
    newLabs[labIndex].resources = [...(newLabs[labIndex].resources || [])];
    newLabs[labIndex].resources.splice(resIndex, 1);
    onChange(newLabs);
  };

  const handleDeleteLab = (index) => {
    const newLabs = [...labs];
    newLabs.splice(index, 1);
    onChange(newLabs);
    toast.success("Lab deleted!");
  };

  const handleAddLab = () => {
    const newLabs = [
      ...labs,
      {
        title: "",
        shortDescription: "",
        longDescription: "",
        objectives: [],
        deliverables: [],
        resources: [],
      },
    ];
    onChange(newLabs);
    toast.success("New lab added!");
  };

  const toggleLab = (index) =>
    setExpandedLabs((prev) => ({ ...prev, [index]: !prev[index] }));

  return (
    <div className="space-y-4 border-2 border-ember-core/40 p-4 rounded-2xl">
      <h4 className="font-semibold flex justify-between items-center text-spark">
        Labs
        <button
          className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-spark"
          onClick={handleAddLab}
        >
          <Plus size={16} /> Add Lab
        </button>
      </h4>
      {labs.map((lab, labIndex) => (
        <div
          key={labIndex}
          className="border p-4 rounded-lg space-y-3 bg-panel-raised"
        >
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleLab(labIndex)}
          >
            <h5 className="font-semibold text-spark">
              Lab {labIndex + 1}: {lab.title || "Untitled"}
            </h5>
            {expandedLabs[labIndex] ? <ChevronUp /> : <ChevronDown />}
          </div>
          {expandedLabs[labIndex] && (
            <>
              <input
                className="w-full p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
                placeholder="Lab Title"
                value={lab.title || ""}
                onChange={(e) =>
                  handleLabChange(labIndex, "title", e.target.value)
                }
              />
              <input
                className="w-full p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
                placeholder="Short Description"
                value={lab.shortDescription || ""}
                onChange={(e) =>
                  handleLabChange(labIndex, "shortDescription", e.target.value)
                }
              />
              <textarea
                className="w-full p-3 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
                placeholder="Long Description"
                value={lab.longDescription || ""}
                onChange={(e) =>
                  handleLabChange(labIndex, "longDescription", e.target.value)
                }
                rows={3}
              />
              <EditableArray
                title="Objectives"
                items={lab.objectives || []}
                onChange={(newArr) =>
                  handleNestedArrayChange(labIndex, "objectives", newArr)
                }
              />
              <EditableArray
                title="Deliverables"
                items={lab.deliverables || []}
                onChange={(newArr) =>
                  handleNestedArrayChange(labIndex, "deliverables", newArr)
                }
              />
              {/* Resources */}
              <div className="space-y-2">
                <h6 className="font-semibold text-spark">Resources</h6>
                {(lab.resources || []).map((res, resIndex) => (
                  <div key={resIndex} className="flex gap-2">
                    <input
                      className="flex-1 p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
                      placeholder="Label"
                      value={res.label || ""}
                      onChange={(e) =>
                        handleResourceChange(
                          labIndex,
                          resIndex,
                          "label",
                          e.target.value
                        )
                      }
                    />
                    <input
                      className="flex-1 p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
                      placeholder="URL"
                      value={res.url || ""}
                      onChange={(e) =>
                        handleResourceChange(
                          labIndex,
                          resIndex,
                          "url",
                          e.target.value
                        )
                      }
                    />
                    <button
                      className="text-red-400 p-2 hover:bg-red-500/15 rounded"
                      onClick={() => handleDeleteResource(labIndex, resIndex)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                <button
                  className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-spark text-sm"
                  onClick={() => handleAddResource(labIndex)}
                >
                  <Plus size={16} /> Add Resource
                </button>
              </div>
              <button
                className="text-red-400 p-2 hover:bg-red-500/15 rounded transition"
                onClick={() => handleDeleteLab(labIndex)}
              >
                Delete Lab
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

// New QuizEditor Component
const QuizEditor = ({ quiz = { title: "", questions: [] }, onChange }) => {
  const [expandedQuestions, setExpandedQuestions] = useState({});

  const handleQuizChange = (field, value) => {
    onChange({ ...quiz, [field]: value });
  };

  const handleQuestionChange = (qIndex, field, value) => {
    const newQuestions = [...quiz.questions];
    newQuestions[qIndex] = { ...newQuestions[qIndex], [field]: value };
    onChange({ ...quiz, questions: newQuestions });
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...quiz.questions];
    newQuestions[qIndex].options = [...newQuestions[qIndex].options];
    newQuestions[qIndex].options[oIndex] = value;
    onChange({ ...quiz, questions: newQuestions });
  };

  const handleAddQuestion = () => {
    const newQuestions = [
      ...quiz.questions,
      { question: "", options: [], answer: "" },
    ];
    onChange({ ...quiz, questions: newQuestions });
    toast.success("New question added!");
  };

  const handleDeleteQuestion = (qIndex) => {
    const newQuestions = [...quiz.questions];
    newQuestions.splice(qIndex, 1);
    onChange({ ...quiz, questions: newQuestions });
    toast.success("Question deleted!");
  };

  const handleAddOption = (qIndex) => {
    const newQuestions = [...quiz.questions];
    newQuestions[qIndex].options = [...newQuestions[qIndex].options, ""];
    onChange({ ...quiz, questions: newQuestions });
  };

  const handleDeleteOption = (qIndex, oIndex) => {
    const newQuestions = [...quiz.questions];
    newQuestions[qIndex].options = [...newQuestions[qIndex].options];
    newQuestions[qIndex].options.splice(oIndex, 1);
    onChange({ ...quiz, questions: newQuestions });
  };

  const toggleQuestion = (qIndex) =>
    setExpandedQuestions((prev) => ({ ...prev, [qIndex]: !prev[qIndex] }));

  return (
    <div className="space-y-2 border-2 border-ember-core/40 p-4 rounded-2xl">
      <h4 className="font-semibold text-spark">Quiz</h4>
      <input
        className="w-full p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
        placeholder="Quiz Title"
        value={quiz.title || ""}
        onChange={(e) => handleQuizChange("title", e.target.value)}
      />
      {quiz.questions?.map((q, qIndex) => (
        <div
          key={qIndex}
          className="border p-3 rounded-lg space-y-2 bg-panel-raised"
        >
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleQuestion(qIndex)}
          >
            <h5 className="font-semibold text-spark">
              Question {qIndex + 1}: {q.question || "Untitled"}
            </h5>
            {expandedQuestions[qIndex] ? <ChevronUp /> : <ChevronDown />}
          </div>
          {expandedQuestions[qIndex] && (
            <>
              <input
                className="w-full p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
                placeholder="Question Text"
                value={q.question || ""}
                onChange={(e) =>
                  handleQuestionChange(qIndex, "question", e.target.value)
                }
              />
              <input
                className="w-full p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
                placeholder="Correct Answer"
                value={q.answer || ""}
                onChange={(e) =>
                  handleQuestionChange(qIndex, "answer", e.target.value)
                }
              />
              <div className="space-y-1">
                <h6 className="font-semibold text-spark">Options:</h6>
                {q.options?.map((opt, oIndex) => (
                  <div key={oIndex} className="flex gap-2 items-center">
                    <input
                      className="flex-1 p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
                      value={opt || ""}
                      onChange={(e) =>
                        handleOptionChange(qIndex, oIndex, e.target.value)
                      }
                    />
                    <button
                      className="text-red-400 p-2 hover:bg-red-500/15 rounded transition"
                      onClick={() => handleDeleteOption(qIndex, oIndex)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                <button
                  className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-spark text-sm"
                  onClick={() => handleAddOption(qIndex)}
                >
                  <Plus size={16} /> Add Option
                </button>
              </div>
              <button
                className="flex items-center gap-2 bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition text-spark text-sm"
                onClick={() => handleDeleteQuestion(qIndex)}
              >
                Delete Question
              </button>
            </>
          )}
        </div>
      ))}
      <button
        className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-spark"
        onClick={handleAddQuestion}
      >
        <Plus size={16} /> Add Question
      </button>
    </div>
  );
};

// New FinalProjectEditor Component
const FinalProjectEditor = ({
  finalProject = {
    title: "",
    description: "",
    deliverables: [],
    evaluationCriteria: [],
  },
  onChange,
}) => {
  const [expanded, setExpanded] = useState(true); // Default expanded for easier editing

  const handleChange = (field, value) => {
    onChange({ ...finalProject, [field]: value });
  };

  const handleDeliverablesChange = (newArr) => {
    onChange({ ...finalProject, deliverables: newArr });
  };

  const handleCriteriaChange = (newArr) => {
    onChange({ ...finalProject, evaluationCriteria: newArr });
  };

  const toggleExpanded = () => setExpanded(!expanded);

  return (
    <div className="space-y-4 border-2 border-ember-core/40 p-4 rounded-2xl bg-panel-raised">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={toggleExpanded}
      >
        <h4 className="text-xl font-semibold text-spark">Final Project</h4>
        {expanded ? <ChevronUp /> : <ChevronDown />}
      </div>
      {expanded && (
        <>
          <input
            className="w-full p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
            placeholder="Final Project Title"
            value={finalProject.title || ""}
            onChange={(e) => handleChange("title", e.target.value)}
          />
          <textarea
            className="w-full p-3 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
            placeholder="Project Description"
            value={finalProject.description || ""}
            onChange={(e) => handleChange("description", e.target.value)}
            rows={4}
          />
          <EditableArray
            title="Deliverables"
            items={finalProject.deliverables || []}
            onChange={handleDeliverablesChange}
          />
          <EditableArray
            title="Evaluation Criteria"
            items={finalProject.evaluationCriteria || []}
            onChange={handleCriteriaChange}
          />
        </>
      )}
    </div>
  );
};

// File uploader component
const FileUploader = ({
  type,
  moduleIndex,
  files,
  handleFileUpload,
  uploadProgress,
  handleArrayChange,
}) => {
  const fileInputRef = React.useRef();

  // Update file label
  const handleLabelChange = (index, value) => {
    const newFiles = [...files];
    newFiles[index] = { ...newFiles[index], label: value };
    handleArrayChange(newFiles);
  };

  return (
    <div className="space-y-2">
      <h4 className="font-semibold flex justify-between items-center text-spark">
        {type.charAt(0).toUpperCase() + type.slice(1)}
        <button
          className="flex items-center gap-1 bg-blue-500 px-3 py-1 rounded hover:bg-blue-600 transition text-spark"
          onClick={() => fileInputRef.current.click()}
        >
          <UploadCloud size={18} /> Upload
        </button>
      </h4>

      <input
        type="file"
        className="hidden"
        ref={fileInputRef}
        accept={
          type === "video" ? ".mp4,.avi,.mov" : type === "pdf" ? ".pdf" : "*/*"
        }
        onChange={(e) => handleFileUpload(e.target.files[0], type, moduleIndex)}
      />

      {uploadProgress[`${moduleIndex}-${type}`] > 0 && (
        <div className="w-full bg-line rounded h-2">
          <div
            className="bg-green-500 h-2 rounded"
            style={{ width: `${uploadProgress[`${moduleIndex}-${type}`]}%` }}
          ></div>
        </div>
      )}

      {files?.map((f, i) => (
        <div key={i} className="flex gap-2 items-center">
          {/* Editable label */}
          <input
            className="flex-1 p-2 rounded bg-panel-raised text-spark focus:ring-2 focus:ring-ember-core border border-line"
            placeholder="File Name"
            value={f.label || ""}
            onChange={(e) => handleLabelChange(i, e.target.value)}
          />

          {/* Original file path / URL */}
          <span className="text-steel-dim truncate max-w-xs">{f.src}</span>

          <button
            className="text-red-400 p-1 hover:bg-red-500/15 rounded transition"
            onClick={() => {
              const newFiles = [...files];
              newFiles.splice(i, 1);
              handleArrayChange(newFiles);
            }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};

// ✅ NOW: Main EditCourse component (uses the above without TDZ)
// Default course data for a brand-new course.
// Defined at module scope (not inside the component) so it is a stable
// reference across renders — otherwise it would need to be listed as a
// dependency of the sync effect below, and a fresh object every render
// would re-trigger that effect in a loop.
const DEFAULT_COURSE_DATA = {
  title: "",
  longDescription: "",
  image: "",
  instructor: { name: "" },
  originalPrice: 0,
  finalPrice: 0,
  certificate: false,
  learn: [],
  modules: [],
  finalProject: null,
};

const EditCourse = () => {
  const dispatch = useDispatch();
  const courses = useSelector((state) => state.courses.courses);
  const selectedCourseKey = useSelector(
    (state) => state.courses.selectedCourse
  );
  const [courseData, setCourseData] = useState(null);
  const [openModules, setOpenModules] = useState({});
  const [uploadProgress, setUploadProgress] = useState({}); // track progress per module/file

  // Sync local courseData with Redux on change
  useEffect(() => {
    if (selectedCourseKey === "new") {
      setCourseData(DEFAULT_COURSE_DATA);
    } else {
      setCourseData(courses[selectedCourseKey] || null);
    }
    setOpenModules({});
  }, [selectedCourseKey, courses]);

  // Fetch Final Project Details
  useEffect(() => {
    const fetchFinalProject = async () => {
      if (!selectedCourseKey || selectedCourseKey === "new") return;
      try {
        const res = await API.get(
          `/final-projects/course/${selectedCourseKey}`
        );
        const { project } = res.data;
        if (project) {
          setCourseData((prev) => ({ ...prev, finalProject: project }));
         
        }
      } catch (err) {
        console.error("Failed to fetch final project:", err);
        if (err.response?.status !== 404) {
          toast.error("Failed to load final project details");
        }
        // If 404, it means no final project exists yet - that's fine, editor will create one
      }
    };

    fetchFinalProject();
  }, [selectedCourseKey]);

  if (!courseData)
    return <p className="text-spark text-center mt-8">Loading...</p>;

  // Basic change handlers
  const handleChange = (key, value) =>
    setCourseData({ ...courseData, [key]: value });

  const handleArrayChange = (parentKey, index, key, value) => {
    const arr = [...courseData[parentKey]];
    arr[index] = { ...arr[index], [key]: value }; // ✅ Bonus: Added deep copy for better immutability (prevents potential nested re-render issues)
    handleChange(parentKey, arr);
  };

  const handleNestedArrayChange = (
    parentKey,
    index,
    nestedKey,
    nestedValue // Renamed for clarity (works for arrays/objects)
  ) => {
    const arr = [...courseData[parentKey]];
    arr[index] = { ...arr[index], [nestedKey]: nestedValue }; // ✅ Deep copy module object
    handleChange(parentKey, arr);
  };

  const toggleModule = (index) =>
    setOpenModules({ ...openModules, [index]: !openModules[index] });

  // Save to backend
  const handleSaveAll = async () => {
    try {
      let courseKey = selectedCourseKey;
      if (selectedCourseKey === "new") {
        // Create new course
        const res = await API.post("/courses", courseData);
        const newCourseData = res.data;
        courseKey = newCourseData._id || newCourseData.key; // Assume API returns _id or key
        setCourseData(newCourseData);
        dispatch(setSelectedCourse(courseKey));
        // TODO: Dispatch addCourse action to update Redux store if available
        // e.g., dispatch(addCourse({ key: courseKey, data: newCourseData }));
        toast.success("New course created successfully!");

        // Save final project if exists (POST for new)
        if (courseData.finalProject && courseData.finalProject.title) {
          try {
            await API.post("/final-projects", {
              ...courseData.finalProject,
              courseId: courseKey,
            });
            toast.success("Final project created successfully!");
          } catch (projectErr) {
            console.error("Failed to create final project:", projectErr);
            toast.error("Course created, but final project failed");
          }
        }
      } else {
        // Update existing
        await dispatch(
          saveCourse({ courseKey: selectedCourseKey, data: courseData })
        );

        // Save final project (PUT for existing)
        if (courseData.finalProject && courseData.finalProject.title) {
          try {
            await API.put(`/final-projects/course/${selectedCourseKey}`, {
              ...courseData.finalProject,
            });
            toast.success("Final project saved successfully!");
          } catch (projectErr) {
            console.error("Failed to save final project:", projectErr);
            toast.error("Course saved, but final project update failed");
          }
        }
      }

      toast.success("✅ Course saved successfully!");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to save course");
    }
  };

  // File upload handler.
  // PDFs still go through the backend as a regular multipart upload.
  // Videos (and any module image) upload straight from the browser to
  // Supabase Storage first, then we just tell the backend the resulting
  // URL to save — this avoids proxying large video files through the
  // backend's serverless function.
  const handleFileUpload = async (file, type, moduleIndex) => {
    if (!file) return;
    if (selectedCourseKey === "new") {
      toast.info("Please save the course first to upload files.");
      return;
    }

    const progressKey = `${moduleIndex}-${type}`;

    try {
      let res;

      if (type === "pdf") {
        const formData = new FormData();
        formData.append("file", file);

        res = await API.post(
          `/courses/upload/${selectedCourseKey}/${moduleIndex}/${type}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
            onUploadProgress: (progressEvent) => {
              const percent = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              setUploadProgress((prev) => ({ ...prev, [progressKey]: percent }));
            },
          }
        );
      } else {
        // video or image
        const folder = type === "video" ? "videos" : "images";
        const publicUrl = await uploadMediaFile(file, folder, (percent) => {
          setUploadProgress((prev) => ({ ...prev, [progressKey]: percent }));
        });

        res = await API.post(
          `/courses/upload/${selectedCourseKey}/${moduleIndex}/${type}`,
          { url: publicUrl, label: file.name }
        );
      }

      toast.success(`${type.toUpperCase()} uploaded successfully!`);
      setCourseData(res.data);
      setUploadProgress((prev) => ({ ...prev, [progressKey]: 0 }));
    } catch (err) {
      console.error(err);
      toast.error(`Failed to upload ${type}`);
      setUploadProgress((prev) => ({ ...prev, [progressKey]: 0 }));
    }
  };

  // Final Project handler
  const handleFinalProjectChange = (newFinalProject) => {
    setCourseData({ ...courseData, finalProject: newFinalProject });
  };

  // Course image upload handler — uploads straight to Supabase Storage,
  // then saves just the resulting URL on the course.
  const handleImageUpload = async (file) => {
    if (!file) return;
    if (selectedCourseKey === "new") {
      toast.info("Please save the course first to upload image.");
      return;
    }

    try {
      const publicUrl = await uploadMediaFile(file, "images");
      const res = await API.post(`/courses/upload/${selectedCourseKey}/0/image`, {
        url: publicUrl,
        label: file.name,
      });
      toast.success("Image uploaded successfully!");
      setCourseData(res.data); // updated course with new image
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload image");
    }
  };

  return (
    <div className="p-6 text-spark space-y-6 bg-panel">
      <ToastContainer />

      {/* Course Selector */}
      <div className="flex justify-center mb-6">
        <select
          value={selectedCourseKey}
          onChange={(e) => {
            const value = e.target.value;
            if (value === "new") {
              dispatch(setSelectedCourse("new"));
            } else {
              dispatch(setSelectedCourse(value));
            }
          }}
          className="
            p-3 pl-4 pr-8 rounded-xl
            bg-gradient-to-r from-ember-core to-ember-hot
            text-spark font-semibold text-lg
            shadow-md hover:shadow-lg
            focus:outline-none focus:ring-4 focus:ring-ember-core/40
            transition-all duration-300
            cursor-pointer
            appearance-none
          "
        >
          <option value="new" className="bg-panel-raised text-spark">
            + Add New Course
          </option>
          {Object.keys(courses).map((key) => (
            <option key={key} value={key} className="bg-panel-raised text-spark">
              {courses[key].title}
            </option>
          ))}
        </select>
      </div>

      <h1 className="text-3xl font-bold text-center mb-6 text-spark">
        Edit Course: {courseData.title || "New Course"}
      </h1>

      {courseData.status === "removed" && (
        <div className="bg-red-500/10 border border-red-500/40 rounded-2xl p-4 text-center text-red-300">
          This course was removed{courseData.removedReason ? `: "${courseData.removedReason}"` : ""}.
          It no longer appears in the public catalog or checkout.
        </div>
      )}

      {/* Course Info */}
      <div className="bg-gradient-to-br from-panel-raised to-panel border border-ember-core/40 rounded-3xl p-6 shadow-lg hover:shadow-xl transition space-y-4">
        {["title", "longDescription"].map((field) => (
          <input
            key={field}
            className="w-full p-3 rounded-lg bg-panel-raised text-spark placeholder-steel-dim focus:ring-2 focus:ring-ember-core border border-line"
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={courseData[field] || ""}
            onChange={(e) => handleChange(field, e.target.value)}
          />
        ))}

        {/* Image upload */}
        <div className="flex flex-col gap-2">
          <label className="text-steel">Course Image</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              className="flex-1 p-3 rounded-lg bg-panel-raised text-spark placeholder-steel-dim focus:ring-2 focus:ring-ember-core border border-line"
              placeholder="Image URL"
              value={courseData.image || ""}
              onChange={(e) => handleChange("image", e.target.value)}
            />
            <button
              className="flex items-center gap-1 bg-blue-500 px-3 py-1 rounded hover:bg-blue-600 transition text-spark"
              onClick={() =>
                document.getElementById("courseImageUpload").click()
              }
            >
              <UploadCloud size={18} /> Upload
            </button>
          </div>
          <input
            type="file"
            id="courseImageUpload"
            className="hidden"
            onChange={(e) => handleImageUpload(e.target.files[0])}
          />
          {courseData.image && (
            <img
              src={courseData.image}
              alt="Course"
              loading="lazy"
              decoding="async"
              className="mt-2 w-40 h-28 object-cover rounded-lg border border-ember-core/40"
            />
          )}
        </div>

        <label className="text-steel">Instructor Name</label>
        <input
          className="w-full p-3 rounded-lg bg-panel-raised text-spark placeholder-steel-dim focus:ring-2 focus:ring-ember-core border border-line"
          placeholder="Instructor Name"
          value={courseData.instructor?.name || ""}
          onChange={(e) =>
            handleChange("instructor", {
              ...courseData.instructor,
              name: e.target.value,
            })
          }
        />

        <div className="flex gap-4 flex-wrap flex-col">
          <label className="text-steel">Original Price</label>
          <input
            type="number"
            className="p-3 rounded-lg bg-panel-raised text-spark placeholder-steel-dim w-1/2 focus:ring-2 focus:ring-ember-core border border-line"
            placeholder="Original Price"
            value={courseData.originalPrice || 0}
            onChange={(e) =>
              handleChange("originalPrice", parseFloat(e.target.value))
            }
          />

          <label className="text-steel">Final Price</label>
          <input
            type="number"
            className="p-3 rounded-lg bg-panel-raised text-spark placeholder-steel-dim w-1/2 focus:ring-2 focus:ring-ember-core border border-line"
            placeholder="Final Price"
            value={courseData.finalPrice || 0}
            onChange={(e) =>
              handleChange("finalPrice", parseFloat(e.target.value))
            }
          />
        </div>

        <label className="flex items-center gap-2 mt-2 text-steel">
          <input
            type="checkbox"
            checked={courseData.certificate || false}
            onChange={(e) => handleChange("certificate", e.target.checked)}
          />
          <span>Certificate Available</span>
        </label>
      </div>

      {/* Learning Points */}
      <EditableArray
        title="Learning Points"
        items={courseData.learn || []}
        onChange={(newArr) => handleChange("learn", newArr)}
      />

      {/* Modules */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-center text-spark">Modules</h2>
        {courseData.modules?.map((module, mIndex) => (
          <div
            key={mIndex}
            className="bg-gradient-to-br from-panel-raised to-panel border border-ember-core/40 rounded-3xl shadow-lg hover:shadow-xl transition"
          >
            <div
              className="flex justify-between items-center p-4 cursor-pointer"
              onClick={() => toggleModule(mIndex)}
            >
              <h3 className="text-xl font-bold text-spark">
                Module {mIndex + 1}: {module.title || "Untitled"}
              </h3>
              {openModules[mIndex] ? (
                <ChevronUp className="text-ember-hot" />
              ) : (
                <ChevronDown className="text-ember-hot" />
              )}
            </div>

            {openModules[mIndex] && (
              <div className="p-6 space-y-4 border-t border-ember-core/40">
                {/* Module Title & Description */}
                <input
                  className="w-full p-3 rounded-lg bg-panel-raised text-spark placeholder-steel-dim focus:ring-2 focus:ring-ember-core border border-line"
                  placeholder="Module Title"
                  value={module.title}
                  onChange={(e) =>
                    handleArrayChange(
                      "modules",
                      mIndex,
                      "title",
                      e.target.value
                    )
                  }
                />
                <textarea
                  className="w-full p-3 rounded-lg bg-panel-raised text-spark placeholder-steel-dim focus:ring-2 focus:ring-ember-core border border-line"
                  placeholder="Module Description"
                  value={module.description}
                  onChange={(e) =>
                    handleArrayChange(
                      "modules",
                      mIndex,
                      "description",
                      e.target.value
                    )
                  }
                />
                {/* Video Upload */}
                <FileUploader
                  type="video"
                  moduleIndex={mIndex}
                  files={module.videos || []}
                  handleFileUpload={handleFileUpload}
                  uploadProgress={uploadProgress}
                  handleArrayChange={(newArr) =>
                    handleNestedArrayChange("modules", mIndex, "videos", newArr)
                  }
                />
                {/* PDF Upload */}
                <FileUploader
                  type="pdf"
                  moduleIndex={mIndex}
                  files={module.pdfs || []}
                  handleFileUpload={handleFileUpload}
                  uploadProgress={uploadProgress}
                  handleArrayChange={(newArr) =>
                    handleNestedArrayChange("modules", mIndex, "pdfs", newArr)
                  }
                />
                {/* Labs */}
                <LabEditor
                  labs={module.labs || []}
                  onChange={(newLabs) =>
                    handleNestedArrayChange("modules", mIndex, "labs", newLabs)
                  }
                />

                <QuizEditor
                  quiz={module.quiz || { title: "", questions: [] }}
                  onChange={(newQuiz) =>
                    handleNestedArrayChange("modules", mIndex, "quiz", newQuiz)
                  }
                />
              </div>
            )}
          </div>
        ))}

        {/* Add Module */}
        <button
          className="bg-ember-core px-6 py-3 rounded text-spark font-bold mt-4 w-full hover:bg-ember-core-dim transition"
          onClick={() =>
            handleChange("modules", [
              ...(courseData.modules || []),
              {
                title: "",
                description: "",
                videos: [],
                pdfs: [],
                labs: [],
                quiz: { title: "", questions: [] },
              },
            ])
          }
        >
          + Add Module
        </button>
      </div>

      {/* Final Project */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-center text-spark">Final Project</h2>
        <FinalProjectEditor
          finalProject={
            courseData.finalProject || {
              title: "",
              description: "",
              deliverables: [],
              evaluationCriteria: [],
            }
          }
          onChange={handleFinalProjectChange}
        />
      </div>

      {/* Save All */}
      <button
        className="mt-6 bg-ember-core w-40 px-6 py-3 rounded text-spark font-bold hover:bg-ember-core-dim transition"
        onClick={handleSaveAll}
      >
        💾 Save All
      </button>

      {/* Takedown, restore, and hard delete now live only in the
          superadmin dashboard's "Courses" tab (CoursesAdmin.jsx) — this
          editor is teacher-only (routes/courses.js's courseOwnerAuth no
          longer grants superadmin a bypass), so those controls never
          belonged here. */}
    </div>
  );
};

export default EditCourse;