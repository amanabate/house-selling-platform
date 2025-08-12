import { FormEvent, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useHouses } from "@/context/HousesContext";
import { AdminHouseCard } from "@/components/AdminHouseCard";
import { Seo } from "@/components/Seo";
import { X, Upload, Video, Image, MapPin, Plus, List } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface FileWithPreview {
  file: File;
  preview: string;
}

const Admin = () => {
  const { addHouse, houses } = useHouses();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageFiles, setImageFiles] = useState<FileWithPreview[]>([]);
  const [videoFile, setVideoFile] = useState<FileWithPreview | null>(null);

  // Cleanup preview URLs on unmount
  useEffect(() => {
    return () => {
      imageFiles.forEach(({ preview }) => URL.revokeObjectURL(preview));
      if (videoFile) URL.revokeObjectURL(videoFile.preview);
    };
  }, [imageFiles, videoFile]);

  const handleImageFiles = (files: FileList | null) => {
    if (!files) return;
    
    const newImageFiles: FileWithPreview[] = [];
    Array.from(files).forEach((file) => {
      if (file.type.startsWith('image/')) {
        const preview = URL.createObjectURL(file);
        newImageFiles.push({ file, preview });
      }
    });
    
    setImageFiles(prev => [...prev, ...newImageFiles]);
  };

  const removeImage = (index: number) => {
    const removedFile = imageFiles[index];
    URL.revokeObjectURL(removedFile.preview);
    setImageFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleVideoFile = (file: File | null) => {
    if (videoFile) {
      URL.revokeObjectURL(videoFile.preview);
    }
    
    if (!file) {
      setVideoFile(null);
      return;
    }
    
    if (file.type.startsWith('video/')) {
      const preview = URL.createObjectURL(file);
      setVideoFile({ file, preview });
    }
  };

  const canSubmit = useMemo(() => 
    title.trim() && 
    price.trim() && 
    location.trim() && 
    description.trim() && 
    imageFiles.length > 0, 
    [title, price, location, description, imageFiles]
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    
    const imageUrls = imageFiles.map(img => img.preview);
    const videoUrl = videoFile?.preview;
    
    addHouse({ 
      title, 
      price: Number(price), 
      location,
      description, 
      imageUrls,
      videoUrl
    });
    
    // Reset form
    setTitle("");
    setPrice("");
    setLocation("");
    setDescription("");
    
    // Cleanup and reset files
    imageFiles.forEach(({ preview }) => URL.revokeObjectURL(preview));
    if (videoFile) URL.revokeObjectURL(videoFile.preview);
    setImageFiles([]);
    setVideoFile(null);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Admin - Manage Houses",
    description: "Add, edit, and manage house listings with multiple images and videos.",
  };

  const soldHouses = houses.filter(h => h.sold);
  const availableHouses = houses.filter(h => !h.sold);

  return (
    <>
      <Seo title="Admin | HOJII DALDALAA GURGURTAA MANAA" description="Add, edit, and manage house listings with multiple images and videos." canonicalPath="/admin" jsonLd={jsonLd} />
      <main className="container mx-auto max-w-7xl py-8">
        {/* Admin Header with Business Branding */}
        <div className="text-center mb-8 pb-8 border-b">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-red-800 rounded-xl flex items-center justify-center shadow-lg">
              <svg 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-10 h-10 text-white"
              >
                <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z"/>
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-red-800 mb-2">Admin Dashboard</h1>
          <p className="text-lg text-gray-600">HOJII DALDALAA GURGURTAA MANAA</p>
          <p className="text-sm text-muted-foreground">Professional Property Management</p>
        </div>
        
        <Tabs defaultValue="add" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="add" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add New House
            </TabsTrigger>
            <TabsTrigger value="manage" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              Manage Listings ({houses.length})
            </TabsTrigger>
            <TabsTrigger value="sold" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              Sold Properties ({soldHouses.length})
            </TabsTrigger>
          </TabsList>

          {/* Add New House Tab */}
          <TabsContent value="add" className="space-y-6">
            <div className="rounded-lg border p-6">
              <h2 className="mb-6 text-2xl font-semibold">Add a New House Listing</h2>
              
              <form onSubmit={onSubmit} className="grid gap-6">
                {/* Basic Information */}
                <div className="grid gap-4">
                  <h3 className="text-xl font-semibold">Basic Information</h3>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="title">Title</Label>
                    <Input 
                      id="title" 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)} 
                      placeholder="Enter house title"
                      required 
                    />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="price">Price (USD)</Label>
                    <Input 
                      id="price" 
                      type="number" 
                      min="0" 
                      step="1000" 
                      value={price} 
                      onChange={(e) => setPrice(e.target.value)} 
                      placeholder="Enter price"
                      required 
                    />
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="location">Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input 
                        id="location" 
                        value={location} 
                        onChange={(e) => setLocation(e.target.value)} 
                        placeholder="Enter location, city, or neighborhood"
                        className="pl-10"
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      id="description" 
                      value={description} 
                      onChange={(e) => setDescription(e.target.value)} 
                      rows={4} 
                      placeholder="Describe the house features, amenities, and highlights"
                      required 
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div className="grid gap-4">
                  <h3 className="text-xl font-semibold">Images</h3>
                  <div className="grid gap-2">
                    <Label htmlFor="images">Upload Images (Multiple)</Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        id="images" 
                        type="file" 
                        accept="image/*" 
                        multiple
                        onChange={(e) => handleImageFiles(e.target.files)} 
                        className="flex-1"
                      />
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => document.getElementById('images')?.click()}
                      >
                        <Image className="h-4 w-4 mr-2" />
                        Add Images
                      </Button>
                    </div>
                    
                    {/* Image Previews */}
                    {imageFiles.length > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                        {imageFiles.map((image, index) => (
                          <div key={index} className="relative group">
                            <img 
                              src={image.preview} 
                              alt={`Preview ${index + 1}`} 
                              className="h-32 w-full object-cover rounded-lg border"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                              aria-label="Remove image"
                            >
                              <X className="h-3 w-3" />
                            </button>
                            <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                              {index + 1}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <p className="text-sm text-muted-foreground">
                      Upload 2 or more images. First image will be the main display image.
                    </p>
                  </div>
                </div>

                {/* Video Upload */}
                <div className="grid gap-4">
                  <h3 className="text-xl font-semibold">Video (Optional)</h3>
                  <div className="grid gap-2">
                    <Label htmlFor="video">Upload Video</Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        id="video" 
                        type="file" 
                        accept="video/*" 
                        onChange={(e) => handleVideoFile(e.target.files?.[0] ?? null)} 
                        className="flex-1"
                      />
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => document.getElementById('video')?.click()}
                      >
                        <Video className="h-4 w-4 mr-2" />
                        Add Video
                      </Button>
                    </div>
                    
                    {/* Video Preview */}
                    {videoFile && (
                      <div className="relative mt-4">
                        <video 
                          src={videoFile.preview} 
                          controls 
                          className="w-full max-w-md rounded-lg border"
                        />
                        <button
                          type="button"
                          onClick={() => handleVideoFile(null)}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1"
                          aria-label="Remove video"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                    
                    <p className="text-sm text-muted-foreground">
                      Upload a video tour of the property (optional).
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                  <Button type="submit" disabled={!canSubmit} className="px-8">
                    <Upload className="h-4 w-4 mr-2" />
                    Add House
                  </Button>
                </div>
              </form>
            </div>
          </TabsContent>

          {/* Manage Listings Tab */}
          <TabsContent value="manage" className="space-y-6">
            <div className="rounded-lg border p-6">
              <h2 className="mb-6 text-2xl font-semibold">Available Properties ({availableHouses.length})</h2>
              {availableHouses.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No available properties. Add some houses to get started!</p>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {availableHouses.map((house) => (
                    <AdminHouseCard key={house.id} house={house} />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* Sold Properties Tab */}
          <TabsContent value="sold" className="space-y-6">
            <div className="rounded-lg border p-6">
              <h2 className="mb-6 text-2xl font-semibold">Sold Properties ({soldHouses.length})</h2>
              {soldHouses.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No sold properties yet.</p>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {soldHouses.map((house) => (
                    <AdminHouseCard key={house.id} house={house} />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </>
  );
};

export default Admin;
