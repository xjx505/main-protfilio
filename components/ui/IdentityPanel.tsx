
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Battery, Zap, Shield, MapPin, Monitor, Cpu, AlertTriangle, Target } from 'lucide-react';

const IdentityPanel: React.FC = () => {
  // Visitor IP State
  const [clientIP, setClientIP] = useState("LOADING...");
  // Uptime State
  const [uptime, setUptime] = useState("CALCULATING...");
  
  // Generate random IP on mount
  useEffect(() => {
    const r = () => Math.floor(Math.random() * 255);
    setClientIP(`10.${r()}.${r()}.${r()}`);
  }, []);

  // Live Uptime Calculation
  useEffect(() => {
    // Birth: July 18, 2008, 4:00 AM
    const birthDate = new Date('2008-07-18T04:00:00');
    
    const updateUptime = () => {
        const now = new Date();
        const diff = now.getTime() - birthDate.getTime();
        
        const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
        const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        setUptime(`${years}Y ${days}D ${hours}H ${minutes}M ${seconds}S`);
    };

    const interval = setInterval(updateUptime, 1000);
    updateUptime();
    return () => clearInterval(interval);
  }, []);

  // Waveform Interactive State
  const [hoverX, setHoverX] = useState<number | null>(null);

  const handleWaveformMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverX(e.clientX - rect.left);
  };

  return (
    <div className="w-full bg-card border border-white/10 rounded-b-xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden flex flex-col font-mono">
      
      {/* --- HEADER STRIP --- */}
      <div className="flex justify-between items-center bg-white/5 px-6 py-2 border-b border-white/5 text-[9px] tracking-widest text-gray-500">
         <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 text-main">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                SYSTEM_ACTIVE
            </span>
            <span className="hidden sm:inline opacity-50"> // </span>
            <span className="flex items-center gap-1 text-red-500 animate-pulse">
                <AlertTriangle size={9} /> FIREWALL: WARNING
            </span>
         </div>
         <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-yellow-500">
                <Wifi size={9} /> LINK_STABLE
            </span>
            <span className="flex items-center gap-1 text-main">
                <Battery size={9} /> 69%
            </span>
         </div>
      </div>

      {/* --- MAIN BODY (Sleeker Height: p-6) --- */}
      <div className="p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.9fr_1.1fr_0.9fr_1.3fr] gap-6 items-center relative z-10 w-full">
          
          {/* COL 1: IDENTITY */}
          <div 
            className="flex items-center gap-4" 
            data-guidance-target="sys-identity"
          >
              <div className="w-14 h-14 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center relative overflow-hidden group shrink-0">
                  <div className="absolute inset-0 bg-accent/10 animate-pulse"></div>
                  <Cpu size={28} className="text-accent relative z-10" />
              </div>
              <div className="min-w-0">
                  <h2 className="text-3xl font-display font-bold text-main leading-none tracking-tight">MAKER</h2>
                  <div className="flex flex-col mt-1.5 gap-1">
                      <span className="text-[10px] text-gray-400 flex items-center gap-1 truncate">
                          <Target size={10} /> GOAL: BUILD / LEARN
                      </span>
                      <span className="text-[10px] text-gray-500 flex items-center gap-1 truncate">
                          <Monitor size={10} /> IP: <span className="text-main">{clientIP}</span>
                      </span>
                  </div>
              </div>
          </div>

          {/* COL 2: SPECS */}
          <div 
            className="md:border-l border-white/5 md:pl-6 flex flex-col justify-center gap-1.5 h-full opacity-80 pt-4 md:pt-0 border-t md:border-t-0"
            data-guidance-target="sys-uptime"
          >
              <div className="flex justify-between text-[10px] text-gray-400">
                  <span>UPTIME:</span>
                  <span className="text-main font-bold text-[9px]">{uptime}</span>
              </div>
              <div className="flex justify-between text-[10px] text-gray-400">
                  <span>VERSION:</span>
                  <span className="text-accent font-bold">5.0.5</span>
              </div>
              <div className="flex justify-between text-[10px] text-gray-400">
                  <span>SECURITY:</span>
                  <span className="text-red-500 font-bold">LOW</span>
              </div>
          </div>
          
          {/* COL 3: COORDINATES */}
          <div 
            className="md:border-l border-white/5 md:pl-6 flex flex-col justify-center gap-1.5 h-full opacity-70 pt-4 md:pt-0 border-t md:border-t-0"
            data-guidance-target="geo-coords"
          >
              <div className="text-[9px] uppercase text-gray-600 mb-0.5">Geo-Coordinates</div>
              <div className="font-mono text-[10px] text-accent/80 tracking-tighter leading-tight">
                  <div>ORIGIN: 31.34° N, 34.30° E</div>
                  <div>CURRENT: 25.35° N, 51.49° E</div>
              </div>
          </div>

          {/* COL 4: SYSTEM LOAD */}
          <div 
            className="md:border-l border-white/5 md:pl-6 flex flex-col justify-center gap-1.5 h-full pt-4 md:pt-0 border-t md:border-t-0"
            data-guidance-target="sys-cpu"
          >
              <div className="w-full">
                  <div className="flex justify-between text-[9px] text-gray-400 mb-1">
                      <span>CPU</span>
                      <span>37%</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
                      <div className="h-full bg-accent w-[37%]"></div>
                  </div>
              </div>
              <div className="w-full">
                  <div className="flex justify-between text-[9px] text-gray-400 mb-1">
                      <span>RAM</span>
                      <span>32GB</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded overflow-hidden">
                      <div className="h-full bg-white/40 w-[50%]"></div>
                  </div>
              </div>
          </div>

          {/* COL 5: REACTIVE CORE */}
          <div 
            className="md:border-l border-white/5 md:pl-6 flex flex-col justify-center gap-1.5 pt-4 md:pt-0 border-t md:border-t-0"
            data-guidance-target="sys-energy"
          >
              <div className="flex justify-between items-end mb-1">
                  <span className="text-[9px] uppercase text-gray-600 flex items-center gap-1">
                      <Zap size={10} /> ENERGY
                  </span>
                  <span className="text-[9px] text-red-500 font-bold animate-pulse">
                      DRAINING
                  </span>
              </div>
              
              <div 
                  onMouseMove={handleWaveformMouseMove}
                  onMouseLeave={() => setHoverX(null)}
                  className="h-10 bg-black/40 rounded border border-white/10 flex items-center justify-center gap-[4px] px-3 cursor-crosshair relative overflow-hidden group"
              >
                  <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  {[...Array(18)].map((_, i) => (
                      <SmartBar key={i} index={i} hoverX={hoverX} />
                  ))}
              </div>
          </div>

        </div>
      </div>

      {/* --- ACTIVE PROTOCOLS --- */}
      <div className="px-6 pb-4 flex flex-wrap gap-4 md:gap-6 relative z-10 opacity-70">
          <ProtocolBadge label="PY_CORE" active />
          <ProtocolBadge label="JS_RUNTIME" active />
          <ProtocolBadge label="C++_ENGINE" active />
          <ProtocolBadge label="IOT_LINK" active />
          <ProtocolBadge label="AI_MODEL" active />
      </div>

      {/* --- FOOTER MARQUEE --- */}
      <div className="bg-card border-t border-white/5 py-1.5">
          <div className="w-full overflow-hidden whitespace-nowrap opacity-40 text-[9px] font-mono text-gray-400 select-none">
            <div 
                className="animate-marquee inline-block" 
                style={{ animationDirection: 'alternate', animationDuration: '45s' }}
            >
                SYS_CHECK: OK // LATENCY: 24ms // PROXY: ENABLED // ENCRYPTION: SHA-512 // CONNECTION: SECURE // PACKET_LOSS: 0.001% // MEMORY: OPTIMIZED // UPLINK: STABLE // KERNEL: PANIC_AVERTED // DAEMON: SLEEPING // ROOT: ACCESS_GRANTED // PING: 12ms // PORT_22: OPEN // PORT_80: LISTEN // TEMP: 45C // FAN: 1200RPM // VOLTAGE: 1.2V // PROCESSES: 245 // THREADS: 1024 // LOAD: 0.45 // 
            </div>
         </div>
      </div>
      
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:15px_15px]"></div>
    </div>
  );
};

