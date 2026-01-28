
import React, { useState, useRef, useEffect } from 'react';
import { AI_TOOLS } from '../constants';
import { generateImage, generateVideo, generateText, generateSpeech } from '../services/gemini';
import { Loader2, Download, RefreshCw, Send, AlertCircle, Play, Volume2, Sparkles } from 'lucide-react';

const LOADING_MESSAGES = [
  "جاري إيقاظ محركات الإبداع الرقمي...",
  "يتم الآن تحليل الوصف وتحويله إلى بكسلات...",
  "تجهيز بيئة التوليد الفائقة...",
  "الموديل يفكر في أدق التفاصيل الآن...",
  "تقريباً انتهينا، نضع اللمسات النهائية...",
  "محركات Veo تعمل بأقصى طاقتها لإنتاج الفيديو..."
];

export const AITools: React.FC = () => {
  const [activeTool, setActiveTool] = useState(AI_TOOLS[0]);
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioSourceRef = useRef<AudioBufferSourceNode | null>(null);

  // تحديث رسائل التحميل دورياً
  useEffect(() => {
    let interval: any;
    if (loading) {
      interval = setInterval(() => {
        setLoadingMsgIdx(prev => (prev + 1) % LOADING_MESSAGES.length);
      }, 5000);
    } else {
      setLoadingMsgIdx(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let output;
      switch (activeTool.id) {
        case 'image':
          output = await generateImage(prompt);
          setResult({ type: 'image', url: output });
          break;
        case 'video':
          output = await generateVideo(prompt);
          setResult({ type: 'video', url: output });
          break;
        case 'text':
          output = await generateText(prompt, "أنت كاتب محتوى إبداعي محترف. أجب باللغة العربية حصراً.");
          setResult({ type: 'text', content: output });
          break;
        case 'tts':
          output = await generateSpeech(prompt);
          setResult({ type: 'audio', ...output });
          setIsAudioPlaying(true);
          break;
        default:
          throw new Error("الأداة غير متوفرة بعد");
      }
    } catch (err: any) {
      console.error("AI Studio Error:", err);
      setError(err.message || "حدث خطأ غير متوقع. تأكد من إعدادات مفتاح API.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const link = document.createElement('a');
    if (result.type === 'image' || result.type === 'video') {
      link.href = result.url;
      link.download = `mora-ai-${activeTool.id}-${Date.now()}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (result.type === 'text') {
      const blob = new Blob([result.content], { type: 'text/plain;charset=utf-8' });
      link.href = URL.createObjectURL(blob);
      link.download = `mora-ai-text-${Date.now()}.txt`;
      link.click();
    }
  };

  const playAudio = () => {
    if (result?.type === 'audio') {
      const { audioBuffer, audioContext } = result;
      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);
      source.onended = () => setIsAudioPlaying(false);
      source.start();
      audioSourceRef.current = source;
      setIsAudioPlaying(true);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-right pb-10">
      <div className="flex flex-col md:flex-row-reverse gap-8">
        {/* Sidebar */}
        <div className="md:w-1/3 space-y-4">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">استوديو مورا AI</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">مختبر الإنتاج الرقمي المتطور</p>
          <div className="grid grid-cols-1 gap-3">
            {AI_TOOLS.map((tool) => (
              <button
                key={tool.id}
                onClick={() => {
                  setActiveTool(tool);
                  setResult(null);
                  setError(null);
                  setPrompt('');
                }}
                className={`flex items-start gap-4 p-5 rounded-2xl text-right transition-all border ${
                  activeTool.id === tool.id 
                    ? 'bg-white dark:bg-slate-900 border-indigo-200 dark:border-indigo-500 shadow-xl ring-2 ring-indigo-500 scale-[1.02]' 
                    : 'bg-slate-50 dark:bg-slate-800/50 border-transparent hover:bg-white dark:hover:bg-slate-800 hover:border-slate-200 dark:hover:border-slate-700'
                }`}
              >
                <div className={`p-3 rounded-xl ${activeTool.id === tool.id ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-400 shadow-sm'}`}>
                  {tool.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-white">{tool.label}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{tool.description}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="p-6 bg-indigo-600 rounded-3xl text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <Sparkles size={18} />
                وضع المبدع المحترف
              </h4>
              <p className="text-xs text-indigo-100 mb-4">لديك وصول كامل لجميع النماذج المتقدمة بما في ذلك Veo Video.</p>
              <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div className="w-full h-full bg-white animate-pulse"></div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
          </div>
        </div>

        {/* Studio Canvas */}
        <div className="md:flex-1">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl flex flex-col min-h-[650px]">
            {/* Toolbar */}
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex flex-row-reverse items-center justify-between">
              <div className="flex items-center gap-3 flex-row-reverse">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-slate-900 dark:text-white font-bold text-sm">
                  {activeTool.label} - فعال
                </span>
              </div>
              <button 
                onClick={() => {setResult(null); setPrompt(''); setError(null);}} 
                className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                title="تفريغ الاستوديو"
              >
                <RefreshCw size={20} />
              </button>
            </div>

            {/* Viewport */}
            <div className="flex-1 p-8 flex flex-col items-center justify-center bg-slate-50/30 dark:bg-slate-950 relative min-h-[450px]">
              {loading ? (
                <div className="text-center space-y-8 animate-in fade-in duration-700">
                  <div className="relative">
                    <Loader2 size={80} className="text-indigo-600 animate-spin mx-auto opacity-80" />
                    <div className="absolute inset-0 bg-indigo-400 blur-[80px] opacity-10 animate-pulse"></div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-xl font-black text-slate-800 dark:text-white tracking-tight">
                      {LOADING_MESSAGES[loadingMsgIdx]}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                      {activeTool.id === 'video' ? 'توليد الفيديو يتطلب دقة عالية، انتظرنا قليلاً...' : 'لحظات وننتهي...'}
                    </p>
                  </div>
                </div>
              ) : error ? (
                <div className="text-center space-y-6 max-w-md p-8 bg-white dark:bg-slate-900 rounded-3xl border border-red-100 dark:border-red-900/30 shadow-xl animate-in zoom-in duration-300">
                  <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center mx-auto">
                    <AlertCircle size={40} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">تعذر إكمال العملية</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{error}</p>
                  </div>
                  <button onClick={handleGenerate} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg">
                    إعادة المحاولة الآن
                  </button>
                </div>
              ) : result ? (
                <div className="w-full h-full flex flex-col items-center animate-in fade-in zoom-in slide-in-from-bottom-4 duration-500">
                  <div className="w-full max-w-3xl bg-white dark:bg-slate-800 p-2 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-700">
                    {result.type === 'image' && (
                      <img src={result.url} alt="AI Generated" className="w-full h-auto rounded-[1.8rem] object-cover" />
                    )}
                    {result.type === 'video' && (
                      <video src={result.url} controls autoPlay loop className="w-full h-auto rounded-[1.8rem]" />
                    )}
                    {result.type === 'text' && (
                      <div className="p-8 prose dark:prose-invert max-w-none">
                        <p className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 leading-relaxed text-right text-lg">{result.content}</p>
                      </div>
                    )}
                    {result.type === 'audio' && (
                      <div className="p-16 flex flex-col items-center gap-8">
                        <div className={`p-10 rounded-full ${isAudioPlaying ? 'bg-indigo-600 text-white animate-pulse shadow-[0_0_40px_rgba(79,70,229,0.4)]' : 'bg-slate-100 dark:bg-slate-700 text-indigo-600'}`}>
                          <Volume2 size={80} />
                        </div>
                        <button 
                          onClick={playAudio} 
                          className="flex items-center gap-3 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl hover:scale-105 active:scale-95"
                        >
                          <Play size={24} /> تشغيل الصوت مرة أخرى
                        </button>
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-10 flex gap-4">
                    <button onClick={handleDownload} className="flex items-center gap-3 px-8 py-4 bg-slate-900 dark:bg-indigo-600 text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-2xl">
                      <Download size={20} /> حفظ في الجهاز
                    </button>
                    <button onClick={() => {setResult(null); setPrompt('');}} className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                      إفراغ الاستوديو
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-8 max-w-md animate-in fade-in duration-1000">
                  <div className="relative mx-auto w-32 h-32">
                    <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping"></div>
                    <div className="relative w-full h-full bg-white dark:bg-slate-800 rounded-full border border-indigo-100 dark:border-indigo-900 flex items-center justify-center shadow-2xl">
                        {React.cloneElement(activeTool.icon as React.ReactElement, { size: 56, className: 'text-indigo-600 dark:text-indigo-400' })}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-3">جاهز لرحلة الإبداع؟</h3>
                    <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                       أدخل وصفاً خيالياً باللغة العربية أو الإنجليزية، وسيقوم محرك مورا AI بمعالجته فوراً.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                     {['سينمائي', 'واقعي جداً', '8K', 'ثلاثي الأبعاد', 'إضاءة نيون'].map(tag => (
                       <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 dark:text-slate-400 rounded-full">#{tag}</span>
                     ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input Prompt */}
            <div className="p-8 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
              <div className="relative max-w-4xl mx-auto group">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => { if(e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleGenerate(); } }}
                  placeholder={`صف فكرتك هنا... (مثال: "فيديو سينمائي لغابة فضائية بأشجار بنفسجية متوهجة")`}
                  className="w-full p-6 pl-20 pr-6 bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-800 rounded-3xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all resize-none h-40 text-right dark:text-white text-lg placeholder:text-slate-400"
                />
                <button
                  onClick={handleGenerate}
                  disabled={loading || !prompt.trim()}
                  className={`absolute left-6 bottom-6 p-5 rounded-2xl shadow-2xl transition-all ${
                    loading || !prompt.trim() 
                      ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 active:scale-95 shadow-indigo-600/30'
                  }`}
                >
                  <Send size={24} className="rotate-180" />
                </button>
              </div>
              <div className="flex justify-between mt-4 px-2">
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">
                  Shift + Enter للسطر الجديد
                </p>
                <p className="text-[11px] text-indigo-500 font-bold uppercase tracking-widest">
                  الجيل الثالث من نماذج التوليد الفوري
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
