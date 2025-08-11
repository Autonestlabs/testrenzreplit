import { Search, MapPin, BedDouble, Bath, Square, Car, Filter, Grid, List, Heart, Share2, ExternalLink, Calendar, DollarSign, TrendingUp, Eye } from "lucide-react";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Property {
  id: string;
  mlsId: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  garage: number;
  propertyType: string;
  listingType: "Sale" | "Rent";
  status: "Active" | "Pending" | "Sold" | "New";
  images: string[];
  description: string;
  yearBuilt: number;
  daysOnMarket: number;
  agent: {
    name: string;
    phone: string;
    email: string;
    image: string;
  };
  features: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  listingDate: string;
  virtualTour?: string;
}

export default function RealEstateMLS() {
  const [searchTerm, setSearchTerm] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [listingType, setListingType] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [favorites, setFavorites] = useState<string[]>([]);

  // Sample MLS data - In real implementation, this would come from MLS API
  const properties: Property[] = [
    {
      id: "1",
      mlsId: "MLS#12345678",
      title: "Luxury Modern Estate",
      address: "123 Executive Drive",
      city: "Beverly Hills",
      state: "CA",
      zipCode: "90210",
      price: 2850000,
      bedrooms: 5,
      bathrooms: 4,
      sqft: 4200,
      garage: 3,
      propertyType: "Single Family",
      listingType: "Sale",
      status: "Active",
      images: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
      ],
      description: "Stunning modern estate featuring panoramic city views, open-concept design, and premium finishes throughout.",
      yearBuilt: 2020,
      daysOnMarket: 15,
      agent: {
        name: "Sarah Johnson",
        phone: "(555) 123-4567",
        email: "sarah@realestate.com",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      features: ["Pool", "Smart Home", "Gourmet Kitchen", "Wine Cellar", "Home Theater"],
      coordinates: { lat: 34.0901, lng: -118.4065 },
      listingDate: "2024-01-15",
      virtualTour: "https://example.com/virtual-tour-1"
    },
    {
      id: "2",
      mlsId: "MLS#87654321",
      title: "Downtown Executive Condo",
      address: "456 Metropolitan Ave #2401",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90014",
      price: 1250000,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1800,
      garage: 2,
      propertyType: "Condo",
      listingType: "Sale",
      status: "Pending",
      images: [
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
      ],
      description: "Sophisticated high-rise condo with floor-to-ceiling windows and premium amenities in the heart of downtown.",
      yearBuilt: 2018,
      daysOnMarket: 45,
      agent: {
        name: "Michael Chen",
        phone: "(555) 987-6543",
        email: "michael@realestate.com",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      features: ["Concierge", "Rooftop Deck", "Gym", "Valet Parking"],
      coordinates: { lat: 34.0522, lng: -118.2437 },
      listingDate: "2023-12-01"
    },
    {
      id: "3",
      mlsId: "MLS#11223344",
      title: "Luxury Rental - Marina Views",
      address: "789 Harbor Boulevard #15A",
      city: "Marina del Rey",
      state: "CA",
      zipCode: "90292",
      price: 8500,
      bedrooms: 3,
      bathrooms: 3,
      sqft: 2400,
      garage: 2,
      propertyType: "Luxury Rental",
      listingType: "Rent",
      status: "Active",
      images: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
      ],
      description: "Stunning marina-front luxury rental with panoramic water views and resort-style amenities.",
      yearBuilt: 2019,
      daysOnMarket: 8,
      agent: {
        name: "Emma Rodriguez",
        phone: "(555) 456-7890",
        email: "emma@realestate.com",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
      },
      features: ["Marina Access", "Balcony", "In-Unit Laundry", "24/7 Security"],
      coordinates: { lat: 33.9806, lng: -118.4517 },
      listingDate: "2024-01-22"
    }
  ];

  const propertyTypes = ["all", "Single Family", "Condo", "Townhouse", "Luxury Rental"];
  const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "0-500000", label: "Under $500K" },
    { value: "500000-1000000", label: "$500K - $1M" },
    { value: "1000000-2000000", label: "$1M - $2M" },
    { value: "2000000-999999999", label: "$2M+" }
  ];

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      const matchesSearch = searchTerm === "" || 
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.city.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = propertyType === "all" || property.propertyType === propertyType;
      const matchesListingType = listingType === "all" || property.listingType === listingType;
      
      let matchesPrice = true;
      if (priceRange !== "all") {
        const [min, max] = priceRange.split("-").map(Number);
        const price = property.listingType === "Rent" ? property.price : property.price;
        matchesPrice = price >= min && price <= max;
      }
      
      return matchesSearch && matchesType && matchesListingType && matchesPrice;
    });
  }, [searchTerm, propertyType, listingType, priceRange]);

  const toggleFavorite = (propertyId: string) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const formatPrice = (price: number, listingType: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
    
    return listingType === "Rent" ? `${formatted}/month` : formatted;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-electric-blue font-semibold text-sm uppercase tracking-wider">Real Estate Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mt-4 mb-6">
            MLS Property Listings
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Explore premium properties through our integrated MLS system. Advanced search, detailed listings, and professional real estate expertise.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search by location, property type, or MLS ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-4 w-full border-gray-200 focus:border-electric-blue focus:ring-electric-blue text-lg"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap justify-center gap-4">
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                {propertyTypes.map(type => (
                  <SelectItem key={type} value={type}>
                    {type === "all" ? "All Types" : type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={listingType} onValueChange={setListingType}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Buy/Rent" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="Sale">For Sale</SelectItem>
                <SelectItem value="Rent">For Rent</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                {priceRanges.map(range => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-2 border border-gray-200 rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="px-3"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="px-3"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Results Counter */}
          <div className="text-center text-gray-600">
            Showing {filteredProperties.length} of {properties.length} properties
          </div>
        </div>

        {/* Property Listings */}
        <div className={`grid gap-8 ${viewMode === "grid" ? "grid-cols-1 lg:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"}`}>
          {filteredProperties.map((property) => (
            <Card key={property.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative">
                <img 
                  src={property.images[0]} 
                  alt={property.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Status Badge */}
                <Badge 
                  className={`absolute top-4 left-4 ${
                    property.status === "Active" ? "bg-green-500" :
                    property.status === "Pending" ? "bg-yellow-500" :
                    property.status === "Sold" ? "bg-gray-500" : "bg-blue-500"
                  }`}
                >
                  {property.status}
                </Badge>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => toggleFavorite(property.id)}
                    className={`p-2 ${favorites.includes(property.id) ? 'text-red-500' : 'text-gray-600'}`}
                  >
                    <Heart className={`w-4 h-4 ${favorites.includes(property.id) ? 'fill-current' : ''}`} />
                  </Button>
                  <Button variant="secondary" size="sm" className="p-2">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>

                {/* MLS ID */}
                <Badge variant="outline" className="absolute bottom-4 left-4 bg-white">
                  {property.mlsId}
                </Badge>
              </div>

              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl font-bold text-charcoal group-hover:text-electric-blue transition-colors">
                      {formatPrice(property.price, property.listingType)}
                    </CardTitle>
                    <CardDescription className="text-lg font-semibold text-gray-800">
                      {property.title}
                    </CardDescription>
                  </div>
                  <Badge variant={property.listingType === "Sale" ? "default" : "secondary"}>
                    For {property.listingType}
                  </Badge>
                </div>
                
                <div className="flex items-center text-gray-600 mt-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{property.address}, {property.city}, {property.state}</span>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Property Details */}
                <div className="grid grid-cols-4 gap-4 mb-4 text-sm">
                  <div className="flex items-center">
                    <BedDouble className="w-4 h-4 mr-1 text-electric-blue" />
                    <span>{property.bedrooms} bed</span>
                  </div>
                  <div className="flex items-center">
                    <Bath className="w-4 h-4 mr-1 text-electric-blue" />
                    <span>{property.bathrooms} bath</span>
                  </div>
                  <div className="flex items-center">
                    <Square className="w-4 h-4 mr-1 text-electric-blue" />
                    <span>{property.sqft.toLocaleString()} sqft</span>
                  </div>
                  <div className="flex items-center">
                    <Car className="w-4 h-4 mr-1 text-electric-blue" />
                    <span>{property.garage} car</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {property.features.slice(0, 3).map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                  {property.features.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{property.features.length - 3} more
                    </Badge>
                  )}
                </div>

                {/* Market Info */}
                <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    <span>{property.daysOnMarket} days on market</span>
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    <span>Built {property.yearBuilt}</span>
                  </div>
                </div>

                {/* Agent Info */}
                <div className="flex items-center justify-between border-t pt-4">
                  <div className="flex items-center">
                    <img 
                      src={property.agent.image} 
                      alt={property.agent.name}
                      className="w-8 h-8 rounded-full mr-2"
                    />
                    <div>
                      <div className="text-sm font-medium">{property.agent.name}</div>
                      <div className="text-xs text-gray-500">Listing Agent</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {property.virtualTour && (
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        Virtual Tour
                      </Button>
                    )}
                    <Button size="sm" className="bg-electric-blue hover:bg-blue-700">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* MLS Integration Information */}
        <div className="mt-16 bg-light-grey rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-charcoal mb-4">Professional MLS Integration</h3>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Powered by advanced MLS technology providing real-time property data, comprehensive search capabilities, and seamless integration with professional real estate services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-electric-blue rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2">Advanced Search</h4>
              <p className="text-sm text-gray-600">Comprehensive filtering and search capabilities across all MLS listings</p>
            </div>
            
            <div className="text-center">
              <div className="bg-electric-blue rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2">Real-Time Data</h4>
              <p className="text-sm text-gray-600">Live MLS feed ensuring up-to-date pricing and availability</p>
            </div>
            
            <div className="text-center">
              <div className="bg-electric-blue rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2">Market Analysis</h4>
              <p className="text-sm text-gray-600">Professional market insights and investment analysis</p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Button className="bg-electric-blue hover:bg-blue-700 text-white px-8 py-3 mr-4">
              Schedule Consultation
            </Button>
            <Button variant="outline" className="border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white px-8 py-3">
              Learn More About MLS Integration
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}