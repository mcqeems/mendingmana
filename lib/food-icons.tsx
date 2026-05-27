/**
 * Dynamic food icon resolver for the "MENDING BELI MAKANAN LOKAL COY!" section.
 * Maps food names to appropriate Tabler Icons. Falls back to a generic food icon for custom/unknown items.
 */
import {
  IconCoffee,
  IconSoup,
  IconBowlChopsticks,
  IconBowlSpoon,
  IconBaguette,
  IconToolsKitchen2,
  IconMeat,
  IconSalad,
  IconMilkshake,
  IconCup,
  IconMug,
  IconCookie,
  IconPizza,
  IconBread,
  IconEgg,
  IconFish,
  IconIceCream,
  IconCandy,
  IconBottle,
  IconGlassFull,
} from "@tabler/icons-react";
import { type ComponentType, type SVGAttributes } from "react";

type TablerIcon = ComponentType<SVGAttributes<SVGSVGElement> & { size?: number | string; stroke?: number | string }>;

interface FoodIconResult {
  Icon: TablerIcon;
  bgColor: string;
  textColor: string;
}

/**
 * Keyword-to-icon mapping. Order matters — first match wins.
 * Each entry: [keywords[], Icon, bgColor, textColor]
 */
const FOOD_ICON_MAP: [string[], TablerIcon, string, string][] = [
  // Chicken-based
  [["ayam", "geprek", "chicken", "lalapan", "penyet"], IconMeat, "bg-neo-orange", "text-white"],
  // Noodle-based
  [["mie", "noodle", "indomie", "ramen", "mie ayam"], IconBowlSpoon, "bg-neo-orange", "text-white"],
  // Soup/bowl-based (bakso, seblak, soto, etc.)
  [["bakso", "baso", "soto", "rawon", "sup"], IconBowlChopsticks, "bg-emerald-600", "text-white"],
  [["seblak", "cilok", "cireng", "basreng"], IconSoup, "bg-neo-lime", "text-black"],
  // Coffee drinks
  [["americano", "espresso", "cappuccino", "latte", "macchiato", "mocha", "kopi", "coffee"], IconCoffee, "bg-neo-purple", "text-white"],
  // Tea
  [["teh", "tea", "matcha", "chai"], IconMug, "bg-emerald-600", "text-white"],
  // Cold/sweet drinks
  [["es", "jus", "juice", "smoothie", "milkshake"], IconMilkshake, "bg-sky-500", "text-white"],
  [["susu", "milk"], IconGlassFull, "bg-zinc-200", "text-black"],
  // Bread/pastry
  [["croissant", "baguette"], IconBaguette, "bg-amber-500", "text-white"],
  [["roti", "bread", "donat", "donut"], IconBread, "bg-amber-600", "text-white"],
  [["kue", "cake", "pastry"], IconCookie, "bg-pink-500", "text-white"],
  // Rice-based
  [["nasi", "rice", "padang", "warteg", "pecel", "gudeg"], IconMeat, "bg-neo-orange", "text-white"],
  // Snacks
  [["gorengan", "pisang", "tahu", "tempe", "mendoan"], IconToolsKitchen2, "bg-amber-500", "text-white"],
  [["pizza"], IconPizza, "bg-neo-red", "text-white"],
  [["salad"], IconSalad, "bg-emerald-500", "text-white"],
  // Protein
  [["telur", "egg"], IconEgg, "bg-amber-400", "text-black"],
  [["ikan", "fish", "lele", "gurame", "nila"], IconFish, "bg-sky-600", "text-white"],
  // Desserts
  [["es krim", "ice cream", "gelato"], IconIceCream, "bg-pink-400", "text-white"],
  [["candy", "permen", "cokelat", "chocolate"], IconCandy, "bg-pink-500", "text-white"],
  // Bottled drinks
  [["mineral", "air", "water", "botol"], IconBottle, "bg-sky-400", "text-white"],
  // Cup-based (generic cup for anything with "cup" in it)
  [["cup"], IconCup, "bg-neo-purple", "text-white"],
];

/**
 * Resolves an appropriate Tabler icon based on the food name.
 * Falls back to IconToolsKitchen2 (generic food/utensil) for custom/unknown items.
 */
export function getFoodIcon(foodName: string): FoodIconResult {
  const nameLower = foodName.toLowerCase().trim();

  for (const [keywords, Icon, bgColor, textColor] of FOOD_ICON_MAP) {
    for (const keyword of keywords) {
      if (nameLower.includes(keyword)) {
        return { Icon, bgColor, textColor };
      }
    }
  }

  // Fallback for custom/unknown food items
  return {
    Icon: IconToolsKitchen2,
    bgColor: "bg-zinc-700",
    textColor: "text-white",
  };
}
