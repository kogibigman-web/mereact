import { useState, useEffect } from "react";

function TypingEffect({ texts, speed = 100, pause = 1500 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0); // which text we are on
  const [typing, setTyping] = useState(true); // typing or deleting
  const [charIndex, setCharIndex] = useState(0); // current char

  useEffect(() => {
    const currentText = texts[index];

    const timer = setTimeout(() => {
      if (typing) {
        // Add letter
        setDisplayedText(currentText.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);

        // When done typing, pause then start deleting
        if (charIndex + 1 === currentText.length) {
          setTyping(false);
          setTimeout(() => {}, pause);
        }
      } else {
        // Delete letters
        setDisplayedText(currentText.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);

        // When done deleting, move to next text
        if (charIndex - 1 === 0) {
          setTyping(true);
          setIndex((index + 1) % texts.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, typing, index, texts, speed, pause]);

  return <span>{displayedText} </span>;
}

export default TypingEffect;
