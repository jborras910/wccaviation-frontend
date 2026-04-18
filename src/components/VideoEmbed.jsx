import React, { useState } from "react";

const VideoEmbed = ({ image, videoUrl }) => {
  return (
    <div className="video-banner">
      {/* Background Image */}
      <img src={image} alt="video thumbnail" className="video-image" />

      {/* Overlay */}
      <div className="overlay"></div>

      {/* Play Button */}
      <button
        className="play-button"
        onClick={() => window.open(videoUrl, "_blank")}
      >
        <i className="bi bi-play-fill"></i>
      </button>
    </div>
  );
};

export default VideoEmbed;
