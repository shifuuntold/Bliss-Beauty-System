import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface CallButtonProps {
  location?: "machakos" | "tala";
  className?: string;
  size?: "default" | "sm" | "lg";
  variant?: "default" | "outline" | "secondary";
}

const CallButton = ({ 
  location = "tala", 
  className, 
  size = "sm",
  variant = "outline" 
}: CallButtonProps) => {
  const [whatsappNumbers, setWhatsappNumbers] = useState<{ machakos: string | null; tala: string | null }>({
    machakos: null,
    tala: null
  });

  useEffect(() => {
    const fetchWhatsAppNumbers = async () => {
      try {
        const { data, error } = await supabase.rpc('get_public_settings');
        if (error) throw error;
        if (data?.[0]) {
          setWhatsappNumbers({
            machakos: data[0].whatsapp_machakos,
            tala: data[0].whatsapp_tala
          });
        }
      } catch (error) {
        console.error('Error fetching phone numbers:', error);
      }
    };

    fetchWhatsAppNumbers();
  }, []);

  const handleCallClick = () => {
    const phoneNumber = whatsappNumbers[location];
    if (!phoneNumber) return;
    
    // Clean the number and make the call
    const cleanNumber = phoneNumber.replace(/[^\d]/g, '');
    window.open(`tel:+${cleanNumber}`, '_self');
  };

  const phoneNumber = whatsappNumbers[location];

  if (!phoneNumber) {
    return null;
  }

  return (
    <Button 
      variant={variant}
      size={size}
      onClick={handleCallClick}
      className={className}
    >
      <Phone className="w-3 h-3 mr-1 sm:w-4 sm:h-4 sm:mr-2" />
      <span className="hidden sm:inline">Call us</span>
      <span className="sm:hidden">Call</span>
    </Button>
  );
};

export default CallButton;