import React, { useRef, useEffect } from 'react';
import { X, Maximize, ChevronLeft, ChevronRight } from 'lucide-react';

const VideoPlayer = ({ 
  video, 
  onClose, 
  onNext, 
  onPrev, 
  readyForNext = false, 
  onReadyForNext 
}) => {
  const videoRef = useRef(null);

  const handleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const src = typeof video === 'object' ? video.src : video;
  const label = typeof video === 'object' ? video.label : 'Video';

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !onReadyForNext) return;

    const handleEnded = () => onReadyForNext(true);
    const handleTimeUpdate = () => {
      const { currentTime, duration } = videoEl;
      if (duration && currentTime / duration >= 0.95) onReadyForNext(true);
    };

    videoEl.addEventListener('ended', handleEnded);
    videoEl.addEventListener('timeupdate', handleTimeUpdate, { passive: true });

    onReadyForNext(false);

    return () => {
      videoEl.removeEventListener('ended', handleEnded);
      videoEl.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [onReadyForNext]);

  return (
    <div className="relative bg-white text-gray-800 p-4 space-y-6 rounded-xl shadow-lg border border-gray-300">
      <div className="relative aspect-video w-full bg-gray-100 rounded overflow-hidden">
        <video
          ref={videoRef}
          src={src}
          controls
          className="w-full h-full rounded"
        />
        <div className="absolute top-2 right-2 flex space-x-2 z-10">
          <button 
            onClick={handleFullscreen} 
            className="p-2 bg-gray-200 hover:bg-gray-300 rounded-full" 
            title="Fullscreen"
          >
            <Maximize className="w-5 h-5 text-gray-800" />
          </button>
          <button 
            onClick={onClose} 
            className="p-2 bg-red-400 hover:bg-red-500 rounded-full" 
            title="Close"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">{label}</h2>
        <div className="flex gap-2">
          {onPrev && (
            <button
              onClick={onPrev}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-800 text-sm flex items-center"
              title="Back"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </button>
          )}
          {onNext && (
            <button
              onClick={onNext}
              disabled={!readyForNext}
              className={`px-4 py-2 rounded-lg text-white text-sm flex items-center transition ${
                readyForNext
                  ? 'bg-purple-600 hover:bg-purple-700'
                  : 'bg-gray-400 cursor-not-allowed opacity-50'
              }`}
              title={!readyForNext ? 'Watch the video to the end to proceed' : 'Next'}
            >
              Next <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
