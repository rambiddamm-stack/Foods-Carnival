// ===== MENU DATA =====
const MENU_ITEMS = [
  // BURGERS
  { id: 1, cat: 'burgers', name: 'Zinger Burger', price: 299, desc: 'Crispy fried chicken patty with special sauce', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', badge: 'Popular' },
  { id: 2, cat: 'burgers', name: 'Zinger Cheese Burger', price: 349, desc: 'Zinger with melted cheese & veggies', img: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=400&q=80', badge: '' },
  { id: 3, cat: 'burgers', name: 'Chicken Paty Burger', price: 279, desc: 'Juicy grilled chicken patty burger', img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&q=80', badge: '' },
  { id: 4, cat: 'burgers', name: 'Double Deker Burger', price: 449, desc: 'Double stacked loaded burger', img: 'https://images.unsplash.com/photo-1625228333734-7fd0dc941c7c?w=400&q=80', badge: 'Special' },
  { id: 5, cat: 'burgers', name: 'Jalapeno Burger', price: 399, desc: 'Spicy jalapeno burger with sauce', img: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=400&q=80', badge: 'Spicy' },
  { id: 6, cat: 'burgers', name: 'Maxican Burger', price: 399, desc: 'Mexican style loaded burger', img: 'https://images.unsplash.com/photo-1513185158878-8d8c2a2a3da3?w=400&q=80', badge: '' },
  { id: 7, cat: 'burgers', name: 'Lava Zinger Burger', price: 449, desc: 'Zinger with lava hot sauce', img: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&q=80', badge: 'Hot' },
  { id: 8, cat: 'burgers', name: 'Pizza Burger', price: 449, desc: 'Burger with pizza flavour toppings', img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&q=80', badge: 'Fusion' },
  { id: 9, cat: 'burgers', name: 'Chicken Burger', price: 249, desc: 'Classic chicken burger with fresh veggies', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80', badge: '' },
  { id: 10, cat: 'burgers', name: 'Chicken Cheese Burger', price: 299, desc: 'Chicken with cheese slice & sauce', img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80', badge: '' },
  { id: 11, cat: 'burgers', name: 'Lapeta Burger', price: 299, desc: 'Unique Lapeta style burger', img: 'https://images.unsplash.com/photo-1577906096429-f73c2c312435?w=400&q=80', badge: 'Unique' },
  { id: 12, cat: 'burgers', name: 'Lapeta Egg Burger', price: 179, desc: 'Egg Lapeta burger – value for money', img: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&q=80', badge: 'Value' },

  // PIZZA
  { id: 13, cat: 'pizza', name: 'BBQ Pizza (Small)', price: 399, desc: 'Classic BBQ chicken pizza', img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&q=80', badge: 'Popular' },
  { id: 14, cat: 'pizza', name: 'Tikka Pizza (Small)', price: 399, desc: 'Spicy tikka masala pizza', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', badge: 'Spicy' },
  { id: 15, cat: 'pizza', name: 'Fajita Pizza (Small)', price: 399, desc: 'Mexican fajita style pizza', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', badge: '' },
  { id: 16, cat: 'pizza', name: 'Foods Carnival Pizza (Small)', price: 449, desc: 'Our signature loaded special pizza', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', badge: 'Signature' },
  { id: 17, cat: 'pizza', name: 'Crown Crush Pizza (Small)', price: 449, desc: 'Loaded crown crust pizza', img: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=400&q=80', badge: '' },
  { id: 18, cat: 'pizza', name: 'Pepperoni Pizza (Small)', price: 449, desc: 'Classic pepperoni with cheese', img: 'https://images.unsplash.com/photo-1548369937-47519962c11a?w=400&q=80', badge: '' },
  { id: 19, cat: 'pizza', name: 'Matka Pizza', price: 799, desc: 'Unique clay pot style pizza – one of a kind!', img: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80', badge: 'Unique' },
  { id: 20, cat: 'pizza', name: 'Hawain Pizza (Small)', price: 449, desc: 'Sweet & savoury Hawaiian pizza', img: 'https://images.unsplash.com/photo-1571066811602-716837d681de?w=400&q=80', badge: '' },

  // SHAWARMA
  { id: 21, cat: 'shawarma', name: 'Chicken Shawarma', price: 169, desc: 'Classic chicken shawarma wrap', img: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80', badge: 'Popular' },
  { id: 22, cat: 'shawarma', name: 'Chicken Cheese Shawarma', price: 199, desc: 'Chicken shawarma with cheese', img: 'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&q=80', badge: '' },
  { id: 23, cat: 'shawarma', name: 'Zinger Shawarma', price: 219, desc: 'Crispy zinger in shawarma wrap', img: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=400&q=80', badge: '' },
  { id: 24, cat: 'shawarma', name: 'Zinger Cheese Shawarma', price: 249, desc: 'Zinger shawarma with melted cheese', img: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&q=80', badge: '' },
  { id: 25, cat: 'shawarma', name: 'Arabic Shawarma', price: 199, desc: 'Traditional Arabic style shawarma', img: 'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?w=400&q=80', badge: 'Special' },
  { id: 26, cat: 'shawarma', name: 'Turkish Shawarma', price: 249, desc: 'Turkish spiced chicken shawarma', img: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=400&q=80', badge: '' },

  // WINGS
  { id: 27, cat: 'wings', name: 'Fried Wings (6 pcs)', price: 349, desc: 'Crispy fried chicken wings', img: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&q=80', badge: 'Popular' },
  { id: 28, cat: 'wings', name: 'Fried Wings (12 pcs)', price: 599, desc: 'Crispy fried chicken wings party pack', img: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&q=80', badge: 'Family' },
  { id: 29, cat: 'wings', name: 'Oven Bake Wings (6 pcs)', price: 449, desc: 'Oven baked, healthier wings', img: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&q=80', badge: '' },
  { id: 30, cat: 'wings', name: 'Buffalo Wings (6 pcs)', price: 399, desc: 'Spicy buffalo flavour wings', img: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&q=80', badge: 'Spicy' },

  // FRIES
  { id: 31, cat: 'fries', name: 'Friend Fries', price: 199, desc: 'Classic golden crispy fries', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80', badge: '' },
  { id: 32, cat: 'fries', name: 'Masala Fries', price: 230, desc: 'Fries tossed with masala spices', img: 'https://images.unsplash.com/photo-1630431342011-0ce4e7b68b16?w=400&q=80', badge: 'Popular' },
  { id: 33, cat: 'fries', name: 'Mayo Garlic Fries', price: 299, desc: 'Fries with creamy garlic mayo', img: 'https://images.unsplash.com/photo-1548365328-8c6db3220e4c?w=400&q=80', badge: '' },
  { id: 34, cat: 'fries', name: 'Loaded Fries', price: 499, desc: 'Fully loaded fries with toppings', img: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=400&q=80', badge: 'Hot' },
  { id: 35, cat: 'fries', name: 'Pizza Fries', price: 499, desc: 'Pizza flavoured loaded fries', img: 'https://images.unsplash.com/photo-1630431342011-0ce4e7b68b16?w=400&q=80', badge: 'Fusion' },
  { id: 36, cat: 'fries', name: 'Matka Fries', price: 699, desc: 'Unique matka style served fries', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80', badge: 'Unique' },

  // WRAPS
  { id: 37, cat: 'wraps', name: 'Afghani Wrap', price: 349, desc: 'Afghani spiced chicken wrap', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80', badge: '' },
  { id: 38, cat: 'wraps', name: 'Food Carnival Wrap', price: 349, desc: 'Our special signature wrap', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80', badge: 'Signature' },
  { id: 39, cat: 'wraps', name: 'Arabic Wrap', price: 349, desc: 'Arabic style chicken wrap', img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&q=80', badge: '' },
  { id: 40, cat: 'wraps', name: 'Zinger Crispy Wrap', price: 399, desc: 'Crispy zinger in a soft wrap', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80', badge: 'Popular' },

  // PASTA
  { id: 41, cat: 'pasta', name: 'Food Carnival Pasta (Small)', price: 299, desc: 'Our special house pasta', img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80', badge: 'Special' },
  { id: 42, cat: 'pasta', name: 'Chicken Cheese Pasta (Small)', price: 299, desc: 'Cheesy chicken pasta', img: 'https://images.unsplash.com/photo-1551183053-bf91798d9bf5?w=400&q=80', badge: '' },
  { id: 43, cat: 'pasta', name: 'Kababish Pasta (Small)', price: 299, desc: 'Kababish spiced pasta', img: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&q=80', badge: '' },
  { id: 44, cat: 'pasta', name: 'Alfredo Pasta (Small)', price: 399, desc: 'Creamy classic alfredo pasta', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80', badge: '' },

  // SANDWICH
  { id: 45, cat: 'sandwich', name: 'Club Sandwich', price: 299, desc: 'Triple decker club sandwich', img: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&q=80', badge: '' },
  { id: 46, cat: 'sandwich', name: 'Chicken Cheese Sandwich', price: 349, desc: 'Chicken & cheese toasted sandwich', img: 'https://images.unsplash.com/photo-1554433607-66b5efe9d304?w=400&q=80', badge: 'Popular' },
  { id: 47, cat: 'sandwich', name: 'Pizza Sandwich', price: 399, desc: 'Pizza flavour sandwich', img: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?w=400&q=80', badge: '' },
  { id: 48, cat: 'sandwich', name: 'Grill Sandwich', price: 349, desc: 'Grilled sandwich with fillings', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80', badge: '' },

  // PARATHA ROLL
  { id: 49, cat: 'paratha', name: 'Chicken Paratha', price: 199, desc: 'Tender chicken in paratha roll', img: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80', badge: '' },
  { id: 50, cat: 'paratha', name: 'Chicken Cheese Paratha', price: 249, desc: 'Chicken with cheese in paratha', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80', badge: '' },
  { id: 51, cat: 'paratha', name: 'Zinger Paratha', price: 249, desc: 'Crispy zinger paratha roll', img: 'https://images.unsplash.com/photo-1626038947680-7cf5f9a3ef3a?w=400&q=80', badge: 'Popular' },
  { id: 52, cat: 'paratha', name: 'Zinger Cheese Paratha', price: 299, desc: 'Zinger & cheese paratha roll', img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&q=80', badge: '' },
  { id: 53, cat: 'paratha', name: 'Food Carnival Paratha', price: 349, desc: 'Our signature special paratha roll', img: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&q=80', badge: 'Signature' },

  // DRINKS — all proper drink images
  { id: 54, cat: 'drinks', name: 'Strawberry Milkshake', price: 250, desc: 'Fresh strawberry thick shake', img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80', badge: '' },
  { id: 55, cat: 'drinks', name: 'Mango Milkshake', price: 250, desc: 'Creamy mango milkshake', img: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400&q=80', badge: 'Popular' },
  { id: 56, cat: 'drinks', name: 'Oreo Shake', price: 299, desc: 'Creamy Oreo cookie shake', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&q=80', badge: '' },
  { id: 57, cat: 'drinks', name: 'Ice Cream Milkshake', price: 350, desc: 'Rich ice cream blended shake', img: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400&q=80', badge: '' },
  { id: 58, cat: 'drinks', name: 'Pineapple Soda', price: 199, desc: 'Refreshing pineapple soda drink', img: 'https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=400&q=80', badge: '' },
  { id: 59, cat: 'drinks', name: 'Mint Margarita', price: 150, desc: 'Cool & refreshing mint margarita', img: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80', badge: 'Refreshing' },
  { id: 60, cat: 'drinks', name: 'Masala Lemon Soda', price: 99, desc: 'Tangy masala lemon soda', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80', badge: '' },
  { id: 61, cat: 'drinks', name: 'Mix Fruit Soda', price: 299, desc: 'Blend of fresh fruit sodas', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80', badge: '' },
  { id: 62, cat: 'drinks', name: 'Power Juice – Banana Honey', price: 450, desc: 'Banana, Apple, Honey, Khoya Milk', img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80', badge: 'Energy' },
  { id: 63, cat: 'drinks', name: '1.5 Liter Cold Drink', price: 199, desc: '1.5L bottle cold drink (Pepsi/7Up)', img: 'https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=400&q=80', badge: '' },

  // CHAAT
  { id: 64, cat: 'chaat', name: 'Tikka Malai Boti Samosa (12pc)', price: 420, desc: '12 piece crispy samosas', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80', badge: 'Popular' },
  { id: 65, cat: 'chaat', name: 'Dahi Bhalla', price: 199, desc: 'Classic dahi bhalla', img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=80', badge: '' },
  { id: 66, cat: 'chaat', name: 'Fruit Chaat', price: 320, desc: 'Fresh fruit chaat mix', img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80', badge: '' },
  { id: 67, cat: 'chaat', name: 'Double Samosa Chaat', price: 190, desc: 'Double samosa chaat', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80', badge: '' },
  { id: 68, cat: 'chaat', name: 'Chana Papri Chaat', price: 190, desc: 'Classic chana papri chaat', img: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=80', badge: '' },
  { id: 69, cat: 'chaat', name: 'Cream Fruit Chaat', price: 350, desc: 'Fruit chaat with cream', img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80', badge: 'Premium' },
];

// ===== DEALS DATA =====
const DEALS = [
  {
    id: 'd1', num: 'Deal No. 1',
    items: ['1 Zinger Burger', '1 French Fries', '1 Regular Cold Drink'],
    oldPrice: 560, price: 360,
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80'
  },
  {
    id: 'd2', num: 'Deal No. 2',
    items: ['1 Lapeta Burger', '1 Fries', '1 Regular Cold Drink'],
    oldPrice: 440, price: 350,
    img: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&q=80'
  },
  {
    id: 'd3', num: 'Deal No. 3',
    items: ['1 Small Pizza', '5 Hard Wings', '1 Ltr Cold Drink'],
    oldPrice: 850, price: 700,
    img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&q=80'
  },
  {
    id: 'd4', num: 'Deal No. 4',
    items: ['2 Zinger Burger', '1 Half Ltr Cold Drink'],
    oldPrice: 700, price: 600,
    img: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=400&q=80'
  },
  {
    id: 'd5', num: 'Deal No. 5',
    items: ['2 Small Pizza', '1 Regular Fries', '1 Ltr Cold Drink'],
    oldPrice: 1150, price: 950,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80'
  },
  {
    id: 'd6', num: 'Deal No. 6',
    items: ['1 Medium Pizza', '1 Zinger Burger', '1 Chicken Shawarma', '1 Ltr Cold Drink'],
    oldPrice: 1350, price: 1150,
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80'
  },
  {
    id: 'd7', num: 'Deal No. 7',
    items: ['1 Zinger Burger', '1 Zinger Shawarma', '1 Masla Fries', '5 Wings', '1 Ltr Cold Drink'],
    oldPrice: 1050, price: 900,
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80'
  },
  {
    id: 'd8', num: 'Deal No. 8',
    items: ['4 Zinger Burger', '1.5 Ltr Cold Drink', 'Fries'],
    oldPrice: 1350, price: 1150,
    img: 'https://images.unsplash.com/photo-1625228333734-7fd0dc941c7c?w=400&q=80'
  },
  {
    id: 'd9', num: 'Deal No. 9',
    items: ['1 Large Pizza', '1 Zinger Shawarma', '5 Hot Wings', 'Frise / 1.5 Ltr', '1 Zinger Burger'],
    oldPrice: 2200, price: 1999,
    img: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=400&q=80'
  },
  {
    id: 'd10', num: 'Deal No. 10',
    items: ['1 Small Pizza', '1 Chicken Shawyma', '1 Chicken Pratha', '1 Reg Fries', '1 Ltr Bottle'],
    oldPrice: 1150, price: 950,
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80'
  },
  {
    id: 'd11', num: 'Deal No. 11',
    items: ['1 Small Pizza', '300ml Cold Drink'],
    oldPrice: 480, price: 430,
    img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&q=80'
  },
  {
    id: 'd12', num: 'Deal No. 12 – Zinger Blast',
    items: ['4 Zinger Burger'],
    oldPrice: 1200, price: 1000,
    img: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=400&q=80'
  },
  {
    id: 'd13', num: 'Deal No. 13',
    items: ['12 Hot Wings', '1 Ltr Cold Drink'],
    oldPrice: 750, price: 650,
    img: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&q=80'
  },
  {
    id: 'd14f', num: 'Deal No. 14 – Family Pack',
    items: ['2 Large Pizza', '1.5 Ltr Bottle', 'Fries'],
    oldPrice: 2400, price: 2000,
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80'
  },
  {
    id: 'd14', num: 'Deal No. 14',
    items: ['3 Zinger Burger', '1 Reg Fries', '1 Ltr Cold Drink'],
    oldPrice: 1250, price: 999,
    img: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=400&q=80'
  },
  {
    id: 'd14p', num: 'Deal No. 14 – Party Pack',
    items: ['5 Zinger Burger', '5 Hot Wings', '1.5 Ltr Bottle'],
    oldPrice: 1950, price: 1699,
    img: 'https://images.unsplash.com/photo-1625228333734-7fd0dc941c7c?w=400&q=80'
  },
];
