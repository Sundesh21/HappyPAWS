import { css } from '../lib';
import ImgSlot from '../components/ImgSlot';

export default function About() {
  return (
    <main>
      <section style={css('background:#E9ECF8')}>
        <div style={css('max-width:1280px;margin:0 auto;padding:70px 32px;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center')}>
          <div>
            <div style={css('font:600 17px Poppins,sans-serif;color:#F5B800')}>Our story</div>
            <h1 style={css("margin:10px 0 18px;font:800 50px 'Fredoka',sans-serif;line-height:1.06;color:#22264B")}>Made by pet parents, for pet parents</h1>
            <div style={css('margin:0;font:600 17px Poppins,sans-serif;line-height:1.7;color:#5A5F7D')}>
              <p>At <strong>HappyPaws</strong>, we believe that pets are more than companions, they're family. That's why we're dedicated to making pet parenting easier, more enjoyable, and filled with love.</p>
              <p>Our mission is to provide pet owners with a trusted online destination where they can find high-quality food, toys, grooming essentials, accessories, healthcare products, and everything their furry friends need to live happy, healthy lives. Every product in our store is carefully selected from trusted brands to ensure the best for your beloved pets.</p>
            </div>
          </div>
          <div style={css('position:relative;aspect-ratio:4/3;border-radius:24px;overflow:hidden')}><ImgSlot label="Team + pets photo" src="uploads/petparents2.avif" /></div>
        </div>
      </section>
      <section style={css('max-width:1280px;margin:0 auto;padding:70px 32px')}>
        <div style={css('display:grid;grid-template-columns:repeat(4,1fr);gap:24px;text-align:center')}>
          {[['40k+', 'Happy pets fed'], ['4.9★', 'Average rating'], ['100%', 'Natural ingredients'], ['12', 'Vets on our team']].map((s, i) => (
            <div key={i} style={css('background:#F7F8FC;border-radius:20px;padding:32px 20px')}><div style={css("font:800 38px 'Fredoka',sans-serif;color:#22264B")}>{s[0]}</div><div style={css('font:700 14px Poppins,sans-serif;color:#9AA0BF')}>{s[1]}</div></div>
          ))}
        </div>
        <div style={css('display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:48px')}>
          {[['🥩', 'Real food first', 'Named proteins are always ingredient #1. No meals, no mystery fillers.'], ['🩺', 'Vet-formulated', 'Every recipe is developed and reviewed by our in-house veterinary team.'], ['🌱', 'Kind to the planet', 'Recyclable packaging and carbon-neutral delivery on every order.']].map((c, i) => (
            <div key={i} style={css('border:1.5px solid #ECEEF6;border-radius:20px;padding:30px')}><div style={css('font-size:30px;margin-bottom:12px')}>{c[0]}</div><h3 style={css("margin:0 0 8px;font:800 20px 'Fredoka',sans-serif")}>{c[1]}</h3><p style={css('margin:0;font:600 14px Poppins,sans-serif;line-height:1.6;color:#5A5F7D')}>{c[2]}</p></div>
          ))}
        </div>
      </section>
    </main>
  );
}
