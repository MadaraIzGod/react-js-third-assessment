"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useGroceryStore } from "@/store/useGroceryStore";

const GroceryDialog = () => {
  const { addItem } = useGroceryStore();

  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const handleAddItem = () => {
    if (!name || !price || !category) {
      return;
    }

    addItem({
      id: crypto.randomUUID(),
      name,
      price: Number(price),
      category,
    });

    setName("");
    setPrice("");
    setCategory("");

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Grocery
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Grocery Item</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Input
            placeholder="Product name"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
          />

          <Input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(event) =>
              setPrice(event.target.value)
            }
          />

          <Input
            placeholder="Category"
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
          />

          <Button
            className="w-full"
            onClick={handleAddItem}
          >
            Add Item
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GroceryDialog;