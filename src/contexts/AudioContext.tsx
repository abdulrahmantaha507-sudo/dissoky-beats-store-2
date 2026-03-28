import React, { createContext, useContext, useState, useEffect } from "react";
import { Howl } from "howler";
import { Beat } from "../types";

interface AudioContextType {
  currentBeat: Beat | null;
  isPlaying: boolean;
  playBeat: (beat: Beat) => void;
  togglePlay: () => void;
  progress: number;
  duration: number;
  seek: (percent: number) => void;
  volume: number;
  setVolume: (vol: number) => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [currentBeat, setCurrentBeat] = useState<Beat | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [howl, setHowl] = useState<Howl | null>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  useEffect(() => {
    if (howl) {
      const interval = setInterval(() => {
        if (isPlaying) {
          setProgress(howl.seek() as number);
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [howl, isPlaying]);

  const playBeat = (beat: Beat) => {
    if (currentBeat?.id === beat.id) {
      togglePlay();
      return;
    }

    if (howl) {
      howl.stop();
      howl.unload();
    }

    const newHowl = new Howl({
      src: [beat.audioUrl],
      html5: true,
      volume: volume,
      onplay: () => setIsPlaying(true),
      onpause: () => setIsPlaying(false),
      onstop: () => setIsPlaying(false),
      onend: () => setIsPlaying(false),
      onload: () => setDuration(newHowl.duration()),
    });

    setHowl(newHowl);
    setCurrentBeat(beat);
    newHowl.play();
  };

  const togglePlay = () => {
    if (howl) {
      if (isPlaying) {
        howl.pause();
      } else {
        howl.play();
      }
    }
  };

  const seek = (percent: number) => {
    if (howl) {
      const time = duration * percent;
      howl.seek(time);
      setProgress(time);
    }
  };

  useEffect(() => {
    if (howl) {
      howl.volume(volume);
    }
  }, [volume, howl]);

  return (
    <AudioContext.Provider
      value={{
        currentBeat,
        isPlaying,
        playBeat,
        togglePlay,
        progress,
        duration,
        seek,
        volume,
        setVolume,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}
