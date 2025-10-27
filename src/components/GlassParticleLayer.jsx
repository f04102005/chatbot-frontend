import React, { useEffect, useRef } from 'react';

const GlassParticleLayer = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 40;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    
    const mouse = { x: width / 2, y: height / 2 };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = 20 + Math.random() * 80;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.speedY = (Math.random() - 0.5) * 0.2;
      }

      draw() {
        const grad = ctx.createLinearGradient(this.x, this.y, this.x + this.size, this.y + this.size);
        grad.addColorStop(0, "rgba(52, 211, 153, 0.15)"); // Green tint
        grad.addColorStop(1, "rgba(52, 211, 153, 0.05)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(this.x, this.y, this.size * 1.5, this.size, [20]);
        } else {
            ctx.arc(this.x, this.y, this.size / 2, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // --- RESTORED: Subtle parallax mouse effect ---
        if (mouse.x != null && mouse.y != null) {
          const dx = (mouse.x - width / 2) * 0.00005;
          const dy = (mouse.y - height / 2) * 0.00005;
          this.x += dx * this.size;
          this.y += dy * this.size;
        }
        
        // Wrap-around edges
        if (this.x > width + this.size) this.x = -this.size;
        if (this.x < -this.size) this.x = width + this.size;
        if (this.y > height + this.size) this.y = -this.size;
        if (this.y < -this.size) this.y = height + this.size;
      }
    }

    const init = () => {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    };
    init();

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animate);
    };
    animate();

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    // This div is now the dedicated background layer
    <div className="fixed top-0 left-0 w-full h-full -z-10 bg-gradient-to-b from-[#001a00] via-[#003300] to-[#000000]">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
        />
    </div>
  );
};

export default GlassParticleLayer;

