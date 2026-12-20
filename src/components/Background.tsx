export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none -z-20 overflow-hidden bg-[#f4f4f7]">
      {/* Soft moving liquid gradient circles with GPU hardware acceleration */}
      <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-accent-blue/10 blur-[65px] animate-liquid-1 transform-gpu" />
      <div className="absolute top-[40%] -right-[10%] w-[45vw] h-[45vw] rounded-full bg-accent-pink/5 blur-[65px] animate-liquid-2 transform-gpu" />
      <div className="absolute -bottom-[10%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-accent/8 blur-[65px] animate-liquid-3 transform-gpu" />

      {/* Gentle ambient grid overlay to anchor the workspace design */}
      <div className="absolute inset-0 w-full h-full bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-70" />

      {/* Noise filter grain overlay */}
      <div 
        className="absolute inset-0 w-full h-full opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
};
