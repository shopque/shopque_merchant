export const categories = ["MEN", "WOMEN", "KIDS"];

export const subCategories = {
  men: [
    { subCategory: "TShirts", types: ["Crew Neck", "V-Neck", "Polo"] },
    { subCategory: "Shirts", types: ["Formal", "Casual", "Flannel"] },
    { subCategory: "Pants", types: ["Jeans", "Chinos", "Joggers"] },
  ],
  women: [
    { subCategory: "Kurti", types: ["Straight", "Anarkali", "Indo-Western"] },
    { subCategory: "Lehenga", types: ["A-Line", "Circular", "Mermaid"] },
    { subCategory: "Ethnic Wear", types: ["Sarees", "Salwar Suits", "Sherwanis"] },
    { subCategory: "Formal Wear", types: ["Suits", "Pencil Skirts", "Ties"] },
    { subCategory: "Activewear", types: ["Yoga Pants", "Sports Bras", "Tracksuits"] },
    { subCategory: "Occasion Wear", types: ["Bridal", "Party", "Beach Wear"] },
    { subCategory: "Accessories", types: ["Belts", "Hats", "Socks"] },
    { subCategory: "Maternity Wear", types: ["Maternity Dresses", "Nursing Tops"] },
    { subCategory: "Outerwear", types: ["Coats", "Raincoats", "Windcheaters"] },
    { subCategory: "Workwear", types: ["Scrubs", "Uniforms", "Safety Gear"] },
    { subCategory: "Western Wear", types: ["Dresses", "Jumpsuits", "Blazers"] },
  ],
  kids: [
    { subCategory: "TShirts", types: ["Graphic", "Plain", "Polo"] },
    { subCategory: "Shirts", types: ["Button-up", "Formal", "Casual"] },
    { subCategory: "Blouses", types: ["Sleeveless", "Ruffled", "Embroidered"] },
    { subCategory: "Shorts", types: ["Denim", "Cotton", "Sports"] },
    { subCategory: "Trousers", types: ["Cargo", "Slim-fit", "Joggers"] },
    { subCategory: "Skirts", types: ["Pleated", "Layered", "Wrap"] },
    { subCategory: "Jackets", types: ["Denim", "Bomber", "Raincoat"] },
    { subCategory: "Sweaters", types: ["Knitted", "Woolen", "Cardigans"] },
    { subCategory: "Hoodies", types: ["Zip-up", "Pullover", "Fleece"] },
    { subCategory: "Pajamas", types: ["Two-piece sets", "Thermal", "Cotton"] },
    { subCategory: "Nightgowns", types: ["Silk", "Satin", "Printed"] },
    { subCategory: "Rompers", types: ["Knitted", "Fleece", "Stretchable"] },
    { subCategory: "Hats", types: ["Beanies", "Caps", "Bucket hats"] },
    { subCategory: "Gloves", types: ["Woolen", "Knitted", "Fingerless"] },
    { subCategory: "Socks", types: ["Ankle-length", "Knee-length", "Thermal"] },
  ]
};

export const Men_Content = [
  { src: "/assets/Images/menContent.png", alt: "Image 1" },
  { src: "/assets/Images/menContent.png", alt: "Image 2" },
];

export const productCardHeader = [
  {title : "Free Shipping", desc:"free shipping on all order or order above ₹200"},
  {title : "7 Days Return", desc:"Simply return it within 7 days for exchange"},
  {title : "100% Payment Secure", desc:"100% secure payment on all transactions"}
]

export const productCardSection = [
  {
    img: "/assets/cap-collection.jpg", // Replace with valid paths
    title: "Men's Cap Collection",
    buttonText: "Shop Now",
  },
  {
    img: "/assets/tshirt-collection.jpg",
    title: "Men's TShirt Collection",
    buttonText: "Shop Now",
  },
  {
    img: "/assets/mens-2025.jpg",
    title: "COLLECTION OF 2025\nMEN'S SHIRT",
    buttonText: "Shop Now",
  },
  {
    img: "/assets/shoes-collection.jpg",
    title: "Men's Shoes Collection",
    buttonText: "Shop Now",
  },
]

export const kidsSizes = {
  infants: ["NB", "0-3 months", "3-6 months", "6-9 months", "9-12 months", "12-18 months", "18-24 months"],
  toddlers: ["2T", "3T", "4T"],
  kids: ["5", "6", "7", "8", "10", "12"],
  teens: ["XS", "S", "M", "L", "XL"]
};

