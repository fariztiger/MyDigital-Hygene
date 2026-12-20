import { useEffect, useState, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Phone,
  Menu,
  X,
  ShieldCheck,
  ShieldAlert,
  ClipboardCheck,
  ChevronDown,
  Share2,
  Download,
  Search,
  AlertTriangle,
  Check,
  Play,
  RotateCcw,
  Award,
  BadgeCheck,
  VolumeX,
  ClosedCaption,
  Info,
} from "lucide-react";
import { Motion } from "./Embers";
import {
  nav,
  mule,
  sources,
  stats,
  scams,
  jurus,
  habits,
  questions,
  steps,
} from "./data";

function Brand() {
  return (
    <a href="#utama" className="brand">
      <img
        src="/logo.png"
        width="65"
        height="65"
        alt="Lambang pendekar Malaysia"
      />
      <span>
        Digital Hygiene<small>Semak Dulu, Klik Kemudian</small>
      </span>
    </a>
  );
}
function Hotline() {
  return (
    <a href="tel:997" className="btn gold hotline">
      <Phone size={20} fill="currentColor" />
      <span>Talian NSRC 997</span>
    </a>
  );
}
function Header() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("utama");
  const burger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[data-nav]"),
    );
    const update = () => {
      let name = "utama";
      for (const section of sections)
        if (section.getBoundingClientRect().top <= 160)
          name = section.dataset.nav!;
      setActive(name);
    };
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          burger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap flex items-center justify-between"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <button
          ref={burger}
          className="burger"
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <Hotline />
      </div>
    </header>
  );
}
function Hero() {
  return (
    <section className="hero pattern" id="utama" data-nav="utama">
      <div className="embers" id="bara" aria-hidden="true" />
      <div className="wrap stage">
        <div className="intro">
          <div className="badge">
            <ShieldCheck size={18} />
            KEMPEN KESEDARAN DIGITAL HYGIENE - UNTUK RAKYAT MALAYSIA
          </div>
          <h1>
            Semak Dulu,
            <br />
            <span>Klik Kemudian</span>
          </h1>
          <p>
            Tenang, berhenti 30 saat dan semak sebelum bertindak. Kenali taktik
            penipuan dalam talian supaya wang dan akaun anda kekal selamat.
          </p>
          <div className="actions">
            <a className="btn gold" href="#kuiz">
              <ClipboardCheck size={22} />
              Uji Pengetahuan Anda
              <ArrowRight size={19} />
            </a>
            <a className="btn secondary" href="#taktik">
              <ShieldAlert size={22} />
              Ketahui Taktik Scam
            </a>
          </div>
          <div className="initiative">
            <BadgeCheck size={18} />
            Inisiatif bebas - Digital Hygiene
          </div>
        </div>
        <img
          className="art"
          fetchPriority="high"
          src="/perisai.webp"
          width="1024"
          height="1024"
          alt="Telefon pintar dilindungi perisai emas dengan tanda semak"
        />
        <Motion />
      </div>
    </section>
  );
}
function Stats() {
  return (
    <div className="wrap stats" aria-label="Statistik penipuan">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(([Icon, n, body, source]) => (
          <article className="card" key={n}>
            <div className="figure">
              <Icon />
              {n}
            </div>
            <p>{body}</p>
            <small>Sumber: {source}</small>
          </article>
        ))}
      </div>
      <small className="footnote">
        <Info size={15} />
        Angka terkini setakat tarikh penerbitan.
      </small>
    </div>
  );
}
function Share({
  id,
  text,
  label,
}: {
  id: string;
  text: string;
  label: string;
}) {
  const [status, setStatus] = useState("");
  const url = location.href.split("#")[0] + "#" + id;
  async function share() {
    setStatus("");
    if (navigator.share) {
      try {
        await navigator.share({ url, title: "Digital Hygiene", text });
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(
        id === "kuiz" ? text + " " + url : url,
      );
      setStatus("Pautan telah disalin.");
    } catch {
      setStatus("Salin pautan ini: " + url);
    }
  }
  return (
    <div>
      <button className="btn secondary" onClick={share}>
        <Share2 size={20} />
        {label}
      </button>
      <div className="notice" role="status">
        {status}
      </div>
    </div>
  );
}
function Checklist() {
  const [checked, setChecked] = useState<boolean[]>(habits.map(() => false));
  const total = checked.filter(Boolean).length;
  return (
    <section className="band tint" id="semak" data-nav="semak">
      <div className="wrap narrow">
        <h2>
          Senarai Semak <span>Digital Hygiene</span>
        </h2>
        <div className="grid gap-3">
          {habits.map(([Icon, title, body], i) => (
            <label
              className={"card habit " + (checked[i] ? "done" : "")}
              key={title}
            >
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() =>
                  setChecked(checked.map((v, j) => (i === j ? !v : v)))
                }
              />
              <Icon className="accent" />
              <span>
                <b>{title}</b>
                {body}
              </span>
              <small>{checked[i] ? "Diamalkan" : "Belum ditanda"}</small>
            </label>
          ))}
        </div>
        <div className="score" aria-live="polite">
          <strong>Skor Digital Hygiene: {total} daripada 6 amalan</strong>
          <progress max={6} value={total} aria-label="Amalan yang ditanda" />
          {total === 6 && (
            <p>
              Bagus! Teruskan. Tiada sesiapa 100% kebal, kekalkan berwaspada.
            </p>
          )}
        </div>
        <div className="actions justify-center">
          <a href="#kad" className="btn gold">
            Ketahui Taktik Scam
            <ArrowRight size={19} />
          </a>
          <Share
            id="semak"
            label="Kongsi Senarai Semak"
            text="Jom semak amalan Digital Hygiene anda."
          />
        </div>
      </div>
    </section>
  );
}
function Guides() {
  return (
    <section className="band wrap" id="kad" data-nav="taktik">
      <h2>
        Kad Taktik <span>Penipuan Terkini</span>
      </h2>
      <div className="tiles guides">
        {scams.map(([, title, , how, warnings, action], i) => (
          <article key={title} className="card guide" id={"kad-" + i}>
            <img
              loading="lazy"
              src={"/taktik-" + i + ".webp"}
              width="416"
              height="416"
              alt={"Ilustrasi " + title.toLowerCase()}
            />
            <h3>{title}</h3>
            <b>Bagaimana ia berlaku</b>
            <p>{how}</p>
            <details>
              <summary>
                Ketahui Taktik <ChevronDown size={19} />
              </summary>
              <b className="warning">
                <AlertTriangle size={19} />
                Tanda merah
              </b>
              <ul>
                {warnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <b>Jurus tangkis</b>
              <p>{action}</p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
function Quiz() {
  const [index, setIndex] = useState(0),
    [choice, setChoice] = useState(-1),
    [score, setScore] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const [q, answers, right, explain] = questions[index] || questions[0];
  const done = index === questions.length;
  const level =
    score >= 7 ? "Tok Guru" : score >= 4 ? "Pendekar" : "Anak Murid";
  function next(i: number) {
    setIndex(i);
    setChoice(-1);
    if (!i) setScore(0);
    requestAnimationFrame(() => {
      title.current?.focus({ preventScroll: true });
      document.getElementById("kuiz")?.scrollIntoView();
    });
  }
  return (
    <section id="kuiz" className="band tint" data-nav="">
      <div className="wrap narrow">
        <h2>
          Uji <span>Pengetahuan Anda</span>
        </h2>
        <div className="card quiz">
          {done ? (
            <div className="text-center">
              <Award size={60} className="mx-auto accent" />
              <h3 tabIndex={-1} ref={title}>
                {level}
              </h3>
              <p>Anda menjawab {score} daripada 8 soalan dengan betul.</p>
              <div className="actions justify-center">
                <button className="btn gold" onClick={() => next(0)}>
                  <RotateCcw />
                  Cuba Lagi
                </button>
                <Share
                  id="kuiz"
                  label="Kongsi Keputusan"
                  text={`Tahap saya: ${level} (${score}/8) dalam kuiz Digital Hygiene. Jom cuba!`}
                />
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap justify-between gap-2 accent">
                <b>Mesej ni scam ke?</b>
                <span>Soalan {index + 1} / 8</span>
              </div>
              <h3 tabIndex={-1} ref={title}>
                {q}
              </h3>
              {answers.map((answer, i) => (
                <button
                  key={answer}
                  disabled={choice !== -1}
                  className={
                    "answer " +
                    (choice === -1
                      ? ""
                      : right === i
                        ? "correct"
                        : i === choice
                          ? "wrong"
                          : "")
                  }
                  onClick={() => {
                    setChoice(i);
                    if (i === right) setScore(score + 1);
                  }}
                >
                  <b>{String.fromCharCode(65 + i)}</b>
                  {answer}
                  {choice !== -1 &&
                    (i === right ? <Check /> : i === choice ? <X /> : null)}
                </button>
              ))}
              <div aria-live="polite">
                {choice !== -1 && (
                  <div className="feedback">
                    <b>
                      {choice === right
                        ? "Betul!"
                        : "Jawapan yang lebih selamat: " + answers[right] + "."}
                    </b>{" "}
                    {explain}
                    <div>
                      <button
                        className="btn gold mt-5"
                        onClick={() => next(index + 1)}
                      >
                        {index === 7 ? "Lihat Keputusan" : "Soalan Seterusnya"}
                        <ArrowRight />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <p className="text-center mt-5">
          Jawapan anda tidak disimpan atau dihantar.
        </p>
      </div>
    </section>
  );
}
function Videos() {
  const [playing, setPlaying] = useState(-1);
  useEffect(() => {
    if (playing < 0) return;
    const timer = setTimeout(() => setPlaying(-1), 8000);
    return () => clearTimeout(timer);
  }, [playing]);
  return (
    <section className="wrap band" id="video" data-nav="video">
      <h2>
        Ruangan <span>Video</span>
      </h2>
      <p className="centerline">
        Gelanggang Scam · Pratonton sari kata 8 saat. Video akan datang.
      </p>
      <div className="five">
        {scams.slice(0, 5).map(([, title], i) => (
          <button
            className="card clip"
            key={title}
            aria-pressed={playing === i}
            onClick={() => setPlaying(playing === i ? -1 : i)}
          >
            <span className="poster">
              <img
                loading="lazy"
                src={"/taktik-" + i + ".webp"}
                width="416"
                height="416"
                alt=""
              />
              {playing === i ? (
                <span className="caption" aria-live="polite">
                  {
                    [
                      "Letak telefon dan semak nombor rasmi.",
                      "Pulangan dijamin? Semak lesen dahulu.",
                      "Jangan pasang fail APK daripada mesej.",
                      "Buka aplikasi rasmi, bukan pautan mesej.",
                      "Kenalan baharu minta wang? Tanya keluarga dahulu.",
                    ][i]
                  }
                </span>
              ) : (
                <Play fill="currentColor" />
              )}
            </span>
            <span className="flex items-center gap-2 accent">
              Episod {i + 1} <ClosedCaption size={20} />
              <VolumeX size={18} />
            </span>
            <b>{title}</b>
          </button>
        ))}
      </div>
    </section>
  );
}
function Help() {
  return (
    <section className="band help" id="bantuan" data-nav="bantuan">
      <div className="wrap">
        <h2>
          Kena Scam? <span>Buat Ni Dulu</span>
        </h2>
        <div className="grid lg:grid-cols-[2fr_3fr] gap-7">
          <div className="flex flex-col gap-4">
            <div className="call">
              <Phone size={44} />
              <h3>
                NSRC <strong>997</strong>
              </h3>
              <p>Bantuan 24 jam untuk mangsa penipuan kewangan dalam talian.</p>
              <a className="btn" href="tel:997">
                <Phone fill="currentColor" />
                Hubungi 997 sekarang
              </a>
            </div>
            <a className="card resource" href={mule}>
              <Search />
              Semak Akaun & Nombor Scam
              <ArrowUpRight />
            </a>
            <a className="card resource" href="/panduan.pdf" download>
              <Download />
              Muat Turun Panduan (PDF)
            </a>
          </div>
          <ol>
            {steps.map((s, i) => (
              <li key={s}>
                <b>{i + 1}</b>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="columns">
          <Brand />
          <div>
            <b>Kandungan</b>
            {nav.slice(1, 5).map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <b>Bantuan</b>
            <a href="#bantuan">Kena Scam?</a>
            <a href="tel:997">NSRC 997</a>
            <a href={mule}>SemakMule</a>
            <a href="/panduan.pdf" download>
              Panduan (PDF)
            </a>
          </div>
          <div>
            <b>Sumber Rujukan Rasmi</b>
            {sources.map(([label, url]) => (
              <a key={url} href={url}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="bottom">
          <span>Kempen bebas. Inisiatif kebangsaan.</span>
          <span>Dikemas kini: 20 Disember 2026</span>
          <a href="#utama" aria-label="Kembali ke atas">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default function App() {
  return (
    <>
      <a className="skip" href="#utama">
        Langkau ke kandungan
      </a>
      <Header />
      <main>
        <Hero />
        <Stats />
        <section className="band wrap" id="taktik" data-nav="taktik">
          <h2>
            Kenali <span>Taktik Scam Lazim</span>
          </h2>
          <div className="tiles">
            {scams.map(([Icon, title, line], i) => (
              <a href={"#kad-" + i} className="card tactic" key={title}>
                <Icon />
                <div>
                  <h3>{title}</h3>
                  {line}
                </div>
                <ArrowRight size={21} />
              </a>
            ))}
          </div>
        </section>
        <section className="band pattern tint" id="jurus" data-nav="jurus">
          <div className="embers" id="api" aria-hidden="true" />
          <div className="wrap relative">
            <h2>
              Jurus <span>SEMAK</span>
            </h2>
            <div className="five">
              {jurus.map(([title, body]) => (
                <article className="card step" key={title}>
                  <strong>{title[0]}</strong>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            <p className="text-center mt-9">
              Penipu bergantung pada tekanan masa dan emosi.{" "}
              <b className="accent">Berhenti 30 saat.</b>
            </p>
          </div>
        </section>
        <section className="band wrap" data-nav="jurus">
          <h2>
            Amalan <span>Digital Hygiene</span> Anda
          </h2>
          <div className="tiles">
            {habits.map(([Icon, title, text]) => (
              <article key={title} className="card practice">
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <a href="tel:997" className="urgent">
            <Phone />
            <b>Bantuan Segera</b> Mangsa scam? Hubungi NSRC 997 serta-merta.
          </a>
        </section>
        <Checklist />
        <Guides />
        <Quiz />
        <Videos />
        <Help />
      </main>
      <Footer />
    </>
  );
}
