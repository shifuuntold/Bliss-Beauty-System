import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface WhatsAppButtonProps {
  productName?: string;
  className?: string;
}

const WhatsAppButton = ({ productName, className }: WhatsAppButtonProps) => {
  const [whatsappNumber, setWhatsappNumber] = useState<string | null>(null);

  useEffect(() => {
    const fetchWhatsAppNumber = async () => {
      try {
        const { data, error } = await supabase.rpc('get_public_settings');
        if (error) throw error;
        if (data?.[0]?.whatsapp_machakos) {
          setWhatsappNumber(data[0].whatsapp_machakos);
        }
      } catch (error) {
        console.error('Error fetching WhatsApp number:', error);
      }
    };

    fetchWhatsAppNumber();
  }, []);

  const handleWhatsAppClick = () => {
    if (!whatsappNumber) return;
    
    const message = productName 
      ? `Hi! I'm interested in ordering ${productName} from Bliss Beauty & Cosmetics. Could you please help me with pricing and availability?`
      : "Hi! I'm interested in your products at Bliss Beauty & Cosmetics. Could you please help me with more information?";
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^\d]/g, '')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  if (!whatsappNumber) {
    return null;
  }

  return (
    <Button 
      variant="outline" 
      size="sm" 
      onClick={handleWhatsAppClick}
      className={className}
    >
      <MessageCircle className="w-3 h-3 mr-1 sm:w-4 sm:h-4 sm:mr-2" />
      <span className="hidden sm:inline">Order via WhatsApp</span>
      <span className="sm:hidden">WhatsApp</span>
    </Button>
  );
};

export default WhatsAppButton;