export const womenSizes = {
  topsDresses: ["XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL"],
  pantsSkirtsJeans: ["24", "26", "28", "30", "32", "34", "36"],
  braUnderwear: {
    cupSizes: ["A", "B", "C", "D", "DD", "DDD"],
    bandSizes: ["30", "32", "34", "36", "38", "40"]
  },
  plusSize: ["1X", "2X", "3X", "4X"]
};


export const menSizes = {
  tShirts: ["XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL"],
  pants: ["28", "30", "32", "34", "36", "38", "40", "42", "44"],
  jackets: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
  suits: ["36", "38", "40", "42", "44", "46", "48"]
};

export const filterData = [
  {
    title: "Category",
    options: [],
  },
  {
    title: "Type",
    options: [],
  },
  {
    title: "Material",
    options: ["Cotton", "Leather", "Silk", "Polyster", "Wool"],
  },
  {
    title: "Size",
    options: [],
  },
  {
    title: "Discount",
    options: ["20% off", "40% off", "60% off", "80% off"],
  },
  {
    title: "Rating",
    options: ["5 star", "4 star", "3 star", "2 star", "1 star"],
  },
  {
    title: "Color",
    options: [
      {originalIndex:0, color: "White", code: "#FFFFFF" },
      {originalIndex:1, color: "Ivory", code: "#FFFFF0" },
      {originalIndex:2, color: "Beige", code: "#F5F5DC" },
      {originalIndex:3, color: "Khaki", code: "#F0E68C" },
      {originalIndex:4, color: "Pastel Yellow", code: "#F7F7A3" },
      {originalIndex:5, color: "Yellow", code: "#FFFF00" },
      {originalIndex:6, color: "Neon Yellow", code: "#FFFF00" },
      {originalIndex:7, color: "Aqua", code: "#00FFFF" },
      {originalIndex:8, color: "Cyan", code: "#00FFFF" },
      {originalIndex:9, color: "Turquoise", code: "#40E0D0" },
      {originalIndex:10, color: "Mint", code: "#98FF98" },
      {originalIndex:11, color: "Neon Green", code: "#39FF14" },
      {originalIndex:12, color: "Pale Pink", code: "#FAD0C5" },
      {originalIndex:13, color: "Peach", code: "#FFDAB9" },
      {originalIndex:14, color: "Pink", code: "#FFC0CB" },
      {originalIndex:15, color: "Lavender", code: "#E6E6FA" },
      {originalIndex:16, color: "Emerald Green", code: "#50C878" },
      {originalIndex:17, color: "Green", code: "#008000" },
      {originalIndex:18, color: "Sea Green", code: "#2E8B57" },
      {originalIndex:19, color: "Teal", code: "#008080" },
      {originalIndex:20, color: "Blue", code: "#0000FF" },
      {originalIndex:21, color: "Gold", code: "#FFD700" },
      {originalIndex:22, color: "Orange", code: "#FFA500" },
      {originalIndex:23, color: "Coral", code: "#FF7F50" },
      {originalIndex:24, color: "Red", code: "#FF0000" },
      {originalIndex:25, color: "Neon Pink", code: "#FF6EC7" },
      {originalIndex:26, color: "Magenta", code: "#FF00FF" },
      {originalIndex:27, color: "Plum", code: "#8E4585" },
      {originalIndex:28, color: "Purple", code: "#800080" },
      {originalIndex:29, color: "Burgundy", code: "#800020" },
      {originalIndex:30, color: "Indigo", code: "#4B0082" },
      {originalIndex:31, color: "Maroon", code: "#800000" },
      {originalIndex:32, color: "Brown", code: "#A52A2A" },
      {originalIndex:33, color: "Taupe", code: "#483C32" },
      {originalIndex:34, color: "Copper", code: "#B87333" },
      {originalIndex:35, color: "Rust", code: "#B7410E" },
      {originalIndex:36, color: "Silver", code: "#C0C0C0" },
      {originalIndex:37, color: "Grey", code: "#808080" },
      {originalIndex:38, color: "Charcoal", code: "#36454F" },
      {originalIndex:39, color: "Black", code: "#000000" },
    ],
  },
];

