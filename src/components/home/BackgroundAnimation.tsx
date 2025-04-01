
import { useEffect, useRef } from 'react';

const BackgroundAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const particleCount = 30;
    
    // Limpa partículas existentes antes de adicionar novas
    container.innerHTML = '';
    
    for (let i = 0; i < particleCount; i++) {
      const size = Math.random() * 30 + 10; // 10px a 40px
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // Posição aleatória
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      
      // Opacidade aleatória
      particle.style.opacity = `${Math.random() * 0.2 + 0.1}`;
      
      // Duração da animação aleatória
      const duration = Math.random() * 15 + 10; // 10s a 25s
      particle.style.animationDuration = `${duration}s`;
      
      // Delay da animação aleatório
      const delay = Math.random() * 10;
      particle.style.animationDelay = `${delay}s`;
      
      container.appendChild(particle);
    }
  }, []);
  
  return (
    <div ref={containerRef} className="floating-particles" aria-hidden="true"></div>
  );
};

export default BackgroundAnimation;
