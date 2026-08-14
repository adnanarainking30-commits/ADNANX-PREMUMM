import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Sparkles, 
  Play, 
  Pause, 
  Download, 
  Share2, 
  Bookmark, 
  RefreshCw, 
  Film, 
  Sliders, 
  Volume2, 
  VolumeX,
  Clock,
  AlertCircle,
  CheckCircle2,
  Maximize2
} from 'lucide-react';

interface VeoVideoGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface VideoJobResponse {
  id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  prompt: string;
  videoUrl?: string;
  duration?: number;
  aspectRatio?: string;
  error?: string;
}

export const VeoVideoGeneratorModal: React.FC<VeoVideoGeneratorModalProps> = ({
  isOpen,
  onClose
}) => {
  const [prompt, setPrompt] = useState<string>(
    'A cinematic drone shot flying through futuristic neon cyber-city skyscrapers at golden hour, 4k ultra realistic, volumetric lighting'
  );
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16' | '1:1'>('16:9');
  const [resolution, setResolution] = useState<'720p' | '1080p'>('720p');
  const [durationSeconds, setDurationSeconds] = useState<number>(5);

  const [activeJobId, setActiveJobId] = useState<string | null>(null);
  const [jobStatus, setJobStatus] = useState<VideoJobResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Video Player Controls
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [videoDuration, setVideoDuration] = useState<number>(0);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [savedVideos, setSavedVideos] = useState<{ id: string; prompt: string; url: string }[]>([]);

  // Polling mechanism for async job status
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (activeJobId && isGenerating) {
      interval = setInterval(async () => {
        try {
          const res = await fetch(`/api/video-status/${activeJobId}`);
          if (!res.ok) throw new Error('Status poll failed');
          const data: VideoJobResponse = await res.json();
          setJobStatus(data);

          if (data.status === 'completed') {
            setIsGenerating(false);
            clearInterval(interval);
          } else if (data.status === 'failed') {
            setIsGenerating(false);
            setErrorMessage(data.error || 'Video generation failed.');
            clearInterval(interval);
          }
        } catch (err: any) {
          console.warn('Poll status error:', err);
        }
      }, 3000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeJobId, isGenerating]);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setErrorMessage(null);
    setJobStatus(null);
    setIsPlaying(false);

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          aspectRatio,
          resolution,
          durationSeconds
        })
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Could not initiate Veo 3.1 video generation');
      }

      setActiveJobId(data.jobId);
      setJobStatus({
        id: data.jobId,
        status: 'processing',
        progress: 15,
        prompt: prompt.trim(),
        aspectRatio
      });
    } catch (err: any) {
      setIsGenerating(false);
      setErrorMessage(err.message || 'Generation failed to start.');
    }
  };

  const handleTogglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleToggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleDownload = () => {
    if (!jobStatus?.videoUrl) return;
    const a = document.createElement('a');
    a.href = jobStatus.videoUrl;
    a.download = `veo_3_1_adnanx_${Date.now()}.mp4`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleShare = async () => {
    if (!jobStatus?.videoUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Google Veo 3.1 AI Generated Video - ADNANX PREMIUM',
          text: `Generated with prompt: "${jobStatus.prompt}"`,
          url: jobStatus.videoUrl
        });
      } catch (e) {
        console.log('Share canceled');
      }
    } else {
      navigator.clipboard.writeText(jobStatus.videoUrl);
      alert('Video link copied to clipboard!');
    }
  };

  const handleSave = () => {
    if (!jobStatus?.videoUrl) return;
    setSavedVideos(prev => [
      { id: jobStatus.id, prompt: jobStatus.prompt, url: jobStatus.videoUrl! },
      ...prev
    ]);
    setIsSaved(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div 
        className="w-full max-w-4xl bg-[#0e1015] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl relative my-8 animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-600 via-indigo-600 to-red-600 p-0.5 shadow-lg shadow-purple-600/30 flex items-center justify-center">
            <div className="w-full h-full bg-[#0e1015] rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-heading font-black text-lg sm:text-xl text-white">
                Google Gemini Veo 3.1 AI Video Studio
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-purple-950 text-purple-400 border border-purple-500/30 text-[10px] font-black uppercase">
                Official API
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              Generate ultra-realistic high-definition AI videos powered by Google DeepMind's Veo 3.1 engine.
            </p>
          </div>
        </div>

        {/* Studio Grid: Controls & Output Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: Prompt Input & Generation Settings */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Prompt Input */}
            <div>
              <label className="text-xs font-bold text-neutral-300 block mb-1.5 flex items-center justify-between">
                <span>Video Generation Prompt</span>
                <span className="text-[10px] text-neutral-500">{prompt.length}/500 chars</span>
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={isGenerating}
                rows={4}
                placeholder="Describe what you want to see in the video..."
                className="w-full px-4 py-3 bg-[#08090b] border border-white/10 rounded-2xl text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-purple-500 resize-none transition-all leading-relaxed"
              />
            </div>

            {/* Quick Inspiration Buttons */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">
                Quick Prompts:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Cinematic cyberpunk supercar in neon rain',
                  'Macro shot of colorful coral reef with glowing jellyfish',
                  'Astronaut walking on alien crystal planet at sunrise'
                ].map((sug, i) => (
                  <button
                    key={i}
                    onClick={() => setPrompt(sug)}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 border border-white/5 transition-all text-left"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio & Resolution Selectors */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              
              {/* Aspect Ratio */}
              <div>
                <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                  Aspect Ratio
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['16:9', '9:16', '1:1'] as const).map((ratio) => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => setAspectRatio(ratio)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                        aspectRatio === ratio
                          ? 'bg-purple-600/20 border-purple-500 text-purple-300'
                          : 'bg-[#08090b] border-white/10 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration / Resolution */}
              <div>
                <label className="text-xs font-bold text-neutral-300 block mb-1.5">
                  Resolution
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['720p', '1080p'] as const).map((res) => (
                    <button
                      key={res}
                      type="button"
                      onClick={() => setResolution(res)}
                      className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                        resolution === res
                          ? 'bg-purple-600/20 border-purple-500 text-purple-300'
                          : 'bg-[#08090b] border-white/10 text-neutral-400 hover:text-white'
                      }`}
                    >
                      {res}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Generate Action Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className={`w-full py-4 rounded-2xl font-heading font-black text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xl cursor-pointer ${
                isGenerating
                  ? 'bg-neutral-800 text-neutral-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 via-indigo-600 to-red-600 hover:from-purple-500 hover:to-red-500 text-white shadow-purple-600/30 hover:scale-[1.02] active:scale-95'
              }`}
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-purple-400" />
                  <span>Generating Video with Veo 3.1...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Generate Video (Veo 3.1)</span>
                </>
              )}
            </button>

            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 text-xs flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                <div>
                  <div className="font-bold">Generation Notice</div>
                  <div className="text-[11px] opacity-90 mt-0.5">{errorMessage}</div>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Real Video Player & Output Display */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            
            <div className="w-full bg-[#08090b] border border-white/10 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center min-h-[320px] aspect-video">
              
              {/* If Video is Available */}
              {jobStatus?.videoUrl ? (
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-black">
                  <video
                    ref={videoRef}
                    src={jobStatus.videoUrl}
                    controls={false}
                    loop
                    playsInline
                    onTimeUpdate={() => {
                      if (videoRef.current) {
                        setCurrentTime(videoRef.current.currentTime);
                      }
                    }}
                    onLoadedMetadata={() => {
                      if (videoRef.current) {
                        setVideoDuration(videoRef.current.duration || jobStatus.duration || 5);
                      }
                    }}
                    className="w-full h-full object-contain max-h-[340px]"
                  />

                  {/* Player Overlay Controls */}
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-center justify-between gap-3 text-white">
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleTogglePlay}
                        className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center text-white"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                      </button>

                      <button
                        onClick={handleToggleMute}
                        className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center text-white"
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>

                      <div className="text-[11px] font-mono text-neutral-300">
                        {Math.floor(currentTime)}s / {Math.floor(videoDuration || 5)}s
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleDownload}
                        title="Download Video"
                        className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleShare}
                        title="Share Video"
                        className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleSave}
                        title="Save Video"
                        className={`p-2 rounded-lg ${isSaved ? 'bg-purple-600 text-white' : 'bg-white/20 hover:bg-white/30 text-white'}`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>
              ) : isGenerating ? (
                /* Generating State with Progress Bar */
                <div className="p-8 text-center space-y-4 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-3xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center animate-spin">
                    <Sparkles className="w-8 h-8 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-heading font-black text-sm text-white">
                      Synthesizing High-Resolution Video Frames...
                    </h4>
                    <p className="text-xs text-neutral-400 mt-1 max-w-xs">
                      Veo 3.1 diffusion neural network is rendering physics, lighting, and audio channels.
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full max-w-xs bg-neutral-900 rounded-full h-2 overflow-hidden border border-white/10">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-red-500 h-full transition-all duration-500 rounded-full"
                      style={{ width: `${jobStatus?.progress || 35}%` }}
                    />
                  </div>

                  <span className="text-[11px] font-mono text-purple-300 font-bold">
                    {jobStatus?.progress || 35}% Processed
                  </span>
                </div>
              ) : (
                /* Standby State */
                <div className="p-8 text-center space-y-3 flex flex-col items-center text-neutral-500">
                  <div className="w-14 h-14 rounded-2xl bg-neutral-900 border border-white/5 flex items-center justify-center">
                    <Film className="w-7 h-7 text-neutral-400" />
                  </div>
                  <div className="font-heading font-bold text-xs text-neutral-300">
                    AI Video Canvas Ready
                  </div>
                  <p className="text-[11px] text-neutral-500 max-w-xs">
                    Write your visual description on the left and click "Generate Video" to trigger Veo 3.1.
                  </p>
                </div>
              )}

            </div>

            {/* Video Meta Info */}
            {jobStatus?.videoUrl && (
              <div className="w-full mt-3 p-3 rounded-xl bg-[#111319] border border-white/10 flex items-center justify-between text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-white">Generation Completed</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] text-neutral-400">
                  <span>Aspect: {aspectRatio}</span>
                  <span>Res: {resolution}</span>
                  <span>Engine: Veo 3.1</span>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
