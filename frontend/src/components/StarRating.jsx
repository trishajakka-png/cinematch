import { useState } from "react";

export default function StarRating({ value, onChange, readonly = false }) {
  const [hover, setHover] = useState(0);

  return (
    <div style={{ display: "flex", gap: "0.3rem" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => !readonly && onChange(star)}
          onMouseEnter={() => !readonly && setHover(star)}
          onMouseLeave={() => !readonly && setHover(0)}
          style={{
            fontSize: "1.8rem",
            cursor: readonly ? "default" : "pointer",
            color: star <= (hover || value) ? "#f5c518" : "#444",
            transition: "color 0.1s",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}
