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
    title: 'Starters',
    intro: 'Begin your experience with fresh, vibrant creations designed to awaken the senses.',
    img: '/images/burrata.jpg',
    dishes: [
      { name: 'Burrata & Heirloom Tomatoes', price: '$18', signature: true, desc: 'Creamy burrata, ripe heirloom tomatoes, fresh basil, and aged balsamic.' },
      { name: 'Mediterranean Prawn Tartare', price: '$21', desc: 'Fresh prawns, citrus dressing, avocado, herbs, and delicate olive oil.' },
      { name: 'Wild Mushroom Crostini', price: '$16', desc: 'Toasted artisan bread, seasonal mushrooms, whipped ricotta, and thyme.' },
      { name: 'Roasted Beetroot Salad', price: '$17', desc: 'Slow-roasted beetroot, baby greens, goat cheese, walnuts, and honey vinaigrette.' },
      { name: 'Seared Scallops', price: '$24', signature: true, desc: 'Golden-seared scallops, cauliflower purée, lemon butter, and fresh herbs.' },
    ],
  },
  {
    idx: '02 / 04',
    title: 'Main Courses',
    intro: 'Signature dishes inspired by Mediterranean traditions and elevated through contemporary culinary techniques.',
    img: '/images/seafood.jpg',
    dishes: [
      { name: 'Herb-Crusted Sea Bass', price: '$36', signature: true, desc: 'Fresh sea bass, roasted seasonal vegetables, lemon butter, and garden herbs.' },
      { name: 'Truffle Mushroom Risotto', price: '$29', desc: 'Creamy Arborio rice, wild mushrooms, Parmesan, and aromatic black truffle.' },
      { name: 'Grilled Filet Mignon', price: '$45', signature: true, desc: 'Premium beef tenderloin, silky potato purée, seasonal vegetables, and red wine jus.' },
      { name: 'Lobster Linguine', price: '$39', desc: 'Fresh lobster, handmade linguine, cherry tomatoes, garlic, and delicate seafood sauce.' },
      { name: 'Mediterranean Roast Chicken', price: '$31', desc: 'Free-range chicken, Provençal herbs, roasted potatoes, and lemon pan jus.' },
    ],
  },
  {
    idx: '03 / 04',
    title: 'Desserts',
    intro: 'Finish your experience with something beautifully sweet.',
    img: '/images/dessert.jpg',
    dishes: [
      { name: 'Classic Crème Brûlée', price: '$14', desc: 'Silky vanilla custard with a delicate caramelized sugar crust.' },
      { name: 'Chocolate Fondant', price: '$16', signature: true, desc: 'Warm dark chocolate cake with a rich molten center and vanilla cream.' },
      { name: 'Pistachio Panna Cotta', price: '$15', desc: 'Creamy panna cotta with roasted pistachio and seasonal berries.' },
      { name: 'Lemon Tart', price: '$14', desc: 'A crisp pastry shell filled with bright lemon cream and fresh citrus zest.' },
    ],
  },
  {
    idx: '04 / 04',
    title: 'Drinks & Beverages',
    intro: 'A refreshing collection of carefully selected beverages to complement every occasion.',
    img: '/images/drinks.jpg',
    dishes: [
      { name: 'Mediterranean Citrus Spritz', price: '$12', signature: true, desc: 'Fresh citrus, sparkling water, rosemary, and orange.' },
      { name: 'Berry Garden Cooler', price: '$11', desc: 'Mixed berries, fresh mint, lime, and sparkling water.' },
      { name: 'Classic Espresso', price: '$5', desc: 'Rich espresso with a balanced, aromatic finish.' },
      { name: 'Fresh Lemonade', price: '$7', desc: 'Freshly squeezed lemon, light sweetness, and chilled water.' },
      { name: 'Selected Wines by the Glass', price: 'From $14', desc: 'A rotating selection chosen to complement our seasonal menu.' },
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
