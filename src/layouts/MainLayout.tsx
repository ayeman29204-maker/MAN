import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sabah from '../assets/icon.svg';
import Wood from '../assets/wood_texture.jpg';
import JHEANS from '../assets/jheans.png';

export const TopBar: React.FC = () => (
  <header className="w-full h-24 bg-white flex flex-col justify-center bg-linear-to-r from-slate-200 via-white to-slate-200 shadow-[0_5px_2px_0_rgba(0,0,0,0.8)] relative z-10">
    <div className="flex flex-row items-center justify-center px-6">
      <div className="flex flex-row items-center gap-2">
        <img src={Sabah} alt="Sabah Logo" className="h-16 w-auto object-contain pointer-events-none select-none" />
        <img src={JHEANS} alt="JHEANS Logo" className="h-16 w-auto object-contain pointer-events-none select-none" />
        <div className="*:-my-0.5 flex flex-col justify-start items-start text-black font-semibold font-[Helvetica] text-shadow-lg pointer-events-none select-none px-2 border-l-2 border-black/50">
          <p>PORTAL RASMI</p>
          <p>MAHKAMAH ANAK NEGERI</p>
          <p>DAERAH SANDAKAN</p>
        </div>
      </div>
    </div>
  </header>
);

interface ABOUTNAVPROP { setCurNav: (nav: string) => void; }

export const AboutNav: React.FC<ABOUTNAVPROP> = ({ setCurNav }) => {
  const nav = useNavigate();

  return(
  <div className="absolute top-full left-0 w-full bg-blue-950/95 text-white shadow-2xl rounded-b-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 ease-out z-30">
    <div className="flex flex-col py-2 text-base font-normal">
      <button  className="px-4 py-2 text-left hover:bg-blue-900 transition-colors">Latar Belakang</button>
      <button  className="px-4 py-2 text-left hover:bg-blue-900 transition-colors">Visi & Misi</button>
      <button  className="px-4 py-2 text-left hover:bg-blue-900 transition-colors">Carta Organisasi</button>
    </div>
  </div>
  );
};

interface SERVICENAVPROP { setCurNav: (nav: string) => void;}

export const ServiceNav: React.FC<SERVICENAVPROP> = ({setCurNav}) => (
  <div className="absolute top-full left-0 w-full bg-blue-950/95 text-white shadow-2xl rounded-b-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 ease-out z-30">
    <div className="flex flex-col py-2 text-base font-normal">
      <button onClick={() => setCurNav("service#nav")} className="px-4 py-2 text-left hover:bg-blue-900 transition-colors">Rundingan</button>
      <button onClick={() => setCurNav('about#vision')} className="px-4 py-2 text-left hover:bg-blue-900 transition-colors">Tribunal Adat</button>
      <button onClick={() => setCurNav('carta-organisasi')} className="px-4 py-2 text-left hover:bg-blue-900 transition-colors">Permohonan</button>
    </div>
  </div>
)

interface TOPNAVPROP { curNav: string; setCurNav: (nav: string) => void; }

export const TopNav: React.FC<TOPNAVPROP> = ({ curNav, setCurNav }) => (
  <header className="flex flex-row justify-center items-center w-full h-10 bg-linear-to-r from-sabah-blue via-sabah-babyblue to-sabah-blue shadow-[0px_1px_5px_0px_rgba(0,0,0,1)] relative z-20">
    <button onClick={() => setCurNav('home')} className={`px-5 h-full text-white font-semibold tracking-wide text-xl hover:bg-blue-950 ${curNav === "home" ? "bg-blue-950" : "bg-none"} duration-200`}>Laman Utama</button>
    <div className={`group relative flex flex-row items-center justify-center gap-3 px-5 h-full text-white font-semibold tracking-wide text-xl hover:bg-blue-950 ${curNav === "about" ? "bg-blue-950" : "bg-none"} duration-200 cursor-pointer`}>
      <button onClick={() => setCurNav('about')} className="h-full flex items-center">Mengenai Kami</button>
      <p className="group-hover:rotate-90 duration-200 text-sm">❯</p>
      <AboutNav setCurNav={setCurNav} />
    </div>
    <div className={`group relative flex flex-row items-center justify-center gap-3 px-5 h-full text-white font-semibold tracking-wide text-xl hover:bg-blue-950 ${curNav === "services" ? "bg-blue-950" : "bg-none"} duration-200 cursor-pointer`}>
      <button onClick={() => setCurNav('services')} className="h-full flex items-center">Perkhidmatan</button>
      <p className="group-hover:rotate-90 duration-200 text-sm">❯</p>
      <ServiceNav setCurNav={setCurNav} />
    </div>
    <button onClick={() => setCurNav('contacts')} className={`px-5 h-full text-white font-semibold tracking-wide text-xl hover:bg-blue-950 ${curNav === "contacts" ? "bg-blue-950" : "bg-none"} duration-200`}>Hubungi Kami</button>
  </header>
);

export const MainLayout: React.FC = () => {
  const [curNav, setCurNav] = useState<string>('home');
  let nav = useNavigate();

  useEffect(() => {
    nav(`/${curNav}`);
  }, [curNav])

  return (
    <div className="relative min-h-screen w-full"> 
      <TopBar />
      <TopNav curNav={curNav} setCurNav={setCurNav} />
      <div className=" fixed inset-0 opacity-35 pointer-events-none -z-10 overflow-hidden flex items-center justify-center">
        <div className="scale-75 flex flex-col items-center justify-center">
          <img src={Sabah} alt="Sabah Watermark" className="w-64 h-auto" />
          <p className="text-[170px] font-bold font-sans text-nowrap select-none">SABAH MAJU JAYA</p>
        </div>
      </div>
      <main><Outlet /></main>
      <p className='text-xs font-mono absolute right-1 bottom-1 select-none event-pointer-none'>Unreleased V1.2</p>
    </div>
  );
};

