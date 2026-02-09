import { useEffect, useState } from "react";

export default function useTypingEffect(
  text,
  speed = 100,
  delay = 1500
) {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, speed);

      return () => clearTimeout(timeout);
    } else {
      const resetTimeout = setTimeout(() => {
        setDisplayText("");
        setIndex(0);
      }, delay);

      return () => clearTimeout(resetTimeout);
    }
  }, [index, text, speed, delay]);

  return displayText;
}
