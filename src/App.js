import { useRef, useEffect, useState } from "react";
import "./styles.css";

// Instructions:
// Create a custom Hook to detect if the user scrolled to the bottom of the page

const usePageBottom = () => {
  const [target, setTarget] = useState(null);
  const [isView, setIsView] = useState(false);
  useEffect(() => {
    if (!target) return;

    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 1.0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        setIsView(entry.isIntersecting);
      });
    }, options);

    observer.observe(target);

    return () => observer.disconnect();
  }, [target]);

  return [setTarget, isView];
};

export default function App() {
  const target = useRef(null);

  const [setTarget, isView] = usePageBottom();

  console.log(isView);

  useEffect(() => {
    setTarget(target.current);
  }, []);

  let arr = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
  ];
  return (
    <div className="App">
      <h1>Welcome to React Challenges</h1>
      {arr.map((num, index) => (
        <h2 key={index + " " + num}>{num}</h2>
      ))}
      <footer ref={target}>&copy; 2022 React challenges.live</footer>
    </div>
  );
}
