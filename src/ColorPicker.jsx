import { useState, useRef } from "react";

export default function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState({ hex: null, name: null });
  const [focusedIndex, setFocusedIndex] = useState(null);
  const colorRefs = useRef([]); // store refs for each color div

  const colors = [
    { name: "Red", hex: "#FF0000" },
    { name: "Green", hex: "#00FF00" },
    { name: "Blue", hex: "#0000FF" },
    { name: "Yellow", hex: "#FFFF00" },
    { name: "Cyan", hex: "#00FFFF" },
    { name: "Magenta", hex: "#FF00FF" },
  ];

  function handleClick(color) {
    setSelectedColor(color);
    navigator.clipboard.writeText(color.hex);
  }

  function handleMouseEnter(hex) {
    setSelectedColor((prev) => ({ ...prev, hex }));
  }

  function handleMouseLeave() {
    setSelectedColor({ hex: null, name: null });
  }

  function handleFocus(index) {
    setFocusedIndex(index);
  }

  function handleBlur() {
    setFocusedIndex(null);
  }

  function handleKeyDown(e, index) {
    const isEnter = e.key === "Enter";
    const isSpace = e.key === " " || e.key === "Spacebar" || e.code === "Space";

    if (isEnter || isSpace) {
      e.preventDefault();
      handleClick(colors[index]);
      return;
    }

    if (e.key === "ArrowRight") {
      const nextIndex = (index + 1) % colors.length;
      setFocusedIndex(nextIndex);
      colorRefs.current[nextIndex].focus(); // 🔥 move real focus
    } else if (e.key === "ArrowLeft") {
      const prevIndex = index === 0 ? colors.length - 1 : index - 1;
      setFocusedIndex(prevIndex);
      colorRefs.current[prevIndex].focus(); // 🔥 move real focus
    }
  }

  return (
    <div className="color-picker">
      <h1>Color Picker</h1>
      <div className="color-list">
        {colors.map((color, index) => (
          <div
            key={index}
            role="button"
            ref={(el) => (colorRefs.current[index] = el)} // store ref
            tabIndex={0}
            className={`color-item ${focusedIndex === index ? "focused" : ""}`}
            style={{ backgroundColor: color.hex }}
            onClick={() => handleClick(color)}
            onMouseEnter={() => handleMouseEnter(color.hex)}
            onMouseLeave={handleMouseLeave}
            onFocus={() => handleFocus(index)}
            onBlur={handleBlur}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {selectedColor.hex === color.hex && (
              <span className="color-code">
                {selectedColor.name || color.hex}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
