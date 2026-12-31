import Image from "next/image";

export default function LogoConstructionPreview() {
  return (
    <main className="preview">
      <div className="topline">PRIVATE CONCEPT PREVIEW · FUTUREPLOT INDIA</div>
      <section className="stage" aria-label="Construction worker hammering the outer golden logo boundary">
        <Image
          src="/new-logo.PNG"
          alt="Original Futureplot India logo"
          width={1248}
          height={1248}
          priority
          className="brandLogo"
        />
        <div className="orbit" aria-hidden="true">
          <div className="worker">
            <svg viewBox="0 0 120 140">
              <defs>
                <linearGradient id="helmet2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff2b5"/><stop offset=".38" stopColor="#f3b82e"/><stop offset="1" stopColor="#9b5708"/></linearGradient>
                <linearGradient id="vest2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffb52b"/><stop offset=".5" stopColor="#e17a0d"/><stop offset="1" stopColor="#8a3908"/></linearGradient>
                <linearGradient id="trouser2" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#253e5b"/><stop offset=".5" stopColor="#49627d"/><stop offset="1" stopColor="#14243a"/></linearGradient>
                <linearGradient id="steel2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff"/><stop offset=".45" stopColor="#9ca9b7"/><stop offset="1" stopColor="#465362"/></linearGradient>
              </defs>
              <ellipse cx="59" cy="133" rx="35" ry="5" fill="#000" opacity=".35"/>
              <path d="M42 28 Q40 8 60 7 Q82 8 83 29Z" fill="url(#helmet2)" stroke="#75440a" strokeWidth="2"/>
              <path d="M34 27 Q60 19 89 28 L93 34 Q61 30 30 35Z" fill="#e9a11a" stroke="#75440a" strokeWidth="2"/>
              <path d="M48 31 Q60 36 75 31 L75 39 L48 40Z" fill="#c98415"/>
              <path d="M46 39 L75 39 Q86 46 88 72 L82 91 L36 91 L31 67 Q32 47 46 39Z" fill="url(#vest2)" stroke="#6d390c" strokeWidth="2"/>
              <path d="M45 46 L53 46 L49 83 L40 83Z M70 45 L78 45 L83 82 L74 83Z" fill="#fff0b3" opacity=".8"/>
              <path d="M55 43 L66 43 L71 88 L51 88Z" fill="#263e57" opacity=".8"/>
              <path d="M39 85 L35 111 L29 128 L43 131 L57 104 L61 88Z M64 88 L70 106 L78 128 L91 124 L84 99 L82 86Z" fill="url(#trouser2)" stroke="#101c2b" strokeWidth="2"/>
              <path d="M27 124 L43 125 L48 134 L23 134Z M77 123 L91 119 L101 128 L81 134Z" fill="#4b3420" stroke="#17110b" strokeWidth="2"/>
              <path d="M39 48 L26 64 L18 82 L27 87 L46 68 L53 52Z" fill="url(#vest2)" stroke="#75400e" strokeWidth="2"/>
              <path d="M27 82 L18 89 L13 85 L19 76Z" fill="#c98e68"/>
              <g className="hammerArm">
                <path d="M78 48 L91 54 L101 42 L108 48 L98 69 L82 67Z" fill="url(#vest2)" stroke="#75400e" strokeWidth="2"/>
                <path d="M101 45 L108 35" stroke="#c98e68" strokeWidth="8" strokeLinecap="round"/>
                <path d="M106 38 L112 18" stroke="#8c541d" strokeWidth="5" strokeLinecap="round"/>
                <path d="M101 18 L119 14 L120 23 L104 28Z" fill="url(#steel2)" stroke="#3e4a57" strokeWidth="2"/>
                <path d="M105 19 L117 16" stroke="#fff" strokeWidth="2" opacity=".8"/>
              </g>
              <path d="M50 40 L58 40 L59 47 L51 47Z" fill="#d8a06e"/>
            </svg>
          </div>
        </div>
        <div className="impact" aria-hidden="true"><i/><i/><i/><i/></div>
      </section>
      <div className="caption">A worker hammering and shaping the outer golden boundary</div>
      <div className="note">Preview only · Original logo artwork and golden line remain unchanged</div>
      <style>{`
        * { box-sizing: border-box; }
        .preview { min-height:100svh; padding:24px 16px 38px; background:radial-gradient(ellipse at 50% 45%,#292116 0%,#090909 56%,#030303 100%); color:#f8e4ad; display:flex; flex-direction:column; align-items:center; justify-content:center; overflow:hidden; font-family:Arial,sans-serif; }
        .topline { font-size:10px; letter-spacing:3px; color:#c7a45b; text-align:center; margin-bottom:10px; }
        .stage { width:min(88vw,560px); aspect-ratio:1; position:relative; isolation:isolate; }
        .brandLogo { width:100%; height:100%; object-fit:contain; display:block; }
        .orbit { position:absolute; inset:7.8%; border:1px solid transparent; border-radius:50%; pointer-events:none; animation:orbit 18s linear infinite; }
        .worker { position:absolute; left:50%; top:0; width:clamp(58px,12vw,88px); transform:translate(-50%,-48%); filter:drop-shadow(0 4px 5px #000) drop-shadow(0 0 7px #e7a82c); animation:counterOrbit 18s linear infinite; transform-origin:center; }
        .worker svg { width:100%; height:auto; overflow:visible; }
        .hammerArm { transform-box:fill-box; transform-origin:82% 24%; animation:hammerStrike .82s ease-in-out infinite; }
        .impact { position:absolute; top:-1.4%; left:50%; width:24px; height:24px; transform:translate(-50%,-50%); pointer-events:none; }
        .impact i { position:absolute; left:50%; top:50%; width:3px; height:11px; border-radius:4px; background:#fff1a9; box-shadow:0 0 8px #ffc64a; transform-origin:50% 100%; animation:impactFlash .82s ease-out infinite; }
        .impact i:nth-child(1){transform:translate(-50%,-100%) rotate(0deg)} .impact i:nth-child(2){transform:translate(-50%,-100%) rotate(90deg)} .impact i:nth-child(3){transform:translate(-50%,-100%) rotate(180deg)} .impact i:nth-child(4){transform:translate(-50%,-100%) rotate(270deg)}
        .caption { margin-top:4px; color:#f0d18a; font-size:clamp(13px,2.8vw,17px); text-align:center; letter-spacing:.5px; }
        .note { margin-top:10px; color:#91836a; font-size:11px; text-align:center; }
        @keyframes orbit { to { transform:rotate(360deg); } }
        @keyframes counterOrbit { to { transform:rotate(-360deg); } }
        @keyframes hammerStrike { 0%,22% { transform:rotate(-34deg); } 48%,62% { transform:rotate(24deg); } 82%,100% { transform:rotate(-34deg); } }
        @keyframes impactFlash { 0%,43%,100% { opacity:0; } 52% { opacity:1; } 68% { opacity:0; } }
        @media (prefers-reduced-motion:reduce) { .orbit,.worker,.hammerArm,.impact i { animation:none; } }
      `}</style>
    </main>
  );
}
