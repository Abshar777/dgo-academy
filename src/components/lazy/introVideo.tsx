import React from "react";

const VideoOfIntro = () => {
  return (
    <video
      data-src="/images/my/v1.mp4"
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
      autoPlay
      muted
      loop
      id="myvideo"
    >
      <source src="/images/my/v1.mp4" type="video/mp4" />
    </video>
  );
};

export default VideoOfIntro;
