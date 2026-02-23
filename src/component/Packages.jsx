import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Packages() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const navigate = useNavigate();

  const packages = [
    {
      id: 1,
      name: "Bali",
      image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b",
      days: "5D / 4N",
      price: "₹45,000",
      details: "Beautiful beaches, temples, nightlife and culture."
    },
    {
      id: 2,
      name: "Paris",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
      days: "6D / 5N",
      price: "₹85,000",
      details: "Eiffel Tower, museums, fashion and romantic vibes."
    },
    {
      id: 3,
      name: "Maldives",
      image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      days: "4D / 3N",
      price: "₹65,000",
      details: "Luxury water villas, crystal clear water and relaxation."
    },
    {
      id: 4,
      name: "Dubai",
      image: "https://wallpapers.com/images/hd/dubai-3840-x-2160-background-ndqucsoj2hwto7za.jpg",
      days: "5D / 4N",
      price: "₹55,000",
      details: "Burj Khalifa, desert safari, luxury shopping."
    },
    {
      id: 5,
      name: "Singapore",
      image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd",
      days: "4D / 3N",
      price: "₹60,000",
      details: "Modern city, Sentosa Island, Universal Studios."
    },
    {
      id: 6,
      name: "Thailand",
      image: "https://images.unsplash.com/photo-1504214208698-ea1916a2195a",
      days: "6D / 5N",
      price: "₹50,000",
      details: "Beaches, nightlife, islands and street food."
    },
    {
      id: 7,
      name: "London",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
      days: "7D / 6N",
      price: "₹90,000",
      details: "Big Ben, London Eye, royal palaces."
    },
    {
      id: 8,
      name: "Switzerland",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      days: "6D / 5N",
      price: "₹1,20,000",
      details: "Snowy Alps, scenic trains, lakes and villages."
    },
    {
      id: 9,
      name: "Goa",
      image: "https://images.unsplash.com/photo-1587922546307-776227941871",
      days: "4D / 3N",
      price: "₹25,000",
      details: "Beaches, nightlife, water sports and parties."
    },
    {
      id: 10,
      name: "Kashmir",
      image: "https://images.unsplash.com/photo-1626001081501-55b1b1d8f36a",
      days: "5D / 4N",
      price: "₹35,000",
      details: "Snow valleys, Dal Lake, houseboats."
    },
    {
      id: 11,
      name: "Manali",
      image: "https://images.unsplash.com/photo-1626621341517-b0bdf3b93b20",
      days: "5D / 4N",
      price: "₹30,000",
      details: "Hill station, snow adventure, river rafting."
    },
    {
      id: 12,
      name: "Kerala",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944",
      days: "5D / 4N",
      price: "₹32,000",
      details: "Backwaters, greenery, Ayurveda and beaches."
    },
    {
      id: 13,
      name: "Ladakh",
      image: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b",
      days: "6D / 5N",
      price: "₹42,000",
      details: "High altitude mountains, bike rides, monasteries."
    },
    {
      id: 14,
      name: "Rajasthan",
      image: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
      days: "6D / 5N",
      price: "₹38,000",
      details: "Royal forts, desert safari, heritage culture."
    },
    {
      id: 15,
      name: "Andaman",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      days: "5D / 4N",
      price: "₹52,000",
      details: "Islands, snorkeling, scuba diving."
    }
  ];

  // ✅ ADD MULTIPLE ITEMS
 const addToCart = (pkg) => {
  let existingCart = JSON.parse(localStorage.getItem("cart"));

  // ✅ FIX: convert old object cart into array
  if (!Array.isArray(existingCart)) {
    existingCart = existingCart ? [existingCart] : [];
  }

  // prevent duplicate
  const alreadyAdded = existingCart.some(item => item.id === pkg.id);
  if (alreadyAdded) {
    alert("Package already added 🛒");
    return;
  }

  const updatedCart = [...existingCart, pkg];
  localStorage.setItem("cart", JSON.stringify(updatedCart));
  navigate("/cart");
};


  return (
    <div className="packages-page">
      <h1>🌍 Travel Packages</h1>

      {!selectedPackage ? (
        <div className="packages-grid">
          {packages.map(pkg => (
            <div
              key={pkg.id}
              className="package-card"
              onClick={() => setSelectedPackage(pkg)}
            >
              <img src={pkg.image} alt={pkg.name} />
              <h3>{pkg.name}</h3>
              <p>{pkg.days}</p>
              <strong>{pkg.price}</strong>
            </div>
          ))}
        </div>
      ) : (
        <div className="package-details">
          <img src={selectedPackage.image} alt={selectedPackage.name} />
          <h2>{selectedPackage.name}</h2>
          <p>{selectedPackage.details}</p>
          <h4>{selectedPackage.days}</h4>
          <h3>{selectedPackage.price}</h3>

          <button onClick={() => setSelectedPackage(null)}>⬅ Back</button>
          <button onClick={() => addToCart(selectedPackage)}>
            🛒 Add to Cart
          </button>
        </div>
      )}
    </div>
  );
}
