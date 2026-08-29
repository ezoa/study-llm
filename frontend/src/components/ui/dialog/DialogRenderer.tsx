"use client";
import { Dialog, DialogContent } from "@/components/ui/shadcn/dialog";
import { useDialogService } from "@/store/dialog-service";

export function DialogRenderer() {
  const { component, props, closeDialog } = useDialogService();

  if (!component) return null;

  // Clone the component and pass props
  const ComponentWithProps: React.FC<any> = () => {
    if (typeof component === "function") {
      return component({ ...props, onClose: closeDialog });
    }
    return component;
  };

  return (
    <Dialog open={!!component} onOpenChange={open => { if (!open) closeDialog(); }}>
      <DialogContent>
        <ComponentWithProps />
      </DialogContent>
    </Dialog>
  );
} 