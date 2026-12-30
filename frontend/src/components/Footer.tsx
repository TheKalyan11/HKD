'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ADDRESS_SHORT, CONTACT_NUMBERS, EMAIL_ADDRESS, WHATSAPP_NUMBER } from '@/config/constants';

/* ─────────────────────────────────────────────
   Animated birds (Subtle gliding near spire)
───────────────────────────────────────────── */
const BirdSVG = ({ className = '', style = {} }: { className?: string, style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 60 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={style}
    aria-hidden="true"
  >
    <g className="bird-flap">
      <path className="wing" d="M30 15 Q18 2 2 8" stroke="#374151" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path className="wing" d="M30 15 Q42 2 58 8" stroke="#374151" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </g>
  </svg>
);

/* ─────────────────────────────────────────────
   Nav data
───────────────────────────────────────────── */
const NAV_COLS = [
  {
    title: 'About Us',
    links: [
      { label: 'Our Mission',    href: '/mission' },
      { label: 'Objectives',     href: '/objectives' },
      { label: 'Governance',     href: '/governance' },
      { label: 'Youth Programs', href: '/youth' },
    ],
  },
  {
    title: 'Activities',
    links: [
      { label: 'Gita Life Courses',  href: '/gita-life-course' },
      { label: 'Book Distribution',  href: '/book-distribution' },
      { label: 'Volunteer With Us',  href: '/volunteer' },
      { label: 'Challenge Yourself',  href: '/become-a-monk' },
    ],
  },
  {
    title: 'Gallery & Events',
    links: [
      { label: 'Daily Darshan',  href: '/daily-darshan' },
      { label: 'Photo Gallery',  href: '/gallery' },
      { label: 'Latest Blogs',   href: '/blog' },
      { label: 'Latest Events',  href: '/events' },
    ],
  },
  {
    title: 'Donate Now',
    links: [
      { label: 'Gau Seva',              href: '/gau-seva' },
      { label: 'Annadana Seva',         href: '/annadana-seva' },
      { label: 'Khichdi Prasadam Seva', href: '/khichdi-prasadam-seva' },
      { label: 'Ekadashi Seva',         href: '/ekadashi-seva' },
    ],
  },
];

/* ─────────────────────────────────────────────
   Footer Component
───────────────────────────────────────────── */
export function Footer() {
  const pathname = usePathname();

  if (pathname && (pathname.startsWith('/admin') || pathname.startsWith('/login'))) {
    return null;
  }

  return (
    <footer className="relative bg-[#faf8f5] pt-6 pb-3 overflow-hidden border-t border-[#eae4d5] font-sans">
      
      {/* Styles moved to globals.css for faster navigation */}

      {/* ── Background Temple (Clear & Crisp Artwork) ── */}
      <div className="absolute z-0 pointer-events-none select-none hidden lg:block transition-all duration-500 lg:w-[440px] xl:w-[560px] right-0 bottom-[56px]">
        <div className="relative w-full h-full">
          {/* Subtle gold ambient glow halo */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#eab308]/12 to-transparent blur-3xl rounded-full scale-95" />
          <Image
            src="/bottom_corner_side-removebg-preview.png"
            alt="Temple Illustration"
            width={560}
            height={560}
            className="w-full h-auto object-contain block transform origin-bottom hover:scale-[1.02] transition-transform duration-700"
            style={{
              mixBlendMode: 'multiply',
              opacity: 0.9,
              filter: 'sepia(0.5) saturate(1.4) brightness(0.95)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 22%)',
              maskImage: 'linear-gradient(to right, transparent 0%, black 22%)',
            }}
          />
        </div>
      </div>

      {/* ── Realistic Birds flying near temple spire ── */}
      <div className="hidden md:block absolute top-0 right-0 bottom-0 z-0 pointer-events-none select-none" style={{ width: '580px' }}>
        <div className="absolute bird-1" style={{ right: '14%', top: '14%', width: '48px' }}>
          <BirdSVG className="w-full h-auto" />
        </div>
        <div className="absolute bird-2" style={{ right: '21%', top: '21%', width: '48px' }}>
          <BirdSVG className="w-full h-auto" />
        </div>
      </div>

      {/* ── Main content (Wider container max-w-[1720px]) ── */}
      <div className="max-w-[1720px] mx-auto px-6 lg:px-10 relative z-10">
        
        <div className="flex flex-col lg:flex-row justify-start gap-8 lg:gap-10 xl:gap-12 mb-7">
          
          {/* Left Column: Brand Logo & Info */}
          <div className="w-full lg:w-[400px] xl:w-[440px] flex-shrink-0 text-left">
            <div className="mb-3.5">
              {/* Clean, border-less original logo-dehradun.jpg as shown in mockup */}
              <Image 
                src="/fh.webp" 
                alt="Srila Prabhupada's Hare Krishna Movement Dehradun Logo" 
                width={320}
                height={104}
                className="h-20 sm:h-24 w-auto object-contain block opacity-90 hover:opacity-100 transition-opacity duration-300"
                style={{ mixBlendMode: 'multiply' }}
              />
            </div>
            
            <div className="mb-4 space-y-3.5 text-left">
              <div>
                <span className="block text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#d4af37] mb-1">
                  Temple Address
                </span>
                <p className="text-[#3b2b2f] text-[17px] leading-snug font-medium">
                  {ADDRESS_SHORT.split(', ').map((part, index, array) => (
                    <React.Fragment key={index}>
                      {part}{index < array.length - 1 ? ',' : ''}{index === 0 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>

              <div>
                <span className="block text-[13px] font-extrabold uppercase tracking-[0.14em] text-[#d4af37] mb-1.5">
                  Phone &amp; Contacts
                </span>
                <div className="grid grid-cols-[auto_1fr] gap-x-3 sm:gap-x-4 gap-y-1 text-[14.5px] sm:text-[16px]">
                  {CONTACT_NUMBERS.map((contact, index) => (
                    <React.Fragment key={index}>
                      <span className="font-medium text-[#4a4a4a] sm:whitespace-nowrap">{contact.name}:</span>
                      <a
                        href={`tel:${contact.unformatted}`}
                        className="font-semibold text-[#072149] hover:text-[#0B5DB7] transition-colors whitespace-nowrap"
                      >
                        {contact.number}
                      </a>
                    </React.Fragment>
                  ))}

                  <span className="font-medium text-[#4a4a4a] pt-0.5 sm:whitespace-nowrap">Email:</span>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="font-semibold text-[#072149] hover:text-[#0B5DB7] transition-colors pt-0.5 break-all sm:break-normal sm:whitespace-nowrap"
                  >
                    {EMAIL_ADDRESS}
                  </a>
                </div>
              </div>
            </div>

            {/* Follow Us Social Links */}
            <div className="mt-4 text-left hkd-follow-social">
              <style dangerouslySetInnerHTML={{ __html: `
                .hkd-follow-social ul.example-2 {
                  list-style: none;
                  display: flex;
                  justify-content: flex-start;
                  align-items: center;
                  margin: 0;
                  padding: 0;
                }
                .hkd-follow-social .example-2 .icon-content {
                  margin: 0 10px;
                  position: relative;
                }
                .hkd-follow-social .example-2 .icon-content:first-child {
                  margin-left: 0;
                }
                .hkd-follow-social .example-2 .icon-content .tooltip {
                  position: absolute;
                  top: -30px;
                  left: 50%;
                  transform: translateX(-50%);
                  color: #fff;
                  padding: 6px 10px;
                  border-radius: 5px;
                  opacity: 0;
                  visibility: hidden;
                  font-size: 14px;
                  white-space: nowrap;
                  pointer-events: none;
                  z-index: 20;
                  transition: all 0.3s ease;
                }
                .hkd-follow-social .example-2 .icon-content:hover .tooltip {
                  opacity: 1;
                  visibility: visible;
                  top: -50px;
                }
                .hkd-follow-social .example-2 .icon-content a {
                  position: relative;
                  overflow: hidden;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  width: 50px;
                  height: 50px;
                  border-radius: 50%;
                  color: #4d4d4d;
                  background-color: #fff;
                  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
                  transition: all 0.3s ease-in-out;
                }
                .hkd-follow-social .example-2 .icon-content a:hover {
                  box-shadow: 3px 2px 45px 0px rgb(0 0 0 / 12%);
                  color: white;
                }
                .hkd-follow-social .example-2 .icon-content a svg {
                  position: relative;
                  z-index: 1;
                  width: 28px;
                  height: 28px;
                }
                .hkd-follow-social .example-2 .icon-content a .filled {
                  position: absolute;
                  top: auto;
                  bottom: 0;
                  left: 0;
                  width: 100%;
                  height: 0;
                  background-color: #000;
                  transition: all 0.3s ease-in-out;
                }
                .hkd-follow-social .example-2 .icon-content a:hover .filled {
                  height: 100%;
                }
                .hkd-follow-social .example-2 .icon-content a[data-social="whatsapp"] .filled,
                .hkd-follow-social .example-2 .icon-content a[data-social="whatsapp"] ~ .tooltip {
                  background-color: #128c7e;
                }
                .hkd-follow-social .example-2 .icon-content a[data-social="facebook"] .filled,
                .hkd-follow-social .example-2 .icon-content a[data-social="facebook"] ~ .tooltip {
                  background-color: #3b5998;
                }
                .hkd-follow-social .example-2 .icon-content a[data-social="instagram"] .filled,
                .hkd-follow-social .example-2 .icon-content a[data-social="instagram"] ~ .tooltip {
                  background: linear-gradient(45deg, #405de6, #5b51db, #b33ab4, #c135b4, #e1306c, #fd1f1f);
                }
                .hkd-follow-social .example-2 .icon-content a[data-social="youtube"] .filled,
                .hkd-follow-social .example-2 .icon-content a[data-social="youtube"] ~ .tooltip {
                  background-color: #ff0000;
                }
              ` }} />
              <h4 className="font-extrabold text-[#072149] text-[15px] tracking-[0.14em] mb-3 uppercase text-left">
                Follow Us
              </h4>
              <div className="ml-6 sm:ml-10">
                <ul className="example-2">
                  <li className="icon-content">
                    <a
                      data-social="whatsapp"
                      aria-label="Whatsapp"
                      href={`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=Hare%20Krishna!%20I%20would%20like%20to%20know%20more%20about%20Hare%20Krishna%20Movement%20Dehradun.`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="filled" />
                      <svg xmlSpace="preserve" viewBox="0 0 24 24" className="bi bi-whatsapp" fill="currentColor" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
                        <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                    </a>
                    <div className="tooltip">Whatsapp</div>
                  </li>
                  <li className="icon-content">
                    <a
                      data-social="facebook"
                      aria-label="Facebook"
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="filled" />
                      <svg xmlSpace="preserve" viewBox="0 0 24 24" className="bi bi-facebook" fill="currentColor" height={24} width={24} xmlns="http://www.w3.org/2000/svg">
                        <path fill="currentColor" d="M23.9981 11.9991C23.9981 5.37216 18.626 0 11.9991 0C5.37216 0 0 5.37216 0 11.9991C0 17.9882 4.38789 22.9522 10.1242 23.8524V15.4676H7.07758V11.9991H10.1242V9.35553C10.1242 6.34826 11.9156 4.68714 14.6564 4.68714C15.9692 4.68714 17.3424 4.92149 17.3424 4.92149V7.87439H15.8294C14.3388 7.87439 13.8739 8.79933 13.8739 9.74824V11.9991H17.2018L16.6698 15.4676H13.8739V23.8524C19.6103 22.9522 23.9981 17.9882 23.9981 11.9991Z" />
                      </svg>
                    </a>
                    <div className="tooltip">Facebook</div>
                  </li>
                  <li className="icon-content">
                    <a
                      data-social="instagram"
                      aria-label="Instagram"
                      href="https://www.instagram.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="filled" />
                      <svg xmlSpace="preserve" viewBox="0 0 16 16" className="bi bi-instagram" fill="currentColor" height={16} width={16} xmlns="http://www.w3.org/2000/svg">
                        <path fill="currentColor" d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                      </svg>
                    </a>
                    <div className="tooltip">Instagram</div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Columns: Links with Gold Underline */}
          <div className="w-full lg:flex-1 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 xl:gap-x-8 gap-y-8 lg:pr-[60px] xl:pr-[130px]">
              {NAV_COLS.map((col) => (
                <div key={col.title}>
                  <h4 className="font-extrabold text-[#072149] text-[16px] uppercase tracking-[0.12em]">
                    {col.title}
                  </h4>
                  {/* Horizontal Gold Line under Header */}
                  <div className="w-10 h-[2.5px] bg-[#d4af37] rounded-full mt-1.5 mb-3" />
                  
                  <ul className="space-y-2">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="group inline-flex items-center text-[17px] font-medium text-[#4a4a4a] hover:text-[#072149] transition-all duration-200"
                        >
                          <span className="w-0 group-hover:w-2.5 h-[1.5px] bg-[#d4af37] mr-0 group-hover:mr-2 transition-all duration-200 rounded-full" />
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          
        </div>

        {/* ── Bottom Bar ── */}
        <div className="border-t border-[#e5dfd3] pt-4 pb-1 flex flex-col md:flex-row items-center justify-between gap-4 text-[14.5px] text-[#5c6470] font-normal w-full">
          <div className="flex flex-wrap items-center justify-center md:justify-start md:pl-16 lg:pl-20 gap-x-3 gap-y-1 text-center md:text-left">
            <span>
              © {new Date().getFullYear()} Hare Krishna Movement Dehradun. All rights reserved.
            </span>
            <span className="text-[#d1d5db] hidden sm:inline select-none">|</span>
            <span>Designed by Kalyan</span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2">
            <Link
              href="/privacy"
              className="underline underline-offset-4 decoration-[#5c6470]/60 hover:text-[#072149] hover:decoration-[#072149] transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="underline underline-offset-4 decoration-[#5c6470]/60 hover:text-[#072149] hover:decoration-[#072149] transition-colors duration-200"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/refund-policy"
              className="underline underline-offset-4 decoration-[#5c6470]/60 hover:text-[#072149] hover:decoration-[#072149] transition-colors duration-200"
            >
              Refund Policy
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
