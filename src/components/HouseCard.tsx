import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useHouses, House } from "@/context/HousesContext";
import { FaHeart, FaRegHeart, FaComment, FaStar, FaRegStar, FaShareAlt, FaFacebook, FaTwitter, FaWhatsapp, FaLink } from "react-icons/fa";
import { FacebookShareButton, TwitterShareButton, WhatsappShareButton } from "react-share";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export const HouseCard = ({ house }: { house: House }) => {
  const { toggleLike, toggleFavorite, addComment, formatPrice } = useHouses();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const shareUrl = `${window.location.origin}/?house=${house.id}`;

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    addComment(house.id, commentText);
    setCommentText("");
  };

  return (
    <article className="h-full">
      <Card className="flex h-full flex-col overflow-hidden">
        <div className="relative">
          <img
            src={house.imageUrl}
            alt={`${house.title} exterior photo`}
            loading="lazy"
            className="h-48 w-full object-cover"
          />
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">
            {house.title}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{formatPrice(house.price)}</p>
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
    </article>
  );
};
