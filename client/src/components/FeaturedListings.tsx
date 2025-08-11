import { Search, Filter, Calendar, ExternalLink, MapPin, BedDouble, Bath, Square, Car, Heart, Eye, DollarSign, Award, TrendingUp } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Listing {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  garage: number;
  propertyType: string;
  listingType: "Sale" | "Rent";
  status: "Active" | "Pending" | "Sold" | "New";
  description: string;
  yearBuilt: number;
  daysOnMarket: number;
  mlsId: string;
  image: string;
  features: string[];
  agent: string;
  soldPrice?: number;
  category: string;
  year: string;
  isFeatured: boolean;
}

export default function FeaturedListings() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [yearFilter, setYearFilter] = useState("ALL");

  const listings: Listing[] = [
    {
      id: "1",
      title: "Luxury Oceanfront Estate",
      address: "1234 Ocean Vista Drive",
      city: "Malibu",
      state: "CA",
      price: 8500000,
      bedrooms: 6,
      bathrooms: 7,
      sqft: 8500,
      garage: 4,
      propertyType: "Single Family",
      listingType: "Sale",
      status: "Sold",
      description: "Spectacular oceanfront estate with panoramic views, private beach access, and world-class amenities. This architectural masterpiece represents the pinnacle of luxury coastal living.",
      yearBuilt: 2019,
      daysOnMarket: 45,
      mlsId: "MLS#CV24001234",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Ocean Views", "Private Beach", "Wine Cellar", "Home Theater", "Guest House", "Infinity Pool"],
      agent: "Renzo Delzo",
      soldPrice: 8200000,
      category: "LUXURY ESTATES",
      year: "2024",
      isFeatured: true
    },
    {
      id: "2",
      title: "Modern Downtown Penthouse",
      address: "5678 Metropolitan Avenue #PH1",
      city: "Los Angeles",
      state: "CA",
      price: 3200000,
      bedrooms: 4,
      bathrooms: 4,
      sqft: 3800,
      garage: 3,
      propertyType: "Condo",
      listingType: "Sale",
      status: "Sold",
      description: "Stunning penthouse with 360-degree city views, premium finishes, and exclusive rooftop terrace. The epitome of urban luxury living in the heart of downtown.",
      yearBuilt: 2020,
      daysOnMarket: 28,
      mlsId: "MLS#LA24005678",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["City Views", "Rooftop Terrace", "Smart Home", "Concierge", "Valet Parking", "Wine Storage"],
      agent: "Renzo Delzo",
      soldPrice: 3150000,
      category: "URBAN CONDOS",
      year: "2024",
      isFeatured: true
    },
    {
      id: "3",
      title: "Beverly Hills Family Compound",
      address: "9012 Rodeo Drive",
      city: "Beverly Hills",
      state: "CA",
      price: 12500000,
      bedrooms: 8,
      bathrooms: 10,
      sqft: 12000,
      garage: 6,
      propertyType: "Single Family",
      listingType: "Sale",
      status: "Pending",
      description: "Magnificent family estate on prestigious Rodeo Drive featuring grand entertaining spaces, resort-style amenities, and impeccable craftsmanship throughout.",
      yearBuilt: 2018,
      daysOnMarket: 62,
      mlsId: "MLS#BH24009012",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Tennis Court", "Pool & Spa", "Guest House", "Home Gym", "Chef's Kitchen", "Library"],
      agent: "Renzo Delzo",
      category: "LUXURY ESTATES",
      year: "2024",
      isFeatured: false
    },
    {
      id: "4",
      title: "Manhattan Beach Coastal Home",
      address: "3456 The Strand",
      city: "Manhattan Beach",
      state: "CA",
      price: 5800000,
      bedrooms: 5,
      bathrooms: 5,
      sqft: 4200,
      garage: 2,
      propertyType: "Single Family",
      listingType: "Sale",
      status: "Sold",
      description: "Exceptional beachfront home with direct sand access, contemporary design, and stunning ocean views. Perfect blend of luxury and coastal lifestyle.",
      yearBuilt: 2021,
      daysOnMarket: 35,
      mlsId: "MLS#MB24003456",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Beach Access", "Ocean Views", "Modern Design", "Rooftop Deck", "Fire Pit", "Smart Home"],
      agent: "Renzo Delzo",
      soldPrice: 5750000,
      category: "BEACHFRONT HOMES",
      year: "2023",
      isFeatured: true
    },
    {
      id: "5",
      title: "Hollywood Hills Contemporary",
      address: "7890 Sunset Plaza Drive",
      city: "West Hollywood",
      state: "CA",
      price: 4200000,
      bedrooms: 4,
      bathrooms: 5,
      sqft: 3600,
      garage: 3,
      propertyType: "Single Family",
      listingType: "Sale",
      status: "Active",
      description: "Architectural masterpiece with dramatic canyon views, infinity pool, and sophisticated indoor-outdoor living spaces in prestigious Hollywood Hills.",
      yearBuilt: 2022,
      daysOnMarket: 18,
      mlsId: "MLS#WH24007890",
      image: "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Canyon Views", "Infinity Pool", "Modern Architecture", "Wine Cellar", "Home Office", "Outdoor Kitchen"],
      agent: "Renzo Delzo",
      category: "CONTEMPORARY HOMES",
      year: "2023",
      isFeatured: false
    },
    {
      id: "6",
      title: "Venice Luxury Rental",
      address: "2468 Abbot Kinney Boulevard",
      city: "Venice",
      state: "CA",
      price: 12000,
      bedrooms: 3,
      bathrooms: 3,
      sqft: 2200,
      garage: 2,
      propertyType: "Townhouse",
      listingType: "Rent",
      status: "Active",
      description: "Stylish luxury rental on famous Abbot Kinney Boulevard, featuring modern amenities and walking distance to beach, shopping, and dining.",
      yearBuilt: 2020,
      daysOnMarket: 12,
      mlsId: "MLS#VE24002468",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Prime Location", "Modern Finishes", "Rooftop Terrace", "Walk to Beach", "Designer Furnished", "Private Patio"],
      agent: "Renzo Delzo",
      category: "LUXURY RENTALS",
      year: "2022",
      isFeatured: true
    },
    {
      id: "7",
      title: "Santa Monica Executive Condo",
      address: "1357 Ocean Avenue #28A",
      city: "Santa Monica",
      state: "CA",
      price: 2800000,
      bedrooms: 3,
      bathrooms: 3,
      sqft: 2400,
      garage: 2,
      propertyType: "Condo",
      listingType: "Sale",
      status: "Sold",
      description: "Sophisticated oceanview condominium with premium amenities, steps from Santa Monica Pier and Third Street Promenade.",
      yearBuilt: 2019,
      daysOnMarket: 41,
      mlsId: "MLS#SM24001357",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Ocean Views", "Balcony", "Concierge", "Gym", "Pool", "Valet Parking"],
      agent: "Renzo Delzo",
      soldPrice: 2750000,
      category: "URBAN CONDOS",
      year: "2022",
      isFeatured: false
    },
    {
      id: "8",
      title: "Bel Air Traditional Estate",
      address: "9876 Stone Canyon Road",
      city: "Bel Air",
      state: "CA",
      price: 15000000,
      bedrooms: 7,
      bathrooms: 9,
      sqft: 10500,
      garage: 5,
      propertyType: "Single Family",
      listingType: "Sale",
      status: "Pending",
      description: "Magnificent traditional estate on prestigious Stone Canyon Road, featuring classic architecture, formal gardens, and exceptional privacy.",
      yearBuilt: 2017,
      daysOnMarket: 89,
      mlsId: "MLS#BA24009876",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      features: ["Formal Gardens", "Pool House", "Tennis Court", "Guest Quarters", "Wine Cellar", "Home Theater"],
      agent: "Renzo Delzo",
      category: "LUXURY ESTATES",
      year: "2021",
      isFeatured: true
    }
  ];

  const categories = ["ALL", "LUXURY ESTATES", "URBAN CONDOS", "BEACHFRONT HOMES", "CONTEMPORARY HOMES", "LUXURY RENTALS"];
  const years = ["ALL", "2024", "2023", "2022", "2021"];

  const filteredListings = useMemo(() => {
    return listings.filter(listing => {
      const matchesCategory = activeFilter === "ALL" || listing.category === activeFilter;
      const matchesYear = yearFilter === "ALL" || listing.year === yearFilter;
      const matchesSearch = searchTerm === "" || 
        listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()));
      
      return matchesCategory && matchesYear && matchesSearch;
    });
  }, [activeFilter, yearFilter, searchTerm]);

  const featuredListings = filteredListings.filter(listing => listing.isFeatured);

  const formatPrice = (price: number, listingType: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
    
    return listingType === "Rent" ? `${formatted}/month` : formatted;
  };

  return (
    <section id="portfolio" className="py-20 bg-light-grey">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-blue font-semibold text-sm uppercase tracking-wider">Featured Properties</span>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 mb-6">
            Premium Real Estate Portfolio
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Discover our exclusive collection of luxury properties, from oceanfront estates to modern penthouses. Each listing represents exceptional value and unparalleled quality.
          </p>
        </div>

        {/* Featured Listings */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-charcoal mb-8 text-center">Featured Listings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredListings.slice(0, 3).map((listing) => (
              <Card key={listing.id} className="group hover:shadow-xl transition-all duration-300 bg-white overflow-hidden">
                <div className="relative">
                  <img 
                    src={listing.image} 
                    alt={listing.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Status Badge */}
                  <Badge 
                    className={`absolute top-4 left-4 ${
                      listing.status === "Active" ? "bg-green-500" :
                      listing.status === "Pending" ? "bg-yellow-500" :
                      listing.status === "Sold" ? "bg-gray-500" : "bg-blue-500"
                    }`}
                  >
                    {listing.status}
                  </Badge>

                  {/* MLS ID */}
                  <Badge variant="outline" className="absolute bottom-4 left-4 bg-white">
                    {listing.mlsId}
                  </Badge>

                  {/* Price */}
                  <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded-lg font-bold">
                    {formatPrice(listing.status === "Sold" && listing.soldPrice ? listing.soldPrice : listing.price, listing.listingType)}
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {listing.category}
                    </Badge>
                    <Badge variant={listing.listingType === "Sale" ? "default" : "secondary"} className="text-xs">
                      For {listing.listingType}
                    </Badge>
                  </div>
                  
                  <CardTitle className="text-xl font-bold text-charcoal group-hover:text-electric-blue transition-colors">
                    {listing.title}
                  </CardTitle>
                  
                  <div className="flex items-center text-gray-600 mt-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{listing.address}, {listing.city}</span>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <p className="text-gray-700 text-sm mb-4 line-clamp-3">{listing.description}</p>

                  {/* Property Details */}
                  <div className="grid grid-cols-4 gap-2 mb-4 text-sm">
                    <div className="flex items-center">
                      <BedDouble className="w-4 h-4 mr-1 text-electric-blue" />
                      <span>{listing.bedrooms}</span>
                    </div>
                    <div className="flex items-center">
                      <Bath className="w-4 h-4 mr-1 text-electric-blue" />
                      <span>{listing.bathrooms}</span>
                    </div>
                    <div className="flex items-center">
                      <Square className="w-4 h-4 mr-1 text-electric-blue" />
                      <span>{listing.sqft.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center">
                      <Car className="w-4 h-4 mr-1 text-electric-blue" />
                      <span>{listing.garage}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {listing.features.slice(0, 3).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {listing.features.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{listing.features.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Market Info */}
                  <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                    <span>{listing.daysOnMarket} days on market</span>
                    <span>Built {listing.yearBuilt}</span>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 bg-electric-blue hover:bg-blue-700">
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm" className="border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 space-y-6">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search properties by location, features, or price..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 w-full border-gray-200 focus:border-electric-blue focus:ring-electric-blue"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeFilter === category ? "default" : "outline"}
                onClick={() => setActiveFilter(category)}
                className={`${
                  activeFilter === category 
                    ? "bg-electric-blue hover:bg-blue-700 text-white" 
                    : "border-gray-300 text-gray-700 hover:border-electric-blue hover:text-electric-blue"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Year Filter */}
          <div className="flex justify-center gap-3">
            <span className="text-gray-600 self-center">Year:</span>
            {years.map((year) => (
              <Button
                key={year}
                variant={yearFilter === year ? "default" : "ghost"}
                size="sm"
                onClick={() => setYearFilter(year)}
                className={yearFilter === year ? "bg-electric-blue hover:bg-blue-700" : "hover:text-electric-blue"}
              >
                {year}
              </Button>
            ))}
          </div>

          <div className="text-center text-gray-600">
            Showing {filteredListings.length} of {listings.length} properties
          </div>
        </div>

        {/* All Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredListings.map((listing) => (
            <Card key={listing.id} className="group hover:shadow-lg transition-all duration-300 bg-white">
              <div className="relative">
                <img 
                  src={listing.image} 
                  alt={listing.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                <Badge 
                  className={`absolute top-3 left-3 text-xs ${
                    listing.status === "Active" ? "bg-green-500" :
                    listing.status === "Pending" ? "bg-yellow-500" :
                    listing.status === "Sold" ? "bg-gray-500" : "bg-blue-500"
                  }`}
                >
                  {listing.status}
                </Badge>

                <div className="absolute top-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm font-semibold">
                  {formatPrice(listing.status === "Sold" && listing.soldPrice ? listing.soldPrice : listing.price, listing.listingType)}
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="flex justify-between items-center mb-2">
                  <Badge variant="outline" className="text-xs">{listing.category}</Badge>
                  <Badge variant={listing.listingType === "Sale" ? "default" : "secondary"} className="text-xs">
                    {listing.listingType}
                  </Badge>
                </div>
                
                <CardTitle className="text-lg font-bold text-charcoal group-hover:text-electric-blue transition-colors">
                  {listing.title}
                </CardTitle>
                
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span className="text-sm">{listing.city}, {listing.state}</span>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="grid grid-cols-4 gap-2 text-xs mb-3">
                  <div className="flex items-center">
                    <BedDouble className="w-3 h-3 mr-1 text-electric-blue" />
                    <span>{listing.bedrooms}</span>
                  </div>
                  <div className="flex items-center">
                    <Bath className="w-3 h-3 mr-1 text-electric-blue" />
                    <span>{listing.bathrooms}</span>
                  </div>
                  <div className="flex items-center">
                    <Square className="w-3 h-3 mr-1 text-electric-blue" />
                    <span>{listing.sqft.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center">
                    <Car className="w-3 h-3 mr-1 text-electric-blue" />
                    <span>{listing.garage}</span>
                  </div>
                </div>

                <Button size="sm" variant="outline" className="w-full border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white">
                  <ExternalLink className="w-3 h-3 mr-1" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results State */}
        {filteredListings.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-2xl font-bold text-charcoal mb-4">No Properties Found</h3>
            <p className="text-gray-700 mb-6">
              Try adjusting your filters or search terms to find the perfect property.
            </p>
            <Button 
              onClick={() => {
                setActiveFilter("ALL");
                setYearFilter("ALL");
                setSearchTerm("");
              }}
              className="bg-electric-blue hover:bg-blue-700"
            >
              Clear All Filters
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-charcoal mb-4">Ready to Find Your Dream Property?</h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Let me help you discover the perfect property that matches your lifestyle and investment goals. With expertise in luxury real estate and market analysis, I'll guide you through every step.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-electric-blue hover:bg-blue-700 text-white px-8 py-3">
                Schedule Consultation
              </Button>
              <Button variant="outline" className="border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white px-8 py-3">
                Browse All Listings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}