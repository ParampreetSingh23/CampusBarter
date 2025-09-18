import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import ItemForm from '../components/ItemForm';

const AddItem = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-4">Post a New Item</h1>
          <p className="text-muted-foreground">Share what you want to sell or exchange with fellow students</p>
        </motion.div>

        <ItemForm />
      </div>
    </div>
  );
};

export default AddItem;
