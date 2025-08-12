import { FormEvent, useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useHouses, House, EditHouseInput } from "@/context/HousesContext";
import { X, Upload, Video, Image, MapPin, Save } from "lucide-react";

interface FileWithPreview {
  file: File;
  preview: string;
}

interface EditHouseDialogProps {
  house: House;
  isOpen: boolean;
  onClose: () => void;
}

export const EditHouseDialog = ({ house, isOpen, onClose }: EditHouseDialogProps) => {
  const { editHouse } = useHouses();
  const [title, setTitle] = useState(house.title);
  const [price, setPrice] = useState(house.price.toString());
  const [location, setLocation] = useState(house.location);
  const [description, setDescription] = useState(house.description);
  const [imageFiles, setImageFiles] = useState<FileWithPreview[]>([]);
  const [videoFile, setVideoFile] = useState<FileWithPreview | null>(null);
  const [existingImages, setExistingImages] = useState<string[]>(house.imageUrls);
  const [existingVideo, setExistingVideo] = useState<string | undefined>(house.videoUrl);

  // Initialize form with existing values
  useEffect(() => {
    if (isOpen) {
      setTitle(house.title);
      setPrice(house.price.toString());
      setLocation(house.location);
      setDescription(house.description);
      setExistingImages(house.imageUrls);
      setExistingVideo(house.videoUrl);
      setImageFiles([]);
      setVideoFile(null);
    }
  }, [isOpen, house]);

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

  const removeExistingImage = (index: number) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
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
    (existingImages.length > 0 || imageFiles.length > 0), 
    [title, price, location, description, existingImages, imageFiles]
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    
    // Combine existing images with new uploaded images
    const allImageUrls = [
      ...existingImages,
      ...imageFiles.map(img => img.preview)
    ];
    
    const finalVideoUrl = videoFile?.preview || existingVideo;
    
    const editInput: EditHouseInput = {
      id: house.id,
      title, 
      price: Number(price), 
      location,
      description, 
      imageUrls: allImageUrls,
      videoUrl: finalVideoUrl
    };
    
    editHouse(editInput);
    
    // Cleanup and close
    imageFiles.forEach(({ preview }) => URL.revokeObjectURL(preview));
    if (videoFile) URL.revokeObjectURL(videoFile.preview);
    onClose();
  };

  const handleClose = () => {
    // Cleanup any new preview URLs
    imageFiles.forEach(({ preview }) => URL.revokeObjectURL(preview));
    if (videoFile) URL.revokeObjectURL(videoFile.preview);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit House: {house.title}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={onSubmit} className="grid gap-6">
          {/* Basic Information */}
          <div className="grid gap-4">
            <h2 className="text-xl font-semibold">Basic Information</h2>
            
            <div className="grid gap-2">
              <Label htmlFor="edit-title">Title</Label>
              <Input 
                id="edit-title" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder="Enter house title"
                required 
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="edit-price">Price (USD)</Label>
              <Input 
                id="edit-price" 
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
              <Label htmlFor="edit-location">Location</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  id="edit-location" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)} 
                  placeholder="Enter location, city, or neighborhood"
                  className="pl-10"
                  required 
                />
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea 
                id="edit-description" 
                value={description} 
                onChange={(e) => setDescription(e.target.value)} 
                rows={4} 
                placeholder="Describe the house features, amenities, and highlights"
                required 
              />
            </div>
          </div>

          {/* Images Section */}
          <div className="grid gap-4">
            <h2 className="text-xl font-semibold">Images</h2>
            
            {/* Existing Images */}
            {existingImages.length > 0 && (
              <div className="grid gap-2">
                <Label>Current Images</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {existingImages.map((imageUrl, index) => (
                    <div key={`existing-${index}`} className="relative group">
                      <img 
                        src={imageUrl} 
                        alt={`Current image ${index + 1}`} 
                        className="h-32 w-full object-cover rounded-lg border"
                      />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Remove existing image"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      <div className="absolute bottom-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                        Current {index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* New Image Upload */}
            <div className="grid gap-2">
              <Label htmlFor="edit-images">Add New Images</Label>
              <div className="flex items-center gap-2">
                <Input 
                  id="edit-images" 
                  type="file" 
                  accept="image/*" 
                  multiple
                  onChange={(e) => handleImageFiles(e.target.files)} 
                  className="flex-1"
                />
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => document.getElementById('edit-images')?.click()}
                >
                  <Image className="h-4 w-4 mr-2" />
                  Add Images
                </Button>
              </div>
              
              {/* New Image Previews */}
              {imageFiles.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                  {imageFiles.map((image, index) => (
                    <div key={`new-${index}`} className="relative group">
                      <img 
                        src={image.preview} 
                        alt={`New image ${index + 1}`} 
                        className="h-32 w-full object-cover rounded-lg border"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Remove new image"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      <div className="absolute bottom-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                        New {index + 1}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Video Section */}
          <div className="grid gap-4">
            <h2 className="text-xl font-semibold">Video</h2>
            
            {/* Existing Video */}
            {existingVideo && (
              <div className="grid gap-2">
                <Label>Current Video</Label>
                <div className="relative">
                  <video 
                    src={existingVideo} 
                    controls 
                    className="w-full max-w-md rounded-lg border"
                  />
                  <button
                    type="button"
                    onClick={() => setExistingVideo(undefined)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1"
                    aria-label="Remove existing video"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </div>
            )}
            
            {/* New Video Upload */}
            <div className="grid gap-2">
              <Label htmlFor="edit-video">Upload New Video</Label>
              <div className="flex items-center gap-2">
                <Input 
                  id="edit-video" 
                  type="file" 
                  accept="video/*" 
                  onChange={(e) => handleVideoFile(e.target.files?.[0] ?? null)} 
                  className="flex-1"
                />
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => document.getElementById('edit-video')?.click()}
                >
                  <Video className="h-4 w-4 mr-2" />
                  Add Video
                </Button>
              </div>
              
              {/* New Video Preview */}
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
                    aria-label="Remove new video"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!canSubmit}>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
