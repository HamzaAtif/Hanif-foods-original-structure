import { ShoppingBag, Image } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { RESTAURANT_NAME } from '@/data/menuData';

interface HeaderProps {
  onCartClick: () => void;
}

export default function Header({ onCartClick }: HeaderProps) {
  const { totalItems, totalPrice } = useCart();

  return (
    <header className="restaurant-header safe-top">
      <div className="container flex items-center justify-between py-3 px-4">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">H</span>
          </div>
          <div>
            <h1 className="font-bold text-lg text-foreground leading-tight">{RESTAURANT_NAME}</h1>
            <p className="text-xs text-muted-foreground">Authentic Pakistani Cuisine</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Gallery Link */}
          <Link
            to="/gallery"
            className="flex items-center gap-1.5 bg-muted hover:bg-muted/80 px-3 py-2 rounded-full transition-colors"
            aria-label="View gallery"
          >
            <Image className="w-5 h-5 text-foreground" />
          </Link>

          {/* Cart Button */}
          <button
            onClick={onCartClick}
            className="relative flex items-center gap-2 bg-muted hover:bg-muted/80 px-3 py-2 rounded-full transition-colors"
            aria-label={`View cart with ${totalItems} items`}
          >
            <ShoppingBag className="w-5 h-5 text-foreground" />
            {totalItems > 0 && (
              <>
                <span className="text-sm font-semibold text-foreground">
                  £{totalPrice.toFixed(2)}
                </span>
                <span className="cart-badge animate-bounce-in">
                  {totalItems}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}