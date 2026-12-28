import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { playground } from '../data/portfolio.js';

export default function PlaygroundDetail() {
  const { slug } = useParams();
  const item = playground.find(entry => entry.slug === slug);

  if (!item) return <main className="not-found wrap"><span className="eyebrow">EXPLORATION NOT FOUND</span>
  <h1>This page is off the map.</h1>
  <Link to="/#playground" className="text-link">
  <ArrowLeft size={16} /> Back to the playground</Link></main>;

  return <main className="case-study wrap" id="top">
    <Link to="/#playground" className="back-link"><ArrowLeft size={15} /> UI/UX playground</Link>
    <div className="case-title">
      <div>
        <span className="eyebrow">DESIGN EXPLORATION / {item.kind}</span>
        <h1>{item.title}<em>.</em></h1>
        <p>{item.description || item.note}</p>
      </div>
      <div className="case-meta">
        <span>FOCUS</span>
        <b>{item.kind}</b></div></div>
    {item.image && <figure className="play-detail-cover">
      <img src={item.image} alt={item.alt || `${item.title} design exploration`} />
      <figcaption>{item.note}</figcaption>
    </figure>}
    {item.images?.length > 0 && <section className="case-screenshots" aria-label={`${item.title} design images`}>{item.images.map((image, index) => <figure key={image.src}>
      <img src={image.src} alt={image.alt || `${item.title} design view ${index + 1}`} loading="lazy" />{image.caption && <figcaption>{image.caption}</figcaption>}</figure>)}</section>}
    <section className="play-detail-summary"><span className="eyebrow">ABOUT THIS EXPLORATION</span><p>{item.description || item.note}</p></section>
    <div className="case-next"><span className="eyebrow">BACK TO THE COLLECTION</span><Link to="/#playground">More UI/UX explorations <ArrowUpRight size={20} /></Link></div>
  </main>;
}
