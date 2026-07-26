const COUNT = 35

const drops = Array.from({ length: COUNT }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  height: 40 + Math.random() * 40,
  opacity: 0.3 + Math.random() * 0.5,
  duration: 1.2 + Math.random() * 1.5,
  delay: Math.random() * 3,
}))

export default function RainBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <style>{`
        @keyframes rainDrop {
          0% { transform: translateY(-10vh); opacity: 0; }
          8% { opacity: 1; }
          92% { opacity: 1; }
          100% { transform: translateY(calc(100vh + 80px)); opacity: 0; }
        }
      `}</style>
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="absolute rounded-[1px]"
          style={{
            left: `${drop.left}%`,
            top: '-10%',
            width: '1.5px',
            height: `${drop.height}px`,
            opacity: drop.opacity,
            background: 'linear-gradient(to bottom, transparent, rgba(100,180,255,0.18))',
            animation: `rainDrop ${drop.duration}s linear infinite`,
            animationDelay: `${drop.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
