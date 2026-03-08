
import React from 'react';

const ArduinoBoard: React.FC = () => {
  return (
    <svg
      id="arduino-svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 285.2 209"
      className="w-full h-full object-contain transition-all duration-500"
      aria-label="Arduino Board Illustration"
    >
      <defs>
        <style>{`
          /* --- DYNAMIC THEME MAPPING --- */
          
          /* Font Styles */
          .st0, .st1, .st5, .st6, .st7, .st9, .st12 {
            font-family: 'Space Grotesk', Arial, sans-serif;
            fill: #ffffff; 
            font-weight: bold;
          }
          .st0 { font-size: 2.8px; }
          .st1 { font-size: 4.7px; }
          .st5 { font-size: 5.8px; }
          .st6 { font-size: 7.7px; }
          .st7 { font-size: 5.2px; }
          .st9 { font-size: 4.2px; }
          .st12 { font-size: 4.6px; }

          /* PCB Board Body (The Teal part in original, now dark grey/theme bg) */
          /* Original .st38 was #0f7391 */
          .st38 {
            fill: #1a1a1a;
            stroke: #333;
            stroke-width: 1px;
          }

          /* --- THE GOLD/COPPER TRACES --- */
          /* These classes correspond to the gold/copper elements in the original SVG */
          /* We map them to the theme accent color */
          .st22, .st23, .st24, .st36, .st43, .st47, .st50, .st60 {
            fill: var(--color-accent);
          }
          
          /* Stroke Colors for Gold Elements */
          .st27, .st29 {
            stroke: var(--color-accent);
            fill: none;
          }
          .st29 { stroke-width: 1.1px; }
          .st27 { stroke-width: 1px; }

          /* LEDs (Green in original, now dynamic) */
          .st33, .st34, .st35 {
            fill: var(--color-accent);
            fill-opacity: 0.8;
            filter: drop-shadow(0 0 2px var(--color-accent));
          }

          /* --- SILVER / METAL COMPONENTS --- */
          /* USB Port, Crystal, Headers - mapped to greys */
          .st51, .st55, .st56, .st62 {
            fill: #d1d5db; /* Light Grey */
          }
          .st19, .st18, .st10 {
            fill: #9ca3af; /* Medium Grey */
            opacity: 0.5;
          }
          .st39 {
             fill: #e5e7eb;
          }

          /* --- BLACK CHIPS & COMPONENTS --- */
          .st30, .st31, .st32, .st37, .st40, .st41, .st42, .st44, .st45, .st46, .st48, .st49, .st52, .st53, .st54, .st57, .st61 {
            fill: #111111;
            stroke: #222;
            stroke-width: 0.2px;
          }

          /* Outline / Stroke Helpers */
          .st25, .st26, .st28 {
            stroke: #666;
            fill: none;
          }
          .st25 { stroke-width: 0.9px; }
          .st28 { stroke-linecap: round; stroke-width: 1.1px; }

          /* White Silk Screen Markings */
          .st3 {
            fill: #ffffff;
            opacity: 0.8;
          }

          /* Misc Opacities from original */
          .st2 { opacity: 0.6; }
          .st4 { opacity: 0.3; }
          .st13, .st14 { opacity: 0.2; }
          .st16, .st11 { opacity: 0.1; }
          .st17 { opacity: 0; }
          .st8 { opacity: 0.5; }

        `}</style>
      </defs>
      
      {/* PASTE OF ORIGINAL SVG GEOMETRY (Preserving "Stuff") */}
      <g id="breadboardbreadboard">
        <g id="icon">
          <path id="_x30_.1.0.0" className="st38" d="M260.8,10l5.4,5.4v40.5l9,9v116.1l-9,9v5.4c0,2-1.6,3.5-3.5,3.5H35.8c-2,0-3.5-1.6-3.5-3.5h0V13.5c0-2,1.6-3.5,3.5-3.5h225.1M260.5,73c0,3.1,2.5,5.7,5.7,5.7,3.1,0,5.7-2.5,5.7-5.7h0c0-3.2-2.5-5.7-5.7-5.7-3.1,0-5.7,2.5-5.7,5.7h0s0,0,0,0ZM260.5,172c0,3.1,2.5,5.7,5.7,5.7,3.1,0,5.7-2.5,5.7-5.7h0c0-3.2-2.5-5.7-5.7-5.7-3.1,0-5.7,2.5-5.7,5.7h0s0,0,0,0ZM80.5,19c0,3.1,2.5,5.7,5.7,5.7,3.1,0,5.7-2.5,5.7-5.7h0c0-3.2-2.5-5.7-5.7-5.7-3.1,0-5.7,2.5-5.7,5.7h0ZM76,190c0,3.1,2.5,5.7,5.7,5.7s5.7-2.5,5.7-5.7h0c0-3.1-2.5-5.7-5.7-5.7s-5.7,2.5-5.7,5.7h0ZM210.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM219.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM228.7,190c0,.8.7,1.5,1.5,1.5s1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM237.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM246.7,190c0,.8.7,1.5,1.5,1.5s1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0s0,0,0,0ZM255.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM256,91c0,.9.8,1.7,1.7,1.7s1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7s-1.7.8-1.7,1.7h0ZM265,91c0,.9.8,1.7,1.7,1.7.9,0,1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7-.9,0-1.7.8-1.7,1.7h0ZM256,100c0,.9.8,1.7,1.7,1.7.9,0,1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7-.9,0-1.7.8-1.7,1.7h0ZM265,100c0,.9.8,1.7,1.7,1.7.9,0,1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7-.9,0-1.7.8-1.7,1.7h0ZM256,109c0,.9.8,1.7,1.7,1.7.9,0,1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7-.9,0-1.7.7-1.7,1.7h0ZM265,109c0,.9.8,1.7,1.7,1.7.9,0,1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7-.9,0-1.7.7-1.7,1.7h0ZM104.3,30.7c0,.9.8,1.7,1.7,1.7.9,0,1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7-.9,0-1.7.8-1.7,1.7h0ZM104.3,39.7c0,.9.8,1.7,1.7,1.7.9,0,1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7-.9,0-1.7.8-1.7,1.7h0ZM95.3,30.7c0,.9.8,1.7,1.7,1.7.9,0,1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7-.9,0-1.7.8-1.7,1.7h0ZM95.3,39.7c0,.9.8,1.7,1.7,1.7.9,0,1.7-.8,1.7-1.7h0c0-.9-.8-1.7-1.7-1.7-.9,0-1.7.8-1.7,1.7h0ZM86.3,30.7c0,.9.8,1.7,1.7,1.7s1.7-.8,1.7-1.7-.8-1.7-1.7-1.7-1.7.8-1.7,1.7ZM86.3,39.7c0,.9.8,1.7,1.7,1.7s1.7-.8,1.7-1.7-.8-1.7-1.7-1.7-1.7.8-1.7,1.7ZM178.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5,1.5h0ZM169.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0s0,0,0,0ZM160.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM151.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM142.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5,0,0,0,0,0,0ZM133.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM124.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5,0,0,0,0,0,0ZM115.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0s0,0,0,0ZM106.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5,0,0,0,0,0,0h0ZM97.3,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0s0,0,0,0ZM255.7,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM246.7,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0s0,0,0,0ZM237.7,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM228.7,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM219.7,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5s-1.5.7-1.5,1.5h0ZM210.7,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM201.7,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0s0,0,0,0ZM192.7,19c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM138.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM129.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM147.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM156.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM165.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM174.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM183.7,190c0,.8.7,1.5,1.5,1.5s1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0ZM192.7,190c0,.8.7,1.5,1.5,1.5.8,0,1.5-.7,1.5-1.5h0c0-.8-.7-1.5-1.5-1.5-.8,0-1.5.7-1.5,1.5h0Z" />
          <g>
            <circle className="st25" cx="110.5" cy="26.2" r=".9"/>
            <g><text className="st1" transform="translate(136.8 31.7) rotate(-90)">13</text></g>
            <g><text className="st1" transform="translate(145.8 31.7) rotate(-90)">12</text></g>
            <g><text className="st1" transform="translate(154.8 31.7) rotate(-90)">11</text></g>
            <g><text className="st1" transform="translate(163.8 31.7) rotate(-90)">10</text></g>
            <g><text className="st1" transform="translate(172.8 28.4) rotate(-90)">9</text></g>
            <g><text className="st1" transform="translate(181.8 28.4) rotate(-90)">8</text></g>
            <g><text className="st1" transform="translate(196.2 28.4) rotate(-90)">7</text></g>
            <g><text className="st1" transform="translate(205.2 28.4) rotate(-90)">6</text></g>
            <g><text className="st1" transform="translate(214.2 28.4) rotate(-90)">5</text></g>
            <g><text className="st1" transform="translate(223.2 28.4) rotate(-90)">4</text></g>
            <g><text className="st1" transform="translate(232.2 28.4) rotate(-90)">3</text></g>
            <g><text className="st1" transform="translate(241.2 28.4) rotate(-90)">2</text></g>
            <g><text className="st5" transform="translate(120.2 55.2)">L</text></g>
            <g><text className="st9" transform="translate(169 183.7) rotate(-90)">5V</text></g>
            <g><text className="st9" transform="translate(213.8 183.7) rotate(-90)">A0</text></g>
            <g><text className="st12" transform="translate(229.3 173.5)">ANALOG IN</text></g>
            <g><text className="st1" transform="translate(118.4 38.6) rotate(-90)">AREF</text></g>
            <g><text className="st7" transform="translate(248.7 90.8)">1</text></g>
            <g><text className="st1" transform="translate(127.9 35.2) rotate(-90)">GND</text></g>
            <g><text className="st5" transform="translate(115.5 71.6)">TX</text></g>
            <g><text className="st5" transform="translate(115.6 80.2)">RX</text></g>
            <g><text className="st9" transform="translate(150.1 183.3) rotate(-90)">RESET</text></g>
            <g><text className="st9" transform="translate(160 183.7) rotate(-90)">3V3</text></g>
            <g><text className="st9" transform="translate(222.8 183.7) rotate(-90)">A1</text></g>
            <g><text className="st9" transform="translate(231.8 183.7) rotate(-90)">A2</text></g>
            <g><text className="st9" transform="translate(240.8 183.7) rotate(-90)">A3</text></g>
            <g><text className="st9" transform="translate(249.8 183.7) rotate(-90)">A4</text></g>
            <g><text className="st9" transform="translate(258.8 183.7) rotate(-90)">A5</text></g>
            <g><text className="st9" transform="translate(196 183.7) rotate(-90)">VIN</text></g>
            <g><text className="st9" transform="translate(178 183.7) rotate(-90)">GND</text></g>
            <g><text className="st9" transform="translate(186.7 183.7) rotate(-90)">GND</text></g>
            <g><text className="st12" transform="translate(191.2 44.1)">DIGITAL (PWM=</text></g>
            <g><text className="st12" transform="translate(237.3 44.1)">)</text></g>
            <g><path className="st15" d="M162.8,36.4c-.6,0-.9-.3-.9-.7s0-.5.3-.9c.2-.3.3-.5.3-.8s-.2-.3-.5-.3v-.4c.7,0,.9.3.9.7s0,.5-.3.9c-.1.3-.3.5-.3.8s.2.4.5.4v.4Z" /></g>
            <g><path className="st15" d="M153.5,36.4c-.6,0-.9-.3-.9-.7s0-.5.3-.9c.2-.3.3-.5.3-.8s-.2-.3-.5-.3v-.4c.7,0,.9.3.9.7s0,.5-.3.9c-.1.3-.3.5-.3.8s.2.4.5.4v.4Z" /></g>
            <g><path className="st15" d="M212.7,32.6c-.6,0-.9-.3-.9-.7s0-.5.3-.9c.2-.3.3-.5.3-.8s-.2-.3-.5-.3v-.4c.7,0,.9.3.9.7s0,.5-.3.9c-.1.3-.3.5-.3.7s.2.4.5.4v.4Z" /></g>
            <g><path className="st15" d="M230.7,32.6c-.6,0-.9-.3-.9-.7s0-.5.3-.9c.2-.3.3-.5.3-.8s-.2-.3-.5-.3v-.4c.7,0,.9.3.9.7s0,.5-.3.9c-.1.3-.3.5-.3.8s.2.4.5.4v.4Z" /></g>
            <g><path className="st15" d="M204.2,32.6c-.6,0-.9-.3-.9-.7s0-.5.3-.9c.2-.3.3-.5.3-.8s-.2-.3-.5-.3v-.4c.7,0,.9.3.9.7s0,.5-.3.9c-.1.3-.3.5-.3.7s.2.4.5.4v.4Z" /></g>
            <g><path className="st15" d="M171.3,32.6c-.6,0-.9-.3-.9-.7s0-.5.3-.9c.2-.3.3-.5.3-.8s-.2-.3-.5-.3v-.4c.7,0,.9.3.9.7s0,.5-.3.9c-.1.3-.3.5-.3.8s.2.4.5.4v.4Z" /></g>
            <g><text className="st6" transform="translate(146 79)">Arduino</text></g>
            <g><text className="st0" transform="translate(183.5 74.5)">TM</text></g>
            <g><text className="st9" transform="translate(142.5 183.3) rotate(-90)">IOREF</text></g>
            <g><text className="st7" transform="translate(252 113.9) rotate(-90)">ICSP</text></g>
            <g><text className="st7" transform="translate(84 50.1)">ICSP2</text></g>
            <g><text className="st5" transform="translate(248.2 71.7)">ON</text></g>
          </g>
          <rect id="_x30_.1.0.6" className="st45" x="94" y="67.3" width="17.7" height="17.7"/>
          <rect id="_x30_.1.0.8" className="st45" x="130.8" y="131" width="131.4" height="19.8"/>
          <circle id="connector0pin" className="st27" cx="212.2" cy="190" r="2"/>
          <path id="_x30_.1.0.10" className="st50" d="M210.2,185.4h4v9.3h-4v-9.3M210.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector1pin" className="st27" cx="221.2" cy="190" r="2"/>
          <path id="_x30_.1.0.12" className="st50" d="M219.2,185.4h4v9.3h-4v-9.3M219.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector2pin" className="st27" cx="230.2" cy="190" r="2"/>
          <path id="_x30_.1.0.14" className="st50" d="M228.2,185.4h4v9.3h-4v-9.3M228.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector3pin" className="st27" cx="239.2" cy="190" r="2"/>
          <path id="_x30_.1.0.16" className="st50" d="M237.2,185.4h4v9.3h-4v-9.3M237.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector4pin" className="st27" cx="248.2" cy="190" r="2"/>
          <path id="_x30_.1.0.18" className="st50" d="M246.2,185.4h4v9.3h-4v-9.3M246.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector5pin" className="st27" cx="257.2" cy="190" r="2"/>
          <path id="_x30_.1.0.20" className="st50" d="M255.2,185.4h4v9.3h-4v-9.3M255.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector39pin" className="st29" cx="257.7" cy="91" r="2.2"/>
          <circle id="connector40pin" className="st29" cx="266.7" cy="91" r="2.2"/>
          <circle id="connector41pin" className="st29" cx="257.7" cy="100" r="2.2"/>
          <circle id="connector42pin" className="st29" cx="266.7" cy="100" r="2.2"/>
          <circle id="connector43pin" className="st29" cx="257.7" cy="109" r="2.2"/>
          <circle id="connector44pin" className="st29" cx="266.7" cy="109" r="2.2"/>
          <circle id="connector45pin" className="st29" cx="106" cy="30.7" r="2.2"/>
          <circle id="connector46pin" className="st29" cx="106" cy="39.7" r="2.2"/>
          <circle id="connector47pin" className="st29" cx="97" cy="30.7" r="2.2"/>
          <circle id="connector48pin" className="st29" cx="97" cy="39.7" r="2.2"/>
          <circle id="connector49pin" className="st29" cx="88" cy="30.7" r="2.2"/>
          <circle id="connector50pin" className="st29" cx="88" cy="39.7" r="2.2"/>
          <circle id="connector51pin" className="st27" cx="179.8" cy="19" r="2"/>
          <path id="_x30_.1.0.34" className="st50" d="M177.8,14.4h4v9.3h-4v-9.3M177.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector52pin" className="st27" cx="170.8" cy="19" r="2"/>
          <path id="_x30_.1.0.36" className="st50" d="M168.8,14.4h4v9.3h-4v-9.3M168.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector53pin" className="st27" cx="161.8" cy="19" r="2"/>
          <path id="_x30_.1.0.38" className="st50" d="M159.8,14.4h4v9.3h-4v-9.3M159.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector54pin" className="st27" cx="152.8" cy="19" r="2"/>
          <path id="_x30_.1.0.40" className="st50" d="M150.8,14.4h4v9.3h-4v-9.3M150.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector55pin" className="st27" cx="143.8" cy="19" r="2"/>
          <path id="_x30_.1.0.42" className="st50" d="M141.8,14.4h4v9.3h-4v-9.3M141.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector56pin" className="st27" cx="134.8" cy="19" r="2"/>
          <path id="_x30_.1.0.44" className="st50" d="M132.8,14.4h4v9.3h-4v-9.3M132.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector57pin" className="st27" cx="125.8" cy="19" r="2"/>
          <path id="_x30_.1.0.46" className="st50" d="M123.8,14.4h4v9.3h-4v-9.3M123.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector58pin" className="st27" cx="116.8" cy="19" r="2"/>
          <path id="_x30_.1.0.48" className="st50" d="M114.8,14.4h4v9.3h-4v-9.3M114.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector59pin" className="st27" cx="107.8" cy="19" r="2"/>
          <path id="_x30_.1.0.50" className="st50" d="M105.8,14.4h4v9.3h-4v-9.3M105.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector60pin" className="st27" cx="98.8" cy="19" r="2"/>
          <path id="_x30_.1.0.52" className="st50" d="M96.8,14.4h4v9.3h-4v-9.3M96.8,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector61pin" className="st27" cx="257.2" cy="19" r="2"/>
          <path id="_x30_.1.0.54" className="st50" d="M255.2,14.4h4v9.3h-4v-9.3M255.2,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector62pin" className="st27" cx="248.2" cy="19" r="2"/>
          <path id="_x30_.1.0.56" className="st50" d="M246.2,14.4h4v9.3h-4v-9.3M246.2,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector63pin" className="st27" cx="239.2" cy="19" r="2"/>
          <path id="_x30_.1.0.58" className="st50" d="M237.2,14.4h4v9.3h-4v-9.3M237.2,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector64pin" className="st27" cx="230.2" cy="19" r="2"/>
          <path id="_x30_.1.0.60" className="st50" d="M228.2,14.4h4v9.3h-4v-9.3M228.2,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector65pin" className="st27" cx="221.2" cy="19" r="2"/>
          <path id="_x30_.1.0.62" className="st50" d="M219.2,14.4h4v9.3h-4v-9.3M219.2,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector66pin" className="st27" cx="212.2" cy="19" r="2"/>
          <path id="_x30_.1.0.64" className="st50" d="M210.2,14.4h4v9.3h-4v-9.3M210.2,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector67pin" className="st27" cx="203.2" cy="19" r="2"/>
          <path id="_x30_.1.0.66" className="st50" d="M201.2,14.4h4v9.3h-4v-9.3M201.2,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector68pin" className="st27" cx="194.2" cy="19" r="2"/>
          <path id="_x30_.1.0.68" className="st50" d="M192.2,14.4h4v9.3h-4v-9.3M192.2,19c0,1.1.9,2,2,2s2-.9,2-2-.9-2-2-2-2,.9-2,2Z" />
          <circle id="connector84pin" className="st27" cx="140.2" cy="190" r="2"/>
          <circle id="connector91pin" className="st27" cx="131.2" cy="190" r="2"/>
          <path id="_x30_.1.0.71" className="st50" d="M138.2,185.4h4v9.3h-4v-9.3M138.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <path id="_x30_.1.0.72" className="st50" d="M129.2,185.4h4v9.3h-4v-9.3M129.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector85pin" className="st27" cx="149.2" cy="190" r="2"/>
          <path id="_x30_.1.0.74" className="st50" d="M147.2,185.4h4v9.3h-4v-9.3M147.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector86pin" className="st27" cx="158.2" cy="190" r="2"/>
          <path id="_x30_.1.0.76" className="st50" d="M156.2,185.4h4v9.3h-4v-9.3M156.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector87pin" className="st27" cx="167.2" cy="190" r="2"/>
          <path id="_x30_.1.0.78" className="st50" d="M165.2,185.4h4v9.3h-4v-9.3M165.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector88pin" className="st27" cx="176.2" cy="190" r="2"/>
          <path id="_x30_.1.0.80" className="st50" d="M174.2,185.4h4v9.3h-4v-9.3M174.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector89pin" className="st27" cx="185.2" cy="190" r="2"/>
          <path id="_x30_.1.0.82" className="st50" d="M183.2,185.4h4v9.3h-4v-9.3M183.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <circle id="connector90pin" className="st27" cx="194.2" cy="190" r="2"/>
          <path id="_x30_.1.0.84" className="st50" d="M192.2,185.4h4v9.3h-4v-9.3M192.2,190c0,1.1.9,2,2,2s2-.9,2-2h0c0-1.1-.9-2-2-2s-2,.9-2,2Z" />
          <line id="_x30_.1.0.85" className="st28" x1="125.7" y1="46.4" x2="259.4" y2="46.4"/>
          <line id="_x30_.1.0.86" className="st28" x1="209.8" y1="167.8" x2="259.4" y2="167.8"/>
          <g>
            <g><text id="_x30_.1.0.87.0.0.0" className="st12" transform="translate(182.2 173.5)">POWER</text></g>
          </g>
          <line id="_x30_.1.0.88" className="st28" x1="153.7" y1="167.8" x2="198.6" y2="167.8"/>
          <g>
            <g><text id="_x30_.1.0.89.0.0.0.0.0.0.0" className="st1" transform="translate(259.4 28.4) rotate(-90)">0</text></g>
          </g>
          <g>
            <g><text id="_x30_.1.0.90.0.0.0.0.0.0.0" className="st1" transform="translate(250.4 28.4) rotate(-90)">1</text></g>
          </g>
          <g>
            <g><text id="_x30_.1.0.91.0.0.0.0.0.0.0" className="st1" transform="translate(250.4 44.3) rotate(-90)">TX0</text></g>
          </g>
          <g>
            <g><text id="_x30_.1.0.92.0.0.0.0.0.0.0" className="st1" transform="translate(259.4 44.3) rotate(-90)">RX0</text></g>
          </g>
          <g>
            <path id="_x30_.1.0.93.0" className="st3" d="M249.9,32.5h-2.4c-.2,0-.3,0-.4-.2,0-.1,0-.3,0-.4l1.2-1.8c.2-.2.5-.2.7,0l1.2,1.7c0,0,.1.2.1.3,0,.2-.2.4-.4.4Z" />
          </g>
          <g>
            <path id="_x30_.1.0.94.0" className="st3" d="M256.5,29.8h2.4c.2,0,.3,0,.4.2,0,.1,0,.3,0,.4l-1.2,1.8c-.2.2-.5.2-.7,0l-1.2-1.7c0,0-.1-.2-.1-.3,0-.2.2-.4.4-.4h0Z" />
          </g>
          <g>
            <path id="_x30_.1.0.95.0" className="st3" d="M234.6,42.7c0-.7.3-1,.8-1s.5,0,1,.3c.3.2.6.3.9.3s.4-.2.4-.6h.4c0,.8-.4,1-.8,1s-.5,0-1-.3c-.3-.2-.6-.3-.8-.3s-.4.2-.4.6h-.4Z" />
          </g>
          
          {/* Microcontroller ATmega328P */}
          <path id="_x30_.1.0.96.0.0.0" className="st3" d="M167.1,56.3c1.1-1.2,1.9-2.2,2.9-3.1,3.7-3.3,7.9-4.6,12.7-2.5,4.5,1.9,7,6.6,6,11.4-.9,4.4-5.2,7.8-9.8,8-4.3.1-7.6-1.8-10.3-4.9-.4-.5-.8-1-1.3-1.6-.4.4-.7.8-.9,1.1-2.9,3.6-6.5,5.7-11.3,5.4-4.7-.3-9.1-4.7-9.4-9.4-.4-6,4.2-10.9,10.5-11,4.2,0,7.5,2.1,10.1,5.4.3.4.6.7.9,1.2Z" />
          <path id="_x30_.1.0.96.0.0.1" className="st38" d="M156.7,53.1c-4.4,0-7.6,2.8-7.9,6.4-.3,3.2,2.2,6.4,5.7,7.2,3.5.7,6.2-.7,8.3-3.2,3.2-3.8,3.1-3.2,0-7-1.7-2.1-4-3.3-6.2-3.4Z" />
          <path id="_x30_.1.0.96.0.0.2" className="st38" d="M178.4,53c-.5,0-.9,0-1.3,0-3.7.7-6,3.2-7.8,6.4-.1.2-.1.7,0,.9,1.6,2.7,3.5,5.1,6.7,6.1,3,1,5.7.2,7.8-2.2,1.9-2.1,2.3-4.6,1.1-7.1-1.3-2.7-3.7-3.9-6.5-4.1h0Z" />
          
          <path className="st3" d="M159.8,60.7c0,0,0,.2-.2.2h-6.5c0,0-.2,0-.2-.2v-2c0,0,0-.2.2-.2h6.5c0,0,.2,0,.2.2v2Z" />
          <path className="st3" d="M181.2,58.8c0,0,0-.2-.2-.2h-1.9c0,0-.2,0-.2-.2v-1.9c0,0,0-.2-.2-.2h-2c0,0-.2,0-.2.2v1.9c0,0,0,.2-.2.2h-1.9c0,0-.2,0-.2.2v2c0,0,0,.2.2.2h1.9c0,0,.2,0,.2.2v1.9c0,0,0,.2.2.2h2c0,0,.2,0,.2-.2v-1.9c0,0,0-.2.2-.2h1.9c0,0,.2,0,.2-.2v-2Z" />
          
          {/* Detailed Dots on Chip */}
          <g>
            <circle className="st3" cx="225.2" cy="50.7" r=".7"/>
            <circle className="st3" cx="223.5" cy="50.7" r=".7"/>
            <circle className="st3" cx="221.7" cy="50.7" r=".7"/>
            <circle className="st3" cx="219.9" cy="50.7" r=".7"/>
            <circle className="st3" cx="218.2" cy="50.7" r=".7"/>
            <circle className="st3" cx="216.4" cy="50.7" r=".7"/>
            <circle className="st3" cx="214.6" cy="50.7" r=".7"/>
            <circle className="st3" cx="212.8" cy="50.7" r=".7"/>
            <circle className="st3" cx="211.1" cy="50.7" r=".7"/>
            <circle className="st3" cx="209.3" cy="50.7" r=".7"/>
            <circle className="st3" cx="207.5" cy="50.7" r=".7"/>
            <circle className="st3" cx="205.8" cy="50.7" r=".7"/>
            <circle className="st3" cx="204" cy="50.7" r=".7"/>
            <circle className="st3" cx="202.2" cy="50.7" r=".7"/>
          </g>
          
          {/* More components */}
          <rect id="_x30_.1.1.0.0" className="st40" x="207.7" y="185.5" width="54" height="9"/>
          <rect className="st57" x="210.5" y="188.3" width="3.5" height="3.5"/>
          <rect className="st57" x="219.5" y="188.3" width="3.5" height="3.5"/>
          <rect className="st57" x="228.5" y="188.3" width="3.5" height="3.5"/>
          <rect className="st57" x="237.5" y="188.3" width="3.5" height="3.5"/>
          <rect className="st57" x="246.5" y="188.3" width="3.5" height="3.5"/>
          <rect className="st57" x="255.5" y="188.3" width="3.5" height="3.5"/>
          
          {/* USB & Power Jack Area */}
          <rect className="st52" x="31.8" y="156.5" width="41.2" height="29.7"/>
          <rect className="st32" x="32.5" y="157.2" width="39.9" height="2.1"/>
          <rect className="st30" x="32.5" y="159.3" width="39.9" height="6.7"/>
          <rect className="st61" x="31.2" y="176.3" width="41.2" height="7.3"/>
          <rect className="st56" x="19.5" y="43.7" width="45.9" height="40.6"/>
          <rect className="st51" x="10" y="43.7" width="9.5" height="40.6"/>
          
          {/* Small Crystal Oscillator */}
          <rect className="st55" x="121.9" y="178.1" width="1.6" height="1.3"/>
          <rect className="st55" x="121.9" y="153.8" width="1.6" height="1.3"/>
          <rect className="st55" x="96.7" y="178.1" width="1.6" height="1.3"/>
          <rect className="st55" x="96.7" y="153.8" width="1.6" height="1.3"/>
          <path className="st49" d="M86,159.9v16.4c0,1,.8,1.7,1.7,1.7h19.5c1,0,1.7-.8,1.7-1.7v-16.4l-4.8-4.8h-13.4l-4.8,4.8Z" />
          
          {/* Reset Button */}
          <polygon className="st55" points="66.4 34.4 66.4 14.5 40.5 14.5 40.5 34.4 48.3 34.4 48.3 34 58.6 34 58.6 34.4 66.4 34.4"/>
          <circle className="st53" cx="53.4" cy="22.8" r="6.2"/>
          <g><text className="st7" transform="translate(44.1 39.3)">RESET</text></g>
          
          {/* Status LEDs */}
          <rect className="st34" x="127.2" y="50.3" width="6.8" height="4.7"/>
          <rect className="st33" x="239" y="67.2" width="6.8" height="4.9"/>
        </g>
      </g>
    </svg>
  );
};

export default ArduinoBoard;
