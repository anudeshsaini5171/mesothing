import Image from "next/image";

export default function LogoConstructionPreview() {
  return (
    <main className="preview">
      <div className="topline">PRIVATE CONCEPT PREVIEW · FUTUREPLOT INDIA</div>
      <section className="stage" aria-label="Logo boundary construction animation preview">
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
            <svg viewBox="0 0 100 118" role="img">
              <defs>
                <linearGradient id="helmet" x2="0" y2="1"><stop stopColor="#ffe99a"/><stop offset="1" stopColor="#d58b12"/></linearGradient>
                <linearGradient id="jacket" x2="1" y2="1"><stop stopColor="#334b68"/><stop offset="1" stopColor="#101b2c"/></linearGradient>
              </defs>
              <path d="M29 25 Q31 7 52 7 Q73 8 76 26 L25 27Z" fill="url(#helmet)" stroke="#9a5b08" strokeWidth="2"/>
              <path d="M21 27 Q48 19 80 27 L83 32 Q51 28 18 34Z" fill="#e9a51c" stroke="#8a520b" strokeWidth="2"/>
              <path d="M36 31 L66 31 L68 39 L35 39Z" fill="#d79a24"/>
              <path d="M34 39 L65 39 L75 78 L25 78Z" fill="url(#jacket)" stroke="#0b1220" strokeWidth="2"/>
              <path d="M35 44 L24 60 L12 74 L18 80 L39 63 L48 47Z" fill="#243850" stroke="#0b1220" strokeWidth="2"/>
              <path d="M65 44 L77 57 L88 67 L83 73 L61 61 L55 47Z" fill="#243850" stroke="#0b1220" strokeWidth="2"/>
              <path d="M13 73 L7 78 L14 84 L23 79Z M82 68 L91 68 L94 75 L86 78Z" fill="#dcae7b"/>
              <path d="M33 77 L30 98 L24 111 L34 114 L48 91 L53 78Z M57 78 L60 96 L69 111 L79 108 L72 87 L72 77Z" fill="#17263a" stroke="#0b1220" strokeWidth="2"/>
              <path d="M20 108 L35 108 L39 115 L17 115Z M67 107 L81 105 L88 113 L70 116Z" fill="#b77926" stroke="#593b17" strokeWidth="2"/>
              <path d="M82 69 L91 59 L96 63 L88 77" fill="none" stroke="#dcae7b" strokeWidth="5" strokeLinecap="round"/>
              <path d="M91 59 L98 53" stroke="#f5c14d" strokeWidth="3" strokeLinecap="round"/>
              <path d="M96 47 L99 41 M88 45 L84 39 M99 60 L100 60" stroke="#ffd76a" strokeWidth="2" strokeLinecap="round"/>
              <rect x="39" y="49" width="8" height="18" rx="2" fill="#d49a27"/>
              <path d="M43 50 V65" stroke="#ffe08a" strokeWidth="2"/>
            </svg>
          </div>
        </div>
        <div className="spark sparkOne" />
        <div className="spark sparkTwo" />
      </section>
      <div className="caption">A craftsman polishing the outer golden boundary</div>
      <div className="note">Preview only · Your original logo artwork remains unchanged</div>
      <style>{`
        * { box-sizing: border-box; }
        .preview { min-height:100svh; padding:24px 16px 38px; background:radial-gradient(ellipse at 50% 45%,#242016 0%,#090909 56%,#030303 100%); color:#f8e4ad; display:flex; flex-direction:column; align-items:center; justify-content:center; overflow:hidden; font-family:Arial,sans-serif; }
        .topline { font-size:10px; letter-spacing:3px; color:#c7a45b; text-align:center; margin-bottom:10px; }
        .stage { width:min(88vw,560px); aspect-ratio:1; position:relative; isolation:isolate; }
        .brandLogo { width:100%; height:100%; object-fit:contain; display:block; }
        .orbit { position:absolute; inset:7.8%; border-radius:50%; pointer-events:none; animation:orbit 18s linear infinite; }
        .worker { position:absolute; left:50%; top:0; width:clamp(48px,10vw,76px); height:auto; transform:translate(-50%,-48%); filter:drop-shadow(0 3px 8px #000) drop-shadow(0 0 8px #e7a82c); animation:counterOrbit 18s linear infinite; }
        .worker svg { width:100%; height:auto; overflow:visible; }
        .spark { position:absolute; width:7px; height:7px; border-radius:50%; background:#fff0a8; box-shadow:0 0 8px 4px #e6a62d,0 0 22px 8px #a75a0d; opacity:0; animation:flash 1.8s ease-in-out infinite; }
        .sparkOne { left:16%; top:48%; } .sparkTwo { right:16%; top:51%; animation-delay:.9s; }
        .caption { margin-top:4px; color:#f0d18a; font-size:clamp(13px,2.8vw,17px); text-align:center; letter-spacing:.5px; }
        .note { margin-top:10px; color:#91836a; font-size:11px; text-align:center; }
        @keyframes orbit { to { transform:rotate(360deg); } }
        @keyframes counterOrbit { to { transform:rotate(-360deg); } }
        @keyframes flash { 0%,100% {opacity:0; transform:scale(.35)} 45% {opacity:1;transform:scale(1.4)} 65% {opacity:.3;transform:scale(.6)} }
        @media (prefers-reduced-motion:reduce) { .orbit,.worker,.spark { animation:none; } }
      `}</style>
    </main>
  );
}
