import { Heart, Sparkles } from 'lucide-react';
import { Link } from '../components/Link';
import { PageShell, FloatingHearts } from '../components/Shared';

const HERO_IMG =
  'https://images.pexels.com/photos/1024963/pexels-photo-1024963.jpeg?auto=compress&cs=tinysrgb&w=1600';

export default function Home() {
  return (
    <PageShell>
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-16">
        <FloatingHearts count={18} />

        <div className="animate-fade-in">
          <span className="inline-flex items-center gap-2 font-sans text-xs sm:text-sm uppercase tracking-[0.4em] text-rose-700/70 bg-white/60 backdrop-blur px-5 py-2 rounded-full shadow-sm">
            <Sparkles className="w-4 h-4" />
            A message written just for you
          </span>
        </div>

        <h1
          className="mt-10 font-script text-6xl sm:text-8xl text-rose-900 animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          I'm Sorry, Bacchi
        </h1>

        <p
          className="mt-6 font-serif text-xl sm:text-2xl text-rose-950/80 max-w-xl text-balance animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          Bacchi, I know the words hurt yesterday. 
          
        </p>

        <div
          className="mt-12 animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          <Link
            href="/letter"
            className="group inline-flex items-center gap-3 bg-rose-500 hover:bg-rose-600 text-white font-sans font-medium text-lg px-10 py-5 rounded-full shadow-xl shadow-rose-300/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-rose-400/50"
          >
            <Heart className="w-5 h-5 animate-heartbeat" fill="currentColor" />
            Start reading
          </Link>
        </div>


        <p className="mt-10 font-sans text-sm text-rose-900/50 tracking-wide animate-floaty">
          four little pages, one big heart
        </p>
      </div>
    </PageShell>
  );
}
