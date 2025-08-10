import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Product } from "./ProductCard";

interface AddProductDialogProps {
  onAdd: (p: Product) => void;
}

const AddProductDialog = ({ onAdd }: AddProductDialogProps) => {
  const [open, setOpen] = useState(false);

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const product: Product = {
      id: Math.random().toString(36).slice(2),
      name: String(form.get("name") || ""),
      category: String(form.get("category") || "uncategorized"),
      image: String(form.get("image") || ""),
      prices: {
        shop1: {
          retail: Number(form.get("s1_retail") || 0),
          wholesale: Number(form.get("s1_wholesale") || 0),
        },
        shop2: {
          retail: Number(form.get("s2_retail") || 0),
          wholesale: Number(form.get("s2_wholesale") || 0),
        },
      },
    };

    onAdd(product);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Manage Products</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a product</DialogTitle>
          <DialogDescription>Enter details to add a new product to the catalogue.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="name">Product name</Label>
            <Input id="name" name="name" placeholder="e.g., Bliss Hydrating Lotion 400ml" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="category">Category</Label>
            <Input id="category" name="category" placeholder="e.g., lotions" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="image">Image URL</Label>
            <Input id="image" name="image" type="url" placeholder="https://..." required />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="s1_retail">Bliss Tala Retail (KES)</Label>
              <Input id="s1_retail" name="s1_retail" type="number" step="0.01" min="0" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="s1_wholesale">Bliss Tala Wholesale (KES)</Label>
              <Input id="s1_wholesale" name="s1_wholesale" type="number" step="0.01" min="0" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="s2_retail">Bliss Machakos Retail (KES)</Label>
              <Input id="s2_retail" name="s2_retail" type="number" step="0.01" min="0" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="s2_wholesale">Bliss Machakos Wholesale (KES)</Label>
              <Input id="s2_wholesale" name="s2_wholesale" type="number" step="0.01" min="0" required />
            </div>
          </div>

          <DialogFooter>
            <Button type="submit" variant="default">Add Product</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductDialog;