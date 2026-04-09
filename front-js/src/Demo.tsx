import React, { useRef, useEffect, useState } from 'react';

interface Video {
  src: string;
}

const VideoPlayerWithThumbnails: React.FC = () => {
  const mainVideoRefs = useRef<HTMLVideoElement[]>([]);
  const thumbVideoRefs = useRef<HTMLVideoElement[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const currentIndexRef = useRef<number>(0);

  const videos: Video[] = [
    { src: '/videos/video1.mp4'},
    { src: '/videos/video2.mp4'},
    { src: '/videos/video3.mp4'},
    { src: '/videos/video4.mp4'},
  ];

  useEffect(() => {
    const master = mainVideoRefs.current[0];
    if (!master) return;

    const getAllVids = (): HTMLVideoElement[] => [
      ...mainVideoRefs.current.filter((v, i) => v && i !== 0),
      ...thumbVideoRefs.current.filter(Boolean),
    ];

    const syncTime = (t: number) => {
      getAllVids().forEach(vid => {
        if (vid && Math.abs(vid.currentTime - t) > 0.5) vid.currentTime = t;
      });
      if (audioRef.current && Math.abs(audioRef.current.currentTime - t) > 0.5) {
        audioRef.current.currentTime = t;
      }
    };

    const onTimeUpdate = () => syncTime(master.currentTime);

    const onPlay = () => {
      getAllVids().forEach(vid => vid.play().catch(() => {}));
      if (audioRef.current) {
        audioRef.current.currentTime = master.currentTime;
        audioRef.current.play().catch(() => {});
      }
    };

    const onPause = () => {
      getAllVids().forEach(vid => vid.pause());
      audioRef.current?.pause();
    };

    const onSeeked = () => syncTime(master.currentTime);

    master.addEventListener('timeupdate', onTimeUpdate);
    master.addEventListener('play', onPlay);
    master.addEventListener('pause', onPause);
    master.addEventListener('seeked', onSeeked);

    return () => {
      master.removeEventListener('timeupdate', onTimeUpdate);
      master.removeEventListener('play', onPlay);
      master.removeEventListener('pause', onPause);
      master.removeEventListener('seeked', onSeeked);
    };
  }, []);

  useEffect(() => {
    thumbVideoRefs.current.forEach((vid: HTMLVideoElement | null) => {
      if (!vid) return;
      vid.addEventListener('canplay', () => {
        const master = mainVideoRefs.current[0];
        if (master && !master.paused) vid.play().catch(() => {});
      }, { once: false });
    });
  }, []);

  const handleThumbnailClick = (index: number) => {
    if (index === currentIndexRef.current) return;
    currentIndexRef.current = index;
    setCurrentIndex(index);
  };

  return (
    <div style={{
      fontFamily: 'monospace',
      background: '#0a0a0a',
      minHeight: '100vh',
      padding: '28px',
      color: '#fff',
      boxSizing: 'border-box',
    }}>
      <audio ref={audioRef} src="/videos/audio.mp3" preload="auto" />

      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0, background: '#000', borderRadius: '6px', overflow: 'hidden' }}>
          {videos.map((video: Video, index: number) => (
            <video
              key={index}
              ref={el => { mainVideoRefs.current[index] = el!; }}
              src={video.src}
              muted
              controls={index === currentIndex}
              playsInline
              style={{
                width: '100%',
                display: index === currentIndex ? 'block' : 'none',
              }}
            />
          ))}
        </div>

        <div style={{ width: '325px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {videos.map((video: Video, index: number) => (
            <div
              key={index}
              onClick={() => handleThumbnailClick(index)}
              style={{
                cursor: index === currentIndex ? 'default' : 'pointer',
                borderRadius: '2px',
                overflow: 'hidden',
                border: currentIndex === index ? '2px solid #e50914' : '2px solid #2a2a2a',
                opacity: currentIndex === index ? 1 : 0.75,
                transition: 'border-color 0.15s, opacity 0.15s',
              }}
            >
              <div style={{ position: 'relative' }}>
                <video
                  ref={el => { thumbVideoRefs.current[index] = el!; }}
                  src={video.src}
                  muted
                  playsInline
                  style={{ width: '100%', display: 'block', pointerEvents: 'none' }}
                />
                {currentIndex === index && (
                  <div style={{
                    position: 'absolute', inset: 0,
                    border: '3px solid #e50914',
                    borderRadius: '2px',
                    pointerEvents: 'none',
                    boxShadow: 'inset 0 0 12px rgba(229,9,20,0.3)',
                  }} />
                )}
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayerWithThumbnails;
