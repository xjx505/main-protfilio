
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import { Terminal, Minus, Maximize2, Minimize2, X as CloseIcon, RotateCcw, Power, Coffee } from 'lucide-react';
import FloatingWindow from './FloatingWindow';
import { createPortal } from 'react-dom';
import { useEasterEgg } from '../../contexts/EasterEggContext';
import { useTheme } from '../../contexts/ThemeContext';

// --- Types ---
interface TerminalLine {
  type: 'command' | 'output' | 'system' | 'html' | 'error' | 'success';
  content: React.ReactNode;
  path?: string;
}

interface WindowData {
  id: string;
  title: string;
  content: React.ReactNode;
  initialX: number;
  initialY: number;
  zIndex: number;
}

interface InteractiveTerminalProps {
  onTriggerBlackHole?: () => void;
}

// --- File System Data ---
const FILE_SYSTEM: Record<string, { type: 'file' | 'dir', content?: any }> = {
  'skills.txt': {
    type: 'file',
    content: (
      <div className="font-mono space-y-4">
        <div className="border-b border-gray-700 pb-2 mb-2 text-xs text-gray-500">
          <span className="text-accent">root@abed:~/skills#</span> cat skills.txt
        </div>
        <div>
          <h3 className="text-green-400 font-bold mb-1 text-sm">[SOFTWARE_ENGINEERING]</h3>
          <ul className="list-none pl-4 text-gray-300 border-l-2 border-green-900/50 text-sm">
            <li>├── TypeScript / React / Next.js</li>
            <li>├── Tailwind CSS / Framer Motion</li>
            <li>├── Python (Automation & Scripting)</li>
            <li>└── C++ (Systems & Embedded)</li>
          </ul>
        </div>
        <div>
          <h3 className="text-yellow-400 font-bold mb-1 text-sm">[HARDWARE_&_IOT]</h3>
          <ul className="list-none pl-4 text-gray-300 border-l-2 border-yellow-900/50 text-sm">
            <li>├── Arduino / ESP32 Architecture</li>
            <li>├── Circuit Design & Soldering</li>
            <li>├── Robotics (Servo/Motor Control)</li>
            <li>└── Sensor Integration (LiDAR, Ultrasonic)</li>
          </ul>
        </div>
        <div>
          <h3 className="text-purple-400 font-bold mb-1 text-sm">[CYBER_SECURITY]</h3>
          <ul className="list-none pl-4 text-gray-300 border-l-2 border-purple-900/50 text-sm">
            <li>├── Network Analysis (Wireshark)</li>
            <li>├── Penetration Testing (Kali Linux)</li>
            <li>└── CTF Competitor</li>
          </ul>
        </div>
      </div>
    )
  },
  'projects.json': {
    type: 'file',
    content: (
      <pre className="text-xs sm:text-sm text-blue-300 font-mono overflow-x-auto">
{`[
  {
    "id": "zombie_pc",
    "status": "OPERATIONAL",
    "components": ["Recycled Motherboard", "Scrap Metal Case"],
    "description": "Functional PC built 100% from e-waste."
  },
  {
    "id": "rubber_ducky",
    "type": "HID_INJECTION",
    "platform": "Raspberry Pi Pico",
    "capabilities": ["Keystroke Injection", "Payload Delivery"]
  },
  {
    "id": "autonomous_rover",
    "status": "IN_DEVELOPMENT",
    "stack": ["Jetson Nano", "Python", "OpenCV"],
    "objective": "Lidar-based SLAM mapping."
  }
]`}
      </pre>
    )
  },
  'about.md': {
    type: 'file',
    content: (
      <div className="space-y-4 font-mono">
        <div className="flex items-center gap-3 border-b border-white/10 pb-2">
           <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-2xl">👨‍💻</div>
           <div>
             <h1 className="text-xl font-bold text-white">USER_PROFILE: ABED</h1>
             <p className="text-xs text-accent">ID: 2008-GAZA-DOHA</p>
           </div>
        </div>
        <div className="space-y-2 text-sm text-gray-300">
          <p><span className="text-blue-400 font-bold">BIO:</span> I am a maker who believes that hardware and software are two sides of the same coin.</p>
          <p><span className="text-blue-400 font-bold">PHILOSOPHY:</span> "If you can't open it, you don't own it."</p>
          <p><span className="text-blue-400 font-bold">CURRENT_STATUS:</span> Student at UDST, building the future of autonomous systems.</p>
        </div>
      </div>
    )
  },
  'contact.sh': {
    type: 'file',
    content: (
      <div className="font-mono text-sm">
        <div className="text-gray-500">#!/bin/bash</div>
        <div className="mt-2">
          <span className="text-purple-400">echo</span> <span className="text-green-300">"Initializing Communication Handshake..."</span>
        </div>
        <div className="mt-4 border border-green-500/20 bg-green-900/10 p-4 rounded">
          <div className="grid grid-cols-[80px_1fr] gap-2">
            <span className="text-green-500 font-bold">EMAIL:</span>
            <span className="text-white select-all">60321021@udst.edu.qa</span>
            
            <span className="text-green-500 font-bold">PHONE:</span>
            <span className="text-white select-all">+974 6663 7880</span>
            
            <span className="text-green-500 font-bold">LOC:</span>
            <span className="text-white">Doha, Qatar</span>
          </div>
        </div>
      </div>
    )
  },
  'ghost_in_shell.exe': {
    type: 'file',
    content: (
        <div className="p-4 text-center">
            <p className="text-red-500 animate-pulse font-bold text-xl">I AM WATCHING YOU.</p>
            <p className="text-gray-500 text-xs mt-2">Easter Egg 12/20 Found</p>
        </div>
    )
  }
};

