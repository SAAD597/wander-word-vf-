"use client"

import { useState, useEffect } from "react"
import DestinationCard from "./DestinationCard"
import "./Destinations.css"

const destinationsData = [
  {
    id: 1,
    name: "Kyoto, Japan",
    category: "Cultural",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1522383507619-fe2d1b5d6a1f?w=400&h=400&fit=crop",
    description: "Ancient temples and tranquil gardens in the heart of Japan.",
    info: "Kyoto is Japan's ancient capital, famous for its 17 UNESCO World Heritage sites including thousands of temples and shrines. Visit the iconic Fushimi Inari with its red torii gates, explore geisha districts, and experience traditional Japanese culture.",
  },
  {
    id: 2,
    name: "Santorini, Greece",
    category: "Landscape",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1570969914003-1681f1a46edf?w=400&h=400&fit=crop",
    description: "White cliffs and blue domes overlooking the Aegean Sea.",
    info: "Santorini is a stunning volcanic island known for its dramatic white-washed buildings with blue domed roofs. Watch the legendary sunset in Oia, explore caldera villages, and relax on unique volcanic beaches with crystal-clear waters.",
  },
  {
    id: 3,
    name: "Cappadocia, Turkey",
    category: "Landscape",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1504681869696-d977211a0e38?w=400&h=400&fit=crop",
    description: "Otherworldly rock formations and hot air balloons.",
    info: "Cappadocia is famous for its surreal fairy chimneys and underground cities. Experience hot air balloon rides over otherworldly landscapes, explore cave dwellings carved into soft volcanic rock, and discover ancient history.",
  },
  {
    id: 4,
    name: "Sahara, Morocco",
    category: "Landscape",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    description: "Golden dunes and nomadic traditions under endless sky.",
    info: "The Sahara Desert spans across North Africa with endless golden dunes and nomadic cultures. Experience camel trekking, camp under star-filled skies, and immerse yourself in Berber traditions and hospitality.",
  },
  {
    id: 5,
    name: "New York City, USA",
    category: "Urban",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=400&fit=crop",
    description: "The city that never sleeps with iconic skyline views.",
    info: "NYC is a vibrant metropolis with world-class museums, Broadway shows, and iconic landmarks like the Statue of Liberty and Central Park. Experience diverse neighborhoods, exceptional cuisine, and unmatched energy.",
  },
  {
    id: 6,
    name: "Tokyo Shibuya, Japan",
    category: "Urban",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1540959375944-7049f642e9d4?w=400&h=400&fit=crop",
    description: "Neon lights and electric energy in modern Tokyo.",
    info: "Tokyo's Shibuya district is famous for the world's busiest pedestrian crossing and electric nightlife. Explore trendy shops, experience futuristic technology, karaoke bars, and authentic Japanese street food.",
  },
  {
    id: 7,
    name: "Iceland Aurora, Iceland",
    category: "Landscape",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1466920591027-7d93d798a8e0?w=400&h=400&fit=crop",
    description: "Dancing northern lights and glacial landscapes.",
    info: "Iceland offers magical northern lights displays from September to March, combined with stunning glaciers, waterfalls, and geothermal hot springs. Experience otherworldly natural phenomena in pristine wilderness.",
  },
  {
    id: 8,
    name: "Petra, Jordan",
    category: "Cultural",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1583521214271-a1a6e5c46e4d?w=400&h=400&fit=crop",
    description: "Ancient rose city carved into red sandstone cliffs.",
    info: "Petra is one of the Seven Wonders of the World, an ancient Nabatean city carved directly into rose-colored cliffs. Marvel at intricate facades, explore hidden temples, and trek through scenic canyons.",
  },
  {
    id: 9,
    name: "Bali, Indonesia",
    category: "Beach",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?w=400&h=400&fit=crop",
    description: "Tropical paradise with temples and pristine beaches.",
    info: "Bali is a tropical island paradise with ancient Hindu temples, lush rice terraces, and world-class beaches. Practice yoga, dive in coral reefs, explore villages, and experience spiritual serenity.",
  },
  {
    id: 10,
    name: "Venice, Italy",
    category: "Cultural",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1494551900211-33a8122184c7?w=400&h=400&fit=crop",
    description: "Canals and historic architecture in floating city.",
    info: "Venice is a magical city built on water with ancient canals, romantic gondolas, and Renaissance architecture. Visit St. Mark's Basilica, explore hidden bridges and alleyways, and enjoy authentic Venetian culture.",
  },
  {
    id: 11,
    name: "Cairo, Egypt",
    category: "Cultural",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1517338271467-e19f55266e17?w=400&h=400&fit=crop",
    description: "Ancient pyramids and timeless Egyptian heritage.",
    info: "Cairo is home to the Great Pyramids of Giza, the Sphinx, and the Egyptian Museum with priceless artifacts. Explore the vibrant bazaars, cruise the Nile, and uncover 5,000 years of human civilization.",
  },
  {
    id: 12,
    name: "Machu Picchu, Peru",
    category: "Landscape",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1587595431973-160210b92df4?w=400&h=400&fit=crop",
    description: "Incan citadel high in the Andes mountains.",
    info: "Machu Picchu is an ancient Incan citadel perched high in the Andes mountains. Trek the famous Inca Trail, marvel at precise stone construction, and experience breathtaking mountain vistas.",
  },
  {
    id: 13,
    name: "Paris, France",
    category: "Urban",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=400&fit=crop",
    description: "City of light, romance, and iconic architecture.",
    info: "Paris is the ultimate romantic destination with the Eiffel Tower, Louvre Museum, and charming cafés. Stroll along the Seine, visit world-class art galleries, and savor exquisite French cuisine.",
  },
  {
    id: 14,
    name: "Dubai, UAE",
    category: "Urban",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1512453332062-a01bb466ec22?w=400&h=400&fit=crop",
    description: "Ultra-modern desert city with futuristic skyline.",
    info: "Dubai is a ultra-modern city in the desert featuring the Burj Khalifa, Palm Jumeirah, and luxury shopping. Experience futuristic architecture, pristine beaches, and world-class hospitality.",
  },
  {
    id: 15,
    name: "Grand Canyon, USA",
    category: "Landscape",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=400&fit=crop",
    description: "Massive geological marvel carved by nature.",
    info: "The Grand Canyon is a breathtaking natural wonder carved by the Colorado River over millions of years. Hike scenic trails, experience stunning vistas, and camp under star-filled skies.",
  },
  {
    id: 16,
    name: "Rio de Janeiro, Brazil",
    category: "Urban",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1483729558449-99daa64e4d56?w=400&h=400&fit=crop",
    description: "Vibrant beach city with Christ the Redeemer statue.",
    info: "Rio is a vibrant beach city famous for the Christ the Redeemer statue, Sugarloaf Mountain, and lively Carnival celebrations. Relax on Copacabana Beach, explore favelas, and experience Brazilian energy.",
  },
  {
    id: 17,
    name: "Mount Fuji, Japan",
    category: "Landscape",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1522058313488-eb00050fcd50?w=400&h=400&fit=crop",
    description: "Iconic snow-capped mountain and cultural symbol.",
    info: "Mount Fuji is Japan's most iconic mountain and a UNESCO World Heritage site. Climb to the summit, experience alpine lakes, and enjoy stunning views of Japan's natural beauty.",
  },
  {
    id: 18,
    name: "Banff, Canada",
    category: "Landscape",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    description: "Alpine majesty with turquoise lakes and mountains.",
    info: "Banff is a stunning alpine national park featuring turquoise lakes, towering mountains, and pristine wilderness. Hike scenic trails, camp among giants, and experience Canadian Rocky Mountain beauty.",
  },
  {
    id: 19,
    name: "Marrakech, Morocco",
    category: "Cultural",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=400&h=400&fit=crop",
    description: "Vibrant souks and desert palaces in red city.",
    info: "Marrakech is a vibrant red city known for bustling medinas, historic palaces, and desert proximity. Explore traditional souks, visit ancient gardens, and experience authentic Moroccan hospitality.",
  },
  {
    id: 20,
    name: "Seoul, South Korea",
    category: "Urban",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1540959375944-7049f642e9d4?w=400&h=400&fit=crop",
    description: "Modern metropolis blending tradition and technology.",
    info: "Seoul is a dynamic city seamlessly blending ancient temples with cutting-edge technology. Experience K-pop culture, sample street food, visit palaces, and enjoy world-class shopping and nightlife.",
  },
]

export default function Destinations() {
  const [displayedDestinations, setDisplayedDestinations] = useState([])

  useEffect(() => {
    setDisplayedDestinations(destinationsData)
  }, [])

  return (
    <section id="destinations" className="destinations">
      <div className="destinations-container">
        <h2 className="destinations-title">Explore the World</h2>
        <div className="divider"></div>
        <div className="destinations-grid">
          {displayedDestinations.map((destination, index) => (
            <div key={destination.id} style={{ animationDelay: `${index * 0.05}s` }}>
              <DestinationCard destination={destination} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
