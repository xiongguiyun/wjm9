import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ChevronRight } from "lucide-react";
import { GlassNav } from "./components/GlassNav";
import { Reveal } from "./components/Reveal";
import {
  MEDIA_STATS,
  NAV_ITEMS,
  PAINTS,
  POWER_STATS,
  SPACE_STATS,
} from "./data";

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem("m9-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return "dark";
}

function StatsRail({ items, label }) {
  return (
    <dl className="stats-rail" aria-label={label}>
      {items.map(([value, caption]) => (
        <div className="stats-rail__item" key={caption}>
          <dt>{value}</dt>
          <dd>{caption}</dd>
        </div>
      ))}
    </dl>
  );
}

function SectionHeading({ index, title, description, align = "left" }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      <p className="section-heading__index">{index}</p>
      <h2>{title}</h2>
      {description ? <p className="section-heading__description">{description}</p> : null}
    </Reveal>
  );
}

function Hero({ onExplore }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="hero" data-section="hero" aria-labelledby="hero-title">
      <picture className="hero__media">
        <source media="(max-width: 720px)" srcSet="/assets/hero-mobile.webp" />
        <img src="/assets/hero.webp" alt="问界 M9 驶临辽阔峡谷" fetchPriority="high" />
      </picture>

      <motion.div
        className="hero__content"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <h1 id="hero-title">问界 M9</h1>
        <p className="hero__tagline">领世而上</p>
        <p className="hero__summary">全景智慧旗舰 SUV，以从容气度拓展每一程。</p>
        <div className="hero__actions">
          <button className="button button--solid" type="button" onClick={onExplore}>
            探索 M9
            <ArrowDown size={17} aria-hidden="true" />
          </button>
          <a
            className="button button--glass"
            href="https://hima.auto/wenjie/m9-new/"
            target="_blank"
            rel="noreferrer"
          >
            预约试驾
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      <button className="hero__scroll" type="button" onClick={onExplore} aria-label="继续浏览领世设计">
        <span>向下探索</span>
        <ArrowDown size={17} aria-hidden="true" />
      </button>

      <p className="hero__note">画面为产品创意示意，实际配置与效果请以实车为准。</p>
    </section>
  );
}

function Overview() {
  return (
    <section className="overview" aria-labelledby="overview-title">
      <Reveal className="overview__lead">
        <h2 id="overview-title">不止于抵达</h2>
        <p>设计、空间、智能、影音、驾控与安全，在一台旗舰座驾中自然相融。</p>
      </Reveal>
      <div className="overview__rail" aria-label="产品亮点">
        {["领世设计", "百变空间", "全景智能", "沉浸影音", "旗舰驾控", "多维安全"].map(
          (item, index) => (
            <Reveal className="overview__item" delay={index * 0.04} key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item}</strong>
            </Reveal>
          ),
        )}
      </div>
    </section>
  );
}

