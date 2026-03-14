import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { toast } from "sonner";

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  resourceName: string;
  price: number;
  onSuccess: () => void;
}

export default function PaymentModal({
  open,
  onClose,
  resourceName,
  price,
  onSuccess,
}: PaymentModalProps) {
  const [status, setStatus] = useState<"idle" | "processing" | "success">(
    "idle",
  );
  const [selectedApp, setSelectedApp] = useState<string | null>(null);

  const paymentApps = [
    {
      name: "Google Pay",
      icon: "🟢",
      color: "bg-green-50 border-green-200 hover:bg-green-100",
      textColor: "text-green-700",
    },
    {
      name: "PhonePe",
      icon: "🟣",
      color: "bg-purple-50 border-purple-200 hover:bg-purple-100",
      textColor: "text-purple-700",
    },
    {
      name: "Paytm",
      icon: "🔵",
      color: "bg-blue-50 border-blue-200 hover:bg-blue-100",
      textColor: "text-blue-700",
    },
  ];

  const handlePay = (app: (typeof paymentApps)[0]) => {
    setSelectedApp(app.name);
    setStatus("processing");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        onSuccess();
        onClose();
        setStatus("idle");
        setSelectedApp(null);
        toast.success(`🎉 ${resourceName} unlocked!`);
      }, 1500);
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-[360px] mx-4 rounded-2xl"
        data-ocid="payment.dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-center">
            {status === "success"
              ? "🎉 Payment Successful!"
              : "Complete Payment"}
          </DialogTitle>
        </DialogHeader>

        {status === "success" ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-3xl">✅</span>
            </div>
            <p className="font-semibold text-foreground">{resourceName}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Content unlocking...
            </p>
          </div>
        ) : (
          <>
            <div className="bg-muted rounded-xl p-4 mb-4">
              <p className="text-sm text-muted-foreground">Resource</p>
              <p className="font-semibold text-foreground">{resourceName}</p>
              <p className="text-2xl font-bold text-primary mt-1">₹{price}</p>
            </div>
            <p className="text-xs text-center text-muted-foreground mb-3">
              Pay via UPI. Content unlocks immediately after payment.
            </p>
            <div className="space-y-2.5">
              {paymentApps.map((app) => (
                <button
                  type="button"
                  key={app.name}
                  onClick={() => handlePay(app)}
                  disabled={status === "processing"}
                  className={`w-full flex items-center gap-3 p-3.5 rounded-xl border-2 ${app.color} transition-all active:scale-[0.98] disabled:opacity-50`}
                  data-ocid={`payment.${app.name.toLowerCase().replace(" ", "")}_button`}
                >
                  <span className="text-2xl">{app.icon}</span>
                  <div className="flex-1 text-left">
                    <p className={`font-semibold ${app.textColor}`}>
                      {app.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Pay ₹{price} via UPI
                    </p>
                  </div>
                  {status === "processing" && selectedApp === app.name ? (
                    <span className="text-xs animate-pulse">Processing...</span>
                  ) : (
                    <span className={`text-sm font-bold ${app.textColor}`}>
                      ›
                    </span>
                  )}
                </button>
              ))}
            </div>
            <Button
              variant="ghost"
              className="w-full mt-2 text-muted-foreground"
              onClick={onClose}
              data-ocid="payment.cancel_button"
            >
              Cancel
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
