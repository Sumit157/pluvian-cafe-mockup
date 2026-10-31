/**
 * The Pluvian — menu data.
 *
 * Every name, description, price, dietary icon and service window below is a
 * verbatim transcription of the printed menu photographed on the Google Maps
 * listing (public/images/pluvian/reference/pluvian-maps-02.jpg … 13.jpg).
 *
 * Rules honoured here:
 *  - Spelling is preserved exactly as printed, including apparent typos
 *    ("Cappucino", "crubmled", "Lights pongecake", "chimmichuri",
 *    "vinaigratte", "caramalised"). Do not "fix" these without the owner's
 *    approval — they are flagged in the Phase 5 completion report.
 *  - No item, price, description or service window has been invented.
 *  - Where a field is genuinely ambiguous on the printed menu it carries a
 *    `priceNote` explaining what needs owner confirmation.
 *
 * Dietary icons printed on the menu legend: leaf = vegetarian, VEGAN badge =
 * vegan, carton = dairy, plus egg / chicken / fish icons. Two icons on the
 * scan (Basil Panna Cotta, Cheesecake) are ambiguous and are tagged dairy
 * only — see priceNote in the report.
 */

export type DietaryTag =
  | 'veg'
  | 'vegan'
  | 'dairy'
  | 'egg'
  | 'chicken'
  | 'fish'
  | 'seeds';

export interface MenuPrice {
  /** Variant label ("Plain", "Salted", "Sandwich"); null for a plain price. */
  label: string | null;
  /** Price in Indian rupees, as printed (no currency symbol stored). */
  value: number;
}

export interface MenuItem {
  id: string;
  name: string;
  /** Verbatim menu description; null where the printed menu shows none. */
  description: string | null;
  /** One entry for a single price, several for variants / dual pricing. */
  prices: MenuPrice[];
  tags: DietaryTag[];
  /** Set when the printed menu's own wording needs owner confirmation. */
  priceNote?: string;
}

export interface MenuSection {
  id: string;
  name: string;
  /** Section-level line printed under the heading, verbatim. */
  note: string | null;
  /** Service window printed on the menu, verbatim; null when none is printed. */
  serviceWindow: string | null;
  items: MenuItem[];
}

export interface MenuGroup {
  id: string;
  label: string;
  sections: MenuSection[];
}

/* ------------------------------------------------------------------ */
/* Beverages                                                           */
/* ------------------------------------------------------------------ */

const hotCoffee: MenuSection = {
  id: 'hot-coffee',
  name: 'Hot Coffee',
  note: null,
  serviceWindow: null,
  items: [
    {
      id: 'espresso',
      name: 'Espresso',
      description: 'A bold, concentrated shot of coffee.',
      prices: [{ label: null, value: 100 }],
      tags: [],
    },
    {
      id: 'americano',
      name: 'Americano',
      description:
        'Espresso mellowed with hot water for a smooth, balanced taste.',
      prices: [{ label: null, value: 180 }],
      tags: [],
    },
    {
      id: 'cortado',
      name: 'Cortado',
      description: 'Equal parts espresso and steamed milk for a strong finish.',
      prices: [{ label: null, value: 180 }],
      tags: ['dairy'],
    },
    {
      id: 'cappuccino-cafe-latte',
      name: 'Cappuccino / Café Latte',
      description: 'Espresso with steamed milk, with silky microfoam.',
      prices: [{ label: null, value: 200 }],
      tags: ['dairy'],
    },
    {
      id: 'honey-cappuccino',
      name: 'Honey Cappuccino',
      description: 'Classic cappuccino, sweetened with honey.',
      prices: [{ label: null, value: 250 }],
      tags: ['dairy'],
    },
    {
      // Printed menu spells this "Cappucino" — preserved verbatim.
      id: 'dry-hazelnut-cappucino',
      name: 'Dry Hazelnut Cappucino',
      description:
        'Cappuccino infused with roasted hazelnut notes and a smooth espresso base.',
      prices: [{ label: null, value: 250 }],
      tags: ['dairy'],
    },
    {
      id: 'cafe-mocha',
      name: 'Café Mocha',
      description:
        'Espresso blended with rich chocolate and steamed milk for a comforting classic.',
      prices: [{ label: null, value: 250 }],
      tags: ['dairy'],
    },
  ],
};

