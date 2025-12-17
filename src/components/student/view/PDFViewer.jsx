import React, { useEffect } from 'react';
import { X, Maximize, ArrowLeft, ArrowRight } from 'lucide-react';

const PDFViewer = ({ 
  fileUrl, 
  onClose, 
  label = 'PDF Resource', 
  onNext, 
  onPrev, 
  readyForNext = false, 
  onReadyForNext 
}) => {
  const iframeRef = React.useRef(null);

  const handleFullscreen = () => {
    if (iframeRef.current?.requestFullscreen) {
      iframeRef.current.requestFullscreen();
    }
  };

  // Scroll detection for PDF completion
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe || !onReadyForNext) return;

    const handleLoad = () => {
      try {
        const contentWindow = iframe.contentWindow;
        if (!contentWindow) return;

        const getScrollableElement = () =>
          contentWindow.document.querySelector('#viewerContainer') || 
          contentWindow.document.body || 
          contentWindow.document.documentElement;

        const handleScroll = () => {
          const el = getScrollableElement();
          if (!el) return;
          const { scrollTop, scrollHeight, clientHeight } = el;
          onReadyForNext(scrollTop + clientHeight >= scrollHeight - 10);
        };

        getScrollableElement().addEventListener('scroll', handleScroll, { passive: true });
        const initialCheck = setTimeout(handleScroll, 500);

        return () => {
          clearTimeout(initialCheck);
          const el = getScrollableElement();
          el?.removeEventListener('scroll', handleScroll);
        };
      } catch (err) {
        console.warn('PDF scroll detection failed, fallback to ready:', err);
        setTimeout(() => onReadyForNext?.(true), 1000);
      }
    };

    if (iframe.complete || iframe.readyState === 'complete') handleLoad();
    else iframe.addEventListener('load', handleLoad);

    return () => iframe.removeEventListener('load', handleLoad);
  }, [onReadyForNext]);

  return (
    <div className="relative bg-white text-gray-800 p-4 space-y-6 rounded-xl shadow-lg border border-gray-300">
      {/* PDF Display */}
      <div className="relative w-full h-[80vh] bg-gray-100 rounded overflow-hidden">
        <iframe
          ref={iframeRef}
          src={fileUrl}
          title={label}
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

      {/* Footer with Next/Back buttons */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">{label}</h2>
        <div className="flex space-x-2">
          {onPrev && (
            <button
              onClick={onPrev}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-800 text-sm flex items-center"
            >
              <ArrowLeft className="inline w-4 h-4 mr-1" /> Back
            </button>
          )}
          {onNext && (
            <button
              onClick={onNext}
              disabled={!readyForNext}
              className={`px-4 py-2 rounded-lg text-white text-sm transition ${
                readyForNext
                  ? 'bg-purple-600 hover:bg-purple-700'
                  : 'bg-gray-400 cursor-not-allowed opacity-50'
              }`}
              title={!readyForNext ? 'Scroll to the bottom of the PDF to proceed' : 'Next'}
            >
              Next <ArrowRight className="inline w-4 h-4 ml-1" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PDFViewer;
