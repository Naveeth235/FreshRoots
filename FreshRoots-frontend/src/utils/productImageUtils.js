// Example product image URLs for testing
export const exampleProductImages = {
  fruits: [
    "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=300&fit=crop"
  ],
  vegetables: [
    "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop"
  ],
  herbs: [
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=400&h=300&fit=crop"
  ],
  bakery: [
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1549312420-a2b61eefd0a9?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop"
  ],
  dairy: [
    "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1571212515416-cd2ad5c9b030?w=400&h=300&fit=crop"
  ]
};

// Function to get random example image based on category
export const getExampleImageForCategory = (category) => {
  const categoryLower = category.toLowerCase();
  
  if (categoryLower.includes('fruit')) return exampleProductImages.fruits[0];
  if (categoryLower.includes('vegetable')) return exampleProductImages.vegetables[0];
  if (categoryLower.includes('herb') || categoryLower.includes('spice')) return exampleProductImages.herbs[0];
  if (categoryLower.includes('baked') || categoryLower.includes('bakery')) return exampleProductImages.bakery[0];
  if (categoryLower.includes('dairy') || categoryLower.includes('egg')) return exampleProductImages.dairy[0];
  
  // Default fallback
  return "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop";
};

// All example URLs in one array for easy access
export const allExampleImages = [
  ...exampleProductImages.fruits,
  ...exampleProductImages.vegetables,
  ...exampleProductImages.herbs,
  ...exampleProductImages.bakery,
  ...exampleProductImages.dairy
];