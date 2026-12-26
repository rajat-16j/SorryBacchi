import { PageShell, PageNav, SectionTitle, HeartDivider } from '../components/Shared';

const ROSE_IMG =
  'https://images.pexels.com/photos/776650/pexels-photo-776650.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function Letter() {
  return (
    <PageShell>
      <main className="max-w-2xl mx-auto px-6 pt-16 pb-8">
        <p className="font-sans text-xs uppercase tracking-[0.4em] text-rose-700/60 text-center">
          Chapter One
        </p>
        <h1 className="mt-4 font-script text-5xl sm:text-6xl text-rose-900 text-center">
          My letter to Bacchi
        </h1>
        <HeartDivider />

        <article className="mt-8 space-y-6 font-serif text-lg leading-relaxed text-rose-950/90">
          <p className="animate-fade-in-up">
            My dearest Bacchi, Kal jo hua hum safai nahi derhe
            Hum tumhara aansu rokne wala banna chahte
            Lekin mere wajah se tum royi kal
            
          </p>
          <p className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            Hum Boht kharab ladka hai boht hi kharab
            Humko baar baar nahi puchna chahiye tha ki tum kya feel kar rahi ho
            hum boht irritating hai na? 
            Hum abse kabhi tumko pareshan nahi krenge kabhi nahi
      
          </p>
          <p className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            Bacchi hum boht pyar krte hai tumse 
            lekin tum nahi krti hum iska pura respect karte hai
            Hum kal jabardasti nahi krrhe the tumhare sath
            bas behes m hum ek h cheez repeatedly puchne lage
            Hum boht gande hai hum jabardasti nahi krrhe the lekin
            humko maaf kardo , hum nahi chahe kabi tum roo mere karan
          </p>
          <p className="font-script text-4xl text-rose-700 text-right pt-2 animate-fade-in">
            — Yours, always, Bacchi
          </p>
        </article>

  
      </main>

      <PageNav current="Page 2 of 4" label="The promises I make" next="/promises" />
    </PageShell>
  );
}
