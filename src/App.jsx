import { useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import storefrontImage from "../image.png";
import iceCreamImage from "../image copy.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const scenes = [
  {
    label: "Scene 1",
    title: "店の外",
    copy: "近くにあるミニストップ。まだ、働く場所としては知らない。",
    percent: "働きたい 10%",
    cameraY: 0,
    avatar: { left: "46%", top: 565 },
    notes: ["いつものお店", "まだ見るだけ", "働く自分は遠い"],
  },
  {
    label: "Scene 2",
    title: "入店",
    copy: "自動ドアが開いて、中を少し見てみる。",
    percent: "働きたい 18%",
    cameraY: 620,
    avatar: { left: "50%", top: 1230 },
    notes: ["外から中へ", "視点が切り替わる", "知らない場所に入る"],
  },
  {
    label: "Scene 3",
    title: "3つのびっくり",
    copy: "商品づくり、チーム感、生活に合わせる働き方が見えてくる。",
    percent: "働きたい 32%",
    cameraY: 1280,
    avatar: { left: "42%", top: 1900 },
    notes: ["商品づくりもある", "支えてくれる人がいる", "シフトの想像ができる"],
  },
  {
    label: "Scene 4",
    title: "楽しそうかも",
    copy: "カリスマ店員が、キラキラしたソフトクリームを渡している。",
    percent: "働きたい 46%",
    cameraY: 2140,
    avatar: { left: "29%", top: 2820 },
    notes: ["カリスマ店員", "キラキラしたアイス", "楽しそうという憧れ"],
  },
  {
    label: "Scene 5",
    title: "レジ",
    copy: "接客の場所を見ると、仕事の入口が少し具体的になる。",
    percent: "働きたい 54%",
    cameraY: 2580,
    avatar: { left: "28%", top: 3190 },
    notes: ["声かけ", "会計", "店内を見る"],
  },
  {
    label: "Scene 6",
    title: "商品づくり",
    copy: "ソフトクリームや軽食づくり。ミニストップらしい仕事がある。",
    percent: "働きたい 64%",
    cameraY: 3260,
    avatar: { left: "55%", top: 3860 },
    notes: ["手順がある", "できた感がある", "楽しさが見える"],
  },
  {
    label: "Scene 7",
    title: "品出し・清掃",
    copy: "売場を整えて、お店を気持ちよく保つ仕事も見えてくる。",
    percent: "働きたい 70%",
    cameraY: 3940,
    avatar: { left: "72%", top: 4540 },
    notes: ["補充する", "整える", "入口をきれいにする"],
  },
  {
    label: "Scene 8",
    title: "不安と先輩",
    copy: "不安になったところで、同じように始めた先輩が声をかけてくれる。",
    percent: "働きたい 78%",
    cameraY: 4620,
    avatar: { left: "43%", top: 5220 },
    notes: ["未経験でも？", "シフトは合う？", "同じ立場の先輩"],
  },
  {
    label: "Scene 9",
    title: "応募CTA",
    copy: "いつものお店が、働く場所になるかも。",
    percent: "働きたい 92%",
    cameraY: 5800,
    avatar: { left: "50%", top: 6400 },
    notes: ["働く姿が見えた", "応募導線", "求人を探す"],
  },
];

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-wire-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-28 items-center justify-center rounded-md border border-wire-300 bg-wire-50 text-xs font-semibold tracking-wide text-wire-500">
            LOGO
          </div>
          <span className="hidden text-sm text-wire-400 md:inline">縦長アニメーション採用プロトタイプ</span>
        </div>
        <a className="rounded-full bg-miniBlue px-5 py-3 text-sm font-semibold text-white shadow-wire" href="#story">
          体験を見る
        </a>
      </div>
    </header>
  );
}

function Avatar({ className = "", mood = "curious", dummyFace = false }) {
  return (
    <div className={`css-character mood-${mood} ${dummyFace ? "has-dummy-face" : ""} ${className}`} aria-hidden="true">
      <div className="character-hair" />
      <div className="character-head">
        {dummyFace ? (
          <span className="dummy-face-label">顔</span>
        ) : (
          <>
            <span className="eye eye-left" />
            <span className="eye eye-right" />
            <span className="mouth" />
          </>
        )}
      </div>
      <div className="character-body">
        <span className="arm arm-left" />
        <span className="arm arm-right" />
      </div>
      <span className="leg leg-left" />
      <span className="leg leg-right" />
    </div>
  );
}

