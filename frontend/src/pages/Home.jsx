import { useState, useEffect } from "react";
import banner1 from "../assets/images/banners/banner1.jpg";
import banner2 from "../assets/images/banners/banner2.jpg";
import banner3 from "../assets/images/banners/banner3.jpg";

function Home() {
  const banners = [banner1, banner2, banner3];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => prev === banners.length - 1 ? 0 : prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // If images fail, show simple placeholder
  return (
    <div style={{ marginTop: "10px" }}>
      <img
        src={banners[currentIndex]}
        alt="banner"
        style={{ width: "100%", height: "90vh", objectFit: "cover", objectPosition: "center top", display: "block" }}
        onError={(e) => { e.target.src = "https://via.placeholder.com/1200x600"; }}
      />
    </div>
  );
}

export default Home;