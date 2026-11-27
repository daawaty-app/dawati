'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
const SEL = '.f,.pv,.st,h2,.sub,.doc > *,.faq details';
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    document.documentElement.classList.add('rv-on');
    const els = [...document.querySelectorAll(SEL)];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el, i) => { el.setAttribute('data-rv', ''); el.style.setProperty('--d', (el.classList.contains('f') ? (i % 3) * 0.12 : 0) + 's'); io.observe(el); });
    const hd = document.querySelector('.hd');
    const on = () => hd && hd.classList.toggle('scrolled', window.scrollY > 8);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', on); };
  }, [path]);
  return null;
}