// export const colorsWithVariants = [
//   {originalIndex:0, color: "White", code: "#FFFFFF", variants: ["#F8F8F8", "#E6E6E6", "#D9D9D9", "#B3B3B3", "#808080"] },
//   {originalIndex:1, color: "Ivory", code: "#FFFFF0", variants: ["#F7F7E6", "#F0F0D9", "#E9E9CC", "#E0E0BF", "#D1D1B3"] },
//   {originalIndex:2, color: "Beige", code: "#F5F5DC", variants: ["#D6D6A1", "#D1D1B7", "#D4D4C4", "#E0E0D1", "#E9E9D9"] },
//   {originalIndex:3, color: "Khaki", code: "#F0E68C", variants: ["#D9D36A", "#C9C259", "#B8B147", "#A7A236", "#968325"] },
//   {originalIndex:4, color: "Pastel Yellow", code: "#F7F7A3", variants: ["#E6E67C", "#D4D455", "#C3C33E", "#B2B228", "#A1A10F"] },
//   {originalIndex:5, color: "Yellow", code: "#FFFF00", variants: ["#FFFF1A", "#FFFF33", "#FFFF66", "#FFFF99", "#FFFFCC"] },
//   {originalIndex:6, color: "Neon Yellow", code: "#FFFF00", variants: ["#FFFF1A", "#FFFF33", "#FFFF66", "#FFFF99", "#FFFFCC"] },
//   {originalIndex:7, color: "Aqua", code: "#00FFFF", variants: ["#1AFFFF", "#33FFFF", "#66FFFF", "#99FFFF", "#CCFFFF"] },
//   {originalIndex:8, color: "Cyan", code: "#00FFFF", variants: ["#1AFFFF", "#33FFFF", "#66FFFF", "#99FFFF", "#CCFFFF"] },
//   {originalIndex:9, color: "Turquoise", code: "#40E0D0", variants: ["#66E6D9", "#80F2E6", "#99FFEC", "#B3FFFA", "#CCFFFE"] },
//   {originalIndex:10, color: "Mint", code: "#98FF98", variants: ["#A3FFB3", "#B1FFCC", "#B8FFD9", "#C6FFE6", "#CCFFEB"] },
//   {originalIndex:11, color: "Neon Green", code: "#39FF14", variants: ["#4DFF1A", "#66FF1F", "#7DFF24", "#8AFF28", "#9CFF2D"] },
//   {originalIndex:12, color: "Pale Pink", code: "#FAD0C5", variants: ["#F2B0A1", "#E89F8A", "#E18E72", "#D77D5A", "#CE6C42"] },
//   {originalIndex:13, color: "Peach", code: "#FFDAB9", variants: ["#FFCC99", "#FFB380", "#FFA066", "#FF8C4D", "#FF7533"] },
//   {originalIndex:14, color: "Pink", code: "#FFC0CB", variants: ["#FFB3D9", "#FF99CC", "#FF80B3", "#FF66A6", "#FF4D99"] },
//   {originalIndex:15, color: "Lavender", code: "#E6E6FA", variants: ["#D9D9F2", "#CCCCF2", "#B3B3EB", "#9999E4", "#8080DD"] },
//   {originalIndex:16, color: "Emerald Green", code: "#50C878", variants: ["#66D69D", "#80E1B2", "#99EAB6", "#B3F4BB", "#CCFFBF"] },
//   {originalIndex:17, color: "Green", code: "#008000", variants: ["#1A8F1A", "#339933", "#66B266", "#99D199", "#CCE6CC"] },
//   {originalIndex:18, color: "Sea Green", code: "#2E8B57", variants: ["#3D9E6F", "#4DAD88", "#5CBAA0", "#6DC5B8", "#7DD0D0"] },
//   {originalIndex:19, color: "Teal", code: "#008080", variants: ["#1A8080", "#339999", "#66B2B2", "#99CCCC", "#CCE6E6"] },
//   {originalIndex:20, color: "Blue", code: "#0000FF", variants: ["#1A1AFF", "#3333FF", "#6666FF", "#9999FF", "#CCCCFF"] },
//   {originalIndex:21, color: "Gold", code: "#FFD700", variants: ["#FFDB33", "#FFCD00", "#FFBF00", "#FFB300", "#FFA500"] },
//   {originalIndex:22, color: "Orange", code: "#FFA500", variants: ["#FFB84D", "#FFCC66", "#FFDB80", "#FFD699", "#FFE5B3"] },
//   {originalIndex:23, color: "Coral", code: "#FF7F50", variants: ["#FF9980", "#FFB2A6", "#FFCCB2", "#FFD9C2", "#FFE6D9"] },
//   {originalIndex:24, color: "Red", code: "#FF0000", variants: ["#FF1A1A", "#FF3333", "#FF6666", "#FF9999", "#FFCCCC"] },
//   {originalIndex:25, color: "Neon Pink", code: "#FF6EC7", variants: ["#FF6FBC", "#FF71B0", "#FF72A5", "#FF73A1", "#FF75A4"] },
//   {originalIndex:26, color: "Magenta", code: "#FF00FF", variants: ["#FF1AFF", "#FF33FF", "#FF66FF", "#FF99FF", "#FFCCFF"] },
//   {originalIndex:27, color: "Plum", code: "#8E4585", variants: ["#9F5597", "#B56BB0", "#C77EC1", "#D88FD2", "#E9A0E3"] },
//   {originalIndex:28, color: "Purple", code: "#800080", variants: ["#990099", "#B300B3", "#CC00CC", "#E600E6", "#FF00FF"] },
//   {originalIndex:29, color: "Burgundy", code: "#800020", variants: ["#9B1D26", "#B7212B", "#C62231", "#D42337", "#E2243D"] },
//   {originalIndex:30, color: "Indigo", code: "#4B0082", variants: ["#5B1A93", "#6B2A9E", "#7B3AB0", "#8B4BC3", "#9B5BD6"] },
//   {originalIndex:31, color: "Maroon", code: "#800000", variants: ["#9B1D1D", "#B72121", "#C62222", "#D42323", "#E22424"] },
//   {originalIndex:32, color: "Brown", code: "#A52A2A", variants: ["#993D3D", "#8C4F4F", "#7F6666", "#6F7F7F", "#5F9999"] },
//   {originalIndex:33, color: "Taupe", code: "#483C32", variants: ["#4E4137", "#5A4E3D", "#665240", "#735D45", "#7F6849"] },
//   {originalIndex:34, color: "Copper", code: "#B87333", variants: ["#9A6931", "#8A5C2E", "#7A4F2B", "#6A4228", "#5A3625"] },
//   {originalIndex:35, color: "Rust", code: "#B7410E", variants: ["#C15C16", "#D26F1B", "#E27D1F", "#F28A23", "#FF9B27"] },
//   {originalIndex:36, color: "Silver", code: "#C0C0C0", variants: ["#B3B3B3", "#A6A6A6", "#999999", "#8C8C8C", "#808080"] },
//   {originalIndex:37, color: "Grey", code: "#808080", variants: ["#999999", "#B3B3B3", "#CCCCCC", "#E6E6E6", "#F2F2F2"] },
//   {originalIndex:38, color: "Charcoal", code: "#36454F", variants: ["#2C3E50", "#263A45", "#1F2E39", "#1A262D", "#132027"] },
//   {originalIndex:39, color: "Black", code: "#000000", variants: ["#0D0D0D", "#1A1A1A", "#333333", "#4D4D4D", "#666666"] },
// ];

