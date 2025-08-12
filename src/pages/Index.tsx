import { useState, useMemo } from "react";
import { useHouses } from "@/context/HousesContext";
import { HouseCard } from "@/components/HouseCard";
import { SearchBar } from "@/components/SearchBar";
import { Seo } from "@/components/Seo";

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
      if (filters.location && !house.title.toLowerCase().includes(filters.location.toLowerCase())) {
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
      <Seo title="Houses for Sale | Sell House" description="Browse a curated list of houses for sale. Like, comment, favorite, and share your favorites." canonicalPath="/" jsonLd={jsonLd} />
      <main className="container mx-auto max-w-6xl py-8">
        {/* Hero Section with Search Bar */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Find Your Dream Home
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover beautiful properties in your preferred location with our advanced search and filtering options.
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
