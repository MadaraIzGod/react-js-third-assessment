"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useGroceryStore } from "@/store/useGroceryStore";

const CouponInput = () => {
  const { applyCoupon, couponCode } =
    useGroceryStore();

  const [code, setCode] = useState("");

  const handleCoupon = () => {
    applyCoupon(code);
  };

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <Input
          placeholder="Enter coupon code"
          value={code}
          onChange={(event) =>
            setCode(event.target.value)
          }
        />

        <Button onClick={handleCoupon}>
          Apply
        </Button>
      </div>

      {couponCode && (
        <p className="text-xs text-emerald-600">
          Coupon {couponCode} applied successfully.
        </p>
      )}
    </div>
  );
};

export default CouponInput;