"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { products, templates } from "@/lib/data";
import { calculateCustomizationPrice, calculateShipping } from "@/lib/pricing";
import type { CartItemCustomization, CartItemObject, TemplateConfig } from "@/lib/types";

export type CartItem = {
  id: string;
  productId: string;
  productName: string;
  color: string;
  size: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  customization: CartItemCustomization;
  thumbnail: string;
};

type AppStateContextValue = {
  cart: CartItem[];
  cartCount: number;
  addToCart: (item: Omit<CartItem, "id" | "subtotal">) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  templates: TemplateConfig[];
  getTemplateByName: (name: string) => TemplateConfig | undefined;
  currentDesign: CartItemCustomization;
  setCurrentDesign: (design: CartItemCustomization) => void;
  selectedTemplate: string | null;
  setSelectedTemplate: (name: string) => void;
  resetDesign: (baseColor?: string) => void;
  productColor: string;
  setProductColor: (color: string) => void;
  productSize: string;
  setProductSize: (size: string) => void;
  quantity: number;
  setQuantity: (quantity: number) => void;
  side: "front" | "back";
  setSide: (side: "front" | "back") => void;
  historyCanUndo: boolean;
  historyCanRedo: boolean;
  undo: () => void;
  redo: () => void;
  commitDesignState: (nextDesign: CartItemCustomization) => void;
  savedDesigns: Array<{ id: string; name: string; data: CartItemCustomization }>;
  saveDesign: (name: string) => void;
  loadDesign: (id: string) => void;
  deleteDesign: (id: string) => void;
};

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

const defaultDesign: CartItemCustomization = {
  front: [],
  back: [],
  color: "black",
};

function computeSubtotal(productPrice: number, customization: CartItemCustomization, quantity: number) {
  return (productPrice + calculateCustomizationPrice(customization)) * quantity + calculateShipping(productPrice * quantity);
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentDesign, setCurrentDesignState] = useState<CartItemCustomization>(defaultDesign);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [productColor, setProductColor] = useState<string>("black");
  const [productSize, setProductSize] = useState<string>("M");
  const [quantity, setQuantity] = useState<number>(1);
  const [side, setSide] = useState<"front" | "back">("front");
  const [savedDesigns, setSavedDesigns] = useState<Array<{ id: string; name: string; data: CartItemCustomization }>>([]);
  const [history, setHistory] = useState<CartItemCustomization[]>([]);
  const [future, setFuture] = useState<CartItemCustomization[]>([]);
  const stageRef = useRef<any>(null);

  useEffect(() => {
    const storedCart = localStorage.getItem("custom-tshirt-cart");
    const storedDesign = localStorage.getItem("custom-tshirt-design");
    const storedSaved = localStorage.getItem("custom-tshirt-saved-designs");
    if (storedCart) setCart(JSON.parse(storedCart));
    if (storedDesign) setCurrentDesignState(JSON.parse(storedDesign));
    if (storedSaved) setSavedDesigns(JSON.parse(storedSaved));
  }, []);

  useEffect(() => {
    localStorage.setItem("custom-tshirt-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("custom-tshirt-design", JSON.stringify(currentDesign));
  }, [currentDesign]);

  useEffect(() => {
    localStorage.setItem("custom-tshirt-saved-designs", JSON.stringify(savedDesigns));
  }, [savedDesigns]);

  const addToCart = (item: Omit<CartItem, "id" | "subtotal">) => {
    const existing = cart.find((cartItem) => cartItem.productId === item.productId && cartItem.color === item.color && cartItem.size === item.size && cartItem.thumbnail === item.thumbnail);
    if (existing) {
      setCart((current) =>
        current.map((cartItem) =>
          cartItem.id === existing.id
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity, subtotal: cartItem.subtotal + item.unitPrice * item.quantity }
            : cartItem
        )
      );
      return;
    }
    const subtotal = item.unitPrice * item.quantity;
    setCart((current) => [...current, { ...item, id: uuidv4(), subtotal }]);
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    setCart((current) =>
      current.map((item) =>
        item.id === itemId
          ? { ...item, quantity: Math.max(1, newQuantity), subtotal: Math.max(1, newQuantity) * item.unitPrice }
          : item
      )
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((current) => current.filter((item) => item.id !== itemId));
  };

  const clearCart = () => setCart([]);

  const resetDesign = (baseColor = "black") => {
    const next = { front: [], back: [], color: baseColor };
    setCurrentDesignState(next);
    setSelectedTemplate(null);
    setProductColor(baseColor);
    commitDesignState(next);
  };

  const commitDesignState = (nextDesign: CartItemCustomization) => {
    setHistory((past) => [...past, currentDesign]);
    setFuture([]);
    setCurrentDesignState(nextDesign);
  };

  const undo = () => {
    setHistory((past) => {
      if (past.length === 0) return past;
      const previous = past[past.length - 1];
      setFuture((futureState) => [currentDesign, ...futureState]);
      setCurrentDesignState(previous);
      return past.slice(0, -1);
    });
  };

  const redo = () => {
    setFuture((futureState) => {
      if (futureState.length === 0) return futureState;
      const [next, ...rest] = futureState;
      setHistory((past) => [...past, currentDesign]);
      setCurrentDesignState(next);
      return rest;
    });
  };

  const saveDesign = (name: string) => {
    setSavedDesigns((current) => [...current, { id: uuidv4(), name, data: currentDesign }]);
  };

  const loadDesign = (id: string) => {
    const design = savedDesigns.find((item) => item.id === id);
    if (design) {
      commitDesignState(design.data);
      setSelectedTemplate(null);
    }
  };

  const deleteDesign = (id: string) => {
    setSavedDesigns((current) => current.filter((item) => item.id !== id));
  };

  const getTemplateByName = (name: string) => templates.find((template) => template.name === name);

  const value = useMemo(
    () => ({
      cart,
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      templates,
      getTemplateByName,
      currentDesign,
      setCurrentDesign: setCurrentDesignState,
      selectedTemplate,
      setSelectedTemplate,
      resetDesign,
      productColor,
      setProductColor,
      productSize,
      setProductSize,
      quantity,
      setQuantity,
      side,
      setSide,
      historyCanUndo: history.length > 0,
      historyCanRedo: future.length > 0,
      undo,
      redo,
      commitDesignState,
      savedDesigns,
      saveDesign,
      loadDesign,
      deleteDesign,
    }),
    [cart, currentDesign, selectedTemplate, productColor, productSize, quantity, side, history.length, future.length, savedDesigns]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const value = useContext(AppStateContext);
  if (!value) throw new Error("useAppState must be used within AppStateProvider");
  return value;
}
