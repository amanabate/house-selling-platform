import { useState, useMemo } from "react";
import { useHouses } from "@/context/HousesContext";
import { HouseCard } from "@/components/HouseCard";
import { SearchBar } from "@/components/SearchBar";
import { Seo } from "@/components/Seo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Clock } from "lucide-react";

interface SearchFilters {
  location: string;
  priceRange: [number, number];
  propertyType: string;
  bedrooms: string;
}

const Index = () => {
  const { houses } = useHouses();
  const [filters, setFilters] = useState<SearchFilters>({
    location: "",
    priceRange: [0, 1000000],
    propertyType: "All Types",
    bedrooms: "Any",
  });

  // Filter houses based on search criteria
  const filteredHouses = useMemo(() => {
    return houses.filter((house) => {
      // Location filter
      if (filters.location && !house.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }

      // Price range filter
      if (house.price < filters.priceRange[0] || house.price > filters.priceRange[1]) {
        return false;
      }

      // Property type filter
      if (filters.propertyType !== "All Types" && !house.title.toLowerCase().includes(filters.propertyType.toLowerCase())) {
        return false;
      }

      // Bedrooms filter (assuming house data has bedroom info)
      if (filters.bedrooms !== "Any") {
        const minBedrooms = parseInt(filters.bedrooms.replace("+", ""));
        // This is a placeholder - you'll need to add bedroom data to your house objects
        // For now, we'll skip this filter
      }

      return true;
    });
  }, [houses, filters]);

  const handleSearch = (newFilters: SearchFilters) => {
    setFilters(newFilters);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Houses for Sale",
    itemListElement: filteredHouses.map((h, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${window.location.origin}/?house=${h.id}`,
      name: h.title,
    })),
  };

  return (
    <>
      <Seo title="Houses for Sale | HOJII DALDALAA GURGURTAA MANAA" description="Browse a curated list of houses for sale in Addis Ababa and Shaggar. Professional real estate services with expert guidance." canonicalPath="/" jsonLd={jsonLd} />
      
      {/* Hero Section with Business Branding */}
      <section className="bg-gradient-to-br from-red-50 to-orange-50 border-b">
        <div className="container mx-auto max-w-6xl py-16 px-4">
          <div className="text-center mb-12">
            {/* Business Logo and Name */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-red-800 rounded-2xl flex items-center justify-center shadow-lg">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="currentColor" 
                  className="w-12 h-12 text-white"
                >
                  <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z"/>
                </svg>
              </div>
            </div>
            
            <h1 className="text-5xl font-bold text-red-800 mb-4">
              HOJII DALDALAA
            </h1>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              GURGURTAA MANAA
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Professional Real Estate Services
            </p>
            
            {/* Service Badge */}
            <Badge variant="outline" className="text-base px-6 py-2 border-red-800 text-red-800">
              BULCHAA DASSAALEE
            </Badge>
          </div>

          {/* Business Information */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <MapPin className="w-6 h-6 text-red-800" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Service Areas</h3>
              <p className="text-sm text-gray-600">
                Teessoon: Magaalaa Finfinnee fi<br />
                Magaalaa Shaggar hunda
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Phone className="w-6 h-6 text-red-800" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Contact Us</h3>
              <p className="text-sm text-gray-600">
                0919537500<br />
                0909106486
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-red-800" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Professional Service</h3>
              <p className="text-sm text-gray-600">
                Expert guidance for<br />
                buying and selling homes
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <Button size="lg" className="bg-red-800 hover:bg-red-900 text-white px-8 py-3">
              Browse Properties
            </Button>
          </div>
        </div>
      </section>

      <main className="container mx-auto max-w-6xl py-8 px-4">
        {/* Search Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Find Your Dream Home
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover beautiful properties in Addis Ababa and Shaggar with our advanced search and filtering options.
            </p>
          </div>
          
          {/* Search Bar */}
          <SearchBar onSearch={handleSearch} className="mb-8" />
          
          {/* Results Summary */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              {filteredHouses.length} of {houses.length} listings found
            </p>
          </div>
        </section>

        {/* House Listings */}
        <section aria-label="House listings" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHouses.map((h) => (
            <HouseCard key={h.id} house={h} />
          ))}
        </section>

        {/* No Results Message */}
        {filteredHouses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-500">
              Try adjusting your search criteria or browse all available properties.
            </p>
          </div>
        )}
      </main>
    </>
  );
};

export default Index;
