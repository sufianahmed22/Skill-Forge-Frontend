import React from "react"; // Ensure React is imported early for hooks
import { useState, useEffect, useMemo } from "react"; // Added useMemo if needed, but using const for default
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
    <div className="space-y-2 bg-gradient-to-br from-white via-gray-50 to-white border border-purple-300 rounded-3xl p-4 shadow-lg hover:shadow-xl transition">
      <h4 className="font-semibold text-gray-800">{title}</h4>
      {items.map((item, i) => (
        <div key={i} className="flex gap-2 items-center">
          {fields.map((f, idx) => (
            <input
              key={idx}
              className="flex-1 p-2 rounded-lg bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
              placeholder={f}
              value={fields.length === 1 ? item : item[f]}
              onChange={(e) => handleItemChange(i, f, e.target.value)}
            />
          ))}
          <button
            className="text-red-500 p-2 hover:bg-red-100 rounded transition"
            onClick={() => handleDelete(i)}
          >
            <Trash2 />
          </button>
        </div>
      ))}
      <button
        className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-white"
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
    <div className="space-y-4 border-2 border-purple-300 p-4 rounded-2xl">
      <h4 className="font-semibold flex justify-between items-center text-gray-800">
        Labs
        <button
          className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-white"
          onClick={handleAddLab}
        >
          <Plus size={16} /> Add Lab
        </button>
      </h4>
      {labs.map((lab, labIndex) => (
        <div
          key={labIndex}
          className="border p-4 rounded-lg space-y-3 bg-gray-50"
        >
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleLab(labIndex)}
          >
            <h5 className="font-semibold text-gray-800">
              Lab {labIndex + 1}: {lab.title || "Untitled"}
            </h5>
            {expandedLabs[labIndex] ? <ChevronUp /> : <ChevronDown />}
          </div>
          {expandedLabs[labIndex] && (
            <>
              <input
                className="w-full p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
                placeholder="Lab Title"
                value={lab.title || ""}
                onChange={(e) =>
                  handleLabChange(labIndex, "title", e.target.value)
                }
              />
              <input
                className="w-full p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
                placeholder="Short Description"
                value={lab.shortDescription || ""}
                onChange={(e) =>
                  handleLabChange(labIndex, "shortDescription", e.target.value)
                }
              />
              <textarea
                className="w-full p-3 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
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
                <h6 className="font-semibold text-gray-800">Resources</h6>
                {(lab.resources || []).map((res, resIndex) => (
                  <div key={resIndex} className="flex gap-2">
                    <input
                      className="flex-1 p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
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
                      className="flex-1 p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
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
                      className="text-red-500 p-2 hover:bg-red-100 rounded"
                      onClick={() => handleDeleteResource(labIndex, resIndex)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                <button
                  className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-white text-sm"
                  onClick={() => handleAddResource(labIndex)}
                >
                  <Plus size={16} /> Add Resource
                </button>
              </div>
              <button
                className="text-red-500 p-2 hover:bg-red-100 rounded transition"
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
    <div className="space-y-2 border-2 border-purple-300 p-4 rounded-2xl">
      <h4 className="font-semibold text-gray-800">Quiz</h4>
      <input
        className="w-full p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
        placeholder="Quiz Title"
        value={quiz.title || ""}
        onChange={(e) => handleQuizChange("title", e.target.value)}
      />
      {quiz.questions?.map((q, qIndex) => (
        <div
          key={qIndex}
          className="border p-3 rounded-lg space-y-2 bg-gray-50"
        >
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleQuestion(qIndex)}
          >
            <h5 className="font-semibold text-gray-800">
              Question {qIndex + 1}: {q.question || "Untitled"}
            </h5>
            {expandedQuestions[qIndex] ? <ChevronUp /> : <ChevronDown />}
          </div>
          {expandedQuestions[qIndex] && (
            <>
              <input
                className="w-full p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
                placeholder="Question Text"
                value={q.question || ""}
                onChange={(e) =>
                  handleQuestionChange(qIndex, "question", e.target.value)
                }
              />
              <input
                className="w-full p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
                placeholder="Correct Answer"
                value={q.answer || ""}
                onChange={(e) =>
                  handleQuestionChange(qIndex, "answer", e.target.value)
                }
              />
              <div className="space-y-1">
                <h6 className="font-semibold text-gray-800">Options:</h6>
                {q.options?.map((opt, oIndex) => (
                  <div key={oIndex} className="flex gap-2 items-center">
                    <input
                      className="flex-1 p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
                      value={opt || ""}
                      onChange={(e) =>
                        handleOptionChange(qIndex, oIndex, e.target.value)
                      }
                    />
                    <button
                      className="text-red-500 p-2 hover:bg-red-100 rounded transition"
                      onClick={() => handleDeleteOption(qIndex, oIndex)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                <button
                  className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-white text-sm"
                  onClick={() => handleAddOption(qIndex)}
                >
                  <Plus size={16} /> Add Option
                </button>
              </div>
              <button
                className="flex items-center gap-2 bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition text-white text-sm"
                onClick={() => handleDeleteQuestion(qIndex)}
              >
                Delete Question
              </button>
            </>
          )}
        </div>
      ))}
      <button
        className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition text-white"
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
    <div className="space-y-4 border-2 border-purple-300 p-4 rounded-2xl bg-gray-50">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={toggleExpanded}
      >
        <h4 className="text-xl font-semibold text-gray-800">Final Project</h4>
        {expanded ? <ChevronUp /> : <ChevronDown />}
      </div>
      {expanded && (
        <>
          <input
            className="w-full p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
            placeholder="Final Project Title"
            value={finalProject.title || ""}
            onChange={(e) => handleChange("title", e.target.value)}
          />
          <textarea
            className="w-full p-3 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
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
      <h4 className="font-semibold flex justify-between items-center text-gray-800">
        {type.charAt(0).toUpperCase() + type.slice(1)}
        <button
          className="flex items-center gap-1 bg-blue-500 px-3 py-1 rounded hover:bg-blue-600 transition text-white"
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
        <div className="w-full bg-gray-300 rounded h-2">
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
            className="flex-1 p-2 rounded bg-gray-100 text-gray-900 focus:ring-2 focus:ring-purple-400 border border-gray-300"
            placeholder="File Name"
            value={f.label || ""}
            onChange={(e) => handleLabelChange(i, e.target.value)}
          />

          {/* Original file path / URL */}
          <span className="text-gray-500 truncate max-w-xs">{f.src}</span>

          <button
            className="text-red-500 p-1 hover:bg-red-100 rounded transition"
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
const EditCourse = () => {
  const dispatch = useDispatch();
  const courses = useSelector((state) => state.courses.courses);
  const selectedCourseKey = useSelector(
    (state) => state.courses.selectedCourse
  );
  const [courseData, setCourseData] = useState(null);
  const [openModules, setOpenModules] = useState({});
  const [openQuizzes, setOpenQuizzes] = useState({});
  const [uploadProgress, setUploadProgress] = useState({}); // track progress per module/file

  // Default course data for new course
  const defaultCourseData = {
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

  // Sync local courseData with Redux on change
  useEffect(() => {
    if (selectedCourseKey === "new") {
      setCourseData(defaultCourseData);
    } else {
      setCourseData(courses[selectedCourseKey] || null);
    }
    setOpenModules({});
    setOpenQuizzes({});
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
    return <p className="text-gray-900 text-center mt-8">Loading...</p>;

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
  const toggleQuiz = (index) =>
    setOpenQuizzes({ ...openQuizzes, [index]: !openQuizzes[index] });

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

  // File upload handler
  const handleFileUpload = async (file, type, moduleIndex) => {
    if (!file) return;
    if (selectedCourseKey === "new") {
      toast.info("Please save the course first to upload files.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await API.post(
        `/courses/upload/${selectedCourseKey}/${moduleIndex}/${type}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (progressEvent) => {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress((prev) => ({
              ...prev,
              [`${moduleIndex}-${type}`]: percent,
            }));
          },
        }
      );

      toast.success(`${type.toUpperCase()} uploaded successfully!`);
      setCourseData(res.data);
      setUploadProgress((prev) => ({ ...prev, [`${moduleIndex}-${type}`]: 0 }));
    } catch (err) {
      toast.error(`Failed to upload ${type}`);
      setUploadProgress((prev) => ({ ...prev, [`${moduleIndex}-${type}`]: 0 }));
    }
  };

  // Final Project handler
  const handleFinalProjectChange = (newFinalProject) => {
    setCourseData({ ...courseData, finalProject: newFinalProject });
  };

  // Course image upload handler
  const handleImageUpload = async (file) => {
    if (!file) return;
    if (selectedCourseKey === "new") {
      toast.info("Please save the course first to upload image.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await API.post(
        `/courses/upload/${selectedCourseKey}/0/image`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      toast.success("Image uploaded successfully!");
      setCourseData(res.data); // updated course with new image
    } catch (err) {
      toast.error("Failed to upload image");
    }
  };

  return (
    <div className="p-6 text-gray-900 space-y-6 bg-white">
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
            bg-gradient-to-r from-purple-400 via-purple-300 to-purple-200
            text-gray-900 font-semibold text-lg
            shadow-md hover:shadow-lg
            focus:outline-none focus:ring-4 focus:ring-purple-200
            transition-all duration-300
            cursor-pointer
            appearance-none
          "
        >
          <option value="new" className="bg-gray-100 text-gray-900">
            + Add New Course
          </option>
          {Object.keys(courses).map((key) => (
            <option key={key} value={key} className="bg-gray-100 text-gray-900">
              {courses[key].title}
            </option>
          ))}
        </select>
      </div>

      <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
        Edit Course: {courseData.title || "New Course"}
      </h1>

      {/* Course Info */}
      <div className="bg-gradient-to-br from-white via-gray-50 to-white border border-purple-300 rounded-3xl p-6 shadow-lg hover:shadow-xl transition space-y-4">
        {["title", "longDescription"].map((field) => (
          <input
            key={field}
            className="w-full p-3 rounded-lg bg-gray-100 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-purple-400 border border-gray-300"
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            value={courseData[field] || ""}
            onChange={(e) => handleChange(field, e.target.value)}
          />
        ))}

        {/* Image upload */}
        <div className="flex flex-col gap-2">
          <label className="text-gray-700">Course Image</label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              className="flex-1 p-3 rounded-lg bg-gray-100 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-purple-400 border border-gray-300"
              placeholder="Image URL"
              value={courseData.image || ""}
              onChange={(e) => handleChange("image", e.target.value)}
            />
            <button
              className="flex items-center gap-1 bg-blue-500 px-3 py-1 rounded hover:bg-blue-600 transition text-white"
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
              className="mt-2 w-40 h-28 object-cover rounded-lg border border-purple-300"
            />
          )}
        </div>

        <label className="text-gray-700">Instructor Name</label>
        <input
          className="w-full p-3 rounded-lg bg-gray-100 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-purple-400 border border-gray-300"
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
          <label className="text-gray-700">Original Price</label>
          <input
            type="number"
            className="p-3 rounded-lg bg-gray-100 text-gray-900 placeholder-gray-500 w-1/2 focus:ring-2 focus:ring-purple-400 border border-gray-300"
            placeholder="Original Price"
            value={courseData.originalPrice || 0}
            onChange={(e) =>
              handleChange("originalPrice", parseFloat(e.target.value))
            }
          />

          <label className="text-gray-700">Final Price</label>
          <input
            type="number"
            className="p-3 rounded-lg bg-gray-100 text-gray-900 placeholder-gray-500 w-1/2 focus:ring-2 focus:ring-purple-400 border border-gray-300"
            placeholder="Final Price"
            value={courseData.finalPrice || 0}
            onChange={(e) =>
              handleChange("finalPrice", parseFloat(e.target.value))
            }
          />
        </div>

        <label className="flex items-center gap-2 mt-2 text-gray-700">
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
        <h2 className="text-2xl font-semibold text-center text-gray-900">Modules</h2>
        {courseData.modules?.map((module, mIndex) => (
          <div
            key={mIndex}
            className="bg-gradient-to-br from-white via-gray-50 to-white border border-purple-300 rounded-3xl shadow-lg hover:shadow-xl transition"
          >
            <div
              className="flex justify-between items-center p-4 cursor-pointer"
              onClick={() => toggleModule(mIndex)}
            >
              <h3 className="text-xl font-bold text-gray-900">
                Module {mIndex + 1}: {module.title || "Untitled"}
              </h3>
              {openModules[mIndex] ? (
                <ChevronUp className="text-purple-500" />
              ) : (
                <ChevronDown className="text-purple-500" />
              )}
            </div>

            {openModules[mIndex] && (
              <div className="p-6 space-y-4 border-t border-purple-300">
                {/* Module Title & Description */}
                <input
                  className="w-full p-3 rounded-lg bg-gray-100 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-purple-400 border border-gray-300"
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
                  className="w-full p-3 rounded-lg bg-gray-100 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-purple-400 border border-gray-300"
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
          className="bg-purple-500 px-6 py-3 rounded text-white font-bold mt-4 w-full hover:bg-purple-600 transition"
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
        <h2 className="text-2xl font-semibold text-center text-gray-900">Final Project</h2>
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
        className="mt-6 bg-purple-500 w-40 px-6 py-3 rounded text-white font-bold hover:bg-purple-600 transition"
        onClick={handleSaveAll}
      >
        💾 Save All
      </button>

      <button
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg mt-4 mx-3"
        onClick={async () => {
          if (
            !window.confirm(
              "Are you sure you want to delete this course? This action cannot be undone!"
            )
          ) {
            return;
          }

          try {
            await API.delete(`/courses/${selectedCourseKey}`);
            alert("Course deleted successfully!");
            window.location.href = "/admin/courses";
          } catch (err) {
            alert(err.response?.data?.message || "Error deleting course");
          }
        }}
      >
        Delete Course
      </button>
    </div>
  );
};

export default EditCourse;