const icedCoffee: MenuSection = {
  id: 'iced-coffee',
  name: 'Iced Coffee',
  note: null,
  serviceWindow: null,
  items: [
    {
      id: 'iced-americano',
      name: 'Iced Americano',
      description:
        'Espresso on ice, with cold water for a crisp, refreshing black coffee.',
      prices: [{ label: null, value: 200 }],
      tags: [],
    },
    {
      id: 'cold-brew',
      name: 'Cold Brew',
      description:
        'Slow-steeped for 16 hours, delivering a naturally smooth taste. Served black on ice.',
      prices: [{ label: null, value: 200 }],
      tags: [],
    },
    {
      id: 'affogato',
      name: 'Affogato',
      description:
        'A scoop of vanilla ice cream topped with a freshly pulled espresso.',
      prices: [{ label: null, value: 200 }],
      tags: ['dairy'],
    },
    {
      id: 'iced-bombon',
      name: 'Iced Bombon',
      description: 'Espresso and condensed milk shaken and served ice cold.',
      prices: [{ label: null, value: 220 }],
      tags: ['dairy'],
    },
    {
      id: 'iced-latte',
      name: 'Iced Latte',
      description: 'Espresso poured over chilled milk and ice.',
      prices: [{ label: null, value: 220 }],
      tags: ['dairy'],
    },
    {
      id: 'house-cold-coffee',
      name: 'House Cold Coffee',
      description:
        'A double espresso, vanilla ice cream, milk, and ice blended and served cold.',
      prices: [{ label: null, value: 250 }],
      tags: ['dairy'],
    },
    {
      id: 'iced-mocha',
      name: 'Iced Mocha',
      description: 'Espresso and chocolate poured over chilled milk and ice.',
      prices: [{ label: null, value: 250 }],
      tags: ['dairy'],
    },
    {
      id: 'iced-spanish-latte',
      name: 'Iced Spanish Latte',
      description:
        'Espresso and condensed milk poured over chilled milk and ice.',
      prices: [{ label: null, value: 250 }],
      tags: ['dairy'],
    },
    {
      id: 'mont-blanc',
      name: 'Mont Blanc',
      description:
        'Our signature cold brew topped with cold vanilla foam and orange zest.',
      prices: [{ label: null, value: 280 }],
      tags: ['dairy'],
    },
    {
      id: 'iced-coconut-latte',
      name: 'Iced Coconut Latte',
      description:
        'Espresso and condensed milk poured over chilled coconut milk and ice.',
      prices: [{ label: null, value: 300 }],
      tags: ['dairy'],
    },
    {
      id: 'espresso-tonic',
      name: 'Espresso & Tonic',
      description: 'Crisp tonic water layered with a double espresso.',
      prices: [{ label: null, value: 300 }],
      tags: [],
    },
    {
      id: 'cranberry-espresso-tonic',
      name: 'Cranberry Espresso & Tonic',
      description:
        'Crisp tonic water, mixed with cranberry juice and layered with a double espresso.',
      prices: [{ label: null, value: 300 }],
      tags: [],
    },
    {
      id: 'sunrise-sunset',
      name: 'Sunrise / Sunset',
      description: 'Orange juice layered with a double espresso, served on ice.',
      prices: [{ label: null, value: 325 }],
      tags: [],
    },
  ],
};