//for create form options
export const sizesMap = {
  men: {
    TShirts: menSizes.tShirts,
    Shirts: menSizes.tShirts, // or separate if needed
    Pants: menSizes.pants,
    Jackets: menSizes.jackets,
    Suits: menSizes.suits,
  },
  women: {
    Kurti: womenSizes.topsDresses,
    Lehenga: womenSizes.topsDresses,
    "Ethnic Wear": womenSizes.topsDresses,
    "Formal Wear": womenSizes.pantsSkirtsJeans,
    "Activewear": womenSizes.pantsSkirtsJeans,
    "Occasion Wear": womenSizes.topsDresses,
    "Western Wear": womenSizes.topsDresses,
    Maternity: womenSizes.plusSize,
    Bras: [
      ...womenSizes.braUnderwear.bandSizes,
      ...womenSizes.braUnderwear.cupSizes,
    ],
    Underwear: womenSizes.braUnderwear.bandSizes,
    Plus: womenSizes.plusSize,
  },
  kids: {
    TShirts: kidsSizes.kids,
    Shirts: kidsSizes.kids,
    Pajamas: kidsSizes.infants,
    Rompers: kidsSizes.infants,
    Shorts: kidsSizes.toddlers,
    Skirts: kidsSizes.kids,
    Teens: kidsSizes.teens,
  },
};


export function getDynamicSizes(category, subCategory) {
  if (!category || !subCategory) return [];
  const catKey = category.toLowerCase();
  return sizesMap[catKey]?.[subCategory] ?? [];
}

export const productFeatures = [
    "Adjustable Straps" , "Waterproofing" , "Breathable" , "Lightweight" , "Eco-Friendly" , "Machine Washable" , "Shrinkage", "Stretchable", "Durable" , "Insulated" , "Quick-Dry" , "UV Protection" , "Anti-Microbial" , "Moisture-Wicking" , "Reinforced Seams" , "Thermal" , "Windproof"
];