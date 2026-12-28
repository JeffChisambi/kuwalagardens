export const HOURS = [
  { day: 'Monday–Thursday', time: '12:00 PM–10:00 PM' },
  { day: 'Friday–Saturday', time: '12:00 PM–11:00 PM' },
  { day: 'Sunday', time: '12:00 PM–9:00 PM' },
];

export const ADDRESS = '18 Seabreeze Avenue, Miami Beach, FL 33139, USA';
export const PHONE = '+1 (305) 555-0148';
export const EMAIL = 'hello@gastriva.example';
export const MAPS_URL = 'https://maps.google.com/?q=18+Seabreeze+Avenue+Miami+Beach+FL+33139';

export interface Dish { name: string; price: string; signature?: boolean; desc: string }
export interface MenuSection { idx: string; title: string; intro: string; img: string; dishes: Dish[] }

export const MENU: MenuSection[] = [
  {
    idx: '01 / 04',
    title: 'Breakfast & Bites',
    intro: 'Start the day right or grab a satisfying bite — fresh, hearty, and made to order.',
    img: '/images/menu-breakfast.jpg',
    dishes: [
      { name: 'French Toast', price: 'MK10000', desc: 'Golden-fried bread, dusted with sugar and served with syrup.' },
      { name: 'Fluffy Pancakes', price: 'MK10000', desc: 'Soft, fluffy pancakes stacked and finished with syrup.' },
      { name: 'Eggs on Toast', price: 'MK8000', desc: 'Freshly cooked eggs served on toasted artisan bread.' },
      { name: 'Veggie Omelette', price: 'MK12000', desc: 'A fluffy omelette folded with seasonal vegetables.' },
      { name: 'Kuwala Breakfast', price: 'MK14000', desc: 'Our full breakfast — eggs, toast, and all the trimmings.' },
      { name: 'Extras: Avo (seasonal)', price: 'MK2500', desc: 'Fresh seasonal avocado served on the side.' },
      { name: 'Prego-chicken', price: 'MK14000', desc: 'Grilled chicken with our signature prego sauce.' },
      { name: 'Prego-beef', price: 'MK15000', desc: 'Grilled beef with our signature prego sauce.' },
      { name: 'Chicken burger', price: 'MK15000', desc: 'Juicy chicken patty, fresh lettuce, and house sauce.' },
      { name: 'Kuwala burger', price: 'MK20000', desc: 'Our signature burger — double patty and all the extras.' },
      { name: 'Fish burger', price: 'MK18000', desc: 'Crispy fish fillet with crunchy salad and tartare.' },
      { name: 'Cheeseburger', price: 'MK18000', desc: 'Classic beef burger topped with melted cheese.' },
      { name: 'Prawn bites', price: 'MK14000', desc: 'Golden-fried prawns served with a dipping sauce.' },
    ],
  },
  {
    idx: '02 / 04',
    title: 'Mains & Pizzas',
    intro: 'Hearty signatures, fresh bowls, and wood-fired pizzas — our kitchen\'s most-loved creations.',
    img: '/images/menu-mains.jpg',
    dishes: [
      { name: 'Margherita', price: 'MK18000', desc: 'Classic tomato, mozzarella, and fresh basil pizza.' },
      { name: 'Creamy Garlic Pesto', price: 'MK18000', desc: 'A rich garlic-pesto base with mozzarella and basil.' },
      { name: 'Chicken Oregano', price: 'MK20000', desc: 'Grilled chicken, oregano, and mozzarella on a crisp base.' },
      { name: 'Chicken Olive Pizza', price: 'MK22000', desc: 'Chicken and olives over a tomato-mozzarella base.' },
      { name: 'Filetto Di Manzo', price: 'MK25000', desc: 'Beef fillet pizza with mozzarella and a rich base.' },
      { name: 'Prawn Pizza', price: 'MK26000', desc: 'Prawns, mozzarella, and a delicate seafood base.' },
      { name: 'Full House', price: 'MK18000', desc: 'A loaded pizza with a little of everything.' },
      { name: 'Mediterranean Tuna', price: 'MK18000', desc: 'Tuna, olives, and mozzarella on a classic base.' },
      { name: 'Mongolian Stir Fry: Chicken', price: 'MK16000', desc: 'Wok-tossed chicken with fresh vegetables and sauce.' },
      { name: 'Mongolian Stir Fry: Beef', price: 'MK18000', desc: 'Wok-tossed beef with fresh vegetables and sauce.' },
      { name: 'Mongolian Stir Fry: Egg Plant', price: 'MK14000', desc: 'Wok-tossed eggplant with fresh vegetables and sauce.' },
      { name: 'Kuwala Sweet Spicy Wings', price: 'MK14000', desc: 'Crispy wings glazed in our sweet and spicy sauce.' },
      { name: 'Chicken Waffle', price: 'MK15000', desc: 'Crispy chicken served on a sweet waffle.' },
      { name: 'Fish Wraps', price: 'MK16000', desc: 'Grilled fish wrapped with fresh salad and sauce.' },
      { name: 'Chicken Wrap', price: 'MK15000', desc: 'Grilled chicken wrapped with fresh salad and sauce.' },
      { name: 'Chicken Sandwich', price: 'MK14000', desc: 'Grilled chicken in a toasted sandwich with salad.' },
      { name: 'Chicken Mayo Sandwich', price: 'MK15000', desc: 'Grilled chicken with creamy mayo in a toasted bun.' },
      { name: 'Chicken Lollipops', price: 'MK15000', desc: 'Crispy chicken lollipops with a dipping sauce.' },
      { name: 'Kuwala Steak', price: 'MK22000', desc: 'Our signature grilled steak, cooked to your liking.' },
      { name: 'Kuwala Platter', price: 'MK29000', desc: 'A generous sharing platter of our kitchen favourites.' },
      { name: 'Chicken Alfredo', price: 'MK20000', desc: 'Fettuccine tossed in a creamy Alfredo sauce with chicken.' },
      { name: 'Panfried Chambo', price: 'MK18000', desc: 'Pan-fried local chambo fillet with seasonal sides.' },
      { name: 'Beef or Chicken Stir Fry', price: 'MK18000', desc: 'Wok-tossed beef or chicken with fresh vegetables.' },
    ],
  },
  {
    idx: '03 / 04',
    title: 'Desserts',
    intro: 'Finish your meal with something sweet — pastries, cakes, waffles, and pancakes.',
    img: '/images/menu-desserts.jpg',
    dishes: [
      { name: 'French Croissants', price: 'MK3000', desc: 'Buttery, flaky croissants baked fresh each morning.' },
      { name: 'Pain au Chocolat', price: 'MK4500', desc: 'Flaky pastry filled with rich dark chocolate.' },
      { name: 'Nutella Croissant', price: 'MK5000', desc: 'Buttery croissant filled with creamy Nutella.' },
      { name: 'Chocolate Cake', price: 'MK7000', desc: 'Rich, moist chocolate cake with a smooth glaze.' },
      { name: 'Carrot Cake', price: 'MK7000', desc: 'Spiced carrot cake topped with cream cheese frosting.' },
      { name: 'Waffle with Ice Cream', price: 'MK10000', desc: 'Fresh waffle served with a scoop of vanilla ice cream.' },
      { name: 'Choc Waffle with Ice Cream', price: 'MK10000', desc: 'Chocolate waffle served with a scoop of ice cream.' },
      { name: 'Waffle with Banana', price: 'MK9000', desc: 'Fresh waffle topped with sliced banana.' },
      { name: 'Waffle with Nutella', price: 'MK11000', desc: 'Fresh waffle drizzled with creamy Nutella.' },
      { name: 'Pancake with Nutella', price: 'MK12000', desc: 'Fluffy pancakes finished with Nutella.' },
      { name: 'Pancake with Cream and Banana', price: 'MK13000', desc: 'Fluffy pancakes with cream and fresh banana.' },
    ],
  },
  {
    idx: '04 / 04',
    title: 'Drinks & Refreshments',
    intro: 'Coffee, tea, smoothies, milkshakes, juices, and refreshing drinks for every moment.',
    img: '/images/menu-drinks.jpg',
    dishes: [
      { name: 'Plunger Coffee', price: 'MK4000', desc: 'Smooth, rich plunger-pressed coffee.' },
      { name: 'Espresso', price: 'MK2500', desc: 'A bold, concentrated shot of coffee.' },
      { name: 'Americano', price: 'MK4000', desc: 'Espresso diluted with hot water.' },
      { name: 'Cappuccino', price: 'MK4500', desc: 'Espresso with steamed milk and foam.' },
      { name: 'Macchiato', price: 'MK5500', desc: 'Espresso marked with a dash of milk.' },
      { name: 'Mocha', price: 'MK5500', desc: 'Espresso with chocolate and steamed milk.' },
      { name: 'Latte', price: 'MK5000', desc: 'Espresso with steamed milk, lightly textured.' },
      { name: 'Iced Coffee', price: 'MK5500', desc: 'Chilled coffee over ice.' },
      { name: 'Caramel Iced Latte', price: 'MK5500', desc: 'Iced latte with a caramel twist.' },
      { name: 'Salted Caramel Latte', price: 'MK5500', desc: 'Latte with salted caramel flavour.' },
      { name: 'Fresh Mint Tea', price: 'MK2500', desc: 'Refreshing tea infused with fresh mint.' },
      { name: 'Herbal Teas', price: 'MK3000', desc: 'A selection of soothing herbal infusions.' },
      { name: 'Masala Tea', price: 'MK3500', desc: 'Warm, spiced Indian-style tea.' },
      { name: 'Tea Latte', price: 'MK3800', desc: 'Tea with steamed milk for a creamy finish.' },
      { name: 'English Tea', price: 'MK3000', desc: 'Classic black tea, brewed to perfection.' },
      { name: 'Rooibos Tea', price: 'MK3000', desc: 'Caffeine-free red bush tea, naturally sweet.' },
      { name: 'Smoothies', price: 'MK6000', desc: 'Blended fresh fruit smoothies — ask your waiter for flavours.' },
      { name: 'Milkshake: Vanilla', price: 'MK7000', desc: 'Thick, creamy vanilla milkshake.' },
      { name: 'Milkshake: Strawberry', price: 'MK7000', desc: 'Thick, creamy strawberry milkshake.' },
      { name: 'Milkshake: Chocolate', price: 'MK7000', desc: 'Thick, creamy chocolate milkshake.' },
      { name: 'Local Lemonade', price: 'MK4000', desc: 'Freshly made local lemonade, chilled.' },
      { name: 'Still Water', price: 'MK1500', desc: 'Refreshing still water.' },
      { name: 'Sparkling Water', price: 'MK2500', desc: 'Crisp sparkling water.' },
      { name: 'Sprite, Coke, Fanta', price: 'MK2000', desc: 'Your favourite soft drinks, chilled.' },
      { name: 'Soda, Tonic, Ginger Ale', price: 'MK3000', desc: 'Classic mixers, served chilled.' },
      { name: 'Appletiser, Graptiser', price: 'MK3000', desc: 'Sparkling fruit refreshers.' },
      { name: 'Red Bull', price: 'MK3500', desc: 'Energy drink, served cold.' },
      { name: 'Gondapower', price: 'MK2000', desc: 'A refreshing power drink.' },
      { name: 'Moringa Zing', price: 'MK2500', desc: 'A zingy moringa-infused refreshment.' },
      { name: 'Fresh Juice: ABC Glow', price: 'MK6000', desc: 'Freshly squeezed juice blend.' },
      { name: 'Fresh Juice: Cucumber Detox', price: 'MK6000', desc: 'A clean, refreshing cucumber juice.' },
      { name: 'Fresh Juice: Carrot Affair', price: 'MK6000', desc: 'Sweet, vibrant carrot juice.' },
      { name: 'Fresh Juice: Citrus Refresh', price: 'MK6000', desc: 'Bright, zesty citrus juice.' },
    ],
  },
];

