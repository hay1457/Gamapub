
import React from 'react';
import { Product } from '../types';
import { Button } from './ui/Button';
import { WhatsAppIcon } from './icons';
import { useData } from '../hooks/useData';

interface WhatsAppButtonProps {
  product: Product;
  quantity: number;
  customizationText: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ product, quantity, customizationText }) => {
  const { settings } = useData();

  const generateWhatsAppLink = () => {
    if (!settings) return '#';
    
    const messageParts = [
      "Bonjour Gamapub 👋",
      "Je souhaite ce produit :",
      `- Nom : ${product.name}`,
      `- Réf : ${product.sku}`,
      `- Lien : ${window.location.href}`,
      `- Quantité : ${quantity}`,
    ];

    if (customizationText.trim()) {
      messageParts.push(`- Personnalisation : ${customizationText.trim()}`);
    }

    messageParts.push("Merci de me répondre pour finaliser la commande.");

    const message = messageParts.join('\n');
    const encodedMessage = encodeURIComponent(message);
    
    return `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=${encodedMessage}`;
  };

  return (
    <a href={generateWhatsAppLink()} target="_blank" rel="noopener noreferrer">
      <Button size="lg" className="w-full" disabled={!settings}>
        <WhatsAppIcon className="w-5 h-5 mr-2" />
        Commander sur WhatsApp
      </Button>
    </a>
  );
};

export default WhatsAppButton;
