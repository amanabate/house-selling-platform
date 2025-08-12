import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useHouses, House } from "@/context/HousesContext";
import { Trash2, AlertTriangle } from "lucide-react";

interface DeleteConfirmDialogProps {
  house: House;
  isOpen: boolean;
  onClose: () => void;
}

export const DeleteConfirmDialog = ({ house, isOpen, onClose }: DeleteConfirmDialogProps) => {
  const { deleteHouse } = useHouses();

  const handleDelete = () => {
    deleteHouse(house.id);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            Delete House Listing
          </DialogTitle>
          <DialogDescription>
            Are you sure you want to delete "{house.title}"? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4">
          <div className="rounded-lg border p-3 bg-muted/50">
            <h4 className="font-medium mb-2">Listing Details:</h4>
            <div className="text-sm space-y-1 text-muted-foreground">
              <p><strong>Title:</strong> {house.title}</p>
              <p><strong>Price:</strong> ${house.price.toLocaleString()}</p>
              <p><strong>Location:</strong> {house.location}</p>
              <p><strong>Images:</strong> {house.imageUrls.length}</p>
              {house.videoUrl && <p><strong>Video:</strong> Yes</p>}
              <p><strong>Likes:</strong> {house.likes}</p>
              <p><strong>Comments:</strong> {house.comments.length}</p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2" />
            Delete Permanently
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
