"use client";

export const dynamic = "force-dynamic";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Stage, Layer, Rect, Text as KonvaText, Image as KonvaImage } from "react-konva";
import useImage from "use-image";
import { v4 as uuidv4 } from "uuid";
import { templates, products } from "@/lib/data";
import { useAppState } from "@/context/AppStateContext";
import { calculateCustomizationPrice, calculateBackPrintingPrice } from "@/lib/pricing";
import type { CartItemCustomization, CartItemObject } from "@/lib/types";

const shirtColors: Record<string, string> = {
  black: "#111827",
  white: "#f8fafc",
  navy: "#0f172a",
  red: "#b91c1c",
  green: "#15803d",
  yellow: "#f59e0b",
  pink: "#db2777",
  grey: "#374151",
};

const defaultProduct = products[0];

function DesignImage({ item, onClick }: { item: CartItemObject; onClick?: () => void }) {
  const [image] = useImage(item.src ?? "");
  if (!item.src) return null;
  return (
    <KonvaImage
      image={image as any}
      x={item.left}
      y={item.top}
      width={item.width ?? 120}
      height={item.height ?? 120}
      opacity={item.opacity ?? 1}
      rotation={item.angle ?? 0}
      onClick={onClick}
    />
  );
}

function PreviewShirt({ customization }: { customization: CartItemCustomization }) {
  const selectedColorStyle = shirtColors[customization.color] ?? shirtColors.black;

  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/40">
      <div className="mb-4 flex items-center justify-between text-sm uppercase tracking-[0.22em] text-slate-400">
        <span>Preview</span>
        <span>{customization.color}</span>
      </div>
      <div className="relative mx-auto h-[340px] w-[280px] overflow-hidden rounded-[2rem] bg-slate-950">
        <Stage width={280} height={340}>
          <Layer>
            <Rect x={20} y={20} width={240} height={300} fill={selectedColorStyle} cornerRadius={40} shadowColor="#000" shadowBlur={18} shadowOpacity={0.25} />
            {customization.front.map((item) => {
              if (item.type === "text") {
                return (
                  <KonvaText
                    key={item.id}
                    x={item.left}
                    y={item.top}
                    text={item.content}
                    fontSize={item.fontSize ?? 24}
                    fontFamily={item.fontFamily ?? "sans-serif"}
                    fill={item.color ?? "#ffffff"}
                    opacity={item.opacity ?? 1}
                    rotation={item.angle ?? 0}
                    width={item.width ?? 180}
                    align={item.textAlign ?? "center"}
                  />
                );
              }
              if (item.type === "image") {
                return <DesignImage key={item.id} item={item} />;
              }
              if (item.type === "shape") {
                return (
                  <Rect
                    key={item.id}
                    x={item.left}
                    y={item.top}
                    width={item.width ?? 120}
                    height={item.height ?? 120}
                    fill={item.fill ?? "rgba(255,255,255,0.18)"}
                    cornerRadius={item.shape === "badge" ? 40 : 999}
                    rotation={item.angle ?? 0}
                  />
                );
              }
              return null;
            })}
          </Layer>
        </Stage>
      </div>
    </div>
  );
}

