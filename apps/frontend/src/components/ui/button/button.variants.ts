import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  [
    "inline-flex",
    "items-center",
    "justify-center",
    "rounded-lg",
    "font-medium",
    "transition-colors",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-ring",
    "disabled:pointer-events-none",
    "disabled:opacity-50",
    "whitespace-nowrap",
    "cursor-pointer",
    "select-none",
    "shrink-0",
    "gap-2"
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-primary",
          "text-primary-foreground",
          "hover:bg-primary-hover",
          "active:bg-primary-active",
        ],

        secondary: [
          "bg-secondary",
          "text-secondary-foreground",
          "hover:bg-secondary-hover",
          "active:bg-secondary-active",
        ],

        outline: [
          "border",
          "border-border",
          "bg-transparent",
          "hover:bg-surface-hover",
          "text-foreground",
        ],

        ghost: [
          "bg-transparent",
          "hover:bg-surface-hover",
          "text-foreground",
        ],

        destructive: [
          "bg-destructive",
          "text-destructive-foreground",
        ],

        link: [
          "text-primary",
          "underline-offset-4",
          "hover:underline",
        ],
      },

      size: {
        sm: [
          "h-9",
          "px-3",
          "text-sm",
        ],

        md: [
          "h-10",
          "px-4",
          "text-sm",
        ],

        lg: [
          "h-11",
          "px-8",
          "text-base",
        ],
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);