export interface Post {
  slug: string;
  cat: string;
  date: string;
  title: string;
  excerpt: string;
  img: string;
  body: { h?: string; p: string }[];
}

export const POSTS: Post[] = [
  {
    slug: 'the-mediterranean-table',
    cat: 'Food & Culture',
    date: 'October 18, 2026',
    title: 'The Mediterranean Table: A Celebration of Fresh Flavors',
    excerpt: 'Discover how fresh seasonal ingredients, simple techniques, and Mediterranean traditions come together to create extraordinary food.',
    img: '/images/herbs.jpg',
    body: [
      { p: 'There is something special about Mediterranean cuisine. It celebrates freshness, simplicity, and the natural beauty of ingredients.' },
      { h: 'The Beauty of Seasonal Ingredients', p: 'At GASTRIVA, we believe exceptional dishes begin with exceptional ingredients. Fresh vegetables, aromatic herbs, carefully selected seafood, and quality produce create the foundation of our cooking.' },
      { h: 'Tradition Meets Creativity', p: 'Our culinary approach respects traditional techniques while embracing modern ideas. Every recipe is an opportunity to create something familiar yet distinctive.' },
      { h: 'Food Is Better When Shared', p: 'The Mediterranean table is about connection. It is a place where friends gather, stories unfold, and every meal becomes a reason to celebrate.' },
      { p: 'At GASTRIVA, we invite you to experience the Mediterranean spirit, one memorable dish at a time.' },
    ],
  },
  {
    slug: 'behind-the-kitchen',
    cat: 'Behind the Scenes',
    date: 'October 8, 2026',
    title: 'Behind the Kitchen: The Art of Creating a Signature Dish',
    excerpt: 'Step inside our kitchen and discover the creativity, precision, and passion behind every GASTRIVA signature creation.',
    img: '/images/plating.jpg',
    body: [
      { p: 'Every signature dish at GASTRIVA begins long before it reaches the table. It starts with a conversation in the kitchen, a single ingredient at its peak, and a question about what it could become.' },
      { h: 'From Idea to First Tasting', p: 'Our chefs test, taste, and refine each idea over several weeks. Small changes in texture, acidity, or temperature can transform how a plate feels, so nothing is rushed.' },
      { h: 'Precision in Every Detail', p: 'Once a dish is ready, every element is documented and practiced until it can be served with the same care on a busy Saturday night as on a quiet Tuesday afternoon.' },
      { p: 'The result is a plate that feels effortless to our guests, built on countless hours of patience and craft behind the kitchen doors.' },
    ],
  },
  {
    slug: 'an-evening-of-elegance',
    cat: 'Dining Experience',
    date: 'September 24, 2026',
    title: 'An Evening of Elegance: Creating the Perfect Dining Experience',
    excerpt: 'From the atmosphere to the final course, explore the details that turn an ordinary dinner into an unforgettable evening.',
    img: '/images/dining.jpg',
    body: [
      { p: 'A memorable evening is shaped by much more than the food on the plate. Light, sound, pacing, and the warmth of a welcome all play their part.' },
      { h: 'Setting the Atmosphere', p: 'Our dining room is designed to feel intimate without ever feeling formal. Soft lighting, natural textures, and thoughtful music create a calm space to slow down.' },
      { h: 'Service With Intention', p: 'Our team reads each table with care, knowing when to share the story behind a dish and when to simply let a conversation flow.' },
      { p: 'From the first glass to the final course, every detail is there to help you feel at home and leave with a moment worth remembering.' },
    ],
  },
  {
    slug: 'seasonal-ingredients',
    cat: 'Ingredients',
    date: 'September 12, 2026',
    title: 'Seasonal Ingredients, Exceptional Possibilities',
    excerpt: 'Learn why cooking with the seasons inspires our chefs to create fresh, expressive, and exciting dishes.',
    img: '/images/vegetables.jpg',
    body: [
      { p: 'Cooking with the seasons is at the heart of everything we do. When ingredients are harvested at their best, they need very little to shine.' },
      { h: 'Working With Local Growers', p: 'We partner with farms and fishermen across Florida and beyond, choosing produce and seafood at the moment it tastes most alive.' },
      { h: 'A Menu That Keeps Evolving', p: 'As the seasons turn, our menu changes with them. Summer brings bright tomatoes and citrus, while cooler months invite roasted roots, wild mushrooms, and slow braises.' },
      { p: 'Each visit offers something new to discover, guided by nature and refined in our kitchen.' },
    ],
  },
];

