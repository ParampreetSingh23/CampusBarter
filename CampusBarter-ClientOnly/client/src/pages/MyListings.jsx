import { motion } from 'framer-motion';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useItems } from '../context/ItemContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, List, Eye, CheckCircle, DollarSign, Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const MyListings = () => {
  const { getUserItems, deleteItem } = useItems();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [filter, setFilter] = useState('all');
  
  const userItems = getUserItems();

  const handleAddNewItem = () => {
    setLocation('/add-item');
  };

  const handleEditItem = (itemId) => {
    toast({
      title: "Edit Item",
      description: "Edit functionality would be implemented here",
    });
  };

  const handleDeleteItem = (itemId) => {
    deleteItem(itemId);
    toast({
      title: "Item Deleted",
      description: "Your item has been removed from listings",
    });
  };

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

  // Calculate stats
  const totalItems = userItems.length;
  const totalViews = userItems.reduce((sum, item) => sum + Math.floor(Math.random() * 50) + 10, 0);
  const soldItems = Math.floor(totalItems * 0.3);
  const totalEarned = userItems
    .filter(item => !item.isExchangeOnly)
    .reduce((sum, item) => sum + parseFloat(item.price || 0), 0) * 0.4;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          className="flex justify-between items-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">My Listings</h1>
            <p className="text-muted-foreground">Manage your posted items</p>
          </div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button 
              onClick={handleAddNewItem}
              className="bg-primary text-primary-foreground px-6 py-3 btn-animation hover:bg-primary/90"
              data-testid="button-add-new-item"
            >
              <Plus className="mr-2" size={16} />
              Add New Item
            </Button>
          </motion.div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                <List size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-total-items">
                  {totalItems}
                </p>
                <p className="text-sm text-muted-foreground">Total Items</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-1/10 text-chart-1 rounded-lg flex items-center justify-center">
                <Eye size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-total-views">
                  {totalViews}
                </p>
                <p className="text-sm text-muted-foreground">Total Views</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-2/10 text-chart-2 rounded-lg flex items-center justify-center">
                <CheckCircle size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-sold">
                  {soldItems}
                </p>
                <p className="text-sm text-muted-foreground">Sold</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-3/10 text-chart-3 rounded-lg flex items-center justify-center">
                <DollarSign size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-total-earned">
                  ${Math.round(totalEarned)}
                </p>
                <p className="text-sm text-muted-foreground">Total Earned</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Listings Table */}
        <motion.div 
          className="bg-card rounded-lg shadow-sm border border-border overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="px-6 py-4 border-b border-border">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold text-foreground">Your Items</h2>
              <div className="flex items-center space-x-3">
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger className="w-32" data-testid="select-filter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Items</SelectItem>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="sold">Sold</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          
          {userItems.length === 0 ? (
            <div className="text-center py-16">
              <List className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No items posted yet</h3>
              <p className="text-muted-foreground mb-6">Start by posting your first item for sale or exchange</p>
              <Button 
                onClick={handleAddNewItem}
                className="bg-primary text-primary-foreground"
                data-testid="button-post-first-item"
              >
                <Plus className="mr-2" size={16} />
                Post Your First Item
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Item
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {userItems.map((item, index) => (
                    <motion.tr 
                      key={item.id}
                      className="hover:bg-muted/50 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      data-testid={`listing-row-${item.id}`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <img 
                            src={item.imageUrl} 
                            alt={item.title}
                            className="w-12 h-12 object-cover rounded"
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60';
                            }}
                          />
                          <div className="ml-4">
                            <div className="text-sm font-medium text-foreground">
                              {item.title}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Posted {formatTimeAgo(item.createdAt)}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge className={getCategoryColor(item.category)}>
                          {item.category}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {item.isExchangeOnly ? (
                          <Badge className="bg-chart-2 text-white">Exchange Only</Badge>
                        ) : (
                          `$${item.price}`
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {Math.floor(Math.random() * 50) + 10}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge className="bg-chart-2/10 text-chart-2">
                          Available
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditItem(item.id)}
                            data-testid={`button-edit-${item.id}`}
                          >
                            <Edit size={14} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-destructive hover:text-destructive"
                            data-testid={`button-delete-${item.id}`}
                          >
                            <Trash2 size={14} />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MyListings;
