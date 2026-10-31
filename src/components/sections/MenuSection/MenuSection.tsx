import { useRef, useState, type KeyboardEvent } from 'react';
import {
  menuGroups,
  type DietaryTag,
  type MenuItem,
  type MenuSection,
} from '../../../data/menu';
import styles from './MenuSection.module.css';

/**
 * Phase 5 — Menu.
 *
 * The full printed menu, transcribed verbatim in src/data/menu.ts from the
 * twelve Google Maps menu-page scans. Nothing here is invented: every name,
 * description, price, dietary tag and service window comes from the scans.
 *
 * NULL-PROTOCOL: opening hours, address and phone remain unverified, so the
 * section shows only the service windows that are printed on the menu itself
 * ("12:00 pm - 3:00 pm & 7:00 pm to 10:00 pm" etc.) — it never states general
 * opening hours.
 *
 * Accessibility: a real tablist (roving tabindex + arrow/Home/End keys) with
 * tabpanels; dietary markers are rendered as text chips, not icons, so they
 * are announced rather than guessed at.
 */

const tagLabels: Record<DietaryTag, string> = {
  veg: 'Veg',
  vegan: 'Vegan',
  dairy: 'Dairy',
  egg: 'Egg',
  chicken: 'Chicken',
  fish: 'Fish',
  seeds: 'Seeds',
};

function Tags({ tags }: { tags: DietaryTag[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className={styles.tags} aria-label="Dietary information">
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tagLabels[tag]}
        </li>
      ))}
    </ul>
  );
}

function Price({ item }: { item: MenuItem }) {
  if (item.prices.length === 1) {
    return (
      <span className={styles.price}>
        ₹{item.prices[0].value}
      </span>
    );
  }
  return null;
}

function Item({ item }: { item: MenuItem }) {
  const isVariantList = item.prices.length > 1 && item.prices[0].label !== null;
  const isDualPrice = item.prices.length > 1 && item.prices[0].label === null;

  return (
    <li className={styles.item}>
      <div className={styles.itemTop}>
        <span className={styles.itemName}>{item.name}</span>
        <span className={styles.leader} aria-hidden="true" />
        {isDualPrice ? (
          <span className={styles.price}>
            ₹{item.prices[0].value} <span className={styles.priceSep}>/</span> ₹
            {item.prices[1].value}
          </span>
        ) : (
          <Price item={item} />
        )}
      </div>

      {item.description && (
        <p className={styles.desc}>{item.description}</p>
      )}

      {isVariantList && (
        <ul className={styles.variants} aria-label={`${item.name} options`}>
          {item.prices.map((variant) => (
            <li key={variant.label ?? ''} className={styles.variant}>
              <span className={styles.variantLabel}>{variant.label}</span>
              <span
                className={`${styles.leader} ${styles.leaderTight}`}
                aria-hidden="true"
              />
              <span className={styles.price}>₹{variant.value}</span>
            </li>
          ))}
        </ul>
      )}

      <Tags tags={item.tags} />
    </li>
  );
}

function MenuBlock({ section }: { section: MenuSection }) {
  return (
    <section className={styles.block} aria-labelledby={`${section.id}-heading`}>
      <header className={styles.blockHead}>
        <h3 id={`${section.id}-heading`} className={styles.blockName}>
          {section.name}
        </h3>
        {section.serviceWindow && (
          <p className={styles.window}>{section.serviceWindow}</p>
        )}
      </header>
      {section.note && <p className={styles.note}>{section.note}</p>}
      <ul className={styles.list}>
        {section.items.map((item) => (
          <Item key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}

export function MenuSection() {
  const [activeId, setActiveId] = useState(menuGroups[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeIndex = menuGroups.findIndex((group) => group.id === activeId);
  const activeGroup = menuGroups[activeIndex];

  const focusTab = (index: number) => {
    setActiveId(menuGroups[index].id);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = menuGroups.length - 1;
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        focusTab(activeIndex === last ? 0 : activeIndex + 1);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        focusTab(activeIndex === 0 ? last : activeIndex - 1);
        break;
      case 'Home':
        event.preventDefault();
        focusTab(0);
        break;
      case 'End':
        event.preventDefault();
        focusTab(last);
        break;
      default:
        break;
    }
  };

  return (
    <section id="menu" className={styles.menu} aria-labelledby="menu-heading">
      <div className="container">
        <header className={styles.header}>
          <p className="eyebrow">The menu</p>
          <h2 id="menu-heading" className={`display-2 ${styles.heading}`}>
            Everything on the printed menu, printed here.
          </h2>
          <p className={styles.lede}>
            Coffee first, then plates for the middle of the table — the full
            line-up below is transcribed exactly as The Pluvian serves it, with
            prices and the kitchen&apos;s own service windows.
          </p>
        </header>

        <div
          className={styles.tablist}
          role="tablist"
          aria-label="Menu categories"
          onKeyDown={handleKeyDown}
        >
          {menuGroups.map((group, index) => (
            <button
              key={group.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`menu-tab-${group.id}`}
              type="button"
              role="tab"
              className={styles.tab}
              aria-selected={group.id === activeId}
              aria-controls={`menu-panel-${group.id}`}
              tabIndex={group.id === activeId ? 0 : -1}
              onClick={() => setActiveId(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div
          id={`menu-panel-${activeGroup.id}`}
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeGroup.id}`}
          tabIndex={0}
          className={styles.panel}
        >
          {activeGroup.sections.map((section) => (
            <MenuBlock key={section.id} section={section} />
          ))}
        </div>

        <footer className={styles.legend}>
          <p className={styles.legendTitle}>On the menu</p>
          <ul className={styles.legendList}>
            <li>Veg</li>
            <li>Vegan</li>
            <li>Dairy</li>
            <li>Egg</li>
            <li>Chicken</li>
            <li>Fish</li>
            <li>Seeds</li>
          </ul>
          <p className={styles.footnote}>
            Prices in ₹ and service windows exactly as printed on the menu.
          </p>
        </footer>
      </div>
    </section>
  );
}
