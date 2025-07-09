import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

interface Customer {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  eventName: string;
  bookingStatus: string;
  joinDate: string;
  lastActivity: string;
}

interface CustomerDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer: Customer | null;
  onConfirm: () => void;
}

const CustomerDeleteDialog = ({
  open,
  onOpenChange,
  customer,
  onConfirm
}: CustomerDeleteDialogProps) => {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-[#371E1E] border-[#371E1E]">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-[#BA1F1F]">Delete Customer</AlertDialogTitle>
          <AlertDialogDescription className="text-[#BA1F1F]">
            Are you sure you want to delete {customer?.fullName}? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="text-[#BA1F1F] border-[#BA1F1F]">Cancel</AlertDialogCancel>
          <AlertDialogAction 
            onClick={onConfirm}
            className="bg-[#BA1F1F] text-white hover:bg-red-700"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default CustomerDeleteDialog;