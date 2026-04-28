"use client";

import React, { useState, useRef, useEffect } from 'react';

interface CustomAudioPlayerProps {
  day: number;
  title: string;
}

export default function CustomAudioPlayer({ day, title }: CustomAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const configurarMediaSession = () => {
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: title,
          artist: `Dia ${day}`,
          album: '30 Dias de Oração Guiada',
          artwork: [
            { src: 'https://i.imgur.com/8IOihLM.jpeg', sizes: '512x512', type: 'image/jpeg' }
          ]
        });

        navigator.mediaSession.setActionHandler('play', () => {
          audio.play();
        });

        navigator.mediaSession.setActionHandler('pause', () => {
          audio.pause();
        });
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
      audio.classList.add('player-ativo');
      configurarMediaSession();
    };

    const handlePause = () => {
      setIsPlaying(false);
      audio.classList.remove('player-ativo');
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, [day, title]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  return (
    <div className="bg-[#2c1a0e] border-[0.5px] border-[rgba(212,160,80,0.4)] rounded-[12px] p-5 flex items-center gap-4">
      <audio 
        ref={audioRef}
        src={`/audio/dia${day}-oracao.mp3`}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        playsInline
        className="hidden"
      />

      <button 
        onClick={togglePlay}
        className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0 transition-transform active:scale-95"
      >
        {isPlaying ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#1a0a00">
            <rect x="6" y="4" width="4" height="16"></rect>
            <rect x="14" y="4" width="4" height="16"></rect>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#1a0a00" className="ml-1">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        )}
      </button>

      <div className="flex-1 flex flex-col gap-2">
        <div className="flex justify-between items-center text-[0.8rem] text-[#c9a88a] font-body">
          <span>{formatTime(currentTime)}</span>
          <div className={`flex gap-[2px] h-3 items-end ${isPlaying ? 'playing' : ''}`}>
            <span className="bar w-[3px] bg-primary rounded-full h-[20%]"></span>
            <span className="bar w-[3px] bg-primary rounded-full h-[20%]"></span>
            <span className="bar w-[3px] bg-primary rounded-full h-[20%]"></span>
          </div>
          <span>{formatTime(duration)}</span>
        </div>
        <input 
          type="range"
          min="0"
          max={duration || 0}
          value={currentTime}
          onChange={handleSeek}
          className="w-full accent-primary h-1 bg-white/10 rounded-full cursor-pointer"
        />
      </div>
    </div>
  );
}