function DesignSection() {
  const [activePaint, setActivePaint] = useState(PAINTS[0]);
  const reduceMotion = useReducedMotion();

  return (
    <section className="chapter chapter--design" id="design" data-section="design">
      <SectionHeading
        index="01 / 领世设计"
        title="大器天成，领世而上"
        description="静峙如岳，动若风行。以鲜明体量和克制线条，铺开旗舰气度。"
      />

      <Reveal className="wide-media">
        <img src="/assets/design.jpg" alt="问界 M9 于壮阔海岸展现车身侧面线条" loading="lazy" />
      </Reveal>

      <div className="paint-studio" aria-labelledby="paint-title">
        <Reveal className="paint-studio__copy">
          <p className="paint-studio__label">外观颜色</p>
          <div aria-live="polite">
            <h3 id="paint-title">{activePaint.name}</h3>
            <p>{activePaint.description}</p>
          </div>
          <div className="paint-switcher" role="group" aria-label="选择外观颜色">
            {PAINTS.map((paint) => (
              <button
                className={`paint-swatch${paint.id === activePaint.id ? " is-selected" : ""}`}
                type="button"
                key={paint.id}
                onClick={() => setActivePaint(paint)}
                aria-label={paint.name}
                aria-pressed={paint.id === activePaint.id}
                title={paint.name}
              >
                <span style={{ backgroundColor: paint.color }} />
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="paint-stage" delay={0.08}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activePaint.id}
              src={activePaint.image}
              alt={`${activePaint.name}配色的问界 M9`}
              initial={reduceMotion ? false : { opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.42 }}
            />
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

function ImageChapter({ id, index, title, description, image, alt, imageClass = "", children }) {
  return (
    <section className="image-chapter" id={id} data-section={id}>
      <div className="image-chapter__scene">
        <img className={imageClass} src={image} alt={alt} loading="lazy" />
        <div className="image-chapter__copy">
          <SectionHeading index={index} title={title} description={description} />
        </div>
      </div>
      {children}
    </section>
  );
}

function FeatureRows({ items }) {
  return (
    <div className="feature-rows">
      {items.map((item, index) => (
        <Reveal className="feature-row" delay={index * 0.05} key={item.title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
          <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
        </Reveal>
      ))}
    </div>
  );
}

function SpaceSection() {
  return (
    <ImageChapter
      id="space"
      index="02 / 百变空间"
      title="坐享奢阔，别有洞天"
      description="六座全尺寸座舱，让每一席都能舒展，让空间随旅程而变。"
      image="/assets/space.jpg"
      alt="问界 M9 车身剖视图展示三排座舱空间"
      imageClass="image-focus-space"
    >
      <StatsRail items={SPACE_STATS} label="空间数据" />
    </ImageChapter>
  );
}

function IntelligenceSection() {
  return (
    <ImageChapter
      id="intelligence"
      index="03 / 全景智能"
      title="所感所控，皆有回应"
      description="环宇三联屏与鸿蒙座舱协同，让信息、交互与出行节奏自然衔接。"
      image="/assets/intelligence.jpg"
      alt="问界 M9 环宇三联屏与智能驾驶座舱"
      imageClass="image-focus-intelligence"
    >
      <FeatureRows
        items={[
          {
            title: "环宇三联屏",
            description: "双 17.2 英寸 3.4K 超宽屏展开沉浸视界，重要信息清晰抵达。",
          },
          {
            title: "小艺智慧助手",
            description: "懂车、懂路、懂你，一句话完成车内设置与路线安排。",
          },
          {
            title: "AR-HUD",
            description: "近焦信息与远焦导航分层呈现，视线不离前路。",
          },
        ]}
      />
    </ImageChapter>
  );
}

function MediaSection() {
  return (
    <ImageChapter
      id="media"
      index="04 / 沉浸影音"
      title="天地为幕，声色共赏"
      description="光影、声场与百变座舱彼此配合，让移动空间随时化作私享影院。"
      image="/assets/media.jpg"
      alt="问界 M9 展示车内外多屏投影与影音系统"
      imageClass="image-focus-media"
    >
      <StatsRail items={MEDIA_STATS} label="影音系统数据" />
    </ImageChapter>
  );
}

function DriveSection() {
  return (
    <section className="drive-section" id="drive" data-section="drive">
      <div className="drive-scene">
        <img src="/assets/drive.jpg" alt="问界 M9 穿行城市道路" loading="lazy" />
        <div className="drive-scene__copy">
          <SectionHeading
            index="05 / 旗舰驾控"
            title="遍行山河，纵横驰骋"
            description="华为 ADS 辅助驾驶系统与全域融合架构协同，应对城市与远途的复杂变化。"
          />
        </div>
      </div>

      <div className="power-scene">
        <img src="/assets/power.jpg" alt="问界 M9 与山海龙形光影同框" loading="lazy" />
        <Reveal className="power-scene__copy">
          <h3>风驰电掣，驾控自如</h3>
          <p>800V 高压平台、全主动悬架与后轮转向，让豪华与灵活不再彼此妥协。</p>
        </Reveal>
      </div>
      <StatsRail items={POWER_STATS} label="动力与驾控数据" />
    </section>
  );
}

function SafetySection() {
  return (
    <ImageChapter
      id="safety"
      index="06 / 多维安全"
      title="安驭万途，全域守护"
      description="从车身、电池到通信与冗余设计，把看得见与看不见的风险都纳入守护。"
      image="/assets/safety.jpg"
      alt="问界 M9 停驻于暮色庭院"
      imageClass="image-focus-safety"
    >
      <FeatureRows
        items={[
          {
            title: "玄武车身架构 2.0",
            description: "13 横 11 纵硬核车身结构，以高强度材料构筑完整乘员舱。",
          },
          {
            title: "华为巨鲸电池平台 3.0",
            description: "多层底部防护、双重密封与均温液冷，覆盖全旅程电池安全。",
          },
          {
            title: "双子座全域冗余",
            description: "感知、计算、制动、转向、供电与通信多维冗余，关键时刻从容接管。",
          },
        ]}
      />
    </ImageChapter>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <Reveal className="site-footer__cta">
        <h2>下一程，由你定义</h2>
        <a
          className="button button--solid-dark"
          href="https://hima.auto/wenjie/m9-new/"
          target="_blank"
          rel="noreferrer"
        >
          前往官方页面预约试驾
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </Reveal>

      <div className="site-footer__meta">
        <p>本页面为基于官方公开素材制作的概念宣传站，不代表鸿蒙智行官方页面。</p>
        <p>车辆图片、产品数据与功能描述来源于鸿蒙智行问界 M9 官方产品页，实际配置以官方交付为准。</p>
        <a href="https://hima.auto/wenjie/m9-new/" target="_blank" rel="noreferrer">
          素材来源：鸿蒙智行官网
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#070808" : "#ffffff",
    );
    window.localStorage.setItem("m9-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sectionIds = new Set(NAV_ITEMS.map((item) => item.id));
    const sections = [...document.querySelectorAll("[data-section]")].filter((section) =>
      sectionIds.has(section.id),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preloadPaints = () => {
      PAINTS.slice(1).forEach((paint) => {
        const image = new Image();
        image.src = paint.image;
      });
    };
    const idleId = window.requestIdleCallback?.(preloadPaints);
    const timeoutId = idleId === undefined ? window.setTimeout(preloadPaints, 500) : undefined;

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  const navigateTo = (id) => {
    setActiveSection(id);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <GlassNav
        items={NAV_ITEMS}
        activeId={activeSection}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />
      <main>
        <Hero onExplore={() => navigateTo("design")} />
        <Overview />
        <DesignSection />
        <SpaceSection />
        <IntelligenceSection />
        <MediaSection />
        <DriveSection />
        <SafetySection />
      </main>
      <Footer />
    </>
  );
}
