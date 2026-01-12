import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Volume2, Loader2, Image as ImageIcon, Power, Camera } from 'lucide-react';
import { interpretImage, speakText } from '../services/geminiService';

const VisionSpeaker: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [lastSpoken, setLastSpoken] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setCameraActive(false);
    }
  }, []);

  useEffect(() => {
    if (cameraActive) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [cameraActive, startCamera, stopCamera]);

  const captureAndInterpret = async () => {
    if (!videoRef.current || !canvasRef.current || !cameraActive) return;

    setAnalyzing(true);
    const context = canvasRef.current.getContext('2d');
    if (context) {
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      
      const base64Data = canvasRef.current.toDataURL('image/jpeg', 0.8).split(',')[1];
      
      const interpretation = await interpretImage(base64Data);
      setLastSpoken(interpretation);
      await speakText(interpretation);
    }
    setAnalyzing(false);
  };

  const toggleCamera = () => {
    setCameraActive(prev => !prev);
  };

  return (
    <div className="flex flex-col h-full bg-black relative">
      <div className="flex-1 relative overflow-hidden bg-gray-900 rounded-b-3xl flex items-center justify-center">
        {!cameraActive ? (
          <div className="flex flex-col items-center gap-6 p-8 text-center animate-fade-in">
            <div className="w-24 h-24 rounded-full bg-gray-800 flex items-center justify-center shadow-2xl border border-gray-700">
              <Camera className="w-10 h-10 text-gray-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Kamera Kapalı</h2>
              <p className="text-gray-400 max-w-xs mx-auto">
                Görmemi istediğin zaman kamerayı açabilirsin. Bu pil tasarrufu sağlar.
              </p>
            </div>
            <button 
              onClick={() => setCameraActive(true)}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-bold text-lg shadow-lg shadow-indigo-900/40 transition-all active:scale-95 flex items-center gap-3"
            >
              <Power className="w-5 h-5" />
              Kamerayı Başlat
            </button>
          </div>
        ) : (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover"
            />
            <canvas ref={canvasRef} className="hidden" />
            
            {/* Top Controls */}
            <div className="absolute top-4 right-4 z-20">
              <button 
                onClick={() => setCameraActive(false)}
                className="p-3 bg-red-600/90 backdrop-blur-md rounded-full text-white shadow-lg active:scale-95 transition-all"
                aria-label="Kamerayı Kapat"
              >
                <Power className="w-6 h-6" />
              </button>
            </div>
            
            {/* Overlay Instructions */}
            <div className="absolute top-4 left-0 right-0 flex justify-center pointer-events-none">
              <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm font-medium">
                 Hakkında konuşmak istediğin şeye bak
              </div>
            </div>
          </>
        )}

        {analyzing && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-30">
            <div className="flex flex-col items-center">
              <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
              <p className="text-white font-semibold text-lg">Görüntü Analiz Ediliyor...</p>
            </div>
          </div>
        )}
      </div>

      {/* Control Area - Optimized for large targets */}
      <div className="h-1/3 flex flex-col p-6 bg-gray-950 gap-4">
        {lastSpoken && (
          <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 mb-2 animate-fade-in flex items-center justify-between">
            <p className="text-lg text-white font-medium leading-relaxed">"{lastSpoken}"</p>
            <button 
              onClick={() => speakText(lastSpoken)}
              className="p-3 bg-indigo-600 rounded-full hover:bg-indigo-500 active:scale-95 transition-transform"
            >
              <Volume2 className="w-5 h-5 text-white" />
            </button>
          </div>
        )}

        <button 
          onClick={captureAndInterpret}
          disabled={analyzing || !cameraActive}
          className={`
            flex-1 rounded-2xl flex items-center justify-center gap-4 transition-all shadow-lg group
            ${cameraActive 
              ? 'bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white shadow-indigo-900/20' 
              : 'bg-gray-800 text-gray-500 cursor-not-allowed opacity-50'}
          `}
        >
          <div className={`p-4 rounded-full transition-transform ${cameraActive ? 'bg-white/10 group-hover:scale-110' : 'bg-gray-700'}`}>
            <ImageIcon className="w-8 h-8" />
          </div>
          <span className="text-2xl font-bold">Gördüğümü İfade Et</span>
        </button>
      </div>
    </div>
  );
};

export default VisionSpeaker;