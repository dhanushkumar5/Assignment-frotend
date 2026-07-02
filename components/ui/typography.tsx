import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const typographyVariants = cva("tracking-tight", {
  variants: {
    variant: {
      h1: "scroll-m-20 font-extrabold",
      h2: "scroll-m-20 border-b pb-2 font-semibold first:mt-0",
      h3: "scroll-m-20 font-semibold",
      h4: "scroll-m-20 font-semibold",
      p: "leading-7 [&:not(:first-child)]:mt-6",
      blockquote: "mt-6 border-l-2 pl-6 italic",
      inlineCode:
        "relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono font-semibold",
      lead: "text-muted-foreground",
      large: "font-semibold",
      small: "leading-none font-medium",
      muted: "text-muted-foreground",
    },
    size: {
      default: "",
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
      "3xl": "text-3xl",
      "4xl": "text-4xl",
      "5xl": "text-5xl",
      "6xl": "text-6xl",
      heading: "text-[90px] leading-none tracking-normal",
    },
    weight: {
      default: "",
      thin: "font-thin",
      extralight: "font-extralight",
      light: "font-light",
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
      extrabold: "font-extrabold",
      black: "font-black",
    },
  },
  compoundVariants: [
    {
      variant: "h1",
      size: "default",
      className: "text-4xl lg:text-5xl",
    },
    {
      variant: "h2",
      size: "default",
      className: "text-3xl",
    },
    {
      variant: "h3",
      size: "default",
      className: "text-2xl",
    },
    {
      variant: "h4",
      size: "default",
      className: "text-xl",
    },
    {
      variant: "p",
      size: "default",
      className: "text-base",
    },
    {
      variant: "lead",
      size: "default",
      className: "text-xl",
    },
    {
      variant: "large",
      size: "default",
      className: "text-lg",
    },
    {
      variant: "small",
      size: "default",
      className: "text-sm",
    },
    {
      variant: "muted",
      size: "default",
      className: "text-sm",
    },
  ],
  defaultVariants: {
    variant: "p",
    size: "default",
    weight: "default",
  },
})

type Variant = VariantProps<typeof typographyVariants>["variant"]

const variantToElement: Record<NonNullable<Variant>, React.ElementType> = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  p: "p",
  blockquote: "blockquote",
  inlineCode: "code",
  lead: "p",
  large: "div",
  small: "small",
  muted: "p",
}

export interface TypographyProps
  extends
    React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType
}

const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  ({ className, variant = "p", size, weight, as, ...props }, ref) => {
    const Component = as || (variant ? variantToElement[variant] : "p")
    return (
      <Component
        ref={ref}
        className={cn(typographyVariants({ variant, size, weight, className }))}
        {...props}
      />
    )
  }
)
Typography.displayName = "Typography"

export { Typography, typographyVariants }
