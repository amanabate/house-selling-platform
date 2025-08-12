import React, { useState } from "react";
import { Search, MapPin, Filter, DollarSign, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/floatPanel";
import { Badge } from "@/components/ui/badge";

interface SearchFilters {
  location: string;
  priceRange: [number, number];
  propertyType: string;
  bedrooms: string;
}

interface SearchBarProps {
  onSearch: (filters: SearchFilters) => void;
  className?: string;
}

const propertyTypes = [
  "All Types",
  "House",
  "Apartment",
  "Condo",
  "Townhouse",
  "Villa",
];

const bedroomOptions = [
  "Any",
  "1+",
  "2+",
  "3+",
  "4+",
  "5+",
];

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, className }) => {
  const [filters, setFilters] = useState<SearchFilters>({
    location: "",
    priceRange: [0, 1000000],
    propertyType: "All Types",
    bedrooms: "Any",
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleSearch = () => {
    onSearch(filters);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const clearFilters = () => {
    setFilters({
      location: "",
      priceRange: [0, 1000000],
      propertyType: "All Types",
      bedrooms: "Any",
    });
  };

  const hasActiveFilters = 
    filters.location !== "" ||
    filters.priceRange[0] !== 0 ||
    filters.priceRange[1] !== 1000000 ||
    filters.propertyType !== "All Types" ||
    filters.bedrooms !== "Any";

  const formatPrice = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value}`;
  };

  return (
    <div className={`w-full max-w-4xl mx-auto ${className}`}>
      {/* Main Search Bar */}
      <div className="relative flex flex-col sm:flex-row gap-3 p-4 bg-white rounded-xl shadow-lg border border-gray-100">
        {/* Location Input */}
        <div className="relative flex-1">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Enter location, city, or zip code"
            value={filters.location}
            onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            onKeyPress={handleKeyPress}
            className="pl-10 h-12 text-base"
          />
        </div>

        {/* Property Type Select */}
        <div className="w-full sm:w-48">
          <Select
            value={filters.propertyType}
            onValueChange={(value) => setFilters({ ...filters, propertyType: value })}
          >
            <SelectTrigger className="h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {propertyTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Filter Button */}
        <Popover open={isFilterOpen} onOpenChange={setIsFilterOpen}>
          <PopoverTrigger asChild>
            <Button
              variant={hasActiveFilters ? "default" : "outline"}
              size="icon"
              className="h-12 w-12"
            >
              <Filter className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-4" align="end">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Filters</h3>
                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="h-6 px-2 text-xs"
                  >
                    <X className="h-3 w-3 mr-1" />
                    Clear
                  </Button>
                )}
              </div>

              {/* Price Range */}
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Price Range
                </label>
                <div className="px-2">
                  <Slider
                    value={filters.priceRange}
                    onValueChange={(value) => setFilters({ ...filters, priceRange: value as [number, number] })}
                    max={1000000}
                    min={0}
                    step={10000}
                    className="w-full"
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{formatPrice(filters.priceRange[0])}</span>
                  <span>{formatPrice(filters.priceRange[1])}</span>
                </div>
              </div>

              {/* Bedrooms */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Bedrooms</label>
                <Select
                  value={filters.bedrooms}
                  onValueChange={(value) => setFilters({ ...filters, bedrooms: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {bedroomOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Search Button */}
        <Button
          onClick={handleSearch}
          className="h-12 px-6 bg-blue-600 hover:bg-blue-700"
        >
          <Search className="h-4 w-4 mr-2" />
          Search
        </Button>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-3 flex flex-wrap gap-2">
          {filters.location && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {filters.location}
              <button
                onClick={() => setFilters({ ...filters, location: "" })}
                className="ml-1 hover:text-red-500"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.propertyType !== "All Types" && (
            <Badge variant="secondary">
              {filters.propertyType}
              <button
                onClick={() => setFilters({ ...filters, propertyType: "All Types" })}
                className="ml-1 hover:text-red-500"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.bedrooms !== "Any" && (
            <Badge variant="secondary">
              {filters.bedrooms} bedrooms
              <button
                onClick={() => setFilters({ ...filters, bedrooms: "Any" })}
                className="ml-1 hover:text-red-500"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {(filters.priceRange[0] !== 0 || filters.priceRange[1] !== 1000000) && (
            <Badge variant="secondary">
              {formatPrice(filters.priceRange[0])} - {formatPrice(filters.priceRange[1])}
              <button
                onClick={() => setFilters({ ...filters, priceRange: [0, 1000000] })}
                className="ml-1 hover:text-red-500"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
};
