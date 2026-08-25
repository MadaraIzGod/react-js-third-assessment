"use client";


import GroceryDialog from "@/components/GroceryDialog";
import CouponInput from "@/components/CouponInput";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
// import { SparklesText } from "@/components/ui/sparkles-text";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useGroceryStore } from "@/store/useGroceryStore";

import {
  Minus,
  PackageSearch,
  Plus,
  Search,
  ShoppingCart,
  Undo2,
} from "lucide-react";

const GroceryList = () => {
  const {
    items,
    cart,
    search,
    category,
    sortBy,

    setSearch,
    setCategory,
    setSortBy,

    addItem,
    removeItem,
    undoLastAction,

    getSubtotal,
    getTotalDiscount,
    getTotal,
  } = useGroceryStore();

  const categories = [
    "all",
    ...Array.from(
      new Set(items.map((item) => item.category))
    ),
  ];

  const filteredItems = [...items]
    .filter((item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((item) =>
      category === "all"
        ? true
        : item.category === category
    )
    .sort((a, b) => {
      if (sortBy === "low-high") {
        return a.price - b.price;
      }

      if (sortBy === "high-low") {
        return b.price - a.price;
      }

      return 0;
    });

  const subtotal = getSubtotal();

  const discount = getTotalDiscount();

  const total = getTotal();

  return (
    <div className="space-y-6 p-6">
      {/* Header */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">
  Grocery Items
</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Search, filter and add products to your cart.
          </p>
        </div>

        <GroceryDialog />
      </div>

      {/* Search & Filter */}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

          <Input
            placeholder="Search grocery item..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            className="pl-9"
          />
        </div>

        <Select
          value={category}
          onValueChange={setCategory}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>

          <SelectContent>
            {categories.map((itemCategory) => (
              <SelectItem
                key={itemCategory}
                value={itemCategory}
              >
                {itemCategory === "all"
                  ? "All Categories"
                  : itemCategory}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={sortBy}
          onValueChange={setSortBy}
        >
          <SelectTrigger>
            <SelectValue placeholder="Sort by price" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="default">
              Default
            </SelectItem>

            <SelectItem value="low-high">
              Price: Low to High
            </SelectItem>

            <SelectItem value="high-low">
              Price: High to Low
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Main Grid */}

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        {/* Grocery Table */}

        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6 font-semibold">
                  Product
                </TableHead>

                <TableHead className="font-semibold">
                  Category
                </TableHead>

                <TableHead className="font-semibold">
                  Price
                </TableHead>

                <TableHead className="pr-6 text-right font-semibold">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredItems.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-32 text-center text-muted-foreground"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <PackageSearch className="h-6 w-6" />

                      No grocery items found.
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredItems.map((item) => (
                  <TableRow
                    key={item.id}
                    className="group transition-colors hover:bg-muted/30"
                  >
                    {/* Product */}

                    <TableCell className="pl-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="font-medium text-foreground">
                          {item.name}
                        </span>

                        <span className="text-xs text-muted-foreground">
                          Grocery product
                        </span>
                      </div>
                    </TableCell>

                    {/* Category */}

                    <TableCell>
                      <Badge
                        variant="outline"
                        className="capitalize"
                      >
                        {item.category}
                      </Badge>
                    </TableCell>

                    {/* Price */}

                    <TableCell>
                      <span className="font-semibold">
                        ₹{item.price}
                      </span>
                    </TableCell>

                    {/* Action */}

                    <TableCell className="pr-6 text-right">
                      <Button
                        size="sm"
                        onClick={() => addItem(item)}
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Cart */}

        <div className="h-fit rounded-xl border bg-card">
          {/* Cart Header */}

          <div className="flex items-center justify-between border-b p-5">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />

              <div>
                <h2 className="font-semibold">
                  Shopping Cart
                </h2>

                <p className="text-xs text-muted-foreground">
                  {cart.length} item types
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={undoLastAction}
            >
              <Undo2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Cart Items */}

          <div className="max-h-[400px] overflow-y-auto">
            {cart.length === 0 ? (
              <div className="flex min-h-[200px] flex-col items-center justify-center gap-2 text-muted-foreground">
                <ShoppingCart className="h-8 w-8" />

                <p className="text-sm">
                  Your cart is empty.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b p-4 last:border-none"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">
                      {item.name}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="icon"
                      variant="outline"
                      className="h-8 w-8"
                      onClick={() =>
                        removeItem(item.id)
                      }
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </Button>

                    <span className="w-5 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>

                    <Button
                      size="icon"
                      variant="outline"
                      className="h-8 w-8"
                      onClick={() => addItem(item)}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Summary */}

          {/* Summary */}

<div className="space-y-4 border-t p-5">

  {/* Coupon */}

  <CouponInput />

  {/* Subtotal */}

  <div className="flex justify-between text-sm">
    <span className="text-muted-foreground">
      Subtotal
    </span>

    <span className="font-medium">
      ₹{subtotal.toFixed(2)}
    </span>
  </div>

  {/* Discount */}

  <div className="flex justify-between text-sm">
    <span className="text-muted-foreground">
      Discount
    </span>

    <span className="font-medium text-emerald-600">
      {discount}%
    </span>
  </div>

  {/* Total */}

  <div className="flex justify-between border-t pt-4">
    <span className="font-semibold">
      Total
    </span>

    <span className="text-xl font-bold">
      ₹{total.toFixed(2)}
    </span>
  </div>

</div>
        </div>
      </div>
    </div>
  );
};

export default GroceryList;