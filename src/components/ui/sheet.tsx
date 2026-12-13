import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"

import { cn } from "@/lib/utils"

function Sheet({ ...props }: React.ComponentProps<typeof Dialog.Root>) {
  return <Dialog.Root {...props} />
}

function SheetTrigger({ ...props }: React.ComponentProps<typeof Dialog.Trigger>) {
  return <Dialog.Trigger {...props} />
}

function SheetClose({ ...props }: React.ComponentProps<typeof Dialog.Close>) {
  return <Dialog.Close {...props} />
}

function SheetPortal({ ...props }: React.ComponentProps<typeof Dialog.Portal>) {
  return <Dialog.Portal {...props} />
}

function SheetOverlay({ className, ...props }: React.ComponentProps<typeof Dialog.Backdrop>) {
  return (
    <Dialog.Backdrop
      className={cn(
        "fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] transition-opacity data-[transition-status=closing]:opacity-0 data-[transition-status=open]:opacity-100",
        className
      )}
      {...props}
    />
  )
}

type SheetSide = "top" | "bottom" | "left" | "right"

type SheetContentProps = React.ComponentProps<typeof Dialog.Popup> & {
  side?: SheetSide
}

function SheetContent({ side = "right", className, children, ...props }: SheetContentProps) {
  const sideClasses = {
    top: "inset-x-0 top-0 rounded-b-[1.5rem] border-b-[3px]",
    bottom: "inset-x-0 bottom-0 rounded-t-[1.5rem] border-t-[3px]",
    left: "inset-y-0 left-0 w-full max-w-sm border-r-[3px] sm:max-w-md",
    right: "inset-y-0 right-0 w-full max-w-sm border-l-[3px] sm:max-w-md",
  }[side]

  return (
    <SheetPortal>
      <SheetOverlay />
      <Dialog.Popup
        className={cn(
          "fixed z-50 max-h-svh overflow-y-auto bg-background text-foreground outline-none shadow-[0_30px_80px_-42px_rgba(0,0,0,0.65)]",
          sideClasses,
          className
        )}
        {...props}
      >
        {children}
      </Dialog.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-2", className)} {...props} />
}

function SheetFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-2 sm:flex-row sm:justify-end", className)} {...props} />
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof Dialog.Title>) {
  return <Dialog.Title className={cn("font-heading text-lg leading-none", className)} {...props} />
}

function SheetDescription({ className, ...props }: React.ComponentProps<typeof Dialog.Description>) {
  return <Dialog.Description className={cn("text-sm text-muted-foreground", className)} {...props} />
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetPortal,
  SheetOverlay,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
