import { useEffect, useState } from 'react';

const MouseFollower = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [trailPosition, setTrailPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTrailPosition(mousePosition);
    }, 80);

    return () => clearTimeout(timer);
  }, [mousePosition]);

  return (
    <>
      {/* Main follower */}
      <div
        className="mouse-follower cursor-pulse"
        style={{
          transform: `translate(${mousePosition.x - 10}px, ${mousePosition.y - 10}px)`,
        }}
      />
      
      {/* Trail follower */}
      <div
        className="mouse-follower-trail"
        style={{
          transform: `translate(${trailPosition.x - 4}px, ${trailPosition.y - 4}px)`,
        }}
      />
      
      {/* Additional trail particles */}
      <div
        className="mouse-follower-trail"
        style={{
          transform: `translate(${trailPosition.x - 2}px, ${trailPosition.y - 2}px)`,
          opacity: 0.5,
          transitionDelay: '0.1s',
        }}
      />
      
      <div
        className="mouse-follower-trail"
        style={{
          transform: `translate(${trailPosition.x}px, ${trailPosition.y}px)`,
          opacity: 0.3,
          transitionDelay: '0.2s',
        }}
      />
    </>
  );
};

export default MouseFollower;