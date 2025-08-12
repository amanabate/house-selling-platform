import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useHouses, House } from "@/context/HousesContext";
import { FaHeart, FaRegHeart, FaComment, FaStar, FaRegStar, FaShareAlt, FaFacebook, FaTwitter, FaWhatsapp, FaLink, FaPlay } from "react-icons/fa";
import { X, CheckCircle } from "lucide-react";
import { FacebookShareButton, TwitterShareButton, WhatsappShareButton } from "react-share";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ImageGallery } from "./ImageGallery";

export const HouseCard = ({ house }: { house: House }) => {
  const { toggleLike, toggleFavorite, addComment, formatPrice } = useHouses();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [showImageGallery, setShowImageGallery] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const shareUrl = `${window.location.origin}/?house=${house.id}`;

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    addComment(house.id, commentText);
    setCommentText("");
  };

  return (
    <article className="h-full">
      <Card className="flex h-full flex-col overflow-hidden">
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
          
          {house.imageUrls.length > 1 && (
            <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
              +{house.imageUrls.length - 1} more
            </div>
          )}
          {house.videoUrl && (
            <div className="absolute top-2 left-2 bg-black/50 text-white p-2 rounded-full">
              <FaPlay className="h-3 w-3" />
            </div>
          )}
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">
            {house.title}
          </CardTitle>
          <div className="flex flex-col gap-1">
            <p className="text-sm text-muted-foreground">{formatPrice(house.price)}</p>
            <p className="text-xs text-muted-foreground">{house.location}</p>
          </div>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-3">
          <p className="text-sm text-foreground/80">{house.description}</p>

          <div className="mt-auto flex items-center justify-between gap-2 pt-2">
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => toggleLike(house.id)} aria-label={house.liked ? "Unlike" : "Like"}>
                {house.liked ? <FaHeart className="text-destructive" /> : <FaRegHeart />}
                <span className="ml-2 text-xs">{house.likes}</span>
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setShowComments((s) => !s)} aria-expanded={showComments} aria-controls={`comments-${house.id}`}>
                <FaComment />
                <span className="ml-2 text-xs">Comments</span>
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={() => toggleFavorite(house.id)} aria-label={house.favorited ? "Unfavorite" : "Favorite"}>
                {house.favorited ? <FaStar /> : <FaRegStar />}
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="secondary" size="sm" aria-label="Share">
                    <FaShareAlt />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-44">
                  <DropdownMenuItem asChild>
                    <FacebookShareButton url={shareUrl} aria-label="Share on Facebook">
                      <div className="flex items-center gap-2">
                        <FaFacebook /> <span>Facebook</span>
                      </div>
                    </FacebookShareButton>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <TwitterShareButton url={shareUrl} title={house.title} aria-label="Share on Twitter">
                      <div className="flex items-center gap-2">
                        <FaTwitter /> <span>Twitter</span>
                      </div>
                    </TwitterShareButton>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <WhatsappShareButton url={shareUrl} title={house.title} aria-label="Share on WhatsApp">
                      <div className="flex items-center gap-2">
                        <FaWhatsapp /> <span>WhatsApp</span>
                      </div>
                    </WhatsappShareButton>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(shareUrl);
                      } catch {}
                    }}
                    aria-label="Copy link"
                  >
                    <div className="flex items-center gap-2">
                      <FaLink /> <span>Copy link</span>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {showComments && (
            <div id={`comments-${house.id}`} className="mt-3">
              <Separator className="my-2" />
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Add a comment"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                />
                <Button size="sm" onClick={handleAddComment}>
                  Post
                </Button>
              </div>
              <ul className="mt-3 space-y-2">
                {house.comments.length === 0 && (
                  <li className="text-xs text-muted-foreground">No comments yet.</li>
                )}
                {house.comments.map((c) => (
                  <li key={c.id} className="text-sm">
                    {c.text}
                  </li>
                ))}
              </ul>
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

      {/* Video Modal */}
      {showVideo && house.videoUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90" onClick={() => setShowVideo(false)}>
          <div className="relative max-h-[90vh] max-w-[90vw]">
            <button
              className="absolute top-4 right-4 text-white hover:bg-white/20 p-2 rounded-full"
              onClick={() => setShowVideo(false)}
            >
              <X className="h-6 w-6" />
            </button>
            <video
              src={house.videoUrl}
              controls
              className="max-h-full max-w-full"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </article>
  );
};