export interface EventItem {
  slug: string;
  cat: string;
  title: string;
  day: string;
  month: string;
  time: string;
  date: string;
  excerpt: string;
  img: string;
  body: { h?: string; p: string }[];
}

export const EVENTS: EventItem[] = [
  {
    slug: 'mediterranean-evening',
    cat: 'Special Dining',
    title: 'Mediterranean Evening',
    day: '12',
    month: 'December 2026',
    time: '7:00 PM–10:00 PM',
    date: 'December 12, 2026',
    excerpt: 'An evening dedicated to Mediterranean flavors, carefully selected ingredients, and a special multi-course dining experience.',
    img: '/images/med-evening.jpg',
    body: [
      { p: 'Join us for a special evening celebrating the vibrant flavors and warm spirit of Mediterranean dining.' },
      { h: 'An Evening of Exceptional Flavors', p: 'Enjoy a specially curated multi-course menu inspired by seasonal ingredients and traditional Mediterranean cooking.' },
      { h: 'The Experience', p: 'Expect carefully prepared dishes, thoughtful pairings, and an intimate atmosphere designed for a memorable night.' },
    ],
  },
  {
    slug: 'the-chefs-table-experience',
    cat: 'Chef Experience',
    title: 'The Chef’s Table Experience',
    day: '19',
    month: 'December 2026',
    time: '6:30 PM–9:30 PM',
    date: 'December 19, 2026',
    excerpt: 'Join our culinary team for an intimate dining experience featuring signature creations and stories from the kitchen.',
    img: '/images/chef-table.jpg',
    body: [
      { p: 'Take a seat at the heart of our kitchen for an evening of signature creations, served and explained by the chefs who made them.' },
      { h: 'Stories From the Pass', p: 'Each course arrives with the story behind it, from the ingredient that inspired it to the techniques that bring it to life.' },
      { h: 'An Intimate Setting', p: 'With only twelve seats available, the Chef’s Table offers a rare, personal look at how GASTRIVA cooks.' },
    ],
  },
  {
    slug: 'winter-flavors-celebration',
    cat: 'Seasonal Event',
    title: 'Winter Flavors Celebration',
    day: '26',
    month: 'December 2026',
    time: '7:30 PM–10:30 PM',
    date: 'December 26, 2026',
    excerpt: 'Celebrate the season with comforting dishes, warm hospitality, and a thoughtfully curated seasonal menu.',
    img: '/images/winter.jpg',
    body: [
      { p: 'As the year draws to a close, gather with us for a warm and generous celebration of winter flavors.' },
      { h: 'A Seasonal Menu', p: 'Slow-roasted dishes, rich sauces, and comforting desserts come together in a menu created especially for the holidays.' },
      { h: 'Celebrate Together', p: 'Bring friends and family to share long plates, good wine, and the joyful spirit of the season.' },
    ],
  },
];
