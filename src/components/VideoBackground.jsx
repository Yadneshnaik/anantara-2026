import React, { useEffect, useRef } from "react";
import "../App.css";

export default function VideoBackground() {
  const videoRef = useRef(null);

  useEffect(() => {
    const enableSound = () => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = 1;
        videoRef.current.play();
      }
      // remove listener after first interaction
      window.removeEventListener("click", enableSound);
    };

    window.addEventListener("click", enableSound);

    return () => {
      window.removeEventListener("click", enableSound);
    };
  }, []);

  return (
    <div className="video-container">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>

      <div className="overlay"></div>
    </div>
  );
}
