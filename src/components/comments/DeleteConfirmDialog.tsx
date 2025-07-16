
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface DeleteConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  titleIcon?: React.ReactNode;
  cancelClassName?: string;
  confirmClassName?: string;
  confirmIcon?: React.ReactNode;
}

const DeleteConfirmDialog = ({ 
  open, 
  onOpenChange, 
  onConfirm, 
  title = "Delete Comment",
  description = "Are you sure you want to delete this comment?",
  className = "bg-[#371E1E]",
  titleClassName = "text-[#BA1F1F]",
  titleIcon,
  cancelClassName = "border-[#BA1F1F] text-[#BA1F1F]",
  confirmClassName = "bg-[#BA1F1F] hover:bg-[#BA1F1F]/90 text-white",
  confirmIcon
}: DeleteConfirmDialogProps) => {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className={className}>
        <AlertDialogHeader>
          <AlertDialogTitle className={titleClassName}>
            {titleIcon}
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className={cancelClassName}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className={confirmClassName}>
            {confirmIcon}
            Yes
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteConfirmDialog;
