import { useState } from "react";
import * as motion from "motion/react-client";
import "./App.css";

export default function LayoutAnimation() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button
      className="toggle-container"
      style={{
        justifyContent: "flex-" + (isOn ? "start" : "end"),
      }}
      onClick={() => setIsOn(!isOn)}
    >
      <motion.div
        className="toggle-handle"
        layout
        transition={{
          type: "spring",
          visualDuration: 0.2,
          bounce: 0.2,
        }}
      />
    </button>
  );
}
