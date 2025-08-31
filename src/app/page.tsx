'use client'; // Jadikan Client Component untuk mengelola state

import { useState, useEffect, useRef, useMemo } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Modal from '@/components/Modal';
import { translations, type Language } from '@/lib/translations';
import { Ship, Calculator, FilePenLine, HeartHandshake } from 'lucide-react';

// Metadata statis tidak bisa diekspor dari Client Component.
// Untuk metadata dinamis, Anda perlu menggunakan cara lain atau menempatkannya di layout.tsx.

export default function Home() {
  // === State Management ===
  const [currentLang, setCurrentLang] = useState<Language>('EN');
  const [navTheme, setNavTheme] = useState<'light' | 'dark'>('dark'); // Default 'dark' karena section 1 kini bertema gelap
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', description: '' });

  // === Refs untuk setiap section (didefinisikan di top-level) ===
  const s1 = useRef<HTMLElement>(null);
  const s2 = useRef<HTMLElement>(null);
  const s3 = useRef<HTMLElement>(null);
  const s4 = useRef<HTMLElement>(null);
  const s5 = useRef<HTMLElement>(null);
  const s6 = useRef<HTMLElement>(null);

  // Buat objek yang stabil menggunakan useMemo agar tidak memicu useEffect kembali.
  // Karena refs (s1, s2, etc.) stabil, objek ini hanya akan dibuat sekali.
  const sections = useMemo(() => ({
    section1: s1,
    section2: s2,
    section3: s3,
    section4: s4,
    section5: s5,
    section6: s6,
  }), [s1, s2, s3, s4, s5, s6]);

  const handleLangChange = (lang: Language) => {
      setCurrentLang(lang);
      console.log(`Bahasa diubah ke: ${lang}`);
  };

  const openModal = (type: 'tanker' | 'calculator' | 'pen') => {
    let content = { title: '', description: '' };
    if (type === 'tanker') {
      content = {
        title: translations[currentLang].modal_tanker_title,
        description: translations[currentLang].modal_tanker_desc,
      };
    } else if (type === 'calculator') {
      content = {
        title: translations[currentLang].modal_calculator_title,
        description: translations[currentLang].modal_calculator_desc,
      };
    } else if (type === 'pen') {
      content = {
        title: translations[currentLang].modal_pen_title,
        description: translations[currentLang].modal_pen_desc,
      };
    }
    setModalContent(content);
    setIsModalOpen(true);
  };

  // === Intersection Observer untuk mengubah tema Navbar ===
  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const theme = (entry.target as HTMLElement).dataset.theme as 'light' | 'dark';
          setNavTheme(theme);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      rootMargin: '-50% 0px -50% 0px', // Memicu saat section berada di tengah layar
      threshold: 0,
    });

    Object.values(sections).forEach(sectionRef => {
      if (sectionRef.current) {
        observer.observe(sectionRef.current);
      }
    });

    return () => observer.disconnect();
  }, [sections]); // Menambahkan `sections` yang sudah stabil ke dependency array

  return (
    <div className="flex flex-col min-h-screen">
      {/* Kirim state dan fungsi sebagai props ke Navbar */}
      <Navbar currentLang={currentLang} onLangChange={handleLangChange} navTheme={navTheme} />
      {/* Bungkus semua section dengan satu tag <main> */}
      <main>
        {/* Section 1: Background Image (Navbar Transparan) */}
        <section
          ref={sections.section1}
          data-theme="dark"
          id="section1"
          className="relative flex min-h-screen flex-col items-center justify-center p-24 bg-cover bg-center"
          style={{ backgroundImage: "url('/coal-truct-resize.jpg')" }}
        >
          {/* Overlay Gelap */}
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          {/* Konten Teks */}
          <div className="relative z-20 text-center" >
            <h1 className="text-4xl font-bold mb-4 text-white [text-shadow:0_2px_4px_rgb(0_0_0_/_0.5)]">{translations[currentLang].section1}</h1>
            <span className="text-neutral-200 max-w-lg [text-shadow:0_2px_4px_rgb(0_0_0_/_0.5)]">{translations[currentLang].placeholderText}</span>
          </div>
        </section>

        {/* Section 2: Hitam (Navbar Transparan) */}
        <section ref={sections.section2} data-theme="light" id="section2" className="flex min-h-screen flex-col items-center justify-center p-12 md:p-24 bg-slate-200 text-black">
            <h1 className="text-5xl font-bold mb-16 text-center text-neutral-700">{translations[currentLang].about}</h1>
            <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-12 lg:gap-24 max-w-6xl w-full">
                {/* Left Column: Text */}
                <div className="md:w-1/2 space-y-6">
                    <p className="text-neutral-800 text-justify text-sm md:text-base leading-relaxed">{translations[currentLang].profile_p1}</p>
                    <p className="text-neutral-800 text-justify text-sm md:text-base leading-relaxed">{translations[currentLang].profile_p2}</p>
                    <p className="text-neutral-800 text-justify text-sm md:text-base leading-relaxed">{translations[currentLang].profile_p3}</p>
                </div>
                {/* Right Column: Icon */}
                <div className="md:w-1/2 flex justify-center items-center p-8">
                    <HeartHandshake className="w-48 h-48 lg:w-64 lg:h-64 text-neutral-400" strokeWidth={1} />
                </div>
            </div>
        </section>

        {/* Section 3: Putih (Navbar Solid) */}
        <section ref={sections.section3} data-theme="dark" id="section3" className="flex min-h-screen flex-col items-center justify-center p-12 md:p-24 bg-black text-white">
            <h2 className="text-5xl font-bold mb-20 text-center text-neutral-200">{translations[currentLang].section3_title}</h2>
            <div className="flex flex-col md:flex-row items-center justify-around w-full max-w-5xl space-y-16 md:space-y-0 md:space-x-8">

                {/* Icon 1: Tanker */}
                <div className="text-center flex flex-col items-center">
                    <button onClick={() => openModal('tanker')} className="p-8 border-2 border-gray-600 rounded-full hover:bg-gray-800 hover:border-gray-500 transition-colors">
                        <Ship size={64} className="text-gray-300" />
                    </button>
                    <h3 className="mt-6 text-xl font-semibold text-neutral-200">{translations[currentLang].modal_tanker_title}</h3>
                </div>

                {/* Icon 2: Calculator */}
                <div className="text-center flex flex-col items-center">
                    <button onClick={() => openModal('calculator')} className="p-8 border-2 border-gray-600 rounded-full hover:bg-gray-800 hover:border-gray-500 transition-colors">
                        <Calculator size={64} className="text-gray-300" />
                    </button>
                    <h3 className="mt-6 text-xl font-semibold text-neutral-200">{translations[currentLang].modal_calculator_title}</h3>
                </div>

                {/* Icon 3: Pen/Document */}
                <div className="text-center flex flex-col items-center">
                    <button onClick={() => openModal('pen')} className="p-8 border-2 border-gray-600 rounded-full hover:bg-gray-800 hover:border-gray-500 transition-colors">
                        <FilePenLine size={64} className="text-gray-300" />
                    </button>
                    <h3 className="mt-6 text-xl font-semibold text-neutral-200">{translations[currentLang].modal_pen_title}</h3>
                </div>

            </div>
        </section>

        {/* Section 4: Hitam (Navbar Transparan) */}
        <section ref={sections.section4} data-theme="light" id="section4" className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-200">
            <h2 className="text-5xl font-bold mb-4 text-center text-neutral-700">{translations[currentLang].section4}</h2>
            <span className="text-black text-center max-w-lg">{translations[currentLang].placeholderText}</span>
        </section>

        {/* Section 5: Silver Terang (Navbar Solid) */}
        <section ref={sections.section5} data-theme="dark" id="section5" className="flex min-h-screen flex-col items-center justify-center p-24 bg-black text-white">
            <h2 className="text-5xl font-bold mb-4 text-center text-neutral-200">{translations[currentLang].section5}</h2>
            <span className="text-neutral-300 text-center max-w-lg">{translations[currentLang].placeholderText}</span>
        </section>

        {/* Section 6: Silver Terang (Navbar Solid) */}
        <section ref={sections.section6} data-theme="light" id="section6" className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-200 text-black">
            <h2 className="text-5xl font-bold mb-4 text-center text-neutral-700">{translations[currentLang].section6}</h2>
            <span className="text-black text-center max-w-lg">{translations[currentLang].placeholderText}</span>
        </section>
      </main>
      {/* Kirim state sebagai prop ke Footer */}
      <Footer currentLang={currentLang} />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={modalContent.title}>
        <p>{modalContent.description}</p>
      </Modal>
    </div>
  );
};