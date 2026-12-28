import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../data/portfolio.js';

const links = [['Home', '/'], ['About', '/#about'], ['Projects', '/#projects'], ['Playground', '/#playground'], ['Contact', '/#contact']];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-wrap">
    <Link className="brand" to="/" aria-label={`${profile.name} home`} onClick={() => setOpen(false)}>
    <span className="brand-mark">{profile.shortName}</span>
    <span>{profile.name}</span></Link>
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
      {links.map(([label, href]) => <NavLink key={label} to={href} onClick={() => setOpen(false)}>{label}</NavLink>)}
      <a className="nav-cta" href="/#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
    </nav>
  </div></header>;
}

export function Footer() {
  return <footer className="footer">
    <div>
      <span className="footer-dot" /> Developer + UI/UX Designer</div>
      <span>Designed & built with care · {new Date().getFullYear()}</span>
      <a href="#top" className="back-top">Back to top ↑</a></footer>;
}
