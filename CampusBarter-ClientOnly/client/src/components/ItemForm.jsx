import { useState } from 'react';
import { motion } from 'framer-motion';
import { useItems } from '../context/ItemContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ItemForm = () => {
  const { addItem } = useItems();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    priceType: 'price',
    price: '',
    imageUrl: '',
    contactInfo: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Basic validation
    if (!formData.title || !formData.description || !formData.category || !formData.contactInfo) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    if (formData.priceType === 'price' && !formData.price) {
      toast({
        title: "Error",
        description: "Please enter a price or select 'Exchange only'.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newItem = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        price: formData.priceType === 'price' ? formData.price : null,
        isExchangeOnly: formData.priceType === 'exchange',
        imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
        contactInfo: formData.contactInfo
      };

      addItem(newItem);
      
      toast({
        title: "Success!",
        description: "Your item has been posted successfully.",
      });
      
      setLocation('/');
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to post item. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      className="bg-card rounded-lg shadow-sm border border-border p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="title">Item Title *</Label>
            <Input
              id="title"
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="e.g., Calculus Textbook 9th Edition"
              data-testid="input-title"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
              <SelectTrigger data-testid="select-category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Books">Books</SelectItem>
                <SelectItem value="Electronics">Electronics</SelectItem>
                <SelectItem value="Clothes">Clothes</SelectItem>
                <SelectItem value="Others">Others</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description *</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Describe your item's condition, why you're selling, any included accessories..."
            rows={4}
            data-testid="textarea-description"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>Price Type *</Label>
            <RadioGroup 
              value={formData.priceType} 
              onValueChange={(value) => handleInputChange('priceType', value)}
              data-testid="radio-price-type"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="price" id="price-option" />
                <Label htmlFor="price-option">Set a price</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="exchange" id="exchange-option" />
                <Label htmlFor="exchange-option">Exchange only</Label>
              </div>
            </RadioGroup>
          </div>
          {formData.priceType === 'price' && (
            <motion.div 
              className="space-y-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => handleInputChange('price', e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                data-testid="input-price"
              />
            </motion.div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="imageUrl">Image URL</Label>
          <Input
            id="imageUrl"
            type="url"
            value={formData.imageUrl}
            onChange={(e) => handleInputChange('imageUrl', e.target.value)}
            placeholder="https://example.com/image.jpg"
            data-testid="input-image-url"
          />
          <p className="text-xs text-muted-foreground">Paste a link to an image of your item</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactInfo">Contact Information *</Label>
          <Input
            id="contactInfo"
            type="text"
            value={formData.contactInfo}
            onChange={(e) => handleInputChange('contactInfo', e.target.value)}
            placeholder="Email or phone number"
            data-testid="input-contact"
            required
          />
        </div>

        <div className="flex items-center space-x-4 pt-6">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button 
              type="submit" 
              className="bg-primary text-primary-foreground px-8 py-3 hover:bg-primary/90"
              disabled={isLoading}
              data-testid="button-submit"
            >
              <Plus className="mr-2" size={16} />
              {isLoading ? 'Posting...' : 'Post Item'}
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button 
              type="button" 
              variant="secondary"
              className="px-8 py-3"
              data-testid="button-preview"
            >
              <Eye className="mr-2" size={16} />
              Preview
            </Button>
          </motion.div>
        </div>
      </form>
    </motion.div>
  );
};

export default ItemForm;
