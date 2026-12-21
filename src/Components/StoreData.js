
export const products = [
  {
    id: 1,
    name: "Premium Laptop",
    category: "Laptops",
    price: 65999,
    oldPrice: 75999,
    rating: 4.8,
    badge: "Best Seller",
    icon: "💻",
    description: "Powerful laptop for work, study and entertainment.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800"
  },
  {
    id: 2,
    name: "Smartphone Pro",
    category: "Mobiles",
    price: 29999,
    oldPrice: 34999,
    rating: 4.7,
    badge: "Popular",
    icon: "📱",
    description: "Experience powerful performance and stunning photography.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800"
  },
  {
    id: 3,
    name: "Wireless Headphones",
    category: "Audio",
    price: 3499,
    oldPrice: 4999,
    rating: 4.6,
    badge: "Trending",
    icon: "🎧",
    description: "Enjoy immersive sound with comfortable wireless listening.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"
  },
  {
    id: 4,
    name: "Smart Watch",
    category: "Wearables",
    price: 4999,
    oldPrice: 6499,
    rating: 4.5,
    badge: "New",
    icon: "⌚",
    description: "Track your activity and stay connected throughout the day.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"
  },
  {
    id: 5,
    name: "Digital Camera",
    category: "Cameras",
    price: 24999,
    oldPrice: 28999,
    rating: 4.8,
    badge: "Premium",
    icon: "📷",
    description: "Capture memorable moments with excellent image quality.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800"
  },
  {
    id: 6,
    name: "Gaming Controller",
    category: "Gaming",
    price: 2999,
    oldPrice: 3999,
    rating: 4.5,
    badge: "Hot Deal",
    icon: "🎮",
    description: "Enjoy responsive controls for an exciting gaming experience.",
    image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=800"
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Audio",
    price: 1999,
    oldPrice: 2499,
    rating: 4.4,
    badge: "Sale",
    icon: "🔊",
    description: "Portable speaker with rich and clear sound.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800"
  },
  {
    id: 8,
    name: "Wireless Mouse",
    category: "Accessories",
    price: 899,
    oldPrice: 1199,
    rating: 4.3,
    badge: "Value Pick",
    icon: "🖱️",
    description: "Smooth and comfortable wireless navigation.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=800"
  },
  {
    id: 9,
    name: "Mechanical Keyboard",
    category: "Accessories",
    price: 3499,
    oldPrice: 4299,
    rating: 4.7,
    badge: "Best Seller",
    icon: "⌨️",
    description: "A responsive keyboard designed for typing and gaming.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"
  },
  {
    id: 10,
    name: "Tablet",
    category: "Mobiles",
    price: 18999,
    oldPrice: 21999,
    rating: 4.5,
    badge: "Popular",
    icon: "📲",
    description: "A versatile tablet for entertainment and productivity.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800"
  },
  {
    id: 11,
    name: "Gaming Headset",
    category: "Gaming",
    price: 2799,
    oldPrice: 3499,
    rating: 4.6,
    badge: "Gaming Pick",
    icon: "🎧",
    description: "Comfortable gaming headset with immersive audio.",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=800"
  },
  {
    id: 12,
    name: "Smart Camera",
    category: "Cameras",
    price: 5999,
    oldPrice: 6999,
    rating: 4.4,
    badge: "New",
    icon: "📸",
    description: "A compact smart camera for everyday photography.",
    image: "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=800"
  }
];

export const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);

export const getCart = () => {
  return JSON.parse(localStorage.getItem("electroCart")) || [];
};

export const saveCart = (cart) => {
  localStorage.setItem("electroCart", JSON.stringify(cart));
};

export const getWishlist = () => {
  return JSON.parse(localStorage.getItem("electroWishlist")) || [];
};

export const saveWishlist = (wishlist) => {
  localStorage.setItem("electroWishlist", JSON.stringify(wishlist));
};

export const addToCart = (productId) => {
  const cart = getCart();
  const existingProduct = cart.find((item) => item.id === productId);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  return cart;
};

export const toggleWishlist = (productId) => {
  let wishlist = getWishlist();

  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
  } else {
    wishlist.push(productId);
  }

  saveWishlist(wishlist);
  return wishlist;
};
