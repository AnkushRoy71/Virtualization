import { useState,useEffect } from 'react'
import './App.css'

const items = Array.from({ length: 100000 }, (_, index) => ({
  id: index + 1,
  title: `Notification ${index + 1}`,
  description: `This is the description for notification ${index + 1}`
}));

function throttle(fn, delay) {
  let lastCall = 0;

  return (...args) => {
    const now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
}

function App() {

  

//const [visibleItems, setVisibleItems] = useState(items.slice(0, 10));
const [startIndex, setStartIndex] = useState(0);
const itemHeight = 100;
//const buffer =5;

useEffect(() => {
  const handleScroll = throttle(() => {
    const scrollTop = window.scrollY;
     // Height of each notification item
    const startIndex = Math.floor(scrollTop / itemHeight);
    //const endIndex = startIndex + (10*itemHeight);
    setStartIndex(startIndex);
    //setVisibleItems(items.slice(Math.max(0, startIndex - buffer), startIndex + 10 + buffer));
    //console.log(startIndex, endIndex);
  }, 100); // Throttle scroll events to 60 FPS

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

  return (
<div style={{ height: `${(items.length * itemHeight)}px` , position: 'relative'}}>
      {Array.from({ length: 10 }, (_, slotIndex) => {

        const itemIndex = startIndex + slotIndex;
        const item = items[itemIndex];

        if (!item) return null;

        return (
          <div
            key={slotIndex}
            style={{
              position: "absolute",
              top: itemIndex * itemHeight,
              height: itemHeight,
              left: 0,
              right: 0
            }}
            className="notification"
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        );
      })}
</div>
  )
}

export default App
