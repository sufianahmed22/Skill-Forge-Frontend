import React, { useRef, useEffect } from 'react';
import { X, Maximize, ChevronLeft, ChevronRight } from 'lucide-react';
import API from '../../../api';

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

  // New uploads are absolute Supabase Storage URLs and are used as-is.
  // This only prefixes the backend origin for videos uploaded before that
  // migration (stored as a relative /uploads/... path).
  const resolveSrc = (url) => {
    if (!url) return url;
    if (/^https?:\/\//i.test(url)) return url;
    return API.defaults.baseURL.replace(/\/api$/, '') + url;
  };

  const src = resolveSrc(typeof video === 'object' ? video.src : video);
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
    <div className="relative bg-panel text-spark p-4 space-y-6 rounded-xl shadow-lg border border-line">
      <div className="relative aspect-video w-full bg-panel-raised rounded overflow-hidden">
        <video
          ref={videoRef}
          src={src}
          controls
          className="w-full h-full rounded"
        />
        <div className="absolute top-2 right-2 flex space-x-2 z-10">
          <button 
            onClick={handleFullscreen} 
            className="p-2 bg-panel-raised hover:bg-line rounded-full" 
            title="Fullscreen"
          >
            <Maximize className="w-5 h-5 text-spark" />
          </button>
          <button 
            onClick={onClose} 
            className="p-2 bg-red-400 hover:bg-red-500 rounded-full" 
            title="Close"
          >
            <X className="w-5 h-5 text-spark" />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">{label}</h2>
        <div className="flex gap-2">
          {onPrev && (
            <button
              onClick={onPrev}
              className="px-4 py-2 bg-panel-raised hover:bg-line rounded-lg text-spark text-sm flex items-center"
              title="Back"
            >
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </button>
          )}
          {onNext && (
            <button
              onClick={onNext}
              disabled={!readyForNext}
              className={`px-4 py-2 rounded-lg text-spark text-sm flex items-center transition ${
                readyForNext
                  ? 'bg-ember-core hover:bg-ember-core-dim'
                  : 'bg-steel-dim cursor-not-allowed opacity-50'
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
