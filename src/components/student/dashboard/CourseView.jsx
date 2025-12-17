// // Example: Parent component that renders CourseSection
// import React, { useState } from 'react';
// import CourseSection from './CourseSection';
// import VideoPlayer from '../view/VideoPlayer'; // Example component

// const CourseView = ({ currentCourse }) => {
//   const [expandedIndex, setExpandedIndex] = useState(null);
//   const [currentVideo, setCurrentVideo] = useState(null);

//   const toggleSection = (index) => {
//     setExpandedIndex(expandedIndex === index ? null : index);
//   };

//   return (
//     <div className="relative">
//       {currentVideo ? (
//         <VideoPlayer video={currentVideo} onClose={() => setCurrentVideo(null)} />
//       ) : (
//         currentCourse.courses.map((course, index) => (
//           <CourseSection
//             key={index}
//             course={course}
//             index={index}
//             expanded={expandedIndex === index}
//             toggleSection={toggleSection}
//             currentCourse={currentCourse}
//             completedModules={2} // Replace with real value
//             totalModules={5}    // Replace with real value
//             currentVideo={currentVideo}
//             setCurrentVideo={setCurrentVideo}
//           />
//         ))
//       )}
//     </div>
//   );
// };

// export default CourseView;
