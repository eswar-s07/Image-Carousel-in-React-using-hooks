import { useState, useEffect } from "react";
import "./App.css";

const images = [
  "https://picsum.photos/id/1018/800/400",
  "https://picsum.photos/id/1015/800/400",
  "https://picsum.photos/id/1019/800/400",
  "https://picsum.photos/id/1039/800/400"
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel-container">
      <h2>Image Carousel</h2>

      <div className="carousel-box">
        <img
          src={images[currentIndex]}
          alt={`Slide ${currentIndex + 1}`}
          className="carousel-image"
        />
      </div>

      <div className="controls">
        <button onClick={prevImage}>Previous</button>
        <span>
          {currentIndex + 1} / {images.length}
        </span>
        <button onClick={nextImage}>Next</button>
      </div>
    </div>
  );
}