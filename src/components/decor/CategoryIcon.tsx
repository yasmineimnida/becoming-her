"use client";

import React from "react";
import {
  Dumbbell,
  Flower2,
  Gem,
  GraduationCap,
  Plane,
} from "lucide-react";
import type { BoardCategory } from "@/types/vision";

interface CategoryIconProps {
  category: BoardCategory;
  className?: string;
}

export function CategoryIcon({
  category,
  className = "w-4 h-4",
}: CategoryIconProps) {
  switch (category) {
    case "fitness":
      return <Dumbbell className={className} aria-hidden="true" />;
    case "travel":
      return <Plane className={className} aria-hidden="true" />;
    case "academics":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "finance":
      return <Gem className={className} aria-hidden="true" />;
    case "lifestyle":
      return <Flower2 className={className} aria-hidden="true" />;
  }
}
