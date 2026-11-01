import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from 'react';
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

function Item({
  item,
  style,
}: {
  item: MenuItem;
  style?: CSSProperties;
}) {
  const isVariantList = item.prices.length > 1 && item.prices[0].label !== null;
  const isDualPrice = item.prices.length > 1 && item.prices[0].label === null;

  return (
    <li className={styles.item} style={style}>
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

/**
 * Sections with enough items to justify it split their list into two
 * balanced columns on wide screens (see .listSplit); shorter sections
 * stay a single column rather than being forced into two.
 */
const SPLIT_ITEM_THRESHOLD = 5;

/**
 * Pick the split point that keeps the two columns' total heights as
 * close as possible, measured from the heights the items actually
 * render at (so it adapts to the current width, wrap and variant
 * lists). useLayoutEffect runs before the browser paints, so the
 * first visible frame already shows the final arrangement.
 */
function useBalancedSplit(count: number, ref: RefObject<HTMLUListElement | null>) {
  const [splitAt, setSplitAt] = useState(() => Math.ceil(count / 2));
  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return undefined;
    const apply = () => {
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      const heights = Array.from(list.children, (el) =>
        el.getBoundingClientRect().height,
      );
      const n = heights.length;
      if (n < 2) return;
      // Model what the grid renders: rows pair left[i] with right[i]
      // (row height = the taller of the two, plus the row gap), and a
      // column ends at its last item's content bottom. Choose the
      // split whose two column bottoms land closest together.
      const deltaFor = (k: number) => {
        const rows: number[] = [];
        for (let j = 0; j < Math.max(k, n - k); j += 1) {
          rows.push(
            Math.max(j < k ? heights[j] : 0, j < n - k ? heights[k + j] : 0),
          );
        }
        let left = heights[k - 1];
        for (let j = 0; j < k - 1; j += 1) left += rows[j] + gap;
        let right = heights[n - 1];
        for (let j = 0; j < n - k - 1; j += 1) right += rows[j] + gap;
        return Math.abs(left - right);
      };
      let best = 1;
      let bestDelta = Number.POSITIVE_INFINITY;
      for (let k = 1; k < n; k += 1) {
        const delta = deltaFor(k);
        if (delta < bestDelta) {
          bestDelta = delta;
          best = k;
        }
      }
      setSplitAt(best);
    };
    apply();
    window.addEventListener('resize', apply);
    return () => window.removeEventListener('resize', apply);
  }, [count, ref]);
  return splitAt;
}

function MenuBlock({ section }: { section: MenuSection }) {
  const listRef = useRef<HTMLUListElement | null>(null);
  const splitAt = useBalancedSplit(section.items.length, listRef);
  const isSplit = section.items.length >= SPLIT_ITEM_THRESHOLD;
  const listClass = isSplit ? `${styles.list} ${styles.listSplit}` : styles.list;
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
      <ul
        ref={listRef}
        className={listClass}
        style={
          isSplit
            ? ({
                // Rows must cover the longer side of the split, or the
                // shorter column's items would collide with the longer
                // one's placement.
                '--menu-rows': Math.max(
                  splitAt,
                  section.items.length - splitAt,
                ),
              } as CSSProperties)
            : undefined
        }
      >
        {section.items.map((item, index) => (
          <Item
            key={item.id}
            item={item}
            style={
              isSplit
                ? ({
                    '--menu-col': index < splitAt ? 1 : 2,
                    '--menu-row':
                      (index < splitAt ? index : index - splitAt) + 1,
                  } as CSSProperties)
                : undefined
            }
          />
        ))}
      </ul>
    </section>
  );
}

export function MenuSection() {
  const [activeId, setActiveId] = useState(menuGroups[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tablistRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = menuGroups.findIndex((group) => group.id === activeId);
  const activeGroup = menuGroups[activeIndex];

  /**
   * After a category switch, settle the menu into a comfortable viewing
   * position: the tab strip rests just under the sticky header, so the
   * category's items fill the viewport below it. No explicit scroll
   * behaviour is passed — html { scroll-behavior } provides smooth
   * scrolling, and the global prefers-reduced-motion override switches
   * it to instant.
   */
  const scrollToMenu = () => {
    const tablist = tablistRef.current;
    if (!tablist) return;
    const header = document.querySelector('header');
    const headerH = header?.getBoundingClientRect().height ?? 72;
    const top =
      tablist.getBoundingClientRect().top + window.scrollY - headerH - 16;
    window.scrollTo(0, Math.max(0, top));
  };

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
          ref={tablistRef}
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
              onClick={() => {
                setActiveId(group.id);
                scrollToMenu();
              }}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div
          key={activeGroup.id}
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