const COMMANDS = ['help', 'ls', 'cat', 'clear', 'echo', 'whoami', 'exit', 'reset', 'date', 'coffee', 'hack', 'sudo', 'matrix', 'blackhole', 'retro', 'party', 'void', 'destroy'];

const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ onTriggerBlackHole }) => {
  // --- State ---
  const [isSessionActive, setIsSessionActive] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isBooting, setIsBooting] = useState(false);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const [isRoot, setIsRoot] = useState(false);
  
  const { setMode, activeMode, triggerGlitch, unlockAchievement } = useEasterEgg();
  const { currentTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [windows, setWindows] = useState<WindowData[]>([]);
  const [windowZIndex, setWindowZIndex] = useState(100);
  
  // Terminal Content State
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      type: 'command',
      path: '~',
      content: './list_skills.sh'
    },
    {
      type: 'html',
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 pl-4">
          {['HTML/CSS/JS', 'Python', 'C++', 'Arduino/ESP32', 'Art', 'Cybersecurity'].map((skill) => (
            <div key={skill} className="flex items-center gap-2">
              <span className="text-green-500 font-bold">[OK]</span> {skill}
            </div>
          ))}
        </div>
      )
    },
    {
      type: 'system',
      content: (
        <div className="space-y-1 text-xs sm:text-sm mt-4 pb-2 border-t border-dashed border-gray-800 pt-2">
          <div>System Status: <span className="text-green-500">Online</span></div>
          <div>Current Objective: <span className="text-accent">Be Better</span></div>
        </div>
      )
    }
  ]);

  // --- Refs ---
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();
  
  // Connection Overlay Refs
  const [anchorPos, setAnchorPos] = useState<{x: number, y: number} | null>(null);
  const [windowPositions, setWindowPositions] = useState<Record<string, DOMRect>>({});
  
  // --- Effects ---
  
  // Auto-scroll terminal - Safely handle scrolling
  useEffect(() => {
    if (scrollRef.current && isSessionActive && !isBooting) {
        // Delay to ensure rendering is done before scrolling
        requestAnimationFrame(() => {
            if (scrollRef.current) {
                scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
            }
        });
    }
  }, [lines, isBooting, isMinimized, input, isSessionActive]);

  // Update Anchor Position
  const updateAnchor = () => {
    if (terminalRef.current) {
      const rect = terminalRef.current.getBoundingClientRect();
      setAnchorPos({ x: rect.right, y: rect.top + (rect.height / 2) });
    }
  };

  useEffect(() => {
    updateAnchor();
    window.addEventListener('resize', updateAnchor);
    window.addEventListener('scroll', updateAnchor);
    return () => {
      window.removeEventListener('resize', updateAnchor);
      window.removeEventListener('scroll', updateAnchor);
    };
  }, [isSessionActive, isMinimized, isFullscreen, isBooting]);

  // Boot Sequence
  const startBootSequence = () => {
    setIsBooting(true);
    setBootLogs([]);
    const logs = [
      "INITIALIZING KERNEL...",
      "LOADING MODULES...",
      "MOUNTING VIRTUAL FILESYSTEM...",
      "STARTING SHELL...",
      "ACCESS GRANTED."
    ];
    
    logs.forEach((log, index) => {
      setTimeout(() => {
        setBootLogs(prev => [...prev, log]);
      }, index * 200);
    });

    setTimeout(() => {
      setIsBooting(false);
    }, 1200);
  };

  const handleReconnect = () => {
    setIsSessionActive(true);
    startBootSequence();
  };

  // --- Command Logic ---
  const executeCommand = async (cmdString: string) => {
    const args = cmdString.trim().split(/\s+/);
    const cmd = args[0].toLowerCase();
    const arg1 = args[1];

    setHistory(prev => [cmdString, ...prev]);
    setHistoryIndex(-1);

    const pathSymbol = currentTheme.id === 'windows-os' ? '' : (isRoot ? '#' : '~');
    setLines(prev => [...prev, { type: 'command', path: pathSymbol, content: cmdString }]);

    switch (cmd) {
      case 'help':
        setLines(prev => [...prev, { 
          type: 'output', 
          content: (
            <div className="text-gray-400">
              <div className="mb-2">Available commands:</div>
              <div className="grid grid-cols-3 gap-2 text-xs md:text-sm">
                 {COMMANDS.map(c => <span key={c} className="text-accent hover:text-white cursor-pointer" onClick={() => setInput(c)}>{c}</span>)}
              </div>
              <div className="mt-2 text-xs">Try <span className="text-white">cat &lt;filename&gt;</span> to open files.</div>
            </div>
          ) 
        }]);
        break;
      case 'clear':
        setLines([]);
        break;
      case 'ls':
        const showHidden = arg1 === '-a';
        if (showHidden) unlockAchievement('Ghost Hunter');
        setLines(prev => [...prev, { 
          type: 'output', 
          content: (
            <div className="flex gap-4 text-blue-400 font-bold flex-wrap">
              {Object.keys(FILE_SYSTEM).map(f => (
                <span key={f} className="hover:underline cursor-pointer hover:text-blue-300 transition-colors" onClick={() => setInput(`cat ${f}`)}>{f}</span>
              ))}
              {showHidden && <span className="text-gray-600 cursor-pointer" onClick={() => setInput('cat ghost_in_shell.exe')}>ghost_in_shell.exe</span>}
            </div>
          ) 
        }]);
        break;
      case 'cat':
        if (!arg1) {
          setLines(prev => [...prev, { type: 'error', content: 'Usage: cat <filename>' }]);
        } else if (arg1 === 'ghost_in_shell.exe') {
             openFloatingWindow('GHOST', FILE_SYSTEM['ghost_in_shell.exe'].content);
             setLines(prev => [...prev, { type: 'system', content: 'EXECUTING SHADOW PROTOCOL...' }]);
        } else if (FILE_SYSTEM[arg1]) {
          openFloatingWindow(arg1, FILE_SYSTEM[arg1].content);
          setLines(prev => [...prev, { type: 'output', content: `Opening ${arg1}...` }]);
        } else {
          setLines(prev => [...prev, { type: 'error', content: `cat: ${arg1}: No such file or directory` }]);
        }
        break;
      case 'exit':
        setLines(prev => [...prev, { type: 'system', content: 'Terminating session...' }]);
        setTimeout(() => setIsSessionActive(false), 800);
        break;
      case 'blackhole':
        if (onTriggerBlackHole) {
            setLines(prev => [...prev, { type: 'system', content: 'WARNING: INITIATING GRAVITATIONAL SINGULARITY...' }]);
            setTimeout(onTriggerBlackHole, 1000);
        } else {
            setLines(prev => [...prev, { type: 'error', content: 'Blackhole mechanism unavailable.' }]);
        }
        break;
      
      // --- EASTER EGG COMMANDS ---
      case 'sudo':
        setIsRoot(true);
        unlockAchievement('Hacker');
        setLines(prev => [...prev, { type: 'success', content: 'Root access granted. Be careful.' }]);
        break;
      case 'retro':
        setMode(activeMode === 'retro' ? 'default' : 'retro');
        setLines(prev => [...prev, { type: 'system', content: 'Toggling CRT Display Module...' }]);
        break;
      case 'party':
        setMode(activeMode === 'party' ? 'default' : 'party');
        setLines(prev => [...prev, { type: 'system', content: 'RGB GAMER MODE: ENGAGED' }]);
        break;
      case 'void':
        setMode(activeMode === 'void' ? 'default' : 'void');
        setLines(prev => [...prev, { type: 'system', content: 'ENTERING THE VOID. Type "void" again to return.' }]);
        break;
      case 'matrix':
        setMode(activeMode === 'matrix' ? 'default' : 'matrix');
        setLines(prev => [...prev, { type: 'system', content: 'Wake up, Neo...' }]);
        break;
      case 'coffee':
        setLines(prev => [...prev, { type: 'output', content: <div className="text-yellow-500 flex items-center gap-2"><Coffee size={16} /> Brewing virtual java... Done.</div> }]);
        break;
      case 'destroy':
        triggerGlitch();
        setLines(prev => [...prev, { type: 'error', content: 'SYSTEM CRITICAL ERROR. MEMORY DUMPING...' }]);
        setTimeout(() => setLines([]), 2000);
        break;
      
      default:
        setLines(prev => [...prev, { type: 'error', content: `Command not found: ${cmd}` }]);
    }
  };

  const openFloatingWindow = (title: string, content: React.ReactNode) => {
    const id = `win-${Date.now()}`;
    const startX = window.innerWidth / 2 - 200 + (Math.random() * 50);
    const startY = window.innerHeight / 2 - 150 + (Math.random() * 50);
    setWindowZIndex(prev => prev + 1);
    setWindows(prev => [...prev, { id, title, content, initialX: startX, initialY: startY, zIndex: windowZIndex + 1 }]);
  };

  const closeWindow = (id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    setWindowPositions(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const focusWindow = (id: string) => {
    setWindowZIndex(prev => prev + 1);
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: windowZIndex + 1 } : w));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex < history.length - 1) {
            const newIndex = historyIndex + 1;
            setHistoryIndex(newIndex);
            setInput(history[newIndex]);
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            setHistoryIndex(newIndex);
            setInput(history[newIndex]);
        } else if (historyIndex === 0) {
            setHistoryIndex(-1);
            setInput('');
        }
    }
  };

  const handleTerminalClick = (e: React.MouseEvent) => {
     if ((e.target as HTMLElement).closest('button')) return;
     if (!isBooting && isSessionActive) inputRef.current?.focus();
  };

  return (
    <>
      <motion.div
        ref={terminalRef}
        drag={!isFullscreen} 
        dragListener={!isFullscreen}
        dragControls={dragControls}
        dragMomentum={false}
        onDrag={updateAnchor}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        animate={{ 
          height: isMinimized ? '40px' : isFullscreen ? '90vh' : '450px',
          width: isFullscreen ? '90vw' : '100%',
          position: isFullscreen ? 'fixed' : 'relative',
          top: isFullscreen ? '5vh' : 'auto',
          left: isFullscreen ? '5vw' : 'auto',
          zIndex: 40 
        }}
        transition={{ duration: 0.3 }}
        className={`w-full bg-[#0a0a0a] rounded-lg border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] font-mono text-sm overflow-hidden relative ${isFullscreen ? 'z-50' : ''}`}
        onClick={handleTerminalClick}
      >
        {/* Header Bar */}
        <div 
            className="bg-[#1a1a1a] px-4 py-2 flex items-center justify-between border-b border-white/5 select-none relative z-10 cursor-grab active:cursor-grabbing min-h-[40px]"
            onPointerDown={(e) => !isFullscreen && dragControls.start(e)}
        >
          <div className="flex gap-2 group relative z-10">
            <button 
                type="button" 
                onClick={(e) => { 
                    e.stopPropagation(); 
                    setIsSessionActive(false); 
                }} 
                className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center text-black/50 transition-colors"
                aria-label="Close Terminal Session"
            >
                <CloseIcon size={8} className="opacity-0 group-hover:opacity-100" />
            </button>
            <button 
                type="button" 
                onClick={(e) => { 
                    e.stopPropagation(); 
                    setIsMinimized(!isMinimized); 
                }} 
                className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 flex items-center justify-center text-black/50 transition-colors"
                aria-label="Minimize Terminal"
            >
                <Minus size={8} className="opacity-0 group-hover:opacity-100" />
            </button>
            <button 
                type="button" 
                onClick={(e) => { 
                    e.stopPropagation(); 
                    setIsFullscreen(!isFullscreen); 
                    setIsMinimized(false); 
                }} 
                className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 flex items-center justify-center text-black/50 transition-colors"
                aria-label="Maximize Terminal"
            >
                {isFullscreen ? <Minimize2 size={6} className="opacity-0 group-hover:opacity-100" /> : <Maximize2 size={6} className="opacity-0 group-hover:opacity-100" />}
            </button>
          </div>
          <div className="text-gray-500 text-xs flex items-center gap-2 relative z-0 pointer-events-none font-bold tracking-widest">
              <span>{currentTheme.id === 'windows-os' ? 'C:\\Users\\Abed>' : (isRoot ? 'root@arsenal:~' : 'abed@arsenal:~')}</span>
              {!isSessionActive && <span className="text-red-500">[OFFLINE]</span>}
          </div>
          <div className="w-10"></div> 
        </div>

        {/* Terminal Body */}
        <div ref={scrollRef} className={`relative z-10 bg-black/90 h-full overflow-hidden ${isMinimized ? 'hidden' : 'block'}`}>
            <AnimatePresence mode="wait">
                {isSessionActive ? (
                    <motion.div 
                        key="session"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`p-6 text-gray-300 space-y-3 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-800 h-full pb-10`}
                    >
                        {isBooting ? (
                        <div className="space-y-1 font-mono text-xs md:text-sm text-gray-500">
                            {bootLogs.map((log, i) => (<div key={i} className="flex gap-2"><span className="text-accent">[{new Date().toLocaleTimeString()}]</span><span>{log}</span></div>))}
                            <div className="animate-pulse text-accent">_</div>
                        </div>
                        ) : (
                        <>
                            {lines.map((line, idx) => (
                                <div key={idx} className="break-words">
                                    {line.type === 'command' && (<div className="flex gap-2 items-center text-white mb-1"><span className="text-accent">{currentTheme.id === 'windows-os' ? 'C:\\>' : '➜'}</span><span className="text-blue-400">{line.path}</span><span className="text-white">{line.content}</span></div>)}
                                    {line.type === 'error' && (<div className="pl-4 text-red-400">{line.content}</div>)}
                                    {line.type === 'success' && (<div className="pl-4 text-green-400">{line.content}</div>)}
                                    {line.type !== 'command' && line.type !== 'error' && line.type !== 'success' && (<div className="pl-4">{line.content}</div>)}
                                </div>
                            ))}
                            <div className="flex gap-2 items-center text-white relative min-h-[24px]">
                            <span className="text-accent">{currentTheme.id === 'windows-os' ? 'C:\\>' : '➜'}</span><span className="text-blue-400">{currentTheme.id === 'windows-os' ? '' : (isRoot ? '#' : '~')}</span>
                            <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} placeholder="try typing help..." className="w-full bg-transparent border-none outline-none text-white font-mono p-0 m-0 z-10 relative" autoComplete="off" spellCheck="false" />
                            </div>
                        </>
                        )}
                    </motion.div>
                ) : (
                    <motion.div 
                        key="disconnected"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center h-full gap-4 p-4 text-center"
                    >
                        <div className="w-16 h-16 rounded-full bg-red-900/20 flex items-center justify-center border border-red-500/30">
                            <Power size={32} className="text-red-500" />
                        </div>
                        <div>
                            <h3 className="text-red-500 font-bold text-xl tracking-widest">SESSION TERMINATED</h3>
                            <p className="text-gray-500 text-xs font-mono mt-1">Connection to remote host lost.</p>
                        </div>
                        <button 
                            onClick={handleReconnect}
                            className="mt-4 px-6 py-2 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-accent text-white font-mono text-xs uppercase tracking-widest rounded transition-all flex items-center gap-2 group"
                        >
                            <RotateCcw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
                            Reconnect
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      </motion.div>

      {/* Floating Windows Portal */}
      {mounted && typeof document !== 'undefined' && isSessionActive && createPortal(
        <div className="fixed inset-0 pointer-events-none z-[100]">
           {/* Visual connection lines */}
           <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
             {!isMinimized && !isBooting && windows.map(win => {
                if (!anchorPos || !windowPositions[win.id]) return null;
                const winRect = windowPositions[win.id];
                const start = anchorPos;
                const end = { x: winRect.left, y: winRect.top + 20 };
                const pathData = `M ${start.x} ${start.y} C ${start.x + 100} ${start.y}, ${end.x - 50} ${end.y}, ${end.x} ${end.y}`;
                return (<path key={win.id} d={pathData} fill="none" stroke="#C59401" strokeWidth="1.5" opacity="0.4" />);
             })}
           </svg>
           <div className="absolute inset-0 pointer-events-none">
             <AnimatePresence>
               {windows.map(win => (
                 <FloatingWindow key={win.id} {...win} onClose={closeWindow} onFocus={focusWindow} onPositionChange={(id, rect) => setWindowPositions(prev => ({ ...prev, [id]: rect }))} />
               ))}
             </AnimatePresence>
           </div>
        </div>, document.body
      )}
    </>
  );
};

export default InteractiveTerminal;
