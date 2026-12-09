/**
 * SnackCity — Centralized Branches & Network Directory Data
 * Source: SnackCity Franchise Brochure 2026 (Pages 1, 5, 16)
 * - Brand claim: 32+ outlets across A.P & T.S (brochure claim)
 * - Brochure-listed cities/towns: 23 named cities
 * - Street addresses, direct outlet phone numbers, and outlet photos/videos
 *   remain clearly marked placeholders until verified per-branch details are supplied.
 */
window.SNACKCITY_BRANCHES = {
  brandStats: {
    claimedOutlets: "32+",
    claimedRegion: "Outlets Claimed Across A.P & T.S",
    listedCitiesCount: 23
  },
  featuredBranches: [
    {
      id: "proddatur-flagship",
      name: "SnackCity — Proddatur (Founding City)",
      city: "Proddatur",
      state: "Andhra Pradesh",
      badge: "Founding City · Est. 2019",
      address: "SnackCity, Proddatur, Andhra Pradesh [Placeholder: Add verified street address]",
      phone: "+91-9652354245",
      phoneLabel: "+91-9652354245 (HQ)",
      hours: "Hours: [Placeholder — Daily Hours Pending]",
      mapsUrl: "https://maps.google.com/?q=Proddatur,Andhra+Pradesh",
      description: "Where SnackCity began in 2019 under founder Mr. Shaik Kalim. Placeholder media illustrates dining ambience until verified outlet photos and tour video are uploaded.",
      photos: [
        { src: "assets/images/restaurant-interior.webp", alt: "SnackCity dining room interior placeholder", caption: "Dining Room Ambience (Placeholder)" },
        { src: "assets/images/hero-feast.webp", alt: "SnackCity signature food platter placeholder", caption: "Signature Platter (Placeholder)" },
        { src: "assets/images/fried-chicken.webp", alt: "SnackCity crispy fried chicken placeholder", caption: "Crispy Fried Chicken (Placeholder)" }
      ],
      video: {
        title: "Proddatur Experience Reel (Placeholder Video)",
        duration: "0:24",
        poster: "assets/images/restaurant-interior.webp",
        videoUrl: null,
        storyboardCaption: "Placeholder video preview — add a verified .mp4 file in assets/videos/ and update videoUrl in data/branches-data.js."
      }
    },
    {
      id: "tirupathi-featured",
      name: "SnackCity — Tirupathi [Placeholder]",
      city: "Tirupathi",
      state: "Andhra Pradesh",
      badge: "Brochure-Listed City · Placeholder",
      address: "[Verified Street Address Pending], Tirupathi, Andhra Pradesh",
      phone: "+91-9652354245",
      phoneLabel: "+91-9652354245 (HQ Desk)",
      hours: "Hours: [Placeholder — Daily Hours Pending]",
      mapsUrl: "https://maps.google.com/?q=Tirupati,Andhra+Pradesh",
      description: "Featured placeholder profile for Tirupathi (listed in the 2026 brochure). Replace with verified street address, local phone, outlet photos, and video.",
      photos: [
        { src: "assets/images/burger-pizza.webp", alt: "Burger and pizza dining placeholder", caption: "Burgers & Artisan Pizzas (Placeholder)" },
        { src: "assets/images/mocktails-fries.webp", alt: "Mocktails and crispy fries placeholder", caption: "Mocktails & Fries (Placeholder)" },
        { src: "assets/images/restaurant-interior.webp", alt: "Restaurant seating placeholder", caption: "Seating Zone (Placeholder)" }
      ],
      video: {
        title: "Tirupathi Outlet Showcase (Placeholder Video)",
        duration: "0:18",
        poster: "assets/images/burger-pizza.webp",
        videoUrl: null,
        storyboardCaption: "Placeholder video preview — replace videoUrl in data/branches-data.js when verified branch video is ready."
      }
    },
    {
      id: "kurnool-featured",
      name: "SnackCity — Kurnool [Placeholder]",
      city: "Kurnool",
      state: "Andhra Pradesh",
      badge: "Brochure-Listed City · Placeholder",
      address: "[Verified Street Address Pending], Kurnool, Andhra Pradesh",
      phone: "+91-9652354245",
      phoneLabel: "+91-9652354245 (HQ Desk)",
      hours: "Hours: [Placeholder — Daily Hours Pending]",
      mapsUrl: "https://maps.google.com/?q=Kurnool,Andhra+Pradesh",
      description: "Featured placeholder profile for Kurnool (listed in the 2026 brochure). Ready for verified branch photos, local contact number, and walkthrough clip.",
      photos: [
        { src: "assets/images/shawarma-wrap.webp", alt: "Toasted chicken shawarma placeholder", caption: "Toasted Shawarma (Placeholder)" },
        { src: "assets/images/fried-chicken.webp", alt: "Crispy fried chicken platter placeholder", caption: "Golden Fried Chicken (Placeholder)" },
        { src: "assets/images/restaurant-interior.webp", alt: "Modern QSR dining interior placeholder", caption: "Dining Space (Placeholder)" }
      ],
      video: {
        title: "Kurnool Kitchen & Counter Preview (Placeholder Video)",
        duration: "0:20",
        poster: "assets/images/shawarma-wrap.webp",
        videoUrl: null,
        storyboardCaption: "Placeholder video preview — replace videoUrl in data/branches-data.js when verified branch video is ready."
      }
    },
    {
      id: "marathahalli-featured",
      name: "SnackCity — Martha Halli (BNG) [Placeholder]",
      city: "Martha Halli (BNG)",
      state: "Karnataka",
      badge: "Brochure-Listed City · Placeholder",
      address: "[Verified Street Address Pending], Marathahalli, Bengaluru, Karnataka",
      phone: "+91-9652354245",
      phoneLabel: "+91-9652354245 (HQ Desk)",
      hours: "Hours: [Placeholder — Daily Hours Pending]",
      mapsUrl: "https://maps.google.com/?q=Marathahalli,Bengaluru",
      description: "Featured placeholder profile for Martha Halli (BNG) listed in the 2026 brochure. Replace with verified Bengaluru street address, phone, and media.",
      photos: [
        { src: "assets/images/mocktails-fries.webp", alt: "Mocktails and sandwiches placeholder", caption: "Mocktails & Sandwiches (Placeholder)" },
        { src: "assets/images/hero-feast.webp", alt: "SnackCity feast spread placeholder", caption: "Group Combo Spread (Placeholder)" },
        { src: "assets/images/restaurant-interior.webp", alt: "Dining room interior placeholder", caption: "Guest Dining Lounge (Placeholder)" }
      ],
      video: {
        title: "Bengaluru Branch Atmosphere (Placeholder Video)",
        duration: "0:22",
        poster: "assets/images/mocktails-fries.webp",
        videoUrl: null,
        storyboardCaption: "Placeholder video preview — replace videoUrl in data/branches-data.js when verified branch video is ready."
      }
    }
  ],
  directoryCities: [
    { id: "proddatur", city: "Proddatur", state: "Andhra Pradesh", address: "SnackCity HQ, Proddatur, A.P [Exact street address pending]", phone: "+91-9652354245", lat: 14.75, lon: 78.55, hasMedia: true, featuredId: "proddatur-flagship", mapsUrl: "https://maps.google.com/?q=Proddatur,Andhra+Pradesh" },
    { id: "tirupathi", city: "Tirupathi", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed city", phone: "+91-9652354245", lat: 13.63, lon: 79.42, hasMedia: true, featuredId: "tirupathi-featured", mapsUrl: "https://maps.google.com/?q=Tirupati,Andhra+Pradesh" },
    { id: "kurnool", city: "Kurnool", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed city", phone: "+91-9652354245", lat: 15.83, lon: 78.04, hasMedia: true, featuredId: "kurnool-featured", mapsUrl: "https://maps.google.com/?q=Kurnool,Andhra+Pradesh" },
    { id: "marathahalli", city: "Martha Halli (BNG)", state: "Karnataka", address: "[Verified street address pending] — Marathahalli, Bengaluru", phone: "+91-9652354245", lat: 12.96, lon: 77.70, hasMedia: true, featuredId: "marathahalli-featured", mapsUrl: "https://maps.google.com/?q=Marathahalli,Bengaluru" },
    { id: "kadapa", city: "Kadapa", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed city", phone: "+91-9652354245", lat: 14.47, lon: 78.82, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Kadapa,Andhra+Pradesh" },
    { id: "anantapur", city: "Anantapur", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed city", phone: "+91-9652354245", lat: 14.68, lon: 77.60, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Anantapur,Andhra+Pradesh" },
    { id: "nandyala", city: "Nandyala", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed city", phone: "+91-9652354245", lat: 15.48, lon: 78.48, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Nandyal,Andhra+Pradesh" },
    { id: "hindupur", city: "Hindupur", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed city", phone: "+91-9652354245", lat: 13.83, lon: 77.49, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Hindupur,Andhra+Pradesh" },
    { id: "bhainsa", city: "Bhainsa", state: "Telangana", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 19.10, lon: 77.97, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Bhainsa,Telangana" },
    { id: "dharmavaram", city: "Dharmavaram", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed city", phone: "+91-9652354245", lat: 14.41, lon: 77.72, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Dharmavaram,Andhra+Pradesh" },
    { id: "tadipatri", city: "Tadipatri", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed city", phone: "+91-9652354245", lat: 14.91, lon: 78.01, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Tadipatri,Andhra+Pradesh" },
    { id: "jammalamudugu", city: "Jammalamudugu", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 14.85, lon: 78.38, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Jammalamudugu,Andhra+Pradesh" },
    { id: "pulivendula", city: "Pulivendula", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 14.42, lon: 78.23, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Pulivendula,Andhra+Pradesh" },
    { id: "rajampet", city: "Rajampet", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 14.19, lon: 79.16, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Rajampet,Andhra+Pradesh" },
    { id: "renigunta", city: "Renigunta", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 13.65, lon: 79.51, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Renigunta,Andhra+Pradesh" },
    { id: "pileru", city: "Pileru", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 13.66, lon: 78.94, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Pileru,Andhra+Pradesh" },
    { id: "kadiri", city: "Kadiri", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 14.11, lon: 78.16, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Kadiri,Andhra+Pradesh" },
    { id: "sabbvaram", city: "Sabbvaram", state: "Andhra Pradesh", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 17.79, lon: 83.14, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Sabbavaram,Andhra+Pradesh" },
    { id: "pavgada", city: "Pavgada", state: "Karnataka", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 14.10, lon: 77.28, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Pavagada,Karnataka" },
    { id: "bhagepalli", city: "Bhagepalli", state: "Karnataka", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 13.79, lon: 77.79, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Bagepalli,Karnataka" },
    { id: "sira", city: "Sira", state: "Karnataka", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 13.74, lon: 76.90, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Sira,Karnataka" },
    { id: "parashurampura", city: "Parashurampura", state: "Karnataka", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 14.27, lon: 76.90, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Parasurampura,Karnataka" },
    { id: "challakere", city: "Challakere", state: "Karnataka", address: "[Verified street address pending] — Brochure-listed town", phone: "+91-9652354245", lat: 14.31, lon: 76.65, hasMedia: false, mapsUrl: "https://maps.google.com/?q=Challakere,Karnataka" }
  ]
};
