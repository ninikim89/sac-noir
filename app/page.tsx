"use client";
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { Handbag } from '../components/Handbag';

export default function Home() {
  
  const handlePortfolioClick = () => {
    window.open('https://naiyadev.vercel.app/', '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="min-h-screen bg-[#F5F2ED] text-[#111111] antialiased selection:bg-black selection:text-white">
      
      {/* 00. GLOBAL NAVIGATION BAR */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-12 py-8 bg-[#F5F2ED]/80 backdrop-blur-md z-50 border-b border-black/5">
        <div className="flex gap-14 text-[16px] font-bold tracking-[0.3em] uppercase text-[#111111]">
          <a href="#concept" className="cursor-pointer hover:text-gray-500 transition-colors">Home</a>
          <a href="#arrivals" className="cursor-pointer hover:text-gray-500 transition-colors">Arrivals</a>
          <a href="#atelier" className="cursor-pointer hover:text-gray-500 transition-colors">Atelier</a>
        </div>
        <div 
          onClick={handlePortfolioClick}
          className="text-[18px] font-bold tracking-[0.3em] uppercase text-[#111111] cursor-pointer hover:text-gray-500 transition-colors"
        >
          click Portfolio
        </div>
      </nav>

      {/* 01. HERO SECTION */}
      <section id="concept" className="min-h-screen w-full flex flex-col justify-between p-12 pt-40 bg-[#F5F2ED] relative overflow-hidden">
        <div className="w-full flex justify-between items-start z-30">
          <span className="text-[22px] font-serif italic tracking-wide font-normal text-black">
            Sac Noir
          </span>
          <span className="text-[16px] font-serif italic tracking-widest text-[#555555]">
            Fait à la main
          </span>
        </div>
        
        {/* Core Interactive Workspace Container */}
        <div className="w-full flex-1 relative flex justify-center items-center">
          
          {/* Luxury Y2K 3D Chrome Bubble Text Base Layer */}
          <div className="absolute inset-0 flex justify-center items-center z-10 pointer-events-none select-none px-4">
            <img 
              src="/bubble-text.png" 
              alt="Sac Noir Custom 3D Bubble Gold Luxury Label" 
              className="w-full max-w-5xl h-auto object-contain transform translate-y-8"
            />
          </div>

          {/* 3D Floating Canvas Window Container */}
          <div className="w-full max-w-2xl h-[500px] z-20 relative">
            <Canvas 
              shadows 
              camera={{ position: [0, 0.8, 13.5], fov: 50 }}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={0.6} />
              <directionalLight position={[-4, 5, 4]} intensity={1.5} color="#FFFDF9" castShadow />
              <directionalLight position={[4, 2, 2]} intensity={0.5} color="#F0F4FF" />
              <directionalLight position={[0, 4, -4]} intensity={1.0} color="#FFFFFF" />

              {/* Handbag scale and positioning frame alignment */}
              <Handbag scale={18} position={[0, 0.2, 0]} />
              <ContactShadows position={[0, -0.65, 0]} opacity={0.2} scale={3} blur={2} far={1} />
              
              <OrbitControls 
                enableZoom={false} 
                enablePan={false} 
                enableDamping 
                dampingFactor={0.07}
                minPolarAngle={Math.PI / 2.5}
                maxPolarAngle={Math.PI / 1.8}
              />
            </Canvas>
          </div>

        </div>

        <div className="w-full flex justify-between items-end text-[12px] tracking-[0.2em] uppercase font-medium mt-6 z-30">
          <div className="max-w-xs normal-case italic text-sm tracking-normal text-[#555555]">
            Study in restraint. A speculative maison built around a single posture.
          </div>
          <a href="#arrivals" className="cursor-pointer border-b border-black pb-1 hover:opacity-50 transition-opacity text-[7px] font-bold">
            Scroll to explore
          </a>
        </div>
      </section>

      {/* 02. THE ATELIER MANIFESTO */}
      <section 
        id="atelier" 
        className="min-h-screen w-full flex flex-col justify-between p-12 relative bg-cover bg-center bg-no-repeat border-t border-black/5"
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(245,242,237,0.95) 40%, rgba(245,242,237,0.4) 100%), url('/showroom.jpg.jpg')` 
        }}
      >
        <div className="max-w-xl mt-24 bg-[#F5F2ED]/60 p-8 backdrop-blur-md rounded-sm border border-black/5">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#666666] block mb-6 font-bold">— 001 / THE ATELIER CONCEPT</span>
          <h2 className="text-5xl font-serif font-light mb-6 text-black tracking-tight">What we make.</h2>
          <p className="text-base text-[#222222] leading-relaxed font-normal">
            Every silhouette is rendered in obsidian leather, brushed steel, and absence. We do not chase the season; we construct physical structural architectures meant to be inherited across generations.
          </p>
        </div>
        
        <div className="w-full flex justify-between items-end text-[12px] tracking-[0.2em] uppercase mt-12 bg-[#F5F2ED]/80 p-6 backdrop-blur-sm">
          <div><span className="text-[#666666] font-bold">Material —</span> Box calf · Patent · Matte Gold Plating</div>
          <div><span className="text-[#666666] font-bold">BUILT WITH — </span> THREE.JS · GLTF · AI-ASSISTED WORKFLOW</div>
        </div>
      </section>

      {/* 03. NEW ARRIVALS BENTO GRID WITH EDITORIAL IMAGERY */}
      <section id="arrivals" className="min-h-screen w-full p-12 bg-[#F5F2ED] border-t border-black/5">
        <div className="mb-16 mt-12">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#666666] block mb-2 font-bold">— 002 / COLLECTION PIECES</span>
          <h2 className="text-[7vw] font-serif font-light tracking-tight uppercase leading-none text-black">New Arrivals</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          
          {/* Card 1 */}
          <div className="border border-black/10 h-[520px] bg-[#F5F2ED] flex flex-col justify-between hover:border-black transition-all duration-300 group cursor-pointer overflow-hidden">
            <div className="w-full h-[65%] relative overflow-hidden bg-gray-100 border-b border-black/5">
              <img 
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800" 
                alt="Sabrina Structure" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="p-6 flex flex-col justify-between flex-1">
              <div className="flex justify-between items-start">
                <span className="text-xs tracking-widest text-[#888888] font-bold">01 / 04</span>
                <span className="text-[10px] tracking-widest text-black bg-black/5 px-2 py-0.5 uppercase font-medium">Calfskin</span>
              </div>
              <div className="font-serif text-3xl text-black my-2">Sabrina</div>
              <div className="flex justify-between items-end text-xs tracking-[0.15em] font-bold uppercase text-[#444444]">
                <span>SN-002</span>
                <span className="text-black">€2,200</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="border border-black/10 h-[520px] bg-[#F5F2ED] flex flex-col justify-between hover:border-black transition-all duration-300 group cursor-pointer overflow-hidden">
            <div className="w-full h-[65%] relative overflow-hidden bg-gray-100 border-b border-black/5">
              <img 
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800" 
                alt="Brielle Minimalist" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="p-6 flex flex-col justify-between flex-1">
              <div className="flex justify-between items-start">
                <span className="text-xs tracking-widest text-[#888888] font-bold">02 / 04</span>
                <span className="text-[10px] tracking-widest text-white bg-black px-2 py-0.5 uppercase font-medium">Limited</span>
              </div>
              <div className="font-serif text-3xl text-black my-2">Brielle</div>
              <div className="flex justify-between items-end text-xs tracking-[0.15em] font-bold uppercase text-[#444444]">
                <span>SN-005</span>
                <span className="text-black">€2,460</span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="border border-black/10 h-[520px] bg-[#F5F2ED] flex flex-col justify-between hover:border-black transition-all duration-300 group cursor-pointer overflow-hidden">
            <div className="w-full h-[65%] relative overflow-hidden bg-gray-100 border-b border-black/5">
              <img 
                src="https://images.unsplash.com/photo-1761646237988-79635fce1841?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTB8fGRlc2lnbmVyJTIwYmFnfGVufDB8fDB8fHww" 
                alt="Naomi Envelope" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="p-6 flex flex-col justify-between flex-1">
              <div className="flex justify-between items-start">
                <span className="text-xs tracking-widest text-[#888888] font-bold">03 / 04</span>
                <span className="text-[10px] tracking-widest text-black bg-black/5 px-2 py-0.5 uppercase font-medium">Atelier Spec</span>
              </div>
              <div className="font-serif text-3xl text-black my-2">Naomi</div>
              <div className="flex justify-between items-end text-xs tracking-[0.15em] font-bold uppercase text-[#444444]">
                <span>SN-009</span>
                <span className="text-black">€2,610</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 04. EDITORIAL MANIFESTO COLLECTIONS FOOTER */}
      <section id="collections" className="min-h-[85vh] w-full bg-[#0A0A0A] text-[#FAFAFA] p-12 flex flex-col justify-between border-t border-white/5">
        <div>
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#888888] block mb-12 font-bold">— 003 / COMPOSITION LANGUAGE</span>
          <p className="font-serif text-xl md:text-5xl max-w-4xl font-light leading-snug text-white/90">
            “We made <span className="italic text-gray-400">one colour</span> our entire vocabulary, and discovered that black contains every word we ever needed.”
          </p>
        </div>
        
        <div className="w-full pt-16">
          <h1 className="text-[14vw] font-serif font-extralight text-center tracking-tight uppercase leading-none opacity-25 border-b border-white/10 mb-8 select-none text-white">
            Sac Noir
          </h1>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end text-[12px] tracking-widest uppercase text-[#888888] gap-6">
            <div>
              <span className="text-white font-bold block mb-1">Creative Production</span>
              Portfolio Project — Studio Frame
            </div>
            <div className="text-right text-[#666666]">
              © 2026 SAC NOIR. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}