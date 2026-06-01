const CATEGORIES = [
    {
        slug: "shoes",
        name: "Shoes",
        img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=460&fit=crop&q=80",
    },
    {
        slug: "headphones",
        name: "Headphones",
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=460&fit=crop&q=80",
    },
    {
        slug: "watches",
        name: "Watches",
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=460&fit=crop&q=80",
    },
    {
        slug: "bags",
        name: "Bags",
        img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=460&fit=crop&q=80",
    },
    {
        slug: "sportswear",
        name: "Sports Wear",
        img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=460&fit=crop&q=80",
    },
];

const PRODUCTS = [
    {
        id: "p1",
        category: "shoes",
        name: "Nike Air Max",
        desc: "Premium Running Shoes",
        price: 1999,
        img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p2",
        category: "shoes",
        name: "Adidas Ultraboost",
        desc: "Lightweight Training Shoes",
        price: 2499,
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p3",
        category: "shoes",
        name: "Puma Speed Runner",
        desc: "Breathable Sport Shoes",
        price: 1599,
        img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p4",
        category: "headphones",
        name: "Sony WH-1000XM5",
        desc: "Noise Cancellation",
        price: 1499,
        img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p5",
        category: "headphones",
        name: "Bose QuietComfort",
        desc: "Over-Ear Wireless Headphones",
        price: 2299,
        img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p6",
        category: "watches",
        name: "Luxury Sports Watch",
        desc: "Waterproof Sports Watch",
        price: 2999,
        img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p7",
        category: "watches",
        name: "Casio G-Shock",
        desc: "Rugged Digital Watch",
        price: 1799,
        img: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p8",
        category: "bags",
        name: "Sports Duffel Bag",
        desc: "Sports Collection Bag",
        price: 999,
        img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p9",
        category: "bags",
        name: "Gym Backpack",
        desc: "Multi-Compartment Backpack",
        price: 1299,
        img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p10",
        category: "sportswear",
        name: "Pro Jersey",
        desc: "Premium Sports Fashion",
        price: 1299,
        img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p11",
        category: "sportswear",
        name: "Training Shorts",
        desc: "Lightweight Dry-Fit Shorts",
        price: 699,
        img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&h=540&fit=crop&q=80",
    },
    {
        id: "p12",
        category: "sportswear",
        name: "Compression Tights",
        desc: "High-Performance Tights",
        price: 899,
        img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=540&fit=crop&q=80",
    },
];

const RATINGS = {
    p1: 4.5,
    p2: 4.7,
    p3: 4.2,
    p4: 4.8,
    p5: 4.6,
    p6: 4.4,
    p7: 4.3,
    p8: 4.1,
    p9: 4.5,
    p10: 4.2,
    p11: 4.0,
    p12: 4.3,
};

const SIZES = {
    shoes: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"],
    sportswear: ["XS", "S", "M", "L", "XL", "XXL"],
    watches: ["One Size"],
    headphones: ["One Size"],
    bags: ["One Size"],
};

const COUPONS = { SAVE10: 10, SPORT20: 20, SK15: 15 };

const DEALS = [
    { id: "p2", badge: "20% OFF", label: "Limited Time" },
    { id: "p6", badge: "15% OFF", label: "Today Only" },
    { id: "p4", badge: "₹200 OFF", label: "Flash Sale" },
    { id: "p8", badge: "30% OFF", label: "Weekend Deal" },
];
