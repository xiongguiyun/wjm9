import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export function GlassNav({ items, activeId, onNavigate, theme, onToggleTheme }) {
  const reduceMotion = useReducedMotion();
  const isDark = theme === "dark";

  return (
    <nav className="floating-nav" aria-label="页面章节导航">
      <div className="floating-nav__shell">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.id;

          return (
            <button
              className={`nav-item${active ? " is-active" : ""}`}
              type="button"
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              title={item.label}
            >
              {active ? (
                <motion.span
                  className="nav-item__active"
                  layoutId="active-section"
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 30 }}
                  aria-hidden="true"
                >
                  <span className="nav-item__lamp" />
                </motion.span>
              ) : null}
              <Icon className="nav-item__icon" size={19} strokeWidth={2.2} aria-hidden="true" />
              <span className="nav-item__label">{item.label}</span>
            </button>
          );
        })}

        <span className="nav-divider" aria-hidden="true" />

        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? "切换至浅色主题" : "切换至深色主题"}
          title={isDark ? "切换至浅色主题" : "切换至深色主题"}
        >
          <motion.span
            animate={reduceMotion ? undefined : { rotate: isDark ? 0 : 180 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          >
            {isDark ? <Sun size={19} strokeWidth={2.2} /> : <Moon size={19} strokeWidth={2.2} />}
          </motion.span>
        </button>
      </div>
    </nav>
  );
}
