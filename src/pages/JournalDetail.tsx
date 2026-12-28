import { Link } from 'react-router-dom';
import { Reveal, type Variants } from '../anim';
import { POSTS } from '../data';

const EASE = [0.22, 1, 0.36, 1] as const;

export default function JournalDetail({ slug }: { slug: string }) {
  const idx = POSTS.findIndex((p) => p.slug === slug);
  const post = POSTS[idx];
  if (!post) {
    return (
      <div className="page wrap section-pad">
        <p>Story not found.</p>
        <Link to="/journal" className="btn-link" style={{ marginTop: 20, display: 'inline-block' }}>Back to Journal</Link>
      </div>
    );
  }

  const prev = POSTS[(idx - 1 + POSTS.length) % POSTS.length];
  const next = POSTS[(idx + 1) % POSTS.length];

  const variants: Variants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };

  return (
    <div className="page">
      <div className="wrap section-pad" style={{ paddingBottom: 0 }}>
        <Link to="/journal" className="back-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
          Back to Journal
        </Link>

        <article className="article">
          <Reveal>
            <div className="meta">
              <span className="cat">{post.cat}</span>
              <span className="dot" style={{ color: 'var(--muted)' }}>·</span>
              <span className="date">{post.date}</span>
            </div>
            <h1>{post.title}</h1>
            <p className="standfirst">{post.excerpt}</p>
          </Reveal>
          <Reveal variants={{ hidden: { opacity: 0, y: 40, scale: 0.99 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } } }}>
            <img className="hero-img" src={post.img} alt={post.title} />
          </Reveal>

          <div className="prose">
            {post.body.map((b, i) => (
              <Reveal key={i} variants={variants}>
                {b.h && <h2>{b.h}</h2>}
                <p>{b.p}</p>
              </Reveal>
            ))}
          </div>
        </article>

        <div className="prev-next">
          <Link to={`/journal/${prev.slug}`}>
            <span className="k">Previous Story</span>
            <span className="t">{prev.title}</span>
          </Link>
          <Link to={`/journal/${next.slug}`} style={{ textAlign: 'right', alignItems: 'flex-end' }}>
            <span className="k">Next Story</span>
            <span className="t">{next.title}</span>
          </Link>
        </div>

        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <Link to="/menu" className="btn btn-lime">Discover Our Menu</Link>
        </div>
      </div>
    </div>
  );
}