function getPersonaMood(activeScene) {
  if (activeScene === 0) return "curious";
  if (activeScene === 2) return "surprised";
  if (activeScene === 3) return "happy";
  if (activeScene === 7) return "nervous";
  if (activeScene >= 8) return "excited";
  return "interested";
}

function FloatingPersona({ activeScene }) {
  const scene = scenes[activeScene];

  return (
    <div className="floating-persona" aria-live="polite">
      <div className="persona-character-wrap">
        <Avatar mood={getPersonaMood(activeScene)} />
      </div>
      <div className="thought-bubble">
        <span className="thought-percent">{scene.percent}</span>
        <p>{scene.copy}</p>
      </div>
    </div>
  );
}

function StoryWorld({ worldRef, avatarRef, activeScene }) {
  return (
    <div className="phone-stage" aria-label="ミニストップで働くイメージの縦長アニメーション">
      <div ref={worldRef} className="stage-world">
        <section className="world-scene scene-outside">
          <div className="outside-photo-frame">
            <img src={storefrontImage} alt="ミニストップ実店舗の外観" />
          </div>
          <div className="outside-store-label">いつものミニストップ</div>
          <div className="outside-door-glow" />
          <div className="outside-floor" />
          <div className="sidewalk-lines">
            <i />
            <i />
            <i />
          </div>
          <div className="outside-thought">
            <span>働きたい 10%</span>
            <p>近くにあるけど、働く場所としては見ていなかった。</p>
          </div>
          <div className="scroll-cue">スクロールして中へ</div>
        </section>

        <section className="world-scene scene-door">
          <div className="mini-sign">
            <span>MINISTOP</span>
            <i />
          </div>
          <div className="auto-door">
            <div className="door-panel door-left" />
            <div className="door-panel door-right" />
            <span>自動ドア</span>
          </div>
          <div className="door-light" />
          <div className="world-caption caption-door">外から中へ。ここから店内ツアーが始まる</div>
        </section>

        <section className="world-scene scene-surprises">
          <div className="store-floor" />
          <div className="surprise-orbit">
            <article>
              <div className="surprise-image">
                <span>写真ダミー</span>
              </div>
              <h3>え、つくる仕事もあるの！？</h3>
              <p>ソフトクリームやホットスナックづくりも。</p>
            </article>
            <article>
              <div className="surprise-image">
                <span>写真ダミー</span>
              </div>
              <h3>え、ひとりじゃないの！？</h3>
              <p>先輩やチームに聞きながら慣れていける。</p>
            </article>
            <article>
              <div className="surprise-image">
                <span>写真ダミー</span>
              </div>
              <h3>え、生活に合わせやすいの！？</h3>
              <p>学校・家庭・掛け持ちとの両立を想像できる。</p>
            </article>
          </div>
          <div className="counter-block">カウンター</div>
          <div className="world-caption">3つの「！」で、思っていたコンビニバイトの印象を変える</div>
        </section>

        <section className="world-scene scene-charisma">
          <div className="charisma-staff">
            <Avatar mood="happy" dummyFace />
            <span>カリスマ店員</span>
          </div>
          <div className="service-arm" />
          <div className="sparkle-ice">
            <img src={iceCreamImage} alt="ソフトクリーム" />
            <i className="sparkle sparkle-a" />
            <i className="sparkle sparkle-b" />
            <i className="sparkle sparkle-c" />
          </div>
          <div className="customer-hand" />
          <div className="charisma-counter">カウンター越しにアイスを渡している</div>
          <div className="world-caption">ミニストップって楽しそうかも。憧れの一瞬をつくる</div>
        </section>

        <section className="world-scene scene-register">
          <div className="register-counter">
            <span>レジ</span>
            <b />
          </div>
          <div className="queue-lines">
            <i />
            <i />
            <i />
          </div>
          <div className="world-caption">接客、会計、店内を見る。仕事の入口を知る</div>
        </section>

        <section className="world-scene scene-kitchen">
          <div className="kitchen-area">
            <span>商品づくり</span>
            <div className="soft-serve" />
            <div className="hot-snack" />
          </div>
          <div className="world-caption">ミニストップらしい「つくる仕事」もある</div>
        </section>

        <section className="world-scene scene-shelves">
          <div className="shelf shelf-left">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="shelf shelf-right">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="clean-zone">清掃</div>
          <div className="world-caption">売場を整える仕事も、お店の空気をつくっている</div>
        </section>

        <section className="world-scene scene-senior">
          <div className="anxiety-note">楽しそう。でも、できるかな。</div>
          <div className="senior senior-one">
            <Avatar mood="relieved" />
            <span>学生</span>
          </div>
          <div className="senior senior-two">
            <Avatar mood="happy" />
            <span>主婦・主夫</span>
          </div>
          <div className="senior senior-three">
            <Avatar mood="excited" />
            <span>初バイト</span>
          </div>
          <div className="world-caption">同じように始めた先輩がいる</div>
        </section>

        <section className="world-scene scene-final">
          <div className="final-store">
            <span>MINISTOP</span>
          </div>
          <div className="final-message">いつものお店が、働く場所になるかも。</div>
          <a className="final-button" href="#">
            求人を探す
          </a>
        </section>

        <div ref={avatarRef} className="world-avatar">
          <Avatar mood={activeScene >= 8 ? "excited" : activeScene >= 7 ? "nervous" : activeScene >= 3 ? "interested" : activeScene >= 2 ? "interested" : "curious"} />
        </div>
      </div>

      <div className="phone-ui">
        <span>{scenes[activeScene].label}</span>
        <strong>{scenes[activeScene].percent}</strong>
      </div>
    </div>
  );
}