export default function CustomizePage() {
  const {
    currentDesign,
    templates: availableTemplates,
    getTemplateByName,
    selectedTemplate,
    setSelectedTemplate,
    productColor,
    setProductColor,
    productSize,
    setProductSize,
    quantity,
    setQuantity,
    side,
    setSide,
    historyCanUndo,
    historyCanRedo,
    undo,
    redo,
    commitDesignState,
    addToCart,
    saveDesign,
    savedDesigns,
    loadDesign,
    deleteDesign,
  } = useAppState();

  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [textInput, setTextInput] = useState("");
  const [imageError, setImageError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [designName, setDesignName] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const searchParams = useSearchParams();

  const selectedObject = useMemo(
    () =>
      [...currentDesign.front, ...currentDesign.back].find((item) => item.id === selectedObjectId) ?? null,
    [currentDesign, selectedObjectId]
  );

  const activeSide = side === "front" ? currentDesign.front : currentDesign.back;

  const updateSide = (items: typeof activeSide) => {
    const next = { ...currentDesign, [side]: items };
    commitDesignState(next);
  };

  const updateDesignColor = (color: string) => {
    setProductColor(color);
    commitDesignState({ ...currentDesign, color });
  };

  const cloneDesignItems = (items?: CartItemObject[]) =>
    items?.map((item) => ({ ...item, id: uuidv4() })) ?? [];

  const applyTemplate = (name: string) => {
    const template = getTemplateByName(name);
    if (!template) return;
    setSelectedTemplate(name);
    setSide("front");
    setSelectedObjectId(null);
    const nextDesign: CartItemCustomization = {
      ...currentDesign,
      color: template.baseColor,
      front: cloneDesignItems(template.front),
      back: cloneDesignItems(template.back),
      label: template.name,
    };
    setProductColor(template.baseColor);
    commitDesignState(nextDesign);
  };

  const addText = () => {
    const textObject: CartItemObject = {
      id: uuidv4(),
      type: "text",
      content: "New text",
      fontFamily: "Inter",
      fontSize: 32,
      color: "#ffffff",
      left: 80,
      top: 120,
      textAlign: "center",
      opacity: 1,
      angle: 0,
      width: 220,
    };
    updateSide([...activeSide, textObject]);
    setSelectedObjectId(textObject.id);
  };

  const addShape = (shape: string) => {
    const shapeObject: CartItemObject = {
      id: uuidv4(),
      type: "shape",
      content: "",
      shape,
      fill: "rgba(255,255,255,0.2)",
      left: 90,
      top: 130,
      width: 160,
      height: 160,
      opacity: 1,
    };
    updateSide([...activeSide, shapeObject]);
    setSelectedObjectId(shapeObject.id);
  };

  const addUploadedImage = () => {
    if (!imagePreview) return;
    const imageObject: CartItemObject = {
      id: uuidv4(),
      type: "image",
      content: "",
      src: imagePreview,
      left: 100,
      top: 120,
      width: 140,
      height: 140,
      opacity: 1,
      angle: 0,
    };
    updateSide([...activeSide, imageObject]);
    setSelectedObjectId(imageObject.id);
    setImagePreview(null);
  };

  const handleFile = (file: File) => {
    const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp", "image/svg+xml"];
    if (!allowed.includes(file.type)) {
      setImageError("Only PNG, JPG, JPEG, WEBP, and SVG files are allowed.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError("File must be smaller than 5MB.");
      return;
    }
    setImageError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        setImagePreview(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const selectedColorStyle = shirtColors[productColor] ?? shirtColors.black;

  useEffect(() => {
    const templateName = searchParams.get("template");
    if (templateName && getTemplateByName(templateName)) {
      applyTemplate(templateName);
    }
  }, [searchParams]);

  const saveCurrentDesign = (name: string) => {
    const designName = name.trim();
    if (!designName) {
      setStatusMessage("Enter a name before saving your design.");
      return;
    }
    saveDesign(designName);
    setDesignName("");
    setStatusMessage("Design saved successfully.");
    setTimeout(() => setStatusMessage(null), 3000);
  };

  const addToCartHandler = () => {
    const customizationPrice = calculateCustomizationPrice(currentDesign) + calculateBackPrintingPrice(currentDesign);
    const unitPrice = defaultProduct.basePrice + customizationPrice;
    const subtotal = unitPrice * quantity;
    const item = {
      productId: defaultProduct.id,
      productName: defaultProduct.name,
      color: productColor,
      size: productSize,
      quantity,
      unitPrice,
      subtotal,
      customization: currentDesign,
      thumbnail: defaultProduct.images[0],
    };
    addToCart(item);
    setStatusMessage("Added to cart successfully.");
    setTimeout(() => setStatusMessage(null), 3000);
  };

  const selectedIndex = availableTemplates.findIndex((template) => template.name === selectedTemplate);

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-start min-w-0">
        <section className="w-full lg:w-[58%] min-w-0 space-y-8">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Customization Studio</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">Build your T-shirt design.</h1>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={undo} disabled={!historyCanUndo} className="rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm transition disabled:cursor-not-allowed disabled:opacity-40">
                  Undo
                </button>
                <button type="button" onClick={redo} disabled={!historyCanRedo} className="rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm transition disabled:cursor-not-allowed disabled:opacity-40">
                  Redo
                </button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-[1fr_minmax(280px,360px)]">
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <div className="relative h-[560px] min-h-[560px] w-full max-w-full overflow-hidden rounded-[2rem] border border-white/10 bg-slate-800/70">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_50%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.04),_transparent_45%)]" />
                  <Stage width={560} height={560}>
                    <Layer>
                      <Rect x={80} y={60} width={400} height={440} fill={selectedColorStyle} cornerRadius={40} shadowColor="#000" shadowBlur={24} shadowOpacity={0.25} />
                      {[...activeSide].map((item) => {
                        if (item.type === "text") {
                          return (
                            <KonvaText
                              key={item.id}
                              x={item.left}
                              y={item.top}
                              text={item.content}
                              fontSize={item.fontSize ?? 32}
                              fontFamily={item.fontFamily ?? "Inter"}
                              fill={item.color ?? "#fff"}
                              width={item.width ?? 240}
                              align={item.textAlign ?? "center"}
                              rotation={item.angle ?? 0}
                              onClick={() => setSelectedObjectId(item.id)}
                            />
                          );
                        }
                        if (item.type === "shape") {
                          return (
                            <Rect
                              key={item.id}
                              x={item.left}
                              y={item.top}
                              width={item.width ?? 160}
                              height={item.height ?? 160}
                              fill={item.fill ?? "rgba(255,255,255,0.18)"}
                              cornerRadius={item.shape === "badge" ? 40 : 999}
                              rotation={item.angle ?? 0}
                              onClick={() => setSelectedObjectId(item.id)}
                            />
                          );
                        }
                        if (item.type === "image" && item.src) {
                          return <DesignImage key={item.id} item={item} onClick={() => setSelectedObjectId(item.id)} />;
                        }
                        return null;
                      })}
                    </Layer>
                  </Stage>
                </div>
              </div>

              <aside className="space-y-4">
                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Design tools</p>
                  <div className="mt-4 grid gap-3">
                    <button type="button" onClick={addText} className="rounded-2xl bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">
                      Add Text
                    </button>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {['star', 'heart', 'circle', 'badge'].map((shape) => (
                        <button key={shape} type="button" onClick={() => addShape(shape)} className="rounded-2xl border border-white/10 px-4 py-3 text-sm text-slate-200 transition hover:border-violet-400">
                          {shape}
                        </button>
                      ))}
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-950 p-4">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Upload image</p>
                      <input
                        type="file"
                        accept="image/png,image/jpg,image/jpeg,image/webp,image/svg+xml"
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) handleFile(file);
                        }}
                        className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-100"
                      />
                      {imageError ? <p className="mt-2 text-xs text-rose-300">{imageError}</p> : null}
                      {imagePreview ? (
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <p className="text-xs text-slate-400">Ready to add</p>
                          <button type="button" onClick={addUploadedImage} className="rounded-full bg-violet-500 px-4 py-2 text-xs font-semibold text-white">
                            Add to shirt
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Custom settings</p>
                  <div className="mt-4 space-y-3">
                    <div className="grid gap-2">
                      <label className="text-xs uppercase tracking-[0.24em] text-slate-500">Selected side</label>
                      <div className="flex gap-2">
                        {['front', 'back'].map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSide(option as "front" | "back")}
                            className={`rounded-2xl border px-4 py-2 text-sm transition hover:border-violet-400 ${side === option ? 'border-violet-400 bg-violet-500/10 text-white' : 'border-white/10 text-slate-100'}`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <label className="text-xs uppercase tracking-[0.24em] text-slate-500">Shirt color</label>
                      <div className="flex flex-wrap gap-2">
                        {Object.keys(shirtColors).map((color) => (
                          <button
                            key={color}
                            type="button"
                            onClick={() => updateDesignColor(color)}
                            className={`h-10 w-10 rounded-full border border-white/10 transition ${productColor === color ? "ring-2 ring-violet-400" : ""}`}
                            style={{ backgroundColor: shirtColors[color] }}
                            aria-label={`Select ${color}`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <label className="text-xs uppercase tracking-[0.24em] text-slate-500">Size</label>
                      <div className="flex flex-wrap gap-2">
                        {defaultProduct.sizes.map((size) => (
                          <button key={size} type="button" onClick={() => setProductSize(size)} className="rounded-2xl border px-4 py-2 text-sm transition hover:border-violet-400">
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <label className="text-xs uppercase tracking-[0.24em] text-slate-500">Quantity</label>
                      <div className="flex items-center gap-3">
                        <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="rounded-full border border-white/10 px-4 py-2 text-white">
                          -
                        </button>
                        <span className="min-w-[2rem] text-center text-lg font-semibold">{quantity}</span>
                        <button type="button" onClick={() => setQuantity(quantity + 1)} className="rounded-full border border-white/10 px-4 py-2 text-white">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>

          <section className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Templates</p>
                  <h2 className="text-2xl font-semibold text-white">Start from a prebuilt look.</h2>
                </div>
                <p className="text-sm text-slate-400">Tap any template to load it immediately.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {availableTemplates.map((template) => (
                <button
                  key={template.name}
                  type="button"
                  onClick={() => applyTemplate(template.name)}
                  className={`rounded-3xl border p-5 text-left transition ${selectedTemplate === template.name ? "border-violet-400 bg-violet-500/10" : "border-white/10 bg-slate-950/80 hover:border-violet-500/30"}`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">{template.name}</h3>
                    <span className="rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-400">{template.baseColor}</span>
                  </div>
                  <p className="text-sm leading-6 text-slate-400">{template.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full bg-slate-950 px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-400">Front</span>
                  </div>
                </button>
              ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
              <div className="grid gap-4 md:grid-cols-[1fr_0.5fr] md:items-center">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Order summary</p>
                  <h2 className="text-2xl font-semibold text-white">Preview pricing and cart settings.</h2>
                </div>
                <div className="rounded-3xl bg-slate-950/80 p-4">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Estimated total</p>
                  <p className="mt-3 text-3xl font-semibold text-white">₹{defaultProduct.basePrice + calculateCustomizationPrice(currentDesign) + calculateBackPrintingPrice(currentDesign)}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <button type="button" onClick={addToCartHandler} className="rounded-3xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-violet-400">
                  Add to Cart
                </button>
                <button type="button" onClick={() => saveCurrentDesign(designName)} className="rounded-3xl border border-white/10 px-6 py-4 text-sm font-semibold text-white transition hover:border-violet-400">
                  Save Design
                </button>
              </div>
              <div className="mt-4 grid gap-3">
                <label className="text-sm text-slate-300">Design name</label>
                <input
                  type="text"
                  value={designName}
                  onChange={(event) => setDesignName(event.target.value)}
                  placeholder="Enter a name for this design"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-violet-400"
                />
                {statusMessage ? <p className="text-sm text-emerald-300">{statusMessage}</p> : null}
              </div>
            </div>
          </section>
        </section>

        <aside className="w-full lg:w-[42%] lg:max-w-[420px] min-w-0 space-y-6">
          <PreviewShirt customization={currentDesign} />
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Saved designs</h2>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{savedDesigns.length} saved</p>
            </div>
            {savedDesigns.length === 0 ? (
              <p className="text-sm leading-7 text-slate-400">Save a design to revisit it later.</p>
            ) : (
              <div className="space-y-3">
                {savedDesigns.map((design) => (
                  <div key={design.id} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-white">{design.name}</p>
                        <p className="text-xs text-slate-500">{design.data.label ?? "Saved design"}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => loadDesign(design.id)} className="rounded-2xl border border-white/10 px-3 py-2 text-xs text-slate-100 transition hover:border-violet-400">
                          Load
                        </button>
                        <button type="button" onClick={() => deleteDesign(design.id)} className="rounded-2xl border border-white/10 px-3 py-2 text-xs text-rose-300 transition hover:border-rose-400">
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Selected object</h2>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{selectedObject?.type ?? "None"}</p>
            </div>
            {selectedObject ? (
              <div className="space-y-4">
                {selectedObject.type === "text" ? (
                  <div className="space-y-3">
                    <label className="block text-sm text-slate-300">Text</label>
                    <input
                      type="text"
                      value={selectedObject.content}
                      onChange={(event) => {
                        const next = selectedObject.type === "text" ? { ...selectedObject, content: event.target.value } : selectedObject;
                        updateSide(activeSide.map((item) => (item.id === selectedObject.id ? next : item)));
                      }}
                      className="w-full rounded-2xl border border-white/10 bg-slate-950 px-3 py-2 text-slate-100"
                    />
                  </div>
                ) : null}
                <div className="grid gap-3">
                  <label className="text-sm text-slate-300">Font size</label>
                  <input
                    type="number"
                    min={12}
                    value={selectedObject.fontSize ?? 24}
                    onChange={(event) => {
                      const next = { ...selectedObject, fontSize: Number(event.target.value) };
                      updateSide(activeSide.map((item) => (item.id === selectedObject.id ? next : item)));
                    }}
                    className="w-full rounded-2xl border border-white/10 bg-slate-950 px-3 py-2 text-slate-100"
                  />
                </div>
                <div className="grid gap-3">
                  <label className="text-sm text-slate-300">Color</label>
                  <input
                    type="color"
                    value={selectedObject.color ?? "#ffffff"}
                    onChange={(event) => {
                      const next = { ...selectedObject, color: event.target.value };
                      updateSide(activeSide.map((item) => (item.id === selectedObject.id ? next : item)));
                    }}
                    className="h-12 w-full rounded-2xl border border-white/10 bg-slate-950 px-3 py-2"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!selectedObject) return;
                      const next = { ...selectedObject, angle: (selectedObject.angle ?? 0) + 15 };
                      updateSide(activeSide.map((item) => (item.id === selectedObject.id ? next : item)));
                    }}
                    className="rounded-2xl border border-white/10 px-4 py-2 text-sm"
                  >
                    Rotate
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!selectedObject) return;
                      const next = { ...selectedObject, opacity: Math.max(0.1, (selectedObject.opacity ?? 1) - 0.1) };
                      updateSide(activeSide.map((item) => (item.id === selectedObject.id ? next : item)));
                    }}
                    className="rounded-2xl border border-white/10 px-4 py-2 text-sm"
                  >
                    Fade
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const items = activeSide.filter((item) => item.id !== selectedObject?.id);
                      updateSide(items);
                      setSelectedObjectId(null);
                    }}
                    className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-rose-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm leading-7 text-slate-400">Select a design element on the shirt to edit its properties here.</p>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
