import { Heart, Handshake, Ear, Sunrise } from 'lucide-react';
import { PageShell, PageNav, SectionTitle, HeartDivider } from '../components/Shared';

const CANDLE_IMG =
  'https://images.pexels.com/photos/6822851/pexels-photo-6822851.jpeg?auto=compress&cs=tinysrgb&w=1200';

const promises = [
  {
    icon: Ear,
    title: 'kabhi nahi',
    text: 'Tum udas mat hona hum wada krte hai hum tang nahi krunga bacchi',
  },
  {
    icon: Sunrise,
    title: 'Hamesha',
    text: 'Tumko kabhi bhi lage tum problem me ho humko bolna jo manti ho wohi samjh ke bolna hum fat se aajayenge',
  },
  {
    icon: Heart,
    title: 'Zarur',
    text: 'ye mat sochna hum chod ke ja rhe hum hmesha utna hi pyr krenge tumse har din lekin hm rhenge to tum pareshan hote rhegi',
  },
  {
    icon: Handshake,
    title: 'Ek request',
    text: 'Hum jo paisa diye hai tumko, wo tmhre birthday ke liye jama kr rhe the, tmko mera kasm kabhi kuch mani hogi to return mat krna, apne birthday me khrch krna humko khushi hoga, tension mat lo hum itne bhi kharab nahi h tumko bad badnam krenge aisa soche bhi to usi time hum totla ho jaye nipat jaye turant isiliye pls usko return mat krna, humko khushi hoga tumhare birthday me tumhara smile dekhke',
  },
];

export default function Promises() {
  return (
    <PageShell>
      <main className="max-w-2xl mx-auto px-6 pt-16 pb-8">
        <p className="font-sans text-xs uppercase tracking-[0.4em] text-rose-700/60 text-center">
          Chapter Two
        </p>
        <h1 className="mt-4 font-script text-5xl sm:text-6xl text-rose-900 text-center">
          Last Baar sorry
        </h1>
        <HeartDivider />

        <p className="mt-6 font-serif text-lg leading-relaxed text-rose-950/90 text-center animate-fade-in">
          An apology without change is just words on a page. So here is what
          changes, starting today — not promises for someday, but promises for
          right now.
        </p>

        <div className="mt-10 grid gap-5">
          {promises.map((p, i) => (
            <div
              key={p.title}
              className="bg-white/70 backdrop-blur rounded-2xl p-6 shadow-md shadow-rose-100 border border-rose-100 hover:shadow-lg hover:shadow-rose-200/70 hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-rose-100 text-rose-500">
                  <p.icon className="w-5 h-5" />
                </span>
                <SectionTitle>{p.title}</SectionTitle>
              </div>
              <p className="mt-4 font-serif text-base leading-relaxed text-rose-950/80">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 font-serif text-lg leading-relaxed text-rose-950/90 animate-fade-in">
          And one promise more, the biggest one: Hum tmhre peeche bhi waise hi tumko protect krenge
          pls kabhi mat sochna ki hm kuch glt kiye tmhre sath aise kiye to hai lekin mera intention nahi tha
          hmesha khush rho meri bacchi, Bye Bye. Tmhra pagalchatta (kaluwa)
          always, Bacchi.
        </p>

      </main>

      <PageNav current="Page 3 of 4" label="One last thing" next="/forgive-me" />
    </PageShell>
  );
}