const tea: MenuSection = {
  id: 'tea',
  name: 'Tea',
  note: null,
  serviceWindow: null,
  items: [
    {
      id: 'golden-glow',
      name: 'Golden Glow',
      description:
        'Black tea steeped with ginger and honey, topped with lemon juice',
      prices: [{ label: null, value: 150 }],
      tags: [],
    },
    {
      id: 'lemon-iced-tea',
      name: 'Lemon Iced Tea',
      description:
        'Assam tea steeped with honey, and topped with lemon juice and served on ice',
      prices: [{ label: null, value: 150 }],
      tags: [],
    },
    {
      id: 'kokum-iced-tea',
      name: 'Kokum Iced Tea',
      description:
        'Assam tea steeped with honey, and topped with kokum syrup and served on ice',
      prices: [{ label: null, value: 150 }],
      tags: [],
    },
    {
      id: 'hibisca',
      name: 'Hibisca',
      description:
        'Dried hibiscus petals steeped with honey and cinnamon powder. Served chilled.',
      prices: [{ label: null, value: 150 }],
      tags: [],
    },
    {
      id: 'peach-iced-tea',
      name: 'Peach Iced Tea',
      description:
        'Assam tea steeped with honey, and topped with peach syrup and served on ice',
      prices: [{ label: null, value: 180 }],
      tags: [],
    },
    {
      id: 'hot-tea',
      name: 'Hot Tea',
      description:
        'A comforting pot of premium tea, brewed fresh to order. Add-ons: Ginger, Cardamom OR Masala @INR 30 each.',
      prices: [{ label: null, value: 200 }],
      tags: [],
    },
    {
      id: 'kahwa',
      name: 'Kahwa',
      description:
        'Our take on Kashmiri Kahwa infused with saffron, cardamom and almonds.',
      prices: [{ label: null, value: 220 }],
      tags: [],
    },
    {
      id: 'chamomile',
      name: 'Chamomile',
      description:
        'Delicate floral tea with naturally calming and soothing notes.',
      prices: [{ label: null, value: 250 }],
      tags: [],
    },
  ],
};

const juices: MenuSection = {
  id: 'fresh-juices',
  name: 'Fresh Juices',
  note: 'All juices are fresh cold-pressed with no added sugar',
  serviceWindow: null,
  items: [
    {
      id: 'citrus-glow',
      name: 'Citrus Glow',
      description: 'Oranges & Carrot',
      prices: [{ label: null, value: 240 }],
      tags: [],
    },
    {
      id: 'aqua-fresh',
      name: 'Aqua Fresh',
      description: 'Watermelon, Cucumber and Mint',
      prices: [{ label: null, value: 240 }],
      tags: [],
    },
    {
      id: 'tangella',
      name: 'Tangella',
      description: 'Pineapple, Apple and Ginger',
      prices: [{ label: null, value: 240 }],
      tags: [],
    },
    {
      id: 'scarlet-press',
      name: 'Scarlet Press',
      description: 'Apple, Beetroot and Carrot',
      prices: [{ label: null, value: 200 }],
      tags: [],
    },
  ],
};

