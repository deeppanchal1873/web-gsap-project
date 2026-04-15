"use client";
import React, { useEffect, useRef } from "react";
import Matter from "matter-js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300",
    w: 120,
    h: 160,
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1635405074683-96d6921a2a2c?w=300",
    w: 110,
    h: 150,
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=300",
    w: 160,
    h: 110,
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=300",
    w: 140,
    h: 100,
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=300",
    w: 100,
    h: 140,
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=300",
    w: 150,
    h: 110,
  },
  {
    id: 7,
    img: "https://images.unsplash.com/photo-1618556450991-2f1af64e8191?w=300",
    w: 130,
    h: 170,
  },
  {
    id: 8,
    img: "https://images.unsplash.com/photo-1550684847-75bdda21cc95?w=300",
    w: 140,
    h: 110,
  },
];

export default function CreativeLabSection() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef(Matter.Engine.create());
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const engine = engineRef.current;
    const container = sceneRef.current;
    if (!container) return;

    engine.gravity.y = 0;

    const render = Matter.Render.create({
      element: container,
      engine: engine,
      options: {
        width: container.clientWidth,
        height: container.clientHeight,
        wireframes: false,
        background: "transparent",
      },
    });

    if (render.canvas) render.canvas.style.display = "none";

    const floor = Matter.Bodies.rectangle(
      container.clientWidth / 2,
      container.clientHeight + 50,
      container.clientWidth,
      100,
      { isStatic: true },
    );
    const leftWall = Matter.Bodies.rectangle(
      -50,
      container.clientHeight / 2,
      100,
      container.clientHeight,
      { isStatic: true },
    );
    const rightWall = Matter.Bodies.rectangle(
      container.clientWidth + 50,
      container.clientHeight / 2,
      100,
      container.clientHeight,
      { isStatic: true },
    );

    // 2. Physics Bodies (Smaller chamfer for smaller cards)
    const cardBodies = CARDS.map((card) => {
      const x = Math.random() * (container.clientWidth - 200) + 100;
      const y = Math.random() * (container.clientHeight / 4);
      return Matter.Bodies.rectangle(x, y, card.w, card.h, {
        restitution: 0.5,
        friction: 0.1,
        frictionAir: 0.05, // Smooths movement
        density: 0.002, // Gives a premium weight feel
        chamfer: { radius: 12 },
      });
    });

    Matter.World.add(engine.world, [floor, leftWall, rightWall, ...cardBodies]);

    // 3. Smart Mouse (Smooth Drag & Unblocked Scroll)
    const mouse = Matter.Mouse.create(container);
    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.08, // Soft elastic feel for smoother drag
        damping: 0.1, // Prevents oscillation
        render: { visible: false },
      },
    });

    // Unblock the browser scroll wheel
    mouseConstraint.mouse.element.removeEventListener(
      "mousewheel",
      (mouse as any).mousewheel,
    );
    mouseConstraint.mouse.element.removeEventListener(
      "DOMMouseScroll",
      (mouse as any).mousewheel,
    );

    Matter.World.add(engine.world, mouseConstraint);

    // 4. GSAP Drop
    ScrollTrigger.create({
      trigger: container,
      start: "top center",
      onEnter: () => {
        engine.gravity.y = 1.0;
        cardBodies.forEach((body) => Matter.Body.setStatic(body, false));
      },
    });

    // 5. Sync Loop
    let requestID: number;
    const sync = () => {
      cardBodies.forEach((body, i) => {
        const element = cardsRef.current[i];
        if (element) {
          element.style.transform = `translate(${body.position.x - CARDS[i].w / 2}px, ${body.position.y - CARDS[i].h / 2}px) rotate(${body.angle}rad)`;
        }
      });
      Matter.Engine.update(engine);
      requestID = requestAnimationFrame(sync);
    };
    sync();

    Matter.Render.run(render);
    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    return () => {
      cancelAnimationFrame(requestID);
      Matter.Render.stop(render);
      Matter.Runner.stop(runner);
      render.canvas.remove();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className="relative w-full h-screen bg-[#e8ebeb] flex flex-col items-center justify-center font-sans overflow-hidden">
      {/* Header Content */}
      <div className="z-20 text-center pointer-events-none -mt-40">
        <h2 className="text-6xl font-bold text-[#111] mb-5 tracking-tight">
          Our Creative Lab
        </h2>
        <p className="text-gray-400 text-base max-w-sm mx-auto">
          Where breakthroughs begin, and ideas take shape.
        </p>
        <button className="mt-8 px-7 py-3 mx-auto bg-black text-white rounded-full flex items-center gap-2 pointer-events-auto hover:scale-105 transition-all text-xs font-semibold shadow-xl">
          Explore now <span className="opacity-60 text-[10px]">✦</span>
        </button>
      </div>

      {/* Physics Container */}
      <div
        ref={sceneRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        {CARDS.map((card, i) => (
          <div
            key={card.id}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
            className="absolute top-0 left-0 bg-white rounded-[16px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] border-[5px] border-white overflow-hidden pointer-events-auto cursor-grab active:cursor-grabbing"
            style={{
              width: card.w,
              height: card.h,
              willChange: "transform",
            }}
          >
            <img
              src={card.img}
              alt="Project"
              className="w-full h-full object-cover rounded-[10px] pointer-events-none"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
