import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Link } from '../components/Link';
import { PageShell, FloatingHearts, HeartDivider } from '../components/Shared';

const SUNSET_IMG =
  'https://images.pexels.com/photos/22938527/pexels-photo-22938527.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function ForgiveMe() {
  const [forgiven, setForgiven] = useState(false);
  const [noPos, setNoPos] = useState(0);

  const noSpots = [
    'translate-x-0',
    'translate-x-16 translate-y-3',
    '-translate-x-14 -translate-y-2',
    'translate-x-8 -translate-y-6',
    '-translate-x-20 translate-y-5',
    'translate-x-24 -translate-y-4',
  ];

  return (
    <PageShell>
      <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20">
        <FloatingHearts count={20} />

        <p className="font-sans text-xs uppercase tracking-[0.4em] text-rose-700/60">
          The final page
        </p>
        <h1 className="mt-4 font-script text-5xl sm:text-7xl text-rose-900 text-balance animate-fade-in-up">
          Bacchi, will you forgive me?
        </h1>

        {!forgiven ? (
          <>
            <p
              className="mt-8 max-w-lg font-serif text-lg leading-relaxed text-rose-950/85 animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              Bacchi, I am really sorry for what I said yesterday. I know it hurt you, and I
                want to make it right.
              Hum jante hai tum maaf nahi krogi kabhi,
              Hum Isi Layak nahi hai, lekin hum fir bhi maafi mangte hai.
            </p>

            <div
              className="mt-14 flex flex-wrap items-center justify-center gap-6 animate-fade-in-up"
              style={{ animationDelay: '0.4s' }}
            >
              <button
                onClick={() => setForgiven(true)}
                className="group inline-flex items-center gap-3 bg-rose-500 hover:bg-rose-600 text-white font-sans font-medium text-lg px-10 py-5 rounded-full shadow-xl shadow-rose-300/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <Heart className="w-5 h-5 transition-transform group-hover:scale-125" fill="currentColor" />
                Yes, I forgive you
              </button>
              <button
                onClick={() => setNoPos((p) => (p + 1) % noSpots.length)}
                className={`font-sans text-rose-950/70 bg-white/80 border border-rose-200 px-8 py-5 rounded-full shadow-sm transition-all duration-300 hover:bg-white ${noSpots[noPos]}`}
              >
                Not yet
              </button>
            </div>
          </>
        ) : (
          <div className="animate-fade-in">
            <HeartDivider />
            <p className="mt-6 max-w-lg font-serif text-2xl leading-relaxed text-rose-900 text-balance">
              Thank you, My Bacchi. I promise to deserve it — today,
              tomorrow, and every day after that.
            </p>
            <Link
              href="/"
              className="mt-12 inline-block font-sans text-sm uppercase tracking-[0.3em] text-rose-700/70 hover:text-rose-800 transition-colors underline underline-offset-8 decoration-rose-300"
            >
              Read it again from the start
            </Link>
          </div>
        )}
      </main>
    </PageShell>
  );
}