const chocolate: MenuSection = {
  id: 'chocolate',
  name: 'Chocolate',
  note: null,
  serviceWindow: null,
  items: [
    {
      id: 'hot-chocolate',
      name: 'Hot Chocolate',
      description:
        'Premium Belgian chocolate blended to perfection with cream and milk',
      prices: [{ label: null, value: 350 }],
      tags: ['dairy'],
    },
    {
      id: 'iced-chocolate',
      name: 'Iced Chocolate',
      description:
        'Premium Belgian chocolate blended to perfection with milk served cold on ice',
      prices: [{ label: null, value: 380 }],
      tags: ['dairy'],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Breakfast                                                            */
/* ------------------------------------------------------------------ */

const morningPlates: MenuSection = {
  id: 'morning-plates',
  name: 'Morning Plates',
  note: null,
  serviceWindow: null,
  items: [
    {
      id: 'oats-buckwheat-pancakes',
      name: 'Oats & Buckwheat Pancakes',
      description:
        'Savoury pancakes served with baked beans, sauteed mixed veggies, and guacamole.',
      prices: [{ label: null, value: 380 }],
      tags: ['vegan'],
    },
    {
      // Printed menu spells this "crubmled" — preserved verbatim.
      id: 'avocado-toast',
      name: 'Avocado Toast',
      description:
        'Smashed avocado, cherry tomatoes, pickled onion, super seeds, mixed greens, and crubmled feta cheese on sourdough toast.',
      prices: [{ label: null, value: 450 }],
      tags: ['veg'],
    },
    {
      id: 'continental-breakfast',
      name: 'Continental Breakfast',
      description:
        'Sauteed mixed veggies, grilled tomato slices, guacamole, baked beans, and hashbrowns, with toasted bread.',
      prices: [{ label: null, value: 480 }],
      tags: ['veg'],
    },
    {
      id: 'english-breakfast',
      name: 'English Breakfast',
      description:
        'Chicken sausages, choice of eggs, sauteed mixed veggies, baked beans, hashbrowns, with toasted bread.',
      prices: [{ label: null, value: 480 }],
      tags: ['chicken', 'egg'],
    },
    {
      id: 'berries-banana-smoothie-bowl',
      name: 'Berries & Banana Smoothie Bowl',
      description:
        'Sweet banana, blended with blueberries and strawberries for tanginess, and topped with sliced bananas and granola.',
      prices: [{ label: null, value: 420 }],
      tags: ['veg', 'seeds', 'dairy'],
    },
    {
      id: 'coconut-raspberry-smoothie-bowl',
      name: 'Coconut Raspberry Smoothie Bowl',
      description:
        'Coconut cream and tangy raspberries, blended into a refreshing smoothie, and topped with super seeds.',
      prices: [{ label: null, value: 450 }],
      tags: ['vegan', 'seeds'],
    },
  ],
};

const eggs: MenuSection = {
  id: 'protein-rich-eggs',
  name: 'Protein Rich Eggs',
  note: null,
  serviceWindow: null,
  items: [
    {
      id: 'three-egg-stuffed-omelette',
      name: '3-Egg Stuffed Omelette',
      description: 'Served with toasted bread.',
      prices: [
        { label: 'Plain', value: 200 },
        { label: 'Masala', value: 250 },
        { label: 'Mushroom and Cheese', value: 300 },
        { label: 'Spicy Chicken', value: 350 },
      ],
      tags: ['egg'],
    },
    {
      id: 'masala-akuri',
      name: 'Masala Akuri',
      description: 'Scrambled creamy eggs/paneer, served with toasted bread.',
      prices: [
        { label: null, value: 200 },
        { label: null, value: 250 },
      ],
      tags: ['egg', 'dairy'],
      priceNote:
        'Printed as "200/250" — which price is eggs vs paneer needs owner confirmation.',
    },
    {
      id: 'shakshuka',
      name: 'Shakshuka',
      description:
        'Eggs poached in a spicy tomato and bell pepper sauce, served with toasted bread',
      prices: [{ label: null, value: 380 }],
      tags: ['egg'],
    },
    {
      id: 'turkish-eggs',
      name: 'Turkish Eggs',
      description:
        'Poached eggs, served on a bed of herby garlic yogurt, and topped with paprika butter. Served with toasted bread.',
      prices: [{ label: null, value: 350 }],
      tags: ['egg', 'dairy'],
    },
    {
      id: 'french-toast',
      name: 'French Toast',
      description:
        'Fluffy slabs of french toast, topped with toasted almond slivers, maple syrup, with a side of mix-berry compote.',
      prices: [{ label: null, value: 380 }],
      tags: ['egg', 'dairy'],
    },
    {
      id: 'pancakes',
      name: 'Pancakes',
      description: 'Light and airy pancakes, topped with butter and maple syrup.',
      prices: [{ label: null, value: 380 }],
      tags: ['egg', 'dairy'],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Toasts, salads & sharing plates                                      */
/* ------------------------------------------------------------------ */

const openToasts: MenuSection = {
  id: 'open-toasts',
  name: 'Unique Open Toasts',
  note: 'Made with in-house bread.',
  serviceWindow: null,
  items: [
    {
      id: 'miso-mushroom',
      name: 'Miso Mushroom',
      description:
        'Umami rich miso mushrooms, parmesan, fresh herbs, and roasted cherry tomatoes.',
      prices: [{ label: null, value: 250 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'avo-pesto',
      name: 'Avo & Pesto',
      description:
        'Basil pesto, guacamole, and sliced avocado with lettuce and roasted cherry tomatoes.',
      prices: [{ label: null, value: 350 }],
      tags: ['vegan'],
    },
    {
      id: 'tomato-ricotta',
      name: 'Tomato & Ricotta',
      description:
        'Creamy ricotta with sundried tomatoes, roasted cherry tomatoes, lettuce, and balsamic glaze.',
      prices: [{ label: null, value: 350 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'scrambled-eggs-mushroom',
      name: 'Scrambled Eggs & Mushroom',
      description:
        'Creamy scrambled eggs with sautéed mushrooms, parmesan, and herbs.',
      prices: [{ label: null, value: 250 }],
      tags: ['egg', 'dairy'],
    },
    {
      id: 'curried-prawns',
      name: 'Curried Prawns',
      description:
        'Succulent prawns tossed in coconut based curry, topped with spring onions.',
      prices: [{ label: null, value: 280 }],
      tags: ['fish'],
    },
    {
      id: 'bbq-pulled-chicken',
      name: 'BBQ Pulled Chicken',
      description:
        'Pulled chicken tossed in BBQ sauce, topped with lettuce and grated cheddar cheese.',
      prices: [{ label: null, value: 350 }],
      tags: ['chicken'],
    },
  ],
};

const salads: MenuSection = {
  id: 'salads',
  name: 'Salads',
  note: null,
  serviceWindow: '12:00 pm - 3:00 pm & 7:00 pm to 10:00 pm',
  items: [
    {
      id: 'smoked-caesar-salad',
      name: 'Smoked Caesar Salad',
      description:
        'Kale and romaine lettuce, tossed in smoked caesar dressing, topped with cherry tomatoes, olives, and homemade croutons.',
      prices: [{ label: null, value: 250 }],
      tags: ['veg', 'dairy'],
    },
    {
      // Printed menu spells this "vinaigratte" — preserved verbatim.
      id: 'mexican-veggie-salad',
      name: 'Mexican Veggie Salad',
      description:
        'Romaine lettuce, beans, sweet corn, cherry tomatoes, red bell peppers, onion, tossed in homemade vinaigratte and coriander.',
      prices: [{ label: null, value: 250 }],
      tags: ['vegan'],
    },
    {
      id: 'avo-crunch-salad',
      name: 'Avo Crunch Salad',
      description:
        'Mixed lettuce, cherry tomatoes, English cucumbers, toasted super seeds, avocado chunks, tossed in homemade honey mustard dressing.',
      prices: [{ label: null, value: 280 }],
      tags: ['vegan', 'seeds'],
    },
  ],
};

const sharingPlates: MenuSection = {
  id: 'sharing-plates',
  name: 'Sharing Plates',
  note: null,
  serviceWindow: null,
  items: [
    {
      id: 'potato-croquettes',
      name: 'Potato Croquettes',
      description:
        'Creamy mashed potatoes, seasoned lightly, crumb-coated and fried until golden. Served with a dip.',
      prices: [{ label: null, value: 250 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'edamame-croquettes',
      name: 'Edamame Croquettes',
      description:
        'Creamy mashed potatoes and steamed edamame beans, seasoned lightly, crumb-coated. Served with a dip.',
      prices: [{ label: null, value: 300 }],
      tags: ['vegan'],
    },
    {
      id: 'potato-fries',
      name: 'Potato Fries',
      description: null,
      prices: [
        { label: 'Salted', value: 200 },
        { label: 'Thecha', value: 280 },
        { label: 'Garlic & Parmesan', value: 280 },
      ],
      tags: ['veg'],
    },
    {
      id: 'irish-nachos',
      name: 'Irish Nachos',
      description:
        'Popped potato chips, topped with spicy kidney beans, tangy salsa, & served with a side of sour cream and guacamole.',
      prices: [{ label: null, value: 380 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'chicken-popcorn',
      name: 'Chicken Popcorn',
      description:
        'Juicy chicken chunks, fried crispy, and tossed in garlic and parmesan seasoning. Served with a dip.',
      prices: [{ label: null, value: 350 }],
      tags: ['chicken'],
    },
    {
      id: 'spicy-fried-chicken',
      name: 'Spicy Fried Chicken',
      description:
        'Soft chicken tenders, fried to perfection, and served with a dip.',
      prices: [{ label: null, value: 350 }],
      tags: ['chicken'],
    },
    {
      id: 'fish-and-chips',
      name: 'Fish & Chips',
      description:
        'Our take on the classic British preparation. Served with a side of tartar sauce.',
      prices: [{ label: null, value: 350 }],
      tags: ['fish'],
    },
    {
      id: 'crispy-thecha-prawns',
      name: 'Crispy Thecha Prawns',
      description:
        'Prawns marinated with homemade spicy thecha, crumb coated and fried to perfection. Served with a dip.',
      prices: [{ label: null, value: 400 }],
      tags: ['fish'],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Mains                                                                */
/* ------------------------------------------------------------------ */

const heartyMeals: MenuSection = {
  id: 'hearty-meals',
  name: 'Hearty Meals',
  note: null,
  serviceWindow: '12:00 pm - 3:00 pm & 7:00 pm to 10:00 pm',
  items: [
    {
      id: 'cottage-cheese-steak',
      name: 'Cottage Cheese Steak',
      description:
        'Spice marinated paneer slices, pan-grilled and served alongside brown rice, sauteed veggies and a creamy mushroom sauce.',
      prices: [{ label: null, value: 420 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'charred-broccoli-steak',
      name: 'Charred Broccoli Steak',
      description:
        'Charred broccoli, served alongside brown rice and a herbed yogurt.',
      prices: [{ label: null, value: 480 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'cottage-cheese-milanese',
      name: 'Cottage Cheese Milanese',
      description:
        'Crumb fried paneer,served with mashed potatoes and mixed greens, on a bed of tangy tomato sauce.',
      prices: [{ label: null, value: 525 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'peri-peri-chicken-bowl',
      name: 'Peri Peri Chicken Bowl',
      description:
        'Peri peri chicken chunks, salsa, fresh veggies, served alongside brown rice, topped with a fresh yogurt dressing.',
      prices: [{ label: null, value: 380 }],
      tags: ['chicken', 'dairy'],
    },
    {
      id: 'oven-roasted-chicken',
      name: 'Oven Roasted Chicken',
      description:
        'Marinated chicken roasted juicy, served alongside mashed potatoes, sauteed veggies, and a pan sauce.',
      prices: [{ label: null, value: 420 }],
      tags: ['chicken', 'dairy'],
    },
    {
      id: 'harissa-chicken',
      name: 'Harissa Chicken',
      description:
        'Spicy harissa chicken roasted juicy, served alongside mashed potatoes, sauteed veggies, and a pan sauce.',
      prices: [{ label: null, value: 450 }],
      tags: ['chicken', 'dairy'],
    },
    {
      id: 'tilapia-lemon-caper',
      name: 'Tilapia with Lemon Caper Sauce',
      description:
        'Pan-grilled tilapia fillets, served with sauteed veggies, crispy potato wedges, and a lemon caper sauce.',
      prices: [{ label: null, value: 380 }],
      tags: ['fish', 'dairy'],
    },
  ],
};

const pizza: MenuSection = {
  id: 'healthier-pizza',
  name: 'Healthier Pizza',
  note: 'Crafted with Italian 00 and wholesome buckwheat flour for a light, crisp crust with rustic character.',
  serviceWindow: '12:00 pm - 3:00 pm & 7:00 pm to 10:00 pm',
  items: [
    {
      id: 'margherita',
      name: 'Margherita',
      description: 'Classic combination of mozzarella, basil and tomatoes.',
      prices: [{ label: null, value: 400 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'farmhouse',
      name: 'Farmhouse',
      description:
        'Fresh colourful veggies and melted mozzarella, on a bed of homemade tomato sauce.',
      prices: [{ label: null, value: 480 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'gochujang-paneer',
      name: 'Gochujang Paneer',
      description:
        'Chunks of paneer, tossed in a spicy and tangy Gochujang sauce, and topped with mozzarella.',
      prices: [{ label: null, value: 520 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'mushroom-confit-garlic',
      name: 'Mushroom & Confit Garlic',
      description:
        'Earthy mushrooms and mild confit garlic, on a bed of cream-based sauce.',
      prices: [{ label: null, value: 600 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'chicken-pepperoni',
      name: 'Chicken Pepperoni',
      description:
        'Pepperoni chicken, on a bed of homemade tomato sauce, topped with hot honey and parsley.',
      prices: [{ label: null, value: 400 }],
      tags: ['chicken', 'dairy'],
    },
    {
      id: 'chicken-sausage',
      name: 'Chicken Sausage',
      description:
        'Chicken sausage chunks on a bed of homemade tomato sauce, topped with caramalised onions, and dollops of fresh basil pesto.',
      prices: [{ label: null, value: 600 }],
      tags: ['chicken', 'dairy'],
    },
  ],
};

const toastedOrWrapped: MenuSection = {
  id: 'toasted-or-wrapped',
  name: 'Toasted OR Wrapped',
  note: 'Sandwiches served in between two sourdough slices, and wraps served in white wheat tortillas.',
  serviceWindow: '12:00 pm - 10:00pm',
  items: [
    {
      id: 'grilled-cheese-sandwich',
      name: 'Grilled Cheese Sandwich',
      description: 'A mix of mozzarella, cheddar and parmesan, with mustard.',
      prices: [{ label: null, value: 350 }],
      tags: ['dairy'],
    },
    {
      id: 'mushroom-spinach',
      name: 'Mushroom & Spinach',
      description:
        'Sauteed mushrooms, spinach and processed cheese, with mustard mayo.',
      prices: [
        { label: 'Sandwich', value: 360 },
        { label: 'Wrap', value: 320 },
      ],
      tags: ['veg', 'dairy'],
      priceNote:
        'Dual price printed as "360/320" — sandwich/wrap order inferred from the section note; confirm with owner.',
    },
    {
      // Printed menu spells this "chimmichuri" — preserved verbatim.
      id: 'exotic-veggies',
      name: 'Exotic Veggies',
      description: 'Sauteed mix-veggies, guacamole and chimmichuri.',
      prices: [
        { label: 'Sandwich', value: 450 },
        { label: 'Wrap', value: 400 },
      ],
      tags: ['vegan'],
      priceNote:
        'Dual price printed as "450/400" — sandwich/wrap order inferred from the section note; confirm with owner.',
    },
    {
      id: 'peri-peri-chicken-paneer',
      name: 'Peri Peri Chicken/Paneer',
      description:
        'Peri peri grilled chicken/paneer, bell peppers, onion, mayo and processed cheese.',
      prices: [
        { label: 'Sandwich', value: 360 },
        { label: 'Wrap', value: 320 },
      ],
      tags: ['veg', 'chicken', 'dairy'],
      priceNote:
        'Dual price printed as "360/320" — sandwich/wrap order inferred from the section note; confirm with owner.',
    },
    {
      id: 'pesto-chicken-paneer',
      name: 'Pesto Chicken/Paneer',
      description:
        'Fresh basil pesto,grilled chicken/paneer, sundried tomatoes, and feta cheese.',
      prices: [
        { label: 'Sandwich', value: 450 },
        { label: 'Wrap', value: 400 },
      ],
      tags: ['veg', 'chicken', 'dairy'],
      priceNote:
        'Dual price printed as "450/400" — sandwich/wrap order inferred from the section note; confirm with owner.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Dolce                                                                */
/* ------------------------------------------------------------------ */

const dolce: MenuSection = {
  id: 'dolce',
  name: 'Dolce',
  note: null,
  serviceWindow: '12:00 pm to 3:00 pm, 7:00 pm to 10:00 pm',
  items: [
    {
      // Printed menu spells this "Lights pongecake" — preserved verbatim.
      id: 'saffron-tres-leches',
      name: 'Saffron Tres Leches',
      description:
        'Lights pongecake, soaked in delicate saffron scented milk, topped with cream.',
      prices: [{ label: null, value: 325 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'chocolate-indulgence',
      name: 'Chocolate Indulgence',
      description:
        'Chocolate sponge,topped with decadent chocolate cream.',
      prices: [{ label: null, value: 325 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'basil-panna-cotta',
      name: 'Basil Panna Cotta',
      description:
        'Silky basil-infused panna cotta with a refreshing, subtle finish. Topped with sweetened cherry tomato puree and crumbs.',
      prices: [{ label: null, value: 325 }],
      tags: ['dairy'],
      priceNote:
        'A second dietary icon on the printed menu is ambiguous at scan resolution; tagged dairy only pending confirmation.',
    },
    {
      id: 'skillet-cookie',
      name: 'Skillet Cookie',
      description:
        'Freshly baked choco-chip cookie in a skillet, topped with a scoop of vanilla ice cream and a drizzle of chocolate syrup.',
      prices: [{ label: null, value: 285 }],
      tags: ['veg', 'dairy'],
    },
    {
      id: 'tiramisu',
      name: 'Tiramisu',
      description:
        'Lady fingers soaked in coffee, layered with creamed mascarpone and topped with powdered cocoa.',
      prices: [{ label: null, value: 380 }],
      tags: ['egg', 'dairy'],
    },
    {
      id: 'cheesecake',
      name: 'Cheesecake',
      description: 'Creamy set cheesecake with a buttery biscuit crust.',
      prices: [{ label: null, value: 280 }],
      tags: ['dairy'],
      priceNote:
        'A second dietary icon on the printed menu is ambiguous at scan resolution; tagged dairy only pending confirmation.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Tab groups                                                           */
/* ------------------------------------------------------------------ */

export const menuGroups: MenuGroup[] = [
  {
    id: 'coffee',
    label: 'Coffee',
    sections: [hotCoffee, icedCoffee],
  },
  {
    id: 'tea-cold',
    label: 'Tea & Cold',
    sections: [tea, juices, chocolate],
  },
  {
    id: 'breakfast',
    label: 'Breakfast',
    sections: [morningPlates, eggs],
  },
  {
    id: 'toasts-sharing',
    label: 'Toasts & Sharing',
    sections: [openToasts, salads, sharingPlates],
  },
  {
    id: 'mains',
    label: 'Plates & Pizza',
    sections: [heartyMeals, pizza, toastedOrWrapped],
  },
  {
    id: 'dolce',
    label: 'Dolce',
    sections: [dolce],
  },
];

/** Total number of printed menu lines (for potential UI copy). */
export const menuItemCount = menuGroups.reduce(
  (total, group) =>
    total +
    group.sections.reduce((sum, section) => sum + section.items.length, 0),
  0,
);
