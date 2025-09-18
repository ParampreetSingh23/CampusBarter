import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { User, Clock, Eye } from 'lucide-react';

const ItemCard = ({ item, index }) => {
  const [, setLocation] = useLocation();

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diffInMilliseconds = now - new Date(date);
    const diffInDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return '1 day ago';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 14) return '1 week ago';
    return `${Math.floor(diffInDays / 7)} weeks ago`;
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Books':
        return 'bg-primary/10 text-primary';
      case 'Electronics':
        return 'bg-chart-1/10 text-chart-1';
      case 'Clothes':
        return 'bg-chart-3/10 text-chart-3';
      case 'Others':
        return 'bg-chart-4/10 text-chart-4';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const handleViewItem = () => {
    setLocation(`/item/${item.id}`);
  };

  return (
    <motion.div
      className="bg-card rounded-lg overflow-hidden shadow-sm border border-border card-hover cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      data-testid={`item-card-${item.id}`}
    >
      <div className="aspect-w-16 aspect-h-12">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300';
          }}
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-foreground line-clamp-2 flex-1 pr-2" data-testid={`item-title-${item.id}`}>
            {item.title}
          </h3>
          <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getCategoryColor(item.category)}`}>
            {item.category}
          </span>
        </div>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2" data-testid={`item-description-${item.id}`}>
          {item.description}
        </p>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            {item.isExchangeOnly ? (
              <span className="bg-chart-2 text-white px-2 py-1 rounded text-xs font-medium" data-testid={`item-exchange-${item.id}`}>
                Exchange Only
              </span>
            ) : (
              <>
                <span className="text-lg font-bold text-primary" data-testid={`item-price-${item.id}`}>
                  ${item.price}
                </span>
                <span className="text-xs text-muted-foreground line-through">
                  ${Math.round(item.price * 3.5)}
                </span>
              </>
            )}
          </div>
          <motion.button
            onClick={handleViewItem}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium btn-animation hover:bg-primary/90"
            data-testid={`button-view-${item.id}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View
          </motion.button>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <User size={12} />
            <span data-testid={`item-seller-${item.id}`}>{item.sellerName}</span>
          </div>
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Clock size={12} />
            <span data-testid={`item-time-${item.id}`}>{formatTimeAgo(item.createdAt)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ItemCard;
