import { useParams } from 'wouter';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import ItemCard from '../components/ItemCard';
import { useItems } from '../context/ItemContext';
import { Button } from '@/components/ui/button';
import { Heart, Share, Flag, MessageCircle, Star, ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';
import { useToast } from '@/hooks/use-toast';

const ItemDetails = () => {
  const { id } = useParams();
  const { getItemById, items } = useItems();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const item = getItemById(id);

  if (!item) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Item not found</h1>
            <Button onClick={() => setLocation('/')}>
              <ArrowLeft className="mr-2" size={16} />
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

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

  const handleContactSeller = () => {
    toast({
      title: "Contact Information",
      description: `Reach out to ${item.sellerName} at: ${item.contactInfo}`,
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: item.title,
        text: item.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied",
        description: "Item link copied to clipboard",
      });
    }
  };

  const handleReport = () => {
    toast({
      title: "Report Submitted",
      description: "Thank you for reporting. We'll review this item.",
    });
  };

  const handleFavorite = () => {
    toast({
      title: "Added to Favorites",
      description: "This item has been saved to your favorites",
    });
  };

  // Get similar items (same category, excluding current item)
  const similarItems = items
    .filter(similarItem => similarItem.category === item.category && similarItem.id !== item.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/')}
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2" size={16} />
            Back to Items
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Item Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src={item.imageUrl} 
              alt={item.title}
              className="w-full rounded-lg shadow-lg"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600';
              }}
              data-testid="item-main-image"
            />
          </motion.div>

          {/* Item Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-card rounded-lg p-6 shadow-sm border border-border">
              <div className="flex items-start justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(item.category)}`}>
                  {item.category}
                </span>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={handleFavorite}
                  data-testid="button-favorite"
                >
                  <Heart className="text-xl" />
                </Button>
              </div>
              
              <h1 className="text-3xl font-bold text-foreground mb-4" data-testid="item-detail-title">
                {item.title}
              </h1>
              
              <div className="flex items-center space-x-4 mb-6">
                {item.isExchangeOnly ? (
                  <span className="bg-chart-2 text-white px-3 py-1 rounded text-lg font-medium">
                    Exchange Only
                  </span>
                ) : (
                  <>
                    <span className="text-3xl font-bold text-primary" data-testid="item-detail-price">
                      ${item.price}
                    </span>
                    <span className="text-lg text-muted-foreground line-through">
                      ${Math.round(item.price * 3.2)}
                    </span>
                    <span className="bg-chart-2 text-white px-2 py-1 rounded text-sm">
                      {Math.round((1 - item.price / (item.price * 3.2)) * 100)}% off
                    </span>
                  </>
                )}
              </div>

              <div className="prose prose-gray max-w-none mb-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">Description</h3>
                <p className="text-muted-foreground" data-testid="item-detail-description">
                  {item.description}
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Condition</span>
                  <span className="font-medium text-foreground">Excellent</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Posted</span>
                  <span className="font-medium text-foreground">{formatTimeAgo(item.createdAt)}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Contact</span>
                  <span className="font-medium text-foreground" data-testid="item-contact-info">
                    {item.contactInfo}
                  </span>
                </div>
              </div>

              {/* Seller Info */}
              <div className="bg-muted rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                    {item.sellerName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground" data-testid="seller-name">
                      {item.sellerName}
                    </h4>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <span className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        4.8
                      </span>
                      <span>•</span>
                      <span>23 sales</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Reliable seller with quick responses and quality items.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    onClick={handleContactSeller}
                    className="w-full bg-primary text-primary-foreground py-3 btn-animation hover:bg-primary/90"
                    data-testid="button-contact-seller"
                  >
                    <MessageCircle className="mr-2" size={16} />
                    Contact Seller
                  </Button>
                </motion.div>
                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    variant="secondary"
                    onClick={handleShare}
                    data-testid="button-share"
                  >
                    <Share className="mr-2" size={16} />
                    Share
                  </Button>
                  <Button 
                    variant="secondary"
                    onClick={handleReport}
                    data-testid="button-report"
                  >
                    <Flag className="mr-2" size={16} />
                    Report
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Similar Items */}
        {similarItems.length > 0 && (
          <motion.div 
            className="mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-8">Similar Items</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarItems.map((similarItem, index) => (
                <ItemCard key={similarItem.id} item={similarItem} index={index} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ItemDetails;
