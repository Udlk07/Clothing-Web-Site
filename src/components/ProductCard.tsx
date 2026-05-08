
import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
  };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      className="group relative overflow-hidden rounded-lg bg-white card-hover"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="aspect-h-4 aspect-w-3 overflow-hidden">
        <div className="group-hover:scale-105 transition-transform duration-500 h-full">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4">
        <div className="mb-2">
          <span className="category-badge bg-secondary/80 text-secondary-foreground">
            {product.category}
          </span>
        </div>
        <h3 className="text-lg font-medium text-foreground">{product.name}</h3>
        <p className="mt-1 text-foreground/80">${product.price.toFixed(2)}</p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <button
          onClick={() => addToCart(product)}
          className="w-full flex items-center justify-center space-x-2 bg-primary text-primary-foreground py-2 rounded-md transition-colors hover:bg-primary/90"
        >
          <ShoppingBag size={16} />
          <span>Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
