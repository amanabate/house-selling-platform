import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useHouses, House, EditHouseInput } from "@/context/HousesContext";
import { Edit, Trash2, CheckCircle, XCircle, Calendar } from "lucide-react";
import { ImageGallery } from "./ImageGallery";
import { EditHouseDialog } from "./EditHouseDialog";
import { DeleteConfirmDialog } from "./DeleteConfirmDialog";

interface AdminHouseCardProps {
  house: House;
}

export const AdminHouseCard = ({ house }: AdminHouseCardProps) => {
  const { toggleSold, formatPrice } = useHouses();
  const [showImageGallery, setShowImageGallery] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const formatSoldDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <>
      <Card className="h-full overflow-hidden">
        {/* Image Section */}
        <div className="relative cursor-pointer" onClick={() => setShowImageGallery(true)}>
          <img
            src={house.imageUrls[0]}
            alt={`${house.title} exterior photo`}
            loading="lazy"
            className="h-48 w-full object-cover transition-transform hover:scale-105"
          />
          
          {/* Sold Badge */}
          {house.sold && (
            <div className="absolute top-2 left-2">
              <Badge variant="destructive" className="font-semibold">
                <CheckCircle className="h-3 w-3 mr-1" />
                SOLD
              </Badge>
            </div>
          )}
          
          {/* Image Count Badge */}
          {house.imageUrls.length > 1 && (
            <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
              +{house.imageUrls.length - 1} more
            </div>
          )}
          
          {/* Video Badge */}
          {house.videoUrl && (
            <div className="absolute top-2 left-2 bg-black/50 text-white p-2 rounded-full">
              <div className="h-3 w-3 bg-white rounded-sm" />
            </div>
          )}
        </div>

        {/* Content Section */}
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <CardTitle className="text-base flex-1">
              {house.title}
            </CardTitle>
            {house.sold && (
              <Badge variant="outline" className="ml-2">
                <Calendar className="h-3 w-3 mr-1" />
                {house.soldAt ? formatSoldDate(house.soldAt) : 'Sold'}
              </Badge>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">{formatPrice(house.price)}</p>
            <p className="text-xs text-muted-foreground">{house.location}</p>
          </div>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-3">
          <p className="text-sm text-foreground/80">{house.description}</p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>❤️ {house.likes}</span>
            <span>💬 {house.comments.length}</span>
            <span>📸 {house.imageUrls.length}</span>
            {house.videoUrl && <span>🎥 Video</span>}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowEditDialog(true)}
              disabled={house.sold}
              className="flex-1"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            
            <Button
              variant={house.sold ? "outline" : "default"}
              size="sm"
              onClick={() => toggleSold(house.id)}
              className="flex-1"
            >
              {house.sold ? (
                <>
                  <XCircle className="h-4 w-4 mr-2" />
                  Mark Available
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark Sold
                </>
              )}
            </Button>
            
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setShowDeleteDialog(true)}
              className="flex-1"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>

          {/* Sold Notice */}
          {house.sold && (
            <div className="mt-2 p-2 bg-muted rounded-md">
              <p className="text-xs text-muted-foreground text-center">
                This listing is marked as sold and cannot be edited.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Image Gallery Modal */}
      <ImageGallery
        images={house.imageUrls}
        isOpen={showImageGallery}
        onClose={() => setShowImageGallery(false)}
      />

      {/* Edit Dialog */}
      <EditHouseDialog
        house={house}
        isOpen={showEditDialog}
        onClose={() => setShowEditDialog(false)}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        house={house}
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
      />
    </>
  );
};
