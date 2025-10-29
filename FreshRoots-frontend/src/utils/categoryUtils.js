// Hardcoded categories with images as fallback
const defaultCategories = [
    { id: 1, name: "Organic Fruits", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&h=300&fit=crop" },
    { id: 2, name: "Fresh Vegetables", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop" },
    { id: 3, name: "Leafy Greens", image: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?w=400&h=300&fit=crop" },
    { id: 4, name: "Herbs & Spices", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" },
    { id: 5, name: "Home Baked Goods", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop" },
    { id: 6, name: "Homemade Snacks", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=300&fit=crop" },
    { id: 7, name: "Fresh Flowers & Bouquets", image: "https://images.unsplash.com/photo-1574684891174-df6b02ab38d7?w=400&h=300&fit=crop" },
    { id: 8, name: "Indoor Plants & Saplings", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop" },
    { id: 9, name: "Farm-Fresh Eggs", image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=400&h=300&fit=crop" },
    { id: 10, name: "Handcrafted Gifts", image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop" }
];

export const loadCategories = async () => {
    try {
        const res = await fetch("http://localhost:8080/categories");
        if (!res.ok) throw new Error("Failed to fetch categories");
        const backendCategories = await res.json();
        
        // If backend returns categories, use them, otherwise use defaults
        if (backendCategories && backendCategories.length > 0) {
            // Map backend categories to include images if they don't have them
            return backendCategories.map((cat, index) => ({
                ...cat,
                image: cat.image || (defaultCategories[index] ? defaultCategories[index].image : "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop")
            }));
        }
        
        return defaultCategories;
    } catch (err) {
        console.error("Failed to load categories", err);
        return defaultCategories; // return hardcoded categories as fallback
    }
};
