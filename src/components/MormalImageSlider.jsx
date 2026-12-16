import React, { useState, useRef } from "react";

function ImageSlider() {
  const [mouseDownAt, setMouseDownAt] = useState(0);
  const [mouseCurrentX, setMouseCurrentX] = useState(0);
  const [prevPercentage, setPrevPercentage] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const track = useRef(null);
  const percentageRef = useRef(0);

  const moveTrack = (nextPercentage) => {
    percentageRef.current = nextPercentage;
    setPercentage(nextPercentage);

    track.current.animate(
      {
        transform: `translate(${nextPercentage}%, -50%)`,
      },
      { duration: 1200, fill: "forwards" }
    );

    [...track.current.children].map((image) => {
      image.children[0].animate(
        {
          objectPosition: `${100 + nextPercentage}% center`,
        },
        { duration: 1200, fill: "forwards" }
      );
    });
  };

  const clampPercentage = (value) => Math.max(Math.min(value, 0), -100);

  const handleOnDown = (e) => {
    setMouseDownAt(e.clientX);
  };

  const handleOnUp = (e) => {
    setMouseDownAt(0);
  };

  const handleOnMove = (e) => {
    setMouseCurrentX(e.clientX);
  };

  React.useEffect(() => {
    if (mouseDownAt === 0) {
      setPrevPercentage(percentage);
      return;
    }
    const mouseDelta = mouseDownAt - mouseCurrentX;
    const maxDelta = track.current.scrollWidth;
    // const maxDelta = window.innerWidth;

    const tpercentage = (mouseDelta / maxDelta) * -100;
    const nextPercentageUnconstrained = prevPercentage + tpercentage;
    moveTrack(clampPercentage(nextPercentageUnconstrained));
  }, [mouseCurrentX]);

  React.useEffect(() => {
    const element = track.current;
    const carousel = element.closest(".clients-container");
    // Keep horizontal trackpad gestures within the Clients section, including at
    // the carousel endpoints where the translated track can't scroll any further.
    const handleWheel = (e) => {
      const { top, bottom } = carousel.getBoundingClientRect();
      if (e.clientY < top || e.clientY > bottom) return;

      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
          ? e.deltaX
          : e.shiftKey
          ? e.deltaY
          : 0;
      if (!delta) return;

      e.preventDefault();
      const pixelsPerUnit =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerWidth : 1;
      const nextPercentage = clampPercentage(
        percentageRef.current -
          ((delta * pixelsPerUnit) / element.scrollWidth) * 100
      );
      setPrevPercentage(nextPercentage);
      moveTrack(nextPercentage);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  React.useEffect(() => {
    track.current.addEventListener("mousedown", handleOnDown);
    track.current.addEventListener("touchstart", (e) =>
      handleOnDown(e.touches[0])
    );
    track.current.addEventListener("mouseup", handleOnUp);
    track.current.addEventListener("mouseleave", handleOnUp);
    track.current.addEventListener("touchend", (e) => handleOnUp(e.touches[0]));

    track.current.addEventListener("mousemove", handleOnMove);
    track.current.addEventListener("touchmove", (e) =>
      handleOnMove(e.touches[0])
    );

    // Clean up the event listeners when the component unmounts
    return () => {
      if (track.current) {
        track.current.removeEventListener("mousedown", handleOnDown);
        track.current.removeEventListener("touchstart", (e) =>
          handleOnDown(e.touches[0])
        );
        track.current.removeEventListener("mouseup", handleOnUp);
        track.current.removeEventListener("touchend", (e) =>
          handleOnUp(e.touches[0])
        );
        track.current.removeEventListener("mousemove", handleOnMove);
        track.current.removeEventListener("touchmove", (e) =>
          handleOnMove(e.touches[0])
        );
      }
    };
  }, []);

  const pointer = useRef({ x: 0, y: 0 });

  const imageMouseDown = (e) => {
    setIsDragging(true);
    pointer.current = { x: e.clientX, y: e.clientY };
  };
  const imageMouseUp = (e) => {
    const { x, y } = pointer.current;
    if (Math.abs(e.clientX - x) < 10 && Math.abs(e.clientY - y) < 10) {
      setIsDragging(false);
    } else {
      setTimeout(() => {
        setIsDragging(false);
      }, 250);
    }
  };

  return (
    <div
      id="image-track"
      className="w-max flex gap-[4vmin] absolute left-1/2 top-1/2  translate-y-[-50%] select-none cursor-grab active:cursor-grabbing"
      ref={track}
      data-mouse-down-at={mouseDownAt}
      data-prev-percentage={prevPercentage}
      onMouseDown={imageMouseDown}
      onMouseUp={imageMouseUp}
    >
      <a
        href="/clients/collegeboard"
        onClick={(event) => (isDragging ? event.preventDefault() : null)}
        draggable="false"
        className=" select-none cursor-grab active:cursor-grabbing"
      >
        <img
          transition:name="collegeboard-img"
          className="slide-image w-[40vmin] h-[56vmin] object-cover object-right select-none"
          draggable="false"
          src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2622&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        />
      </a>
      <a
        href="/clients/lobby"
        onClick={(event) => (isDragging ? event.preventDefault() : null)}
        draggable="false"
        className=" select-none cursor-grab active:cursor-grabbing"
      >
        <img
          transition:name="lobby-img"
          className="slide-image w-[40vmin] h-[56vmin] object-cover object-right select-none"
          draggable="false"
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
        />
      </a>
      <a
        href="/clients/simplifyy"
        onClick={(event) => (isDragging ? event.preventDefault() : null)}
        draggable="false"
        className=" select-none cursor-grab active:cursor-grabbing"
      >
        <img
          transition:name="simplifyy-img"
          className="slide-image w-[40vmin] h-[56vmin] object-cover object-right select-none"
          draggable="false"
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2273&q=80"
        />
      </a>
      <a
        href="/clients/civicplus"
        onClick={(event) => (isDragging ? event.preventDefault() : null)}
        draggable="false"
        className=" select-none cursor-grab active:cursor-grabbing"
      >
        <img
          transition:name="civic-img"
          className="slide-image w-[40vmin] h-[56vmin] object-cover object-right select-none"
          draggable="false"
          src="https://images.unsplash.com/photo-1548946061-4af3de8b577c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2503&q=80"
        />
      </a>
      <a
        href="/clients/ge"
        onClick={(event) => (isDragging ? event.preventDefault() : null)}
        draggable="false"
        className=" select-none cursor-grab active:cursor-grabbing"
      >
        <img
          transition:name="ge-img"
          className="slide-image w-[40vmin] h-[56vmin] object-cover object-right select-none"
          draggable="false"
          src="https://images.unsplash.com/photo-1503379230423-19c53f7e9a33?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2346&q=80"
        />
      </a>
    </div>
  );
}

export default ImageSlider;