function ScenePanel({ activeScene }) {
  const scene = scenes[activeScene];

  return (
    <aside className="scene-info">
      <p>{scene.label}</p>
      <h1>{scene.title}</h1>
      <strong>{scene.percent}</strong>
      <div className="scene-note-list">
        {scene.notes.map((note) => (
          <span key={note}>{note}</span>
        ))}
      </div>
    </aside>
  );
}

function ProgressRail({ activeScene }) {
  return (
    <nav className="progress-rail" aria-label="ストーリー進行">
      {scenes.map((scene, index) => (
        <a key={scene.label} className={index === activeScene ? "active" : ""} href={`#scene-${index + 1}`} aria-label={scene.title}>
          <span />
        </a>
      ))}
    </nav>
  );
}

function StoryStage() {
  const [activeScene, setActiveScene] = useState(0);
  const activeSceneRef = useRef(0);
  const storyRef = useRef(null);
  const worldRef = useRef(null);
  const avatarRef = useRef(null);

  useGSAP(
    () => {
      const world = worldRef.current;
      const avatar = avatarRef.current;

      gsap.set(world, { y: -scenes[0].cameraY });
      gsap.set(avatar, {
        left: scenes[0].avatar.left,
        top: scenes[0].avatar.top,
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: storyRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          onUpdate: (self) => {
            const nextScene = Math.min(scenes.length - 1, Math.floor(self.progress * scenes.length));

            if (nextScene !== activeSceneRef.current) {
              activeSceneRef.current = nextScene;
              setActiveScene(nextScene);
            }
          },
        },
      });

      scenes.slice(1).forEach((scene, index) => {
        timeline.to(
          world,
          {
            y: -scene.cameraY,
            duration: 1,
            ease: "none",
          },
          index
        );
        timeline.to(
          avatar,
          {
            left: scene.avatar.left,
            top: scene.avatar.top,
            duration: 1,
            ease: "none",
          },
          index
        );
      });
    },
    { scope: storyRef }
  );

  const storyClass = useMemo(() => {
    const classes = ["anime-story", `scene-state-${activeScene}`];

    if (activeScene >= 1) classes.push("door-open");
    if (activeScene >= 2) classes.push("show-surprises");
    if (activeScene >= 7) classes.push("show-seniors");
    if (activeScene >= 8) classes.push("show-final");

    return classes.join(" ");
  }, [activeScene]);

  return (
    <main id="story" ref={storyRef} className={storyClass}>
      <div className="story-shell">
        <ProgressRail activeScene={activeScene} />
        <StoryWorld worldRef={worldRef} avatarRef={avatarRef} activeScene={activeScene} />
        <ScenePanel activeScene={activeScene} />
      </div>
      <FloatingPersona activeScene={activeScene} />
      <div className="scroll-markers" aria-hidden="true">
        {scenes.map((scene, index) => (
          <div key={scene.label} id={`scene-${index + 1}`} />
        ))}
      </div>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <StoryStage />
    </>
  );
}
