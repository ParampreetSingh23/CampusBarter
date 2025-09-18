import { motion } from 'framer-motion';
import { useItems } from '../context/ItemContext';
import { Grid3x3, Book, Laptop, Shirt, MoreHorizontal } from 'lucide-react';

const CategoryFilter = () => {
  const { selectedCategory, setSelectedCategory } = useItems();

  const categories = [
    { id: 'All', label: 'All', icon: Grid3x3, testId: 'category-all' },
    { id: 'Books', label: 'Books', icon: Book, testId: 'category-books' },
    { id: 'Electronics', label: 'Electronics', icon: Laptop, testId: 'category-electronics' },
    { id: 'Clothes', label: 'Clothes', icon: Shirt, testId: 'category-clothes' },
    { id: 'Others', label: 'Others', icon: MoreHorizontal, testId: 'category-others' }
  ];

  return (
    <motion.section 
      className="py-8 bg-card border-b border-border"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map(({ id, label, icon: Icon, testId }, index) => (
            <motion.button
              key={id}
              onClick={() => setSelectedCategory(id)}
              className={`flex items-center space-x-2 px-6 py-2 rounded-full font-medium btn-animation transition-all duration-200 ${
                selectedCategory === id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground'
              }`}
              data-testid={testId}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={16} />
              <span>{label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default CategoryFilter;
