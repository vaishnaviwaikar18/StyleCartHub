// src/components/CustomizerModal.jsx
import { useState, useRef, useEffect } from "react";

function CustomizerModal({ product, onClose, onSave }) {
  const [color, setColor] = useState("#ffffff"); // background color
  const [customText, setCustomText] = useState(""); // text input
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState("#000000");
  const [brushSize, setBrushSize] = useState(3);

  if (!product) return null;

  // Mouse events for drawing
  const startDrawing = (e) => {
    setDrawing(true);
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  };

  const draw = (e) => {
    if (!drawing) return;
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.stroke();
  };

  const stopDrawing = () => setDrawing(false);

  const clearCanvas = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-5 rounded-lg w-11/12 max-w-3xl relative">
        <button
          className="absolute top-2 right-2 text-red-500 font-bold"
          onClick={onClose}
        >
          X
        </button>
        <h2 className="text-xl font-semibold mb-3">Customize {product.name}</h2>

        <div className="flex flex-col md:flex-row gap-5">
          {/* Preview Image */}
          <div className="flex flex-col gap-2 items-center">
            <div
              style={{ backgroundColor: color }}
              className="border rounded w-60 h-80 flex items-center justify-center"
            >
              <canvas
                ref={canvasRef}
                width={240}
                height={320}
                className="w-full h-full"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />
            </div>
            <button
              className="mt-2 bg-gray-300 px-3 py-1 rounded"
              onClick={clearCanvas}
            >
              Clear Drawing
            </button>
          </div>

          {/* Customization Controls */}
          <div className="flex-1 flex flex-col gap-3">
            <div>
              <label className="font-medium">Change Color:</label>
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="ml-2"
              />
            </div>

            <div>
              <label className="font-medium">Add Text:</label>
              <input
                type="text"
                placeholder="Write something..."
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="ml-2 border px-2 py-1 rounded w-full"
              />
            </div>

            <div>
              <label className="font-medium">Brush Color:</label>
              <input
                type="color"
                value={brushColor}
                onChange={(e) => setBrushColor(e.target.value)}
                className="ml-2"
              />
            </div>

            <div>
              <label className="font-medium">Brush Size:</label>
              <input
                type="number"
                min="1"
                max="20"
                value={brushSize}
                onChange={(e) => setBrushSize(e.target.value)}
                className="ml-2 border px-2 py-1 rounded w-16"
              />
            </div>

            <button
              className="mt-2 bg-pink-500 text-white px-4 py-1 rounded"
              onClick={() =>
                onSave({
                  color,
                  customText,
                  drawing: canvasRef.current.toDataURL(),
                })
              }
            >
              Save Customization
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomizerModal;