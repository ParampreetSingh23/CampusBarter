import { createContext, useContext, useReducer } from 'react';

const ItemContext = createContext();

const initialState = {
  items: [
    {
      id: '1',
      title: 'Calculus Early Transcendentals',
      description: '9th Edition textbook in excellent condition. Used for MATH 1151 course.',
      category: 'Books',
      price: '85',
      isExchangeOnly: false,
      imageUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      contactInfo: 'sarah.m@email.com',
      sellerId: 'user1',
      sellerName: 'Sarah M.',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
    },
    {
      id: '2',
      title: 'MacBook Pro 13" (2019)',
      description: 'Great condition laptop, perfect for college work. Includes charger and case.',
      category: 'Electronics',
      price: '850',
      isExchangeOnly: false,
      imageUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      contactInfo: 'mike.r@email.com',
      sellerId: 'user2',
      sellerName: 'Mike R.',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 1 week ago
    },
    {
      id: '3',
      title: 'University Hoodie (Size M)',
      description: 'Official university merchandise, barely worn. Perfect for campus life.',
      category: 'Clothes',
      price: null,
      isExchangeOnly: true,
      imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      contactInfo: 'alex.k@email.com',
      sellerId: 'user3',
      sellerName: 'Alex K.',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
    },
    {
      id: '4',
      title: 'Modern Desk Lamp',
      description: 'Adjustable LED desk lamp, perfect for late night studying. Great condition.',
      category: 'Others',
      price: '25',
      isExchangeOnly: false,
      imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      contactInfo: 'emma.l@email.com',
      sellerId: 'user4',
      sellerName: 'Emma L.',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
    },
    {
      id: '5',
      title: 'Organic Chemistry Textbook',
      description: '8th Edition with study guide. Notes included. Great for CHEM 2510.',
      category: 'Books',
      price: '120',
      isExchangeOnly: false,
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      contactInfo: 'david.w@email.com',
      sellerId: 'user5',
      sellerName: 'David W.',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
    },
    {
      id: '6',
      title: 'Sony Wireless Headphones',
      description: 'Noise-cancelling headphones, perfect for studying. Includes case and cables.',
      category: 'Electronics',
      price: '180',
      isExchangeOnly: false,
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      contactInfo: 'lisa.p@email.com',
      sellerId: 'user6',
      sellerName: 'Lisa P.',
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) // 4 days ago
    },
    {
      id: '7',
      title: 'Vintage Denim Jacket (Size L)',
      description: 'Classic style jacket, perfect for campus. Lightly worn, great quality.',
      category: 'Clothes',
      price: '45',
      isExchangeOnly: false,
      imageUrl: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      contactInfo: 'jason.t@email.com',
      sellerId: 'user7',
      sellerName: 'Jason T.',
      createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000) // 6 days ago
    },
    {
      id: '8',
      title: 'Scientific Calculator',
      description: 'TI-84 Plus graphing calculator. Perfect for math and engineering courses.',
      category: 'Electronics',
      price: '90',
      isExchangeOnly: false,
      imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
      contactInfo: 'rachel.s@email.com',
      sellerId: 'user8',
      sellerName: 'Rachel S.',
      createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000) // 8 days ago
    }
  ],
  selectedCategory: 'All',
  currentUser: 'user1' // Simulating logged in user
};

const itemReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        items: [
          {
            ...action.payload,
            id: Date.now().toString(),
            sellerId: state.currentUser,
            sellerName: 'Current User',
            createdAt: new Date()
          },
          ...state.items
        ]
      };
    case 'SET_CATEGORY':
      return {
        ...state,
        selectedCategory: action.payload
      };
    case 'DELETE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    case 'UPDATE_ITEM':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item
        )
      };
    default:
      return state;
  }
};

export const ItemProvider = ({ children }) => {
  const [state, dispatch] = useReducer(itemReducer, initialState);

  const addItem = (item) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  };

  const setSelectedCategory = (category) => {
    dispatch({ type: 'SET_CATEGORY', payload: category });
  };

  const deleteItem = (itemId) => {
    dispatch({ type: 'DELETE_ITEM', payload: itemId });
  };

  const updateItem = (item) => {
    dispatch({ type: 'UPDATE_ITEM', payload: item });
  };

  const getFilteredItems = () => {
    if (state.selectedCategory === 'All') {
      return state.items;
    }
    return state.items.filter(item => item.category === state.selectedCategory);
  };

  const getUserItems = () => {
    return state.items.filter(item => item.sellerId === state.currentUser);
  };

  const getItemById = (itemId) => {
    return state.items.find(item => item.id === itemId);
  };

  const value = {
    items: state.items,
    selectedCategory: state.selectedCategory,
    currentUser: state.currentUser,
    addItem,
    setSelectedCategory,
    deleteItem,
    updateItem,
    getFilteredItems,
    getUserItems,
    getItemById
  };

  return (
    <ItemContext.Provider value={value}>
      {children}
    </ItemContext.Provider>
  );
};

export const useItems = () => {
  const context = useContext(ItemContext);
  if (!context) {
    throw new Error('useItems must be used within ItemProvider');
  }
  return context;
};
