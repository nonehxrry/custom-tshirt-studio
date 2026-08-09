export type CartItemObject = {
  id: string;
  type: "text" | "image" | "shape";
  content: string;
  fontFamily?: string;
  fontSize?: number;
  color?: string;
  left: number;
  top: number;
  scaleX?: number;
  scaleY?: number;
  angle?: number;
  opacity?: number;
  width?: number;
  height?: number;
  fill?: string;
  src?: string;
  textAlign?: "left" | "center" | "right";
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  shape?: string;
};

export type CartItemCustomization = {
  front: CartItemObject[];
  back: CartItemObject[];
  color: string;
  label?: string;
};

export type TemplateConfig = {
  name: string;
  description: string;
  baseColor: string;
  front: CartItemObject[];
  back?: CartItemObject[];
  priceDelta?: number;
};