const ProtocolBadge: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
    <div className={`flex items-center gap-2 text-[10px] font-bold tracking-widest ${active ? 'text-gray-400' : 'text-gray-700'}`}>
        <div className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-accent shadow-[0_0_5px_currentColor]' : 'bg-gray-800'}`}></div>
        {label}
    </div>
);

const SmartBar: React.FC<{ index: number; hoverX: number | null }> = ({ index, hoverX }) => {
    const [height, setHeight] = useState(20);
    
    useEffect(() => {
        let animationFrameId: number;
        
        const animate = () => {
            const time = Date.now() / 1000;
            // Base idle noise
            let baseHeight = 20 + Math.sin(time * 5 + index) * 10 + Math.random() * 10;
            
            if (hoverX !== null) {
                // Approximate bar position (index * 8px spacing + 4px offset for wider bars)
                const barCenter = index * 8 + 4;
                const dist = Math.abs(hoverX - barCenter);
                const maxDist = 50; // Interaction radius
                
                if (dist < maxDist) {
                    const boost = (1 - dist / maxDist) * 70; // Add up to 70% height
                    baseHeight += boost;
                }
            }
            
            setHeight(Math.min(100, Math.max(10, baseHeight)));
            animationFrameId = requestAnimationFrame(animate);
        };
        
        animate();
        return () => cancelAnimationFrame(animationFrameId);
    }, [index, hoverX]);

    return (
        <div
            className="w-1.5 rounded-full bg-accent transition-all duration-75 ease-out"
            style={{ height: `${height}%` }}
        />
    );
};

export default IdentityPanel;
