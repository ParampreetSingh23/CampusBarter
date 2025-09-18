import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import CategoryFilter from '../components/CategoryFilter';
import ItemCard from '../components/ItemCard';
import { useItems } from '../context/ItemContext';
import { useLocation } from 'wouter';
import { Search, Plus, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const Home = () => {
  const { getFilteredItems } = useItems();
  const [, setLocation] = useLocation();
  const filteredItems = getFilteredItems();

  const handleBrowseItems = () => {
    document.getElementById('items-grid').scrollIntoView({ behavior: 'smooth' });
  };

  const handlePostItem = () => {
    setLocation('/add-item');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <motion.section 
        className="bg-gradient-to-br from-primary/5 to-accent/5 py-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Trade Smart, Save Money
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Connect with fellow students to buy, sell, and exchange items. From textbooks to electronics, find what you need at student-friendly prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  onClick={handleBrowseItems}
                  className="bg-primary text-primary-foreground px-8 py-3 btn-animation hover:bg-primary/90"
                  data-testid="button-browse-items"
                >
                  <Search className="mr-2" size={16} />
                  Browse Items
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  onClick={handlePostItem}
                  variant="outline"
                  className="bg-card text-card-foreground border-border px-8 py-3 btn-animation hover:bg-muted"
                  data-testid="button-post-item"
                >
                  <Plus className="mr-2" size={16} />
                  Post an Item
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <CategoryFilter />

      {/* Items Grid */}
      <section className="py-12" id="items-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <motion.h2 
              className="text-2xl font-bold text-foreground"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              Latest Items
            </motion.h2>
            <motion.div 
              className="flex items-center space-x-2 text-muted-foreground"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Select defaultValue="recent">
                <SelectTrigger className="w-40" data-testid="select-sort">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Recent</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </motion.div>
          </div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {filteredItems.map((item, index) => (
              <ItemCard key={item.id} item={item} index={index} />
            ))}
          </motion.div>

          {filteredItems.length === 0 && (
            <motion.div 
              className="text-center py-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-muted-foreground text-lg mb-4">No items found in this category.</p>
              <Button 
                onClick={() => setLocation('/add-item')}
                className="bg-primary text-primary-foreground"
                data-testid="button-add-first-item"
              >
                <Plus className="mr-2" size={16} />
                Be the first to post an item!
              </Button>
            </motion.div>
          )}

          {filteredItems.length > 0 && (
            <motion.div 
              className="text-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button 
                variant="secondary"
                className="px-8 py-3 btn-animation"
                data-testid="button-load-more"
              >
                <ArrowDown className="mr-2" size={16} />
                Load More Items
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}>
                  <Search className="text-primary text-xl" />
                </motion.div>
                <span className="text-xl font-bold text-primary">BarterHub</span>
              </div>
              <p className="text-muted-foreground mb-4">
                The trusted marketplace for college students to buy, sell, and exchange items with fellow students.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Browse Items</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Post an Item</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">How it Works</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Safety Tips</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 BarterHub. All rights reserved. Made with ❤️ for college students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
