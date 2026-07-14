let sampleListing = [
  {
    title: "Historic Heritage Haveli",
    description: "Immerse yourself in royal history at this fully restored 18th-century haveli. Features a stunning central courtyard, traditional fresco artwork, and authentic Rajasthani hospitality.",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 6500,
    location: "Jaipur",
    country: "India"
  },
  {
    title: "Breathtaking Beachfront Villa",
    description: "Step directly onto the pristine sands of Candolim beach from your private deck. Enjoy panoramic ocean sunsets, an infinity private pool, and chef-cooked coastal delicacies.",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 9500,
    location: "Goa",
    country: "India"
  },
  {
    title: "Luxury Alpine Chalet",
    description: "A cozy log chalet nestled amidst snow-capped pine forests. Relax in the hot tub, gather around the stone fireplace, or hit the skiing slopes located just 5 minutes away.",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 4800,
    location: "Manali",
    country: "India"
  },
  {
    title: "Modern Penthouse with Skyline Views",
    description: "Sophisticated urban living featuring floor-to-ceiling glass walls, double-height ceilings, a sprawling private terrace, and unparalleled views of the Arabian Sea.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 12000,
    location: "Mumbai",
    country: "India"
  },
  {
    title: "Serene Lakeside Cabin",
    description: "Escape the hustle at this tranquil cabin overlooking Lake Pichola. Watch the sunset illuminate the historic Lake Palace right from your private wooden deck.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 3200,
    location: "Udaipur",
    country: "India"
  },
  {
    title: "Eco-Friendly Treehouse Retreat",
    description: "Perched 30 feet above the forest floor in the canopy of Wayanad's lush rainforest. Unplug and reconnect with nature with breathtaking mountain views and wildlife sightings.",
    image: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 5500,
    location: "Wayanad",
    country: "India"
  },
  {
    title: "Tranquil Ganga-Facing Cottage",
    description: "Wake up to the soothing sounds of the holy Ganges. This wellness cottage offers private yoga decks, organic dining, and immediate access to peaceful riverbanks.",
    image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 2600,
    location: "Rishikesh",
    country: "India"
  },
  {
    title: "Charming Mountain Lodge",
    description: "A serene colonial-style heritage lodge situated on the peaceful hills of Shimla. Offers beautiful nature trail walks, afternoon high tea, and panoramic mountain panoramas.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 3900,
    location: "Shimla",
    country: "India"
  },
  {
    title: "Exotic Desert Camp Oasis",
    description: "Experience the magic of the Thar Desert. Stay in premium luxury swiss tents, enjoy sunset camel safaris, traditional Rajasthani folk dances, and stargazing by the campfire.",
    image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 4500,
    location: "Jaisalmer",
    country: "India"
  },
  {
    title: "Premium Urban Skyloft",
    description: "Sleek loft apartment in the heart of Indiranagar. Featuring high-speed internet, smart home automation, workstation setup, and proximity to the city's finest breweries.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 3500,
    location: "Bangalore",
    country: "India"
  },
  {
    title: "Peaceful Backwater Houseboat",
    description: "Glide gently through the emerald backwaters of Kerala in a handcrafted, eco-friendly luxury houseboat. Includes private chef, seafood feast, and unforgettable lake vistas.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 8800,
    location: "Alleppey",
    country: "India"
  },
  {
    title: "Cozy Pine Wood Cabin",
    description: "Escape to a rustic cabin surrounded by fragrant pine woods and apple orchards. Features spectacular views of the snow-clad peaks and instant access to hiking trails.",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 3100,
    location: "Srinagar",
    country: "India"
  },
  {
    title: "Chic French Quarter Villa",
    description: "A gorgeous sunshine-yellow colonial villa with a bougainvillea-draped courtyard, antique French furniture, and a prime location just steps from the Rock Beach.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 5200,
    location: "Pondicherry",
    country: "India"
  },
  {
    title: "Luxury Rainforest Resort",
    description: "Indulge in a premium cottage nestled in the coffee plantations. Enjoy private plantation walks, a gorgeous infinity pool, spa, and birdsong mornings.",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 7600,
    location: "Coorg",
    country: "India"
  },
  {
    title: "Sophisticated Downtown Studio",
    description: "Modern, artist-designed studio apartment in Central Delhi. High-speed Wi-Fi, premium linens, coffee bar, and short walking distance to major historic sites and metro stations.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: 2900,
    location: "Delhi",
    country: "India"
  }
];

module.exports = { data: sampleListing };
