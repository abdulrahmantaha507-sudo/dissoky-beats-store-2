import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, Music, Image as ImageIcon, Loader2 } from "lucide-react";
import { db, storage } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { toast } from "sonner";

export default function BeatUpload({ onComplete }: { onComplete: () => void }) {
  const [loading, setLoading] = useState(false);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [bpm, setBpm] = useState("");
  const [key, setKey] = useState("");
  const [price, setPrice] = useState("");
  const [genre, setGenre] = useState("Trap");

  const onAudioDrop = useCallback((acceptedFiles: File[]) => {
    setAudioFile(acceptedFiles[0]);
  }, []);

  const onCoverDrop = useCallback((acceptedFiles: File[]) => {
    setCoverFile(acceptedFiles[0]);
  }, []);

  const { getRootProps: getAudioRoot, getInputProps: getAudioInput } = useDropzone({
    onDrop: onAudioDrop,
    accept: { "audio/*": [".mp3", ".wav"] },
    multiple: false,
  } as any);

  const { getRootProps: getCoverRoot, getInputProps: getCoverInput } = useDropzone({
    onDrop: onCoverDrop,
    accept: { "image/*": [".jpg", ".jpeg", ".png"] },
    multiple: false,
  } as any);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!audioFile || !coverFile || !title || !bpm || !key || !price) {
      toast.error("Please fill all fields and upload files.");
      return;
    }

    setLoading(true);
    try {
      // Upload Audio
      const audioRef = ref(storage, `beats/audio/${Date.now()}_${audioFile.name}`);
      await uploadBytes(audioRef, audioFile);
      const audioUrl = await getDownloadURL(audioRef);

      // Upload Cover
      const coverRef = ref(storage, `beats/covers/${Date.now()}_${coverFile.name}`);
      await uploadBytes(coverRef, coverFile);
      const coverUrl = await getDownloadURL(coverRef);

      // Save to Firestore
      await addDoc(collection(db, "beats"), {
        title,
        bpm: parseInt(bpm),
        key,
        price: parseFloat(price),
        audioUrl,
        coverUrl,
        genre,
        tags: [genre, "Analog", "DISSOKY"],
        createdAt: Date.now(),
      });

      toast.success("Beat uploaded to the Empire!");
      onComplete();
    } catch (error) {
      console.error(error);
      toast.error("Upload failed. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass p-8 rounded-3xl border-white/5 max-w-2xl mx-auto">
      <h2 className="text-2xl font-black mb-8 uppercase tracking-widest">Upload New Beat</h2>
      
      <form onSubmit={handleUpload} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40">Beat Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent/40 transition-all font-bold uppercase tracking-widest text-xs"
              placeholder="E.G. ANALOG EMPEROR"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40">Genre</label>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent/40 transition-all font-bold uppercase tracking-widest text-xs"
            >
              <option>Trap</option>
              <option>Hip Hop</option>
              <option>Experimental</option>
              <option>R&B</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40">BPM</label>
            <input
              type="number"
              required
              value={bpm}
              onChange={(e) => setBpm(e.target.value)}
              className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent/40 transition-all font-bold uppercase tracking-widest text-xs"
              placeholder="140"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40">Key</label>
            <input
              type="text"
              required
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent/40 transition-all font-bold uppercase tracking-widest text-xs"
              placeholder="C MINOR"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40">Price ($)</label>
            <input
              type="number"
              step="0.01"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-brand-accent/40 transition-all font-bold uppercase tracking-widest text-xs"
              placeholder="29.99"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40">Audio File (MP3/WAV)</label>
            <div {...getAudioRoot()} className="h-32 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-all cursor-pointer">
              <input {...getAudioInput()} />
              {audioFile ? (
                <div className="flex items-center gap-2 text-brand-accent">
                  <Music size={20} /> <span className="text-xs font-bold truncate max-w-[150px]">{audioFile.name}</span>
                </div>
              ) : (
                <>
                  <Upload size={24} className="opacity-20" />
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Drop audio here</span>
                </>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-mono tracking-[0.3em] uppercase opacity-40">Cover Image</label>
            <div {...getCoverRoot()} className="h-32 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-all cursor-pointer">
              <input {...getCoverInput()} />
              {coverFile ? (
                <div className="flex items-center gap-2 text-brand-accent">
                  <ImageIcon size={20} /> <span className="text-xs font-bold truncate max-w-[150px]">{coverFile.name}</span>
                </div>
              ) : (
                <>
                  <Upload size={24} className="opacity-20" />
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Drop image here</span>
                </>
              )}
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-14 bg-brand-accent text-brand-black rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition-all disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Publish Beat"}
        </button>
      </form>
    </div>
  );
}
