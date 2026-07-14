export const categories = [
    {
      id: 1,
      title: "MEN",
      image: "/assets/Images/Homepage/men.png", // Replace with actual image URL
    },
    {
      id: 2,
      title: "WOMEN",
      image: "/assets/Images/Homepage/women.png", // Replace with actual image URL
    },
    {
      id: 3,
      title: "KIDS",
      image: "/assets/Images/Homepage/kids.png", // Replace with actual image URL
    },
  ];

  export const productData = [
    {
        id: 1,
        title: "Full Sleeve TShirt",
        description: "Slim fit TShirt for women",
        price: "Rs. 100",
        image: "/assets/Images/HomePage/pic1.png",
    },
    {
        id: 2,
        title: "Full Sleeve TShirt",
        description: "Slim fit TShirt for women",
        price: "Rs. 100",
        image: "/assets/Images/HomePage/pic2.png",
    },
    {
        id: 3,
        title: "Full Sleeve TShirt",
        description: "Slim fit TShirt for women",
        price: "Rs. 100",
        image: "/assets/Images/HomePage/pic3.png",
    },
];

// export const navItems = [
//   { label: "Men", path: "/Men" },
//   { label: "Women", path: "/Women" },
//   { label: "Kids", path: "/Kids" },
//   { label: "New Featured", path: "/New-Featured" },
// ];

export const navItems = [
  {
    label: 'Inventory',
    children: [
      {
        label: 'Inventory List',
        route: '/merchant/products'
      }
    ]
  },
  {
    label: 'Orders',
    children: [
      {
        label: 'Orders & Shipments',
        route: '/merchant/orders'
      }
    ]
  },
   {
    label: 'Requests',
    children: [
      {
        label: 'Requests',
        route: '/merchant/requests'
      }
    ]
  },
];
