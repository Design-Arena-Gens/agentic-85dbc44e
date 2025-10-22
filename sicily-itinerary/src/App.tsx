import { useState } from 'react'
import { MapPin, Calendar, Car, UtensilsCrossed, Waves, Mountain, Euro, Info, Clock, Users } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import './App.css'

interface Activity {
  time: string
  title: string
  description: string
  duration: string
  cost?: string
  accessibility?: string
}

interface DayItinerary {
  day: number
  title: string
  theme: string
  activities: Activity[]
  meals: {
    breakfast?: string
    lunch?: string
    dinner?: string
  }
  estimatedCost: string
}

interface Accommodation {
  name: string
  type: string
  description: string
  features: string[]
  priceRange: string
  bookingLink: string
  accessibility: string
}

interface Restaurant {
  name: string
  cuisine: string
  specialty: string
  priceRange: string
  location: string
  accessibility: string
  bookingLink?: string
}

interface DayTrip {
  name: string
  description: string
  duration: string
  highlights: string[]
  cost: string
  accessibility: string
}

function App() {
  const [activeDay, setActiveDay] = useState(1)

  const accommodations: Accommodation[] = [
    {
      name: "Hotel Al Madarig",
      type: "Boutique Hotel",
      description: "Charming boutique hotel with stunning sea views, rooftop terrace, and traditional Sicilian architecture. Located in the heart of Castellammare del Golfo.",
      features: ["Sea view rooms", "Rooftop terrace", "Complimentary breakfast", "Walking distance to beach", "Free WiFi"],
      priceRange: "€120-180/night",
      bookingLink: "https://www.booking.com/hotel/it/al-madarig.html",
      accessibility: "Elevator available, accessible rooms on request"
    },
    {
      name: "Cala Marina Hotel",
      type: "Boutique Hotel",
      description: "Modern hotel with panoramic sea views, infinity pool, and direct beach access. Perfect for relaxation and swimming.",
      features: ["Infinity pool", "Beach access", "Restaurant", "Spa services", "Parking"],
      priceRange: "€150-220/night",
      bookingLink: "https://www.booking.com/hotel/it/cala-marina-castellammare-del-golfo.html",
      accessibility: "Fully accessible, wheelchair-friendly facilities"
    },
    {
      name: "Villa Vista Mare (Airbnb)",
      type: "Private Villa",
      description: "Spacious 3-bedroom villa with private terrace, sea views, and fully equipped kitchen. Ideal for families or groups.",
      features: ["Private terrace", "Full kitchen", "3 bedrooms", "Sea views", "BBQ area"],
      priceRange: "€180-280/night",
      bookingLink: "https://www.airbnb.com/s/Castellammare-del-Golfo",
      accessibility: "Ground floor available, limited mobility access"
    }
  ]

  const restaurants: Restaurant[] = [
    {
      name: "Ristorante La Cambusa",
      cuisine: "Seafood & Sicilian",
      specialty: "Fresh catch of the day, pasta con le sarde, grilled swordfish",
      priceRange: "€25-45 per person",
      location: "Via Don Leonardo Zangara, 5",
      accessibility: "Wheelchair accessible entrance and restroom",
      bookingLink: "https://www.tripadvisor.com"
    },
    {
      name: "Trattoria Al Faro",
      cuisine: "Traditional Sicilian",
      specialty: "Couscous di pesce, caponata, arancini",
      priceRange: "€20-35 per person",
      location: "Piazza Petrolo, 7",
      accessibility: "Street level access, narrow interior"
    },
    {
      name: "Osteria Lo Bianco",
      cuisine: "Seafood",
      specialty: "Seafood pasta, grilled octopus, local wines",
      priceRange: "€30-50 per person",
      location: "Via Segesta, 32",
      accessibility: "Accessible with assistance"
    },
    {
      name: "Ristorante Alfredo",
      cuisine: "Mediterranean",
      specialty: "Busiate al pesto trapanese, fresh fish, cannoli",
      priceRange: "€25-40 per person",
      location: "Corso Garibaldi, 15",
      accessibility: "Fully accessible"
    },
    {
      name: "Gelateria Caruso",
      cuisine: "Gelato & Desserts",
      specialty: "Artisan gelato, granita, cassata siciliana",
      priceRange: "€3-8 per person",
      location: "Via Umberto I, 28",
      accessibility: "Wheelchair accessible"
    }
  ]

  const dayTrips: DayTrip[] = [
    {
      name: "Scopello & Tonnara",
      description: "Visit the picturesque village of Scopello with its iconic sea stacks and historic tuna fishery. Perfect for photography and swimming in crystal-clear waters.",
      duration: "Half day (4-5 hours)",
      highlights: ["Faraglioni di Scopello", "Historic Tonnara", "Swimming spots", "Local cafes"],
      cost: "€10-20 (parking & entrance fees)",
      accessibility: "Moderate - some steep paths to swimming areas"
    },
    {
      name: "Zingaro Nature Reserve",
      description: "Stunning coastal nature reserve with hiking trails, secluded coves, and pristine beaches. Bring water and snacks as facilities are limited.",
      duration: "Full day (6-8 hours)",
      highlights: ["Coastal hiking trails", "Cala Tonnarella dell'Uzzo", "Wildlife spotting", "Panoramic views"],
      cost: "€5 entrance fee",
      accessibility: "Challenging - uneven terrain, not suitable for limited mobility"
    },
    {
      name: "Erice Medieval Town",
      description: "Enchanting medieval hilltop town with cobblestone streets, Norman castle, and breathtaking views. Famous for almond pastries.",
      duration: "Half day (4-5 hours)",
      highlights: ["Castello di Venere", "Historic center", "Pasticceria Maria Grammatico", "Panoramic views"],
      cost: "€15-25 (parking, entrance fees, pastries)",
      accessibility: "Moderate - cobblestone streets, some steep areas"
    },
    {
      name: "Segesta Archaeological Site",
      description: "Ancient Greek temple and theater in a stunning hillside setting. One of Sicily's best-preserved archaeological sites.",
      duration: "Half day (3-4 hours)",
      highlights: ["Doric temple", "Ancient theater", "Mountain views", "Museum"],
      cost: "€10 entrance fee",
      accessibility: "Moderate - shuttle available to theater, temple area mostly accessible"
    },
    {
      name: "Trapani & Salt Pans",
      description: "Explore the historic port city of Trapani and the stunning salt pans with windmills. Visit the Salt Museum and enjoy fresh seafood.",
      duration: "Full day (6-7 hours)",
      highlights: ["Salt pans at sunset", "Historic center", "Salt Museum", "Seafood restaurants"],
      cost: "€20-30 (museum, parking, meals)",
      accessibility: "Good - mostly flat terrain, accessible paths"
    }
  ]

  const itinerary: DayItinerary[] = [
    {
      day: 1,
      title: "Arrival & Settling In",
      theme: "Welcome to Sicily",
      activities: [
        {
          time: "10:00 AM",
          title: "Arrive at Palermo Airport (PMO)",
          description: "Pick up rental car at airport. Drive time to Castellammare del Golfo is approximately 1 hour via A29 highway.",
          duration: "1 hour drive",
          cost: "Rental car: €35-50/day",
          accessibility: "Major rental companies offer adapted vehicles with advance notice"
        },
        {
          time: "12:00 PM",
          title: "Check-in at Accommodation",
          description: "Settle into your hotel or villa. Take time to unpack and refresh after your journey.",
          duration: "1 hour",
          accessibility: "See accommodation details for specific accessibility features"
        },
        {
          time: "2:00 PM",
          title: "Lunch at Trattoria Al Faro",
          description: "Enjoy your first taste of authentic Sicilian cuisine with fresh seafood and local specialties.",
          duration: "1.5 hours",
          cost: "€20-35 per person"
        },
        {
          time: "4:00 PM",
          title: "Explore Castellammare Town Center",
          description: "Stroll through the historic center, visit the Norman castle ruins, and walk along the harbor. Stop for gelato at Gelateria Caruso.",
          duration: "2-3 hours",
          cost: "Free (gelato €3-5)",
          accessibility: "Town center mostly accessible, castle has stairs"
        },
        {
          time: "7:30 PM",
          title: "Sunset at the Harbor",
          description: "Watch the sunset over the Gulf of Castellammare from the harbor promenade.",
          duration: "30 minutes",
          cost: "Free"
        }
      ],
      meals: {
        lunch: "Trattoria Al Faro",
        dinner: "Light dinner at hotel or local pizzeria"
      },
      estimatedCost: "€80-120 per person (excluding accommodation & car rental)"
    },
    {
      day: 2,
      title: "Scopello & Beach Day",
      theme: "Coastal Beauty",
      activities: [
        {
          time: "9:00 AM",
          title: "Breakfast at Accommodation",
          description: "Enjoy a leisurely breakfast with sea views.",
          duration: "1 hour"
        },
        {
          time: "10:30 AM",
          title: "Drive to Scopello",
          description: "Short 15-minute drive to the charming village of Scopello. Park near the main square.",
          duration: "15 minutes drive",
          cost: "€5 parking",
          accessibility: "Limited parking, some walking required"
        },
        {
          time: "11:00 AM",
          title: "Visit Scopello Village & Tonnara",
          description: "Explore the historic tuna fishery and admire the iconic Faraglioni sea stacks. Take photos and swim in the crystal-clear waters.",
          duration: "3 hours",
          cost: "€5 Tonnara entrance",
          accessibility: "Steep paths to swimming areas, viewing areas accessible"
        },
        {
          time: "2:00 PM",
          title: "Lunch at Scopello",
          description: "Enjoy fresh seafood at one of the local restaurants with views of the Faraglioni.",
          duration: "1.5 hours",
          cost: "€25-40 per person"
        },
        {
          time: "4:00 PM",
          title: "Return to Castellammare Beach",
          description: "Relax on the main beach in Castellammare. Rent sun loungers and umbrellas if desired.",
          duration: "2-3 hours",
          cost: "€15-20 for loungers (optional)",
          accessibility: "Beach has accessible areas and ramps"
        },
        {
          time: "8:00 PM",
          title: "Dinner at Ristorante La Cambusa",
          description: "Savor fresh seafood and local wines at this highly-rated restaurant.",
          duration: "2 hours",
          cost: "€25-45 per person"
        }
      ],
      meals: {
        breakfast: "At accommodation",
        lunch: "Scopello restaurant",
        dinner: "Ristorante La Cambusa"
      },
      estimatedCost: "€90-140 per person"
    },
    {
      day: 3,
      title: "Zingaro Nature Reserve",
      theme: "Nature & Hiking",
      activities: [
        {
          time: "8:00 AM",
          title: "Early Breakfast",
          description: "Fuel up for a day of hiking. Pack water, snacks, and sunscreen.",
          duration: "45 minutes"
        },
        {
          time: "9:00 AM",
          title: "Drive to Zingaro Reserve",
          description: "Drive to the south entrance of Zingaro Nature Reserve (20 minutes from Castellammare).",
          duration: "20 minutes drive",
          cost: "€5 parking",
          accessibility: "Not recommended for limited mobility - uneven terrain"
        },
        {
          time: "9:30 AM",
          title: "Hike Zingaro Coastal Trail",
          description: "Hike the stunning coastal trail with stops at secluded coves. Visit Cala Tonnarella dell'Uzzo for swimming. Bring plenty of water and wear good hiking shoes.",
          duration: "5-6 hours",
          cost: "€5 entrance fee",
          accessibility: "Challenging - rocky paths, not wheelchair accessible"
        },
        {
          time: "3:30 PM",
          title: "Return to Castellammare",
          description: "Drive back to your accommodation to rest and refresh.",
          duration: "30 minutes"
        },
        {
          time: "5:00 PM",
          title: "Relax at Accommodation",
          description: "Rest after the hike. Enjoy pool or terrace time.",
          duration: "2 hours"
        },
        {
          time: "8:00 PM",
          title: "Dinner at Osteria Lo Bianco",
          description: "Treat yourself to excellent seafood pasta and local wines.",
          duration: "2 hours",
          cost: "€30-50 per person"
        }
      ],
      meals: {
        breakfast: "At accommodation",
        lunch: "Packed lunch/snacks on trail",
        dinner: "Osteria Lo Bianco"
      },
      estimatedCost: "€60-90 per person"
    },
    {
      day: 4,
      title: "Erice & Medieval Charm",
      theme: "History & Culture",
      activities: [
        {
          time: "9:00 AM",
          title: "Breakfast & Departure",
          description: "Enjoy breakfast and prepare for a day trip to the medieval town of Erice.",
          duration: "1 hour"
        },
        {
          time: "10:30 AM",
          title: "Drive to Erice",
          description: "Scenic 45-minute drive to the hilltop town of Erice. Park at the lower parking area and take the cable car or drive up.",
          duration: "45 minutes drive",
          cost: "€5-10 parking, €9 cable car (optional)",
          accessibility: "Cable car available, cobblestone streets in town"
        },
        {
          time: "11:30 AM",
          title: "Explore Erice Historic Center",
          description: "Wander the medieval streets, visit Castello di Venere, and enjoy panoramic views of the coast and salt pans.",
          duration: "3 hours",
          cost: "€5 castle entrance",
          accessibility: "Moderate - cobblestone streets, some steep areas"
        },
        {
          time: "2:30 PM",
          title: "Lunch & Famous Pastries",
          description: "Lunch at a local trattoria, then visit Pasticceria Maria Grammatico for legendary almond pastries.",
          duration: "1.5 hours",
          cost: "€25-35 per person",
          accessibility: "Most restaurants accessible"
        },
        {
          time: "4:30 PM",
          title: "Return to Castellammare",
          description: "Drive back to Castellammare with a stop at a viewpoint if desired.",
          duration: "1 hour"
        },
        {
          time: "6:00 PM",
          title: "Beach Time & Relaxation",
          description: "Enjoy the late afternoon sun at the beach or pool.",
          duration: "2 hours"
        },
        {
          time: "8:30 PM",
          title: "Dinner at Ristorante Alfredo",
          description: "Savor traditional Sicilian dishes including busiate al pesto trapanese.",
          duration: "2 hours",
          cost: "€25-40 per person"
        }
      ],
      meals: {
        breakfast: "At accommodation",
        lunch: "Erice trattoria",
        dinner: "Ristorante Alfredo"
      },
      estimatedCost: "€80-120 per person"
    },
    {
      day: 5,
      title: "Segesta & Wine Tasting",
      theme: "Ancient History",
      activities: [
        {
          time: "9:00 AM",
          title: "Breakfast & Departure",
          description: "Start the day with a good breakfast before heading to Segesta.",
          duration: "1 hour"
        },
        {
          time: "10:30 AM",
          title: "Drive to Segesta",
          description: "30-minute drive to one of Sicily's most impressive archaeological sites.",
          duration: "30 minutes drive",
          cost: "€5 parking",
          accessibility: "Shuttle available to theater, temple area mostly accessible"
        },
        {
          time: "11:00 AM",
          title: "Explore Segesta Archaeological Park",
          description: "Visit the magnificent Doric temple and ancient theater with stunning mountain views. Take the shuttle bus to the theater.",
          duration: "3 hours",
          cost: "€10 entrance fee",
          accessibility: "Moderate - shuttle available, some walking required"
        },
        {
          time: "2:00 PM",
          title: "Lunch at Local Agriturismo",
          description: "Enjoy farm-to-table Sicilian cuisine at a nearby agriturismo with optional wine tasting.",
          duration: "2 hours",
          cost: "€30-45 per person",
          accessibility: "Most agriturismi accessible"
        },
        {
          time: "4:30 PM",
          title: "Return to Castellammare",
          description: "Leisurely drive back to your accommodation.",
          duration: "45 minutes"
        },
        {
          time: "6:00 PM",
          title: "Free Time",
          description: "Relax at your accommodation or explore local shops.",
          duration: "2 hours"
        },
        {
          time: "8:00 PM",
          title: "Dinner at Waterfront Restaurant",
          description: "Choose from one of the harbor restaurants for fresh fish and sea views.",
          duration: "2 hours",
          cost: "€25-40 per person"
        }
      ],
      meals: {
        breakfast: "At accommodation",
        lunch: "Agriturismo near Segesta",
        dinner: "Harbor restaurant"
      },
      estimatedCost: "€85-125 per person"
    },
    {
      day: 6,
      title: "Beach & Relaxation Day",
      theme: "Pure Relaxation",
      activities: [
        {
          time: "9:00 AM",
          title: "Leisurely Breakfast",
          description: "Sleep in and enjoy a relaxed breakfast with no rush.",
          duration: "1 hour"
        },
        {
          time: "10:30 AM",
          title: "Beach Day at Cala Bianca",
          description: "Spend the morning at beautiful Cala Bianca beach. Rent loungers and umbrella for maximum comfort.",
          duration: "3 hours",
          cost: "€15-20 for loungers",
          accessibility: "Beach accessible, facilities available"
        },
        {
          time: "1:30 PM",
          title: "Beachside Lunch",
          description: "Enjoy a casual lunch at a beach club or nearby restaurant.",
          duration: "1.5 hours",
          cost: "€20-30 per person"
        },
        {
          time: "3:00 PM",
          title: "Continue Beach Time or Pool",
          description: "More swimming, sunbathing, or return to hotel pool. Perfect time for reading or napping.",
          duration: "3 hours"
        },
        {
          time: "6:00 PM",
          title: "Sunset Aperitivo",
          description: "Enjoy aperitivo at a bar with sea views. Try local wines and snacks.",
          duration: "1.5 hours",
          cost: "€15-25 per person"
        },
        {
          time: "8:30 PM",
          title: "Farewell Dinner at La Cambusa",
          description: "Return to your favorite restaurant or try a new one for a special farewell dinner.",
          duration: "2.5 hours",
          cost: "€35-55 per person"
        }
      ],
      meals: {
        breakfast: "At accommodation",
        lunch: "Beachside restaurant",
        dinner: "Special farewell dinner"
      },
      estimatedCost: "€100-150 per person"
    },
    {
      day: 7,
      title: "Departure Day",
      theme: "Arrivederci Sicily",
      activities: [
        {
          time: "8:00 AM",
          title: "Final Breakfast",
          description: "Enjoy your last Sicilian breakfast with sea views.",
          duration: "1 hour"
        },
        {
          time: "9:00 AM",
          title: "Pack & Check Out",
          description: "Pack your belongings and check out of your accommodation. Don't forget to take photos!",
          duration: "1 hour"
        },
        {
          time: "10:30 AM",
          title: "Last Minute Shopping",
          description: "Pick up souvenirs, local products, or gifts. Consider olive oil, wine, ceramics, or almond pastries.",
          duration: "1 hour",
          cost: "€20-50 for souvenirs"
        },
        {
          time: "12:00 PM",
          title: "Drive to Palermo Airport",
          description: "Allow 1.5 hours for the drive and car return. Return rental car at airport.",
          duration: "1.5 hours",
          cost: "Fuel: €15-20"
        },
        {
          time: "2:00 PM",
          title: "Airport Arrival",
          description: "Arrive at Palermo Airport with time for check-in and security. Grab a final espresso or arancino!",
          duration: "Varies by flight",
          accessibility: "Airport fully accessible"
        }
      ],
      meals: {
        breakfast: "At accommodation",
        lunch: "Airport or en route"
      },
      estimatedCost: "€40-80 per person"
    }
  ]

  const currentDay = itinerary.find(d => d.day === activeDay)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Waves className="w-10 h-10 text-cyan-600" />
            <h1 className="text-5xl font-bold text-gray-900">Sicily Escape</h1>
            <Mountain className="w-10 h-10 text-teal-600" />
          </div>
          <p className="text-xl text-gray-600 mb-2">7-Day Itinerary: Castellammare del Golfo</p>
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <MapPin className="w-5 h-5" />
            <span>Trapani Province, Sicily, Italy</span>
          </div>
        </header>

        <Tabs defaultValue="itinerary" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8 h-auto">
            <TabsTrigger value="itinerary" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Daily Itinerary</span>
              <span className="sm:hidden">Days</span>
            </TabsTrigger>
            <TabsTrigger value="accommodation" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="hidden sm:inline">Accommodation</span>
              <span className="sm:hidden">Stay</span>
            </TabsTrigger>
            <TabsTrigger value="transport" className="flex items-center gap-2">
              <Car className="w-4 h-4" />
              <span className="hidden sm:inline">Transportation</span>
              <span className="sm:hidden">Travel</span>
            </TabsTrigger>
            <TabsTrigger value="restaurants" className="flex items-center gap-2">
              <UtensilsCrossed className="w-4 h-4" />
              <span className="hidden sm:inline">Restaurants</span>
              <span className="sm:hidden">Food</span>
            </TabsTrigger>
            <TabsTrigger value="daytrips" className="flex items-center gap-2">
              <Mountain className="w-4 h-4" />
              <span className="hidden sm:inline">Day Trips</span>
              <span className="sm:hidden">Trips</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="itinerary" className="space-y-6">
            <div className="grid grid-cols-7 gap-2 mb-6">
              {itinerary.map((day) => (
                <Button
                  key={day.day}
                  variant={activeDay === day.day ? "default" : "outline"}
                  onClick={() => setActiveDay(day.day)}
                  className="flex flex-col items-center py-6 h-auto"
                >
                  <span className="text-xs mb-1">Day</span>
                  <span className="text-2xl font-bold">{day.day}</span>
                </Button>
              ))}
            </div>

            {currentDay && (
              <Card className="border-2 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-3xl mb-2">Day {currentDay.day}: {currentDay.title}</CardTitle>
                      <CardDescription className="text-cyan-50 text-lg">{currentDay.theme}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      <Euro className="w-4 h-4 mr-1" />
                      {currentDay.estimatedCost}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    {currentDay.activities.map((activity, idx) => (
                      <div key={idx} className="flex gap-4 pb-6 border-b last:border-b-0">
                        <div className="flex-shrink-0">
                          <div className="bg-cyan-100 text-cyan-700 rounded-lg px-3 py-2 font-semibold text-sm whitespace-nowrap">
                            <Clock className="w-4 h-4 inline mr-1" />
                            {activity.time}
                          </div>
                        </div>
                        <div className="flex-grow">
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">{activity.title}</h3>
                          <p className="text-gray-700 mb-3">{activity.description}</p>
                          <div className="flex flex-wrap gap-3">
                            <Badge variant="outline" className="text-sm">
                              <Clock className="w-3 h-3 mr-1" />
                              {activity.duration}
                            </Badge>
                            {activity.cost && (
                              <Badge variant="outline" className="text-sm bg-green-50">
                                <Euro className="w-3 h-3 mr-1" />
                                {activity.cost}
                              </Badge>
                            )}
                            {activity.accessibility && (
                              <Badge variant="outline" className="text-sm bg-blue-50">
                                <Info className="w-3 h-3 mr-1" />
                                {activity.accessibility}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2">
                      <UtensilsCrossed className="w-5 h-5" />
                      Meals for Day {currentDay.day}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                      {currentDay.meals.breakfast && (
                        <div>
                          <span className="font-medium">Breakfast:</span> {currentDay.meals.breakfast}
                        </div>
                      )}
                      {currentDay.meals.lunch && (
                        <div>
                          <span className="font-medium">Lunch:</span> {currentDay.meals.lunch}
                        </div>
                      )}
                      {currentDay.meals.dinner && (
                        <div>
                          <span className="font-medium">Dinner:</span> {currentDay.meals.dinner}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="accommodation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Recommended Accommodations</CardTitle>
                <CardDescription>
                  Boutique hotels and villas with stunning sea views in Castellammare del Golfo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {accommodations.map((acc, idx) => (
                    <Card key={idx} className="border-2 hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="text-xl">{acc.name}</CardTitle>
                          <Badge>{acc.type}</Badge>
                        </div>
                        <CardDescription className="text-base">{acc.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">Features:</h4>
                            <ul className="space-y-1">
                              {acc.features.map((feature, i) => (
                                <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="pt-3 border-t">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-semibold text-lg text-green-700">{acc.priceRange}</span>
                            </div>
                            <div className="text-sm text-gray-600 mb-3 flex items-start gap-2">
                              <Users className="w-4 h-4 mt-0.5 flex-shrink-0" />
                              <span>{acc.accessibility}</span>
                            </div>
                            <Button asChild className="w-full">
                              <a href={acc.bookingLink} target="_blank" rel="noopener noreferrer">
                                View & Book
                              </a>
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transport" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Car className="w-6 h-6" />
                  Transportation Guide
                </CardTitle>
                <CardDescription>
                  Getting around Castellammare del Golfo and exploring Sicily
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Car className="w-5 h-5" />
                    Rental Car (Highly Recommended)
                  </h3>
                  <p className="text-gray-700 mb-4">
                    A rental car is essential for exploring the region at your own pace. Most attractions and beaches are not easily accessible by public transport.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-semibold mb-2">Rental Companies:</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          <a href="https://www.rentalcars.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            RentalCars.com
                          </a>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          <a href="https://www.autoeurope.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            Auto Europe
                          </a>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          <a href="https://www.sixt.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            Sixt
                          </a>
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          <a href="https://www.hertz.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            Hertz
                          </a>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Cost & Details:</h4>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li><strong>Price:</strong> €35-60 per day</li>
                        <li><strong>Fuel:</strong> €10-15 per day</li>
                        <li><strong>Insurance:</strong> Recommended</li>
                        <li><strong>License:</strong> Valid driver's license required</li>
                        <li><strong>Adapted vehicles:</strong> Available with advance notice</li>
                      </ul>
                    </div>
                  </div>
                  <div className="p-4 bg-white rounded border border-blue-300">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Info className="w-4 h-4" />
                      Driving Tips:
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-700">
                      <li>• Drive on the right side of the road</li>
                      <li>• Roads can be narrow and winding in coastal areas</li>
                      <li>• Parking in town centers may be limited - arrive early</li>
                      <li>• GPS/navigation app highly recommended</li>
                      <li>• ZTL (limited traffic zones) exist in some historic centers</li>
                    </ul>
                  </div>
                </div>

                <div className="p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                  <h3 className="text-xl font-semibold mb-4">Alternative Transportation</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Local Buses</h4>
                      <p className="text-sm text-gray-700">
                        Limited bus service connects Castellammare to nearby towns. Not ideal for day trips but possible for budget travelers.
                        Check AST Trapani for schedules.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Taxis & Private Drivers</h4>
                      <p className="text-sm text-gray-700">
                        Available for day trips and airport transfers. More expensive but convenient for those who prefer not to drive.
                        Expect €100-150 for day trips.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Organized Tours</h4>
                      <p className="text-sm text-gray-700">
                        Many companies offer guided tours to Zingaro, Erice, Segesta, and other attractions. Good option for accessibility needs.
                        Check Viator, GetYourGuide, or local tour operators.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-green-50 rounded-lg border-2 border-green-200">
                  <h3 className="text-xl font-semibold mb-4">Getting to Castellammare del Golfo</h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold">From Palermo Airport (PMO):</h4>
                      <p className="text-sm text-gray-700">1 hour drive via A29 highway (recommended)</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">From Trapani Airport (TPS):</h4>
                      <p className="text-sm text-gray-700">30 minutes drive via SP63 and SS187</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Airport Transfer Services:</h4>
                      <ul className="text-sm text-gray-700 mt-1 space-y-1">
                        <li>• Private transfer: €80-120 from Palermo</li>
                        <li>• Shared shuttle: €25-35 per person (book in advance)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="restaurants" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <UtensilsCrossed className="w-6 h-6" />
                  Restaurant Recommendations
                </CardTitle>
                <CardDescription>
                  The best seafood and Sicilian cuisine in Castellammare del Golfo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {restaurants.map((restaurant, idx) => (
                    <Card key={idx} className="border-2 hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="text-xl">{restaurant.name}</CardTitle>
                          <Badge variant="secondary">{restaurant.cuisine}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-semibold text-sm text-gray-600 mb-1">Specialty:</h4>
                            <p className="text-sm text-gray-800">{restaurant.specialty}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm text-gray-600 mb-1">Location:</h4>
                            <p className="text-sm text-gray-800">{restaurant.location}</p>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t">
                            <span className="font-semibold text-green-700">{restaurant.priceRange}</span>
                          </div>
                          <div className="text-xs text-gray-600 flex items-start gap-2">
                            <Users className="w-3 h-3 mt-0.5 flex-shrink-0" />
                            <span>{restaurant.accessibility}</span>
                          </div>
                          {restaurant.bookingLink && (
                            <Button asChild variant="outline" className="w-full" size="sm">
                              <a href={restaurant.bookingLink} target="_blank" rel="noopener noreferrer">
                                View on TripAdvisor
                              </a>
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-amber-50 rounded-lg border-2 border-amber-200">
                  <h3 className="text-xl font-semibold mb-4">Sicilian Cuisine Tips</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="font-semibold mb-2">Must-Try Dishes:</h4>
                      <ul className="space-y-1 text-gray-700">
                        <li>• Pasta con le sarde (pasta with sardines)</li>
                        <li>• Busiate al pesto trapanese</li>
                        <li>• Couscous di pesce (fish couscous)</li>
                        <li>• Arancini (fried rice balls)</li>
                        <li>• Caponata (eggplant dish)</li>
                        <li>• Cannoli & cassata (desserts)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Dining Customs:</h4>
                      <ul className="space-y-1 text-gray-700">
                        <li>• Lunch: 12:30-2:30 PM</li>
                        <li>• Dinner: 7:30-10:00 PM</li>
                        <li>• Reservations recommended for dinner</li>
                        <li>• Cover charge (coperto) is normal: €1-3</li>
                        <li>• Tipping: 5-10% or round up</li>
                        <li>• Ask for "il conto" to get the bill</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="daytrips" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Mountain className="w-6 h-6" />
                  Day Trip Suggestions
                </CardTitle>
                <CardDescription>
                  Explore the stunning surroundings of Castellammare del Golfo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {dayTrips.map((trip, idx) => (
                    <Card key={idx} className="border-2 hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <CardTitle className="text-2xl">{trip.name}</CardTitle>
                          <Badge variant="secondary" className="text-sm px-3 py-1">
                            {trip.duration}
                          </Badge>
                        </div>
                        <CardDescription className="text-base">{trip.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">Highlights:</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {trip.highlights.map((highlight, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span>
                                  {highlight}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-3 pt-3 border-t">
                            <Badge variant="outline" className="text-sm bg-green-50">
                              <Euro className="w-3 h-3 mr-1" />
                              {trip.cost}
                            </Badge>
                            <Badge variant="outline" className="text-sm bg-blue-50">
                              <Users className="w-3 h-3 mr-1" />
                              {trip.accessibility}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <h3 className="text-xl font-semibold mb-4">Day Trip Planning Tips</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>
                      <span><strong>Start early:</strong> Beat the crowds and heat, especially in summer months</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>
                      <span><strong>Pack essentials:</strong> Water, sunscreen, hat, comfortable shoes, and snacks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>
                      <span><strong>Check opening hours:</strong> Some sites have seasonal hours or close on certain days</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>
                      <span><strong>Parking:</strong> Arrive early for popular destinations to secure parking</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2"></span>
                      <span><strong>Guided tours:</strong> Consider booking tours for Zingaro or archaeological sites for deeper insights</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="mt-8 border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-pink-50">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Info className="w-6 h-6" />
              Important Travel Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Best Time to Visit:</h4>
                <p className="text-gray-700 mb-2">
                  May-June and September-October offer ideal weather, fewer crowds, and lower prices. July-August are peak season with hot weather and higher prices.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Total Estimated Budget:</h4>
                <ul className="text-gray-700 space-y-1">
                  <li>• Accommodation: €840-1,540 (7 nights)</li>
                  <li>• Car rental: €245-350 (7 days)</li>
                  <li>• Daily expenses: €535-885</li>
                  <li>• <strong>Total per person: €1,620-2,775</strong></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">What to Pack:</h4>
                <ul className="text-gray-700 space-y-1">
                  <li>• Comfortable walking shoes & hiking shoes</li>
                  <li>• Swimwear & beach towel</li>
                  <li>• Sunscreen, hat, sunglasses</li>
                  <li>• Light layers for evenings</li>
                  <li>• Camera & chargers</li>
                  <li>• Reusable water bottle</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Useful Information:</h4>
                <ul className="text-gray-700 space-y-1">
                  <li>• Currency: Euro (€)</li>
                  <li>• Language: Italian (English in tourist areas)</li>
                  <li>• Emergency: 112</li>
                  <li>• Electrical outlets: Type F & L (230V)</li>
                  <li>• Time zone: CET (UTC+1)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>Have a wonderful trip to Sicily! 🇮🇹 ☀️ 🌊</p>
          <p className="mt-2">This itinerary is a guide - feel free to adjust based on your preferences and energy levels.</p>
        </footer>
      </div>
    </div>
  )
}

export default App
