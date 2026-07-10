import { useRef } from 'react';
import { section, eyebrow, sectionTitle, sectionDesc } from '../utils/tw';
import donation1 from "../assets/donation/A.webp";
import donation2 from "../assets/donation/B.webp";
import donation3 from "../assets/donation/C.webp";
import donation4 from "../assets/donation/D.webp";

const csrData: { img: string; title: string; desc: string; pos?: string }[] = [
  { img: donation3, title: 'Blood Donation Camp', desc: 'Regular blood donation drives with hundreds of student volunteers saving lives in the community' },
  { img: donation4, title: 'NCC', desc: 'National Cadet Corps unit developing discipline, leadership and national service among students', pos: 'center 15%' },
  { img: donation1, title: 'Arpan', desc: 'Community outreach initiative providing educational support and resources to underprivileged children' },
  { img: donation2, title: 'Plantation Drive', desc: 'Thousands of trees planted annually as part of our commitment to environmental sustainability' }
];

// Interior seams are cut on a slant so panels interlock; the outermost edges stay
// straight. Matches the compensated `.csr-panel` width in index.css (assumes N=4).
const SLANT_INSET = 28;
const N = csrData.length;

const clipFor = (i: number) => {
  const left = i === 0 ? '0' : `${SLANT_INSET}px`;
  const right = i === N - 1 ? '100%' : `calc(100% - ${SLANT_INSET}px)`;
  return `polygon(${left} 0, 100% 0, ${right} 100%, 0 100%)`;
};

const CSR = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section className="bg-gradient-to-r from-white via-[#dcc7c7] to-white overflow-hidden">
      <div className={`${section} `} id="csr">
        <div className="mb-14 reveal">
          <div className={`${eyebrow} !text-[#1b4c7f] before:!bg-[#C11E24]`}>Social Responsibility</div>
          <h2 className={`${sectionTitle}`}>CSR Initiatives<span className="text-[#C11E24]"> Giving Back to Society</span></h2>
          <p className={`${sectionDesc}`}>
            Education at SRMCEM extends beyond classrooms. Through blood donation drives, National Cadet Corps (NCC), environmental campaigns, rural outreach programmes and social awareness initiatives, students develop leadership, responsibility and compassion. These experiences help shape socially responsible engineers and professionals who contribute positively to society while building successful careers.        </p>
        </div>

        <div className="relative reveal">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scroll(-1)}
            className="absolute -left-4 top-[140px] -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow-hover border border-[rgba(15,47,87,0.10)] grid place-items-center text-navy-mid hover:bg-navy-mid hover:text-white transition-colors duration-300 max-[560px]:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scroll(1)}
            className="absolute -right-4 top-[140px] -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow-hover border border-[rgba(15,47,87,0.10)] grid place-items-center text-navy-mid hover:bg-navy-mid hover:text-white transition-colors duration-300 max-[560px]:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M9 6l6 6-6 6" /></svg>
          </button>

          <div ref={trackRef} className="overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory">
            <div className="flex rounded-xl overflow-hidden shadow-soft min-w-full">
              {csrData.map((item, i) => (
                <div
                  key={i}
                  className={`csr-panel group relative flex-none h-[280px] max-[560px]:h-[240px] snap-start overflow-hidden transition-[filter] duration-300 hover:brightness-110 ${i !== 0 ? '-ml-7' : ''}`}
                  style={{ ['--csr-clip' as string]: clipFor(i) }}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: item.pos ?? 'center' }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,47,87,0)_50%,rgba(15,47,87,0.65)_100%)]" />
                </div>
              ))}
            </div>

            <div className="relative mt-[3px] min-w-full">
              <div className="absolute inset-0 rounded-b-xl shadow-card bg-white" aria-hidden />
              <div className="relative flex divide-x divide-[rgba(15,47,87,0.08)] rounded-b-xl overflow-hidden">
                {csrData.map((item, i) => (
                  <div key={i} className="flex-none w-1/4 max-[900px]:w-1/2 max-[560px]:w-full px-5 py-6 text-center">
                    <div className="font-serif font-bold text-[15px] text-ink">{item.title}</div>
                    <span className="block w-9 h-[3px] bg-[#C11E24] mx-auto mt-3" aria-hidden />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CSR;
