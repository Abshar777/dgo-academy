import React from "react";

const HeroVideo = () => {
  return (
    <video
      data-src="/video/hero.mp4"
      style={{ pointerEvents: "none" }}
      autoPlay
      muted
      loop
      id="myvideo"
    >
      <source src="/video/hero.mp4" type="video/mp4" />
    </video>
  );
};

export default HeroVideo;
