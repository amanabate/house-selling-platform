import { FormEvent, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useHouses } from "@/context/HousesContext";
import { HouseCard } from "@/components/HouseCard";
import { Seo } from "@/components/Seo";

const Admin = () => {
  const { addHouse, houses } = useHouses();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFile = (f: File | null) => {
    if (!f) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const url = URL.createObjectURL(f);
    setPreviewUrl(url);
    setFile(f);
  };

  const canSubmit = useMemo(() => title.trim() && price.trim() && description.trim() && previewUrl, [title, price, description, previewUrl]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !previewUrl) return;
    addHouse({ title, price: Number(price), description, imageUrl: previewUrl });
    setTitle("");
    setPrice("");
    setDescription("");
    setFile(null);
    setPreviewUrl(null);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Admin - Add Houses",
    description: "Add new house listings and preview them instantly.",
  };

  return (
    <>
      <Seo title="Admin | Sell House" description="Add new house listings and preview them instantly." canonicalPath="/admin" jsonLd={jsonLd} />
      <main className="container mx-auto max-w-5xl py-8">
        <h1 className="mb-6 text-3xl font-semibold">Admin: Add a New House</h1>
        <form onSubmit={onSubmit} className="grid gap-4 rounded-lg border p-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="price">Price (USD)</Label>
            <Input id="price" type="number" min="0" step="1000" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="image">Image</Label>
            <Input id="image" type="file" accept="image/*" onChange={(e) => handleFile(e.target.files?.[0] ?? null)} />
            {previewUrl && (
              <img src={previewUrl} alt="Selected house preview" className="mt-2 h-48 w-full rounded-md object-cover" />
            )}
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={!canSubmit}>
              Add House
            </Button>
          </div>
        </form>

        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold">Preview Listings</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {houses.map((h) => (
              <HouseCard key={h.id} house={h} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Admin;
