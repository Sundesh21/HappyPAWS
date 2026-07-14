import { css } from '../lib';
import { BLOG_POSTS } from '../data';
import ImgSlot from '../components/ImgSlot';

export default function Blog() {
  return (
    <main style={css('max-width:1280px;margin:0 auto;padding:48px 32px 80px')}>
      <div style={css('text-align:center;margin-bottom:40px')}>
        <div style={css('font:600 17px Poppins,sans-serif;color:#F5B800')}>The HappyPaws blog</div>
        <h1 style={css("margin:8px 0 0;font:800 46px 'Fredoka',sans-serif;color:#22264B")}>Tips, tails &amp; treats</h1>
      </div>
      <div style={css('display:grid;grid-template-columns:repeat(3,1fr);gap:24px')}>
        {BLOG_POSTS.map((post, i) => (
          <div key={i} className="hp-blog" style={css('background:#fff;border:1.5px solid #ECEEF6;border-radius:20px;overflow:hidden;cursor:pointer')}>
            <div style={css('position:relative;aspect-ratio:16/10;background:#F7F8FC')}><ImgSlot label={post.hint} src={post.img} /></div>
            <div style={css('padding:22px')}>
              <div style={css('font:800 11px Poppins,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#F5B800;margin-bottom:8px')}>{post.tag}</div>
              <h3 style={css("margin:0 0 8px;font:800 20px 'Fredoka',sans-serif;line-height:1.25;color:#22264B")}>{post.title}</h3>
              <p style={css('margin:0 0 14px;font:600 14px Poppins,sans-serif;line-height:1.6;color:#5A5F7D')}>{post.excerpt}</p>
              <div style={css('font:700 12px Poppins,sans-serif;color:#9AA0BF')}>{post.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
