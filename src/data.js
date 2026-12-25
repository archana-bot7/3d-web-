export const img = (id) => `${import.meta.env.BASE_URL}dishes/${id}.png`
export const photo = (id) => `${import.meta.env.BASE_URL}photos/${id}.jpg`
export const INFO = {
  address: ['Bhaktapur', 'Nepal'],
  phone: 'xxxxx',
  tel: 'xxxxx',
  email: 'qubittech11@gmail.com',
  insta: 'https://instagram.com/',
  tiktok: 'https://tiktok.com/',
  facebook: 'https://facebook.com/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Bhaktapur+Nepal',
}
export const BITES = [
  { id: 'burratasalad', name: 'Burrata Salad', desc: 'Creamy burrata, heirloom tomatoes, micro herbs, aged balsamic and olive oil.', price: 16 },
  { id: 'lamb', name: 'Lamb Chops', desc: 'Pan-seared chops with roasted cherry tomatoes, mushrooms and fresh parsley.', price: 32 },
  { id: 'mash', name: 'Chive Butter Mash', desc: 'Whipped potato, a melting knob of butter, crispy onions and chives.', price: 9 },
  { id: 'mushroomtoast', name: 'Mushroom Cheese Toast', desc: 'Toasted sourdough, melted cheese and thyme-roasted mushrooms.', price: 11 },
  { id: 'tomatotoast', name: 'Burrata Tomato Toast', desc: 'Fresh burrata, slow-roasted tomatoes, basil and good olive oil on charred bread.', price: 10 },
  { id: 'raspcheese', name: 'Raspberry Cheesecake', desc: 'Baked golden cheesecake, biscuit base and fresh raspberries.', price: 11 },
]
export const CARDS = [
  { id: 'scallop', name: 'Seared Scallop', tile: '#B01236', photo: 'scallop' },
  { id: 'salmon', name: 'Grilled Salmon', tile: '#2FA797', photo: 'salmon' },
  { id: 'seafood', name: 'Seafood Platter', tile: '#FFB81C', photo: 'seafood' },
  { id: 'brava', name: 'Crispy Potatoes', tile: '#5E0F20', photo: 'potatoes' },
  { id: 'chicken2', name: 'Roast Lemon Chicken', tile: '#5E0F20', photo: 'chicken2' },
  { id: 'bretonne', name: 'Brittany Shrimp', tile: '#B01236', photo: 'shrimp' },
  { id: 'curry', name: 'Thai Red Curry', tile: '#2FA797', photo: 'curry' },
  { id: 'forestiere', name: 'Forest Mushroom', tile: '#FFB81C', photo: 'mushroom' },
  { id: 'dolce', name: 'Tiramisu', tile: '#5E0F20', photo: 'tiramisu2' },
  { id: 'basque', name: 'Burnt Basque Cheesecake', tile: '#2FA797', photo: 'cheesecake' },
  { id: 'meatloaf', name: 'Cheesy Meatloaf', tile: '#FFB81C', photo: 'meatloaf' },
  { id: 'heirloom', name: 'Heirloom Burrata Toast', tile: '#B01236', photo: 'heirloom' },
  { id: 'breadbowl', name: 'Spiced Bread Bowl', tile: '#2FA797', photo: 'breadbowl' },
  { id: 'basque1', name: 'Basque Cheesecake Slices', tile: '#5E0F20', photo: 'basque' },
]
export const NAMES = [
  ['Burrata', 'Melt', 'Stack', 'Shrimp', 'Mushroom', 'Classic'],
  ['Potatoes', 'Croquettes', 'Prawns', 'Tartare', 'Rösti', 'Tiramisu'],
  ['Burger', 'Pizza', 'Spaghetti', 'Mussels', 'Cheesecake', 'Mojito'],
]
export const PEOPLE = [
  ['dinner', 'Long candlelit dinners'],
  ['cheers', 'Cheers, again'],
  ['lounge', 'Golden-hour hangs'],
  ['group', 'The whole gang'],
]
// photos: [photo id, name, description, price, vegetarian]
const RAW = {
  Bites: {
    photos: [
      ['pasta', 'Garlic Prawn Spaghetti', 'chilli, parsley, grilled garlic bread', 22],
      ['chicken', 'Grilled Chicken Salad', 'avocado, tomato, cucumber, herbs', 19],
      ['burger', 'Qubit Cheeseburger', 'beef patty, cheddar, pickles, red onion', 21],
      ['pizza', 'Salami & Mozzarella Pizza', 'tomato, basil, black olives', 20],
      ['soup', 'Roasted Pumpkin Soup', 'cream, toasted seeds, purple basil', 12, 'V'],
      ['salad', 'Garden Rocket Salad', 'rocket, tomato, avocado, red onion', 14, 'V'],
    ],
    list: [
      ['Burrata Toast', 'tomato, basil oil', 9, 'V'], ['Swiss Melt', 'gruyère, gherkin, pearl onion', 8, 'V'], ['Basque Stack', 'salami, olives, gherkin', 8],
      ['Brittany Shrimp', 'lemon cream, chives', 10], ['Forest Mushroom', 'truffled crème fraîche', 9, 'V'], ['Ham Croquettes', 'six, crisp, béchamel-soft', 9],
      ['Garlic Prawns', 'garlic, chilli, sourdough', 14], ['Marinated Olives', 'orange, thyme, chilli', 5, 'V'], ['Warm Focaccia', 'rosemary, sea salt, olive oil', 6, 'V'],
    ],
  },
  'Toasts & Sides': {
    photos: [
      ['heirloom', 'Heirloom Burrata Toast', 'charred sourdough, burrata, balsamic', 12, 'V'],
      ['tomatotoast', 'Roasted Tomato Toast', 'whipped cheese, basil, olive oil', 10, 'V'],
      ['mushroomtoast', 'Mushroom Cheese Toast', 'melted cheese, thyme mushrooms', 11, 'V'],
      ['burratasalad', 'Burrata Salad', 'heirloom tomato, micro herbs, balsamic', 16, 'V'],
      ['mash', 'Chive Butter Mash', 'whipped potato, crispy onions', 9, 'V'],
      ['potatoes', 'Crispy Garlic Potatoes', 'parmesan, parsley, garlic', 9, 'V'],
    ],
    list: [['Rocket & Parmesan', 'lemon, olive oil', 8, 'V'], ['Buttered Greens', 'garlic, chilli', 7, 'V'], ['Fries', 'sea salt, aioli', 6, 'V'], ['Sourdough & Butter', 'cultured butter, flaky salt', 6, 'V']],
  },
  Mains: {
    photos: [
      ['salmon', 'Grilled Salmon', 'dill caper cream, asparagus, potatoes', 29],
      ['lamb', 'Lamb Chops', 'roasted tomato, mushrooms, parsley', 32],
      ['chicken2', 'Roast Lemon Chicken', 'thyme, rosemary, pan juices', 27],
      ['curry', 'Thai Red Curry', 'chicken, basil, peppers, jasmine rice', 23],
      ['meatloaf', 'Cheesy Meatloaf', 'melted cheese, parsley, pan gravy', 24],
      ['breadbowl', 'Spiced Meatball Bread Bowl', 'rich sauce, coriander, chilli', 19],
      ['seafood', 'Seafood Platter, to share', 'shrimp, crab and oysters on ice', 58],
    ],
    list: [['Dry-aged Ribeye', 'café-de-Paris butter, fries', 36], ['Mussels & Fries', 'white wine, shallot', 26], ['Potato Gnocchi', 'brown butter, sage', 24, 'V'], ['Wood-roasted Cauliflower', 'tahini, dukkah', 22, 'V']],
  },
  Sweet: {
    photos: [
      ['tiramisu', 'Tiramisu', 'mascarpone, espresso, cocoa', 10, 'V'],
      ['cherry', 'Cherry Cheesecake', 'vanilla cream, warm cherry sauce', 11, 'V'],
      ['blueberry', 'Blueberry Crumble Cup', 'layered cream, berries, biscuit', 10, 'V'],
      ['pineapple', 'Pineapple Coconut Cheesecake', 'toasted coconut, whipped cream', 10, 'V'],
      ['strawberry', 'Strawberry Cheesecake', 'fresh strawberries, biscuit base', 11, 'V'],
      ['raspcheese', 'Raspberry Cheesecake', 'golden baked, fresh raspberries', 11, 'V'],
      ['basque', 'Burnt Basque Cheesecake', 'caramelised top, creamy centre', 10, 'V'],
    ],
    list: [['Crème brûlée', 'vanilla bean, burnt sugar', 9, 'V'], ['Affogato', 'vanilla gelato, double espresso', 8, 'V'], ['Chocolate Fondant', 'warm, with cream', 11, 'V'], ['Gelato, two scoops', 'ask for today’s flavours', 7, 'V']],
  },
  Drinks: {
    photos: [
      ['mojito', 'Fresh Mint Mojito', 'rum, lime, mint, crushed ice', 13],
      ['rosemary', 'Rosemary Blood-Orange Spritz', 'bitter red, orange, rosemary', 14],
      ['spritz', 'Orange Mint Spritz', 'prosecco, orange, mint', 13],
      ['coconut', 'Coconut Lime Cooler', 'coconut cream, lime, no alcohol', 12, 'V'],
    ],
    list: [['Qubit Lager', 'draft, 0.3 l', 5.5], ['Negroni', 'gin, vermouth, bitter', 14], ['Vermouth on tap', 'red, rocks, orange', 8], ['Prosecco', 'glass', 9], ['Gin & Tonic', 'botanical gin, citrus', 15], ['Fresh Lemonade', 'mint, ice', 6], ['Espresso', 'single origin', 4], ['Flat White', 'oat or whole milk', 5]],
  },
}
const uniq = (rows) => rows.filter((r, i) => rows.findIndex((x) => x[1] === r[1] || x[0] === r[0]) === i)
// "More menu" tabs: Mains shows every savoury dish, Sweet every dessert, Drinks every drink.
export const MENU = {
  Mains: {
    photos: uniq([...RAW.Mains.photos, ...RAW.Bites.photos, ...RAW['Toasts & Sides'].photos]),
    list: uniq([...RAW.Mains.list, ...RAW.Bites.list, ...RAW['Toasts & Sides'].list]),
  },
  Sweet: RAW.Sweet,
  Drinks: RAW.Drinks,
}
export const NAV = [['Bites', 'bites'], ['Delicious', 'delicious'], ['Menu', 'carte'], ['Book', 'reserve'], ['Hours', 'hours'], ['Contact', 'visit']]
