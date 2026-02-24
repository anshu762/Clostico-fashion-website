import React, { useState, useEffect } from 'react';
import { useAuth } from '@clerk/clerk-react';
import {
  FiPlus,
  FiSearch,
  FiFilter,
  FiHeart,
  FiEdit2,
  FiTrash2,
  FiX,
} from 'react-icons/fi';
import { AiOutlineClose } from 'react-icons/ai';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const CATEGORIES = [
  { value: 'all', label: 'All Items', icon: '👔' },
  { value: 'tops', label: 'Tops', icon: '👕' },
  { value: 'bottoms', label: 'Bottoms', icon: '👖' },
  { value: 'dresses', label: 'Dresses', icon: '👗' },
  { value: 'outerwear', label: 'Outerwear', icon: '🧥' },
  { value: 'shoes', label: 'Shoes', icon: '👞' },
  { value: 'accessories', label: 'Accessories', icon: '👜' },
  { value: 'other', label: 'Other', icon: '✨' },
];

const SEASONS = ['all-season', 'spring', 'summer', 'fall', 'winter'];

const WardrobePage = () => {
  const { getToken, isSignedIn } = useAuth();
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [stats, setStats] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    category: 'tops',
    color: '',
    brand: '',
    season: 'all-season',
    imageUrl: '',
    notes: '',
    favorite: false,
  });

  useEffect(() => {
    if (isSignedIn) {
      fetchWardrobeItems();
      fetchStats();
    }
  }, [isSignedIn]);

  useEffect(() => {
    filterItems();
  }, [items, selectedCategory, searchQuery]);

  const fetchWardrobeItems = async () => {
    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/wardrobe`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (err) {
      console.error('Failed to fetch wardrobe:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/wardrobe/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  const filterItems = () => {
    let filtered = items;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.brand?.toLowerCase().includes(query) ||
          item.color?.toLowerCase().includes(query)
      );
    }

    setFilteredItems(filtered);
  };

  const handleAddItem = async (e) => {
    e.preventDefault();

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/wardrobe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const newItem = await res.json();
        setItems([newItem, ...items]);
        setShowAddModal(false);
        resetForm();
        fetchStats();
      }
    } catch (err) {
      console.error('Failed to add item:', err);
    }
  };

  const handleUpdateItem = async (e) => {
    e.preventDefault();

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/wardrobe/${editingItem._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const updatedItem = await res.json();
        setItems(items.map((item) => (item._id === updatedItem._id ? updatedItem : item)));
        setEditingItem(null);
        resetForm();
        fetchStats();
      }
    } catch (err) {
      console.error('Failed to update item:', err);
    }
  };

  const handleDeleteItem = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/wardrobe/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        setItems(items.filter((item) => item._id !== id));
        fetchStats();
      }
    } catch (err) {
      console.error('Failed to delete item:', err);
    }
  };

  const toggleFavorite = async (item) => {
    try {
      const token = await getToken();
      const res = await fetch(`${API_BASE}/api/wardrobe/${item._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ favorite: !item.favorite }),
      });

      if (res.ok) {
        const updatedItem = await res.json();
        setItems(items.map((i) => (i._id === updatedItem._id ? updatedItem : i)));
        fetchStats();
      }
    } catch (err) {
      console.error('Failed to toggle favorite:', err);
    }
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      color: item.color || '',
      brand: item.brand || '',
      season: item.season,
      imageUrl: item.imageUrl || '',
      notes: item.notes || '',
      favorite: item.favorite,
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'tops',
      color: '',
      brand: '',
      season: 'all-season',
      imageUrl: '',
      notes: '',
      favorite: false,
    });
  };

  if (!isSignedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A0520] to-[#0A0A0A] flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-3xl font-playfair text-white mb-4">
            Sign in to access your wardrobe
          </h2>
          <p className="text-gray-400">Create an account to start building your digital closet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A0520] to-[#0A0A0A] text-white pt-24 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-4xl font-playfair font-bold bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] bg-clip-text text-transparent mb-2">
              My Wardrobe
            </h1>
            <p className="text-gray-400 font-montserrat">
              {stats?.totalItems || 0} items • {stats?.favoriteCount || 0} favorites
            </p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <FiPlus /> Add Item
          </button>
        </div>

        {/* Filters */}
        <div className="mb-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, brand, or color..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0] font-montserrat"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-lg font-montserrat text-sm transition-all ${
                  selectedCategory === cat.value
                    ? 'bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Items Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-[#FF10F0] border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400">No items found</p>
            <p className="text-gray-500 mt-2">Try adjusting your filters or add new items</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item._id}
                className="bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-[#FF10F0] transition-all group"
              >
                {/* Image - FIXED: Added object-contain and proper sizing */}
                <div className="relative h-56 bg-white/10 overflow-hidden flex items-center justify-center">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-6xl">
                      {CATEGORIES.find((c) => c.value === item.category)?.icon || '👔'}
                    </div>
                  )}

                  {/* Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(item)}
                    className={`absolute top-2 right-2 p-2 rounded-full transition-all ${
                      item.favorite
                        ? 'bg-red-500 text-white'
                        : 'bg-black/50 text-gray-300 hover:bg-black/70'
                    }`}
                  >
                    <FiHeart className={item.favorite ? 'fill-current' : ''} />
                  </button>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1 line-clamp-1">{item.name}</h3>
                  <p className="text-sm text-gray-400 mb-2 capitalize">
                    {item.category} {item.color && `• ${item.color}`}
                  </p>
                  {item.brand && (
                    <p className="text-xs text-gray-500 mb-3 line-clamp-1">{item.brand}</p>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(item)}
                      className="flex-1 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <FiEdit2 size={14} /> Edit
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item._id)}
                      className="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-sm flex items-center justify-center transition-all"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Modal */}
        {(showAddModal || editingItem) && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-[#1A0520] rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto border border-white/10">
              {/* Modal Header */}
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-playfair font-bold">
                  {editingItem ? 'Edit Item' : 'Add New Item'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingItem(null);
                    resetForm();
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <AiOutlineClose size={24} />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={editingItem ? handleUpdateItem : handleAddItem} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Item Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="e.g., Blue Denim Jacket"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                  >
                    {CATEGORIES.filter((c) => c.value !== 'all').map((cat) => (
                      <option key={cat.value} value={cat.value} className="bg-[#1A0520]">
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Color</label>
                    <input
                      type="text"
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                      placeholder="Blue"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Season</label>
                    <select
                      value={formData.season}
                      onChange={(e) => setFormData({ ...formData, season: e.target.value })}
                      className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    >
                      {SEASONS.map((season) => (
                        <option key={season} value={season} className="bg-[#1A0520]">
                          {season.charAt(0).toUpperCase() + season.slice(1).replace('-', ' ')}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Brand</label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="e.g., Levi's"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Image URL</label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="https://example.com/image.jpg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows="3"
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
                    placeholder="Additional notes..."
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="favorite"
                    checked={formData.favorite}
                    onChange={(e) => setFormData({ ...formData, favorite: e.target.checked })}
                    className="w-4 h-4 text-[#FF10F0] bg-white/10 border-white/10 rounded focus:ring-2 focus:ring-[#FF10F0]"
                  />
                  <label htmlFor="favorite" className="ml-2 text-sm">
                    Mark as favorite
                  </label>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      setEditingItem(null);
                      resetForm();
                    }}
                    className="flex-1 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    {editingItem ? 'Update' : 'Add Item'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WardrobePage;


















// import React, { useState, useEffect } from 'react';
// import { useAuth } from '@clerk/clerk-react';
// import {
//   FiPlus,
//   FiSearch,
//   FiFilter,
//   FiHeart,
//   FiEdit2,
//   FiTrash2,
//   FiX,
// } from 'react-icons/fi';
// import { AiOutlineClose } from 'react-icons/ai';

// const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// const CATEGORIES = [
//   { value: 'all', label: 'All Items', icon: '👔' },
//   { value: 'tops', label: 'Tops', icon: '👕' },
//   { value: 'bottoms', label: 'Bottoms', icon: '👖' },
//   { value: 'dresses', label: 'Dresses', icon: '👗' },
//   { value: 'outerwear', label: 'Outerwear', icon: '🧥' },
//   { value: 'shoes', label: 'Shoes', icon: '👞' },
//   { value: 'accessories', label: 'Accessories', icon: '👜' },
//   { value: 'other', label: 'Other', icon: '✨' },
// ];

// const SEASONS = ['all-season', 'spring', 'summer', 'fall', 'winter'];

// const WardrobePage = () => {
//   const { getToken, isSignedIn } = useAuth();
//   const [items, setItems] = useState([]);
//   const [filteredItems, setFilteredItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [searchQuery, setSearchQuery] = useState('');
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [editingItem, setEditingItem] = useState(null);
//   const [stats, setStats] = useState(null);

//   // Form state
//   const [formData, setFormData] = useState({
//     name: '',
//     category: 'tops',
//     color: '',
//     brand: '',
//     season: 'all-season',
//     imageUrl: '',
//     notes: '',
//     favorite: false,
//   });

//   useEffect(() => {
//     if (isSignedIn) {
//       fetchWardrobeItems();
//       fetchStats();
//     }
//   }, [isSignedIn]);

//   useEffect(() => {
//     filterItems();
//   }, [items, selectedCategory, searchQuery]);

//   const fetchWardrobeItems = async () => {
//     try {
//       const token = await getToken();
//       const res = await fetch(`${API_BASE}/api/wardrobe`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (res.ok) {
//         const data = await res.json();
//         setItems(data);
//       }
//     } catch (err) {
//       console.error('Failed to fetch wardrobe:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchStats = async () => {
//     try {
//       const token = await getToken();
//       const res = await fetch(`${API_BASE}/api/wardrobe/stats`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (res.ok) {
//         const data = await res.json();
//         setStats(data);
//       }
//     } catch (err) {
//       console.error('Failed to fetch stats:', err);
//     }
//   };

//   const filterItems = () => {
//     let filtered = items;

//     if (selectedCategory !== 'all') {
//       filtered = filtered.filter((item) => item.category === selectedCategory);
//     }

//     if (searchQuery.trim()) {
//       const query = searchQuery.toLowerCase();
//       filtered = filtered.filter(
//         (item) =>
//           item.name.toLowerCase().includes(query) ||
//           item.brand?.toLowerCase().includes(query) ||
//           item.color?.toLowerCase().includes(query)
//       );
//     }

//     setFilteredItems(filtered);
//   };

//   const handleAddItem = async (e) => {
//     e.preventDefault();

//     try {
//       const token = await getToken();
//       const res = await fetch(`${API_BASE}/api/wardrobe`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       if (res.ok) {
//         const newItem = await res.json();
//         setItems([newItem, ...items]);
//         setShowAddModal(false);
//         resetForm();
//         fetchStats();
//       }
//     } catch (err) {
//       console.error('Failed to add item:', err);
//     }
//   };

//   const handleUpdateItem = async (e) => {
//     e.preventDefault();

//     try {
//       const token = await getToken();
//       const res = await fetch(`${API_BASE}/api/wardrobe/${editingItem._id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       if (res.ok) {
//         const updatedItem = await res.json();
//         setItems(items.map((item) => (item._id === updatedItem._id ? updatedItem : item)));
//         setEditingItem(null);
//         resetForm();
//         fetchStats();
//       }
//     } catch (err) {
//       console.error('Failed to update item:', err);
//     }
//   };

//   const handleDeleteItem = async (id) => {
//     if (!confirm('Are you sure you want to delete this item?')) return;

//     try {
//       const token = await getToken();
//       const res = await fetch(`${API_BASE}/api/wardrobe/${id}`, {
//         method: 'DELETE',
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (res.ok) {
//         setItems(items.filter((item) => item._id !== id));
//         fetchStats();
//       }
//     } catch (err) {
//       console.error('Failed to delete item:', err);
//     }
//   };

//   const toggleFavorite = async (item) => {
//     try {
//       const token = await getToken();
//       const res = await fetch(`${API_BASE}/api/wardrobe/${item._id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ favorite: !item.favorite }),
//       });

//       if (res.ok) {
//         const updatedItem = await res.json();
//         setItems(items.map((i) => (i._id === updatedItem._id ? updatedItem : i)));
//         fetchStats();
//       }
//     } catch (err) {
//       console.error('Failed to toggle favorite:', err);
//     }
//   };

//   const openEditModal = (item) => {
//     setEditingItem(item);
//     setFormData({
//       name: item.name,
//       category: item.category,
//       color: item.color || '',
//       brand: item.brand || '',
//       season: item.season,
//       imageUrl: item.imageUrl || '',
//       notes: item.notes || '',
//       favorite: item.favorite,
//     });
//   };

//   const resetForm = () => {
//     setFormData({
//       name: '',
//       category: 'tops',
//       color: '',
//       brand: '',
//       season: 'all-season',
//       imageUrl: '',
//       notes: '',
//       favorite: false,
//     });
//   };

//   if (!isSignedIn) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A0520] to-[#0A0A0A] flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-3xl font-playfair text-white mb-4">
//             Sign in to access your wardrobe
//           </h2>
//           <p className="text-gray-400">Create an account to start building your digital closet</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#0A0A0A] via-[#1A0520] to-[#0A0A0A] text-white py-8 px-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
//           <div>
//             <h1 className="text-4xl font-playfair font-bold bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] bg-clip-text text-transparent mb-2">
//               My Wardrobe
//             </h1>
//             <p className="text-gray-400 font-montserrat">
//               {stats?.totalItems || 0} items • {stats?.favoriteCount || 0} favorites
//             </p>
//           </div>
//           <button
//             onClick={() => setShowAddModal(true)}
//             className="mt-4 md:mt-0 px-6 py-3 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
//           >
//             <FiPlus /> Add Item
//           </button>
//         </div>

//         {/* Filters */}
//         <div className="mb-6 space-y-4">
//           {/* Search */}
//           <div className="relative">
//             <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
//             <input
//               type="text"
//               placeholder="Search by name, brand, or color..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0] font-montserrat"
//             />
//           </div>

//           {/* Category Filter */}
//           <div className="flex flex-wrap gap-2">
//             {CATEGORIES.map((cat) => (
//               <button
//                 key={cat.value}
//                 onClick={() => setSelectedCategory(cat.value)}
//                 className={`px-4 py-2 rounded-lg font-montserrat text-sm transition-all ${
//                   selectedCategory === cat.value
//                     ? 'bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] text-white'
//                     : 'bg-white/10 text-gray-300 hover:bg-white/20'
//                 }`}
//               >
//                 {cat.icon} {cat.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Items Grid */}
//         {loading ? (
//           <div className="text-center py-20">
//             <div className="inline-block w-12 h-12 border-4 border-[#FF10F0] border-t-transparent rounded-full animate-spin"></div>
//           </div>
//         ) : filteredItems.length === 0 ? (
//           <div className="text-center py-20">
//             <p className="text-2xl text-gray-400">No items found</p>
//             <p className="text-gray-500 mt-2">Try adjusting your filters or add new items</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//             {filteredItems.map((item) => (
//               <div
//                 key={item._id}
//                 className="bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10 hover:border-[#FF10F0] transition-all group"
//               >
//                 {/* Image */}
//                 <div className="relative h-48 bg-white/10 overflow-hidden">
//                   {item.imageUrl ? (
//                     <img
//                       src={item.imageUrl}
//                       alt={item.name}
//                       className="w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="w-full h-full flex items-center justify-center text-6xl">
//                       {CATEGORIES.find((c) => c.value === item.category)?.icon || '👔'}
//                     </div>
//                   )}

//                   {/* Favorite Button */}
//                   <button
//                     onClick={() => toggleFavorite(item)}
//                     className={`absolute top-2 right-2 p-2 rounded-full transition-all ${
//                       item.favorite
//                         ? 'bg-red-500 text-white'
//                         : 'bg-black/50 text-gray-300 hover:bg-black/70'
//                     }`}
//                   >
//                     <FiHeart className={item.favorite ? 'fill-current' : ''} />
//                   </button>
//                 </div>

//                 {/* Info */}
//                 <div className="p-4">
//                   <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
//                   <p className="text-sm text-gray-400 mb-2 capitalize">
//                     {item.category} {item.color && `• ${item.color}`}
//                   </p>
//                   {item.brand && (
//                     <p className="text-xs text-gray-500 mb-3">{item.brand}</p>
//                   )}

//                   {/* Actions */}
//                   <div className="flex gap-2">
//                     <button
//                       onClick={() => openEditModal(item)}
//                       className="flex-1 px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm flex items-center justify-center gap-2 transition-all"
//                     >
//                       <FiEdit2 size={14} /> Edit
//                     </button>
//                     <button
//                       onClick={() => handleDeleteItem(item._id)}
//                       className="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-sm flex items-center justify-center transition-all"
//                     >
//                       <FiTrash2 size={14} />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Add/Edit Modal */}
//         {(showAddModal || editingItem) && (
//           <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//             <div className="bg-[#1A0520] rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto border border-white/10">
//               {/* Modal Header */}
//               <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-2xl font-playfair font-bold">
//                   {editingItem ? 'Edit Item' : 'Add New Item'}
//                 </h2>
//                 <button
//                   onClick={() => {
//                     setShowAddModal(false);
//                     setEditingItem(null);
//                     resetForm();
//                   }}
//                   className="text-gray-400 hover:text-white transition-colors"
//                 >
//                   <AiOutlineClose size={24} />
//                 </button>
//               </div>

//               {/* Form */}
//               <form onSubmit={editingItem ? handleUpdateItem : handleAddItem} className="space-y-4">
//                 <div>
//                   <label className="block text-sm font-medium mb-2">Item Name *</label>
//                   <input
//                     type="text"
//                     value={formData.name}
//                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                     required
//                     className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
//                     placeholder="e.g., Blue Denim Jacket"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium mb-2">Category *</label>
//                   <select
//                     value={formData.category}
//                     onChange={(e) => setFormData({ ...formData, category: e.target.value })}
//                     required
//                     className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
//                   >
//                     {CATEGORIES.filter((c) => c.value !== 'all').map((cat) => (
//                       <option key={cat.value} value={cat.value}>
//                         {cat.label}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-sm font-medium mb-2">Color</label>
//                     <input
//                       type="text"
//                       value={formData.color}
//                       onChange={(e) => setFormData({ ...formData, color: e.target.value })}
//                       className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
//                       placeholder="Blue"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium mb-2">Season</label>
//                     <select
//                       value={formData.season}
//                       onChange={(e) => setFormData({ ...formData, season: e.target.value })}
//                       className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
//                     >
//                       {SEASONS.map((season) => (
//                         <option key={season} value={season}>
//                           {season.charAt(0).toUpperCase() + season.slice(1).replace('-', ' ')}
//                         </option>
//                       ))}
//                     </select>
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium mb-2">Brand</label>
//                   <input
//                     type="text"
//                     value={formData.brand}
//                     onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
//                     className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
//                     placeholder="e.g., Levi's"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium mb-2">Image URL</label>
//                   <input
//                     type="url"
//                     value={formData.imageUrl}
//                     onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
//                     className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
//                     placeholder="https://example.com/image.jpg"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium mb-2">Notes</label>
//                   <textarea
//                     value={formData.notes}
//                     onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
//                     rows="3"
//                     className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF10F0]"
//                     placeholder="Additional notes..."
//                   />
//                 </div>

//                 <div className="flex items-center">
//                   <input
//                     type="checkbox"
//                     id="favorite"
//                     checked={formData.favorite}
//                     onChange={(e) => setFormData({ ...formData, favorite: e.target.checked })}
//                     className="w-4 h-4 text-[#FF10F0] bg-white/10 border-white/10 rounded focus:ring-2 focus:ring-[#FF10F0]"
//                   />
//                   <label htmlFor="favorite" className="ml-2 text-sm">
//                     Mark as favorite
//                   </label>
//                 </div>

//                 <div className="flex gap-3 pt-4">
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setShowAddModal(false);
//                       setEditingItem(null);
//                       resetForm();
//                     }}
//                     className="flex-1 px-4 py-3 bg-white/10 hover:bg-white/20 rounded-lg font-semibold transition-all"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     type="submit"
//                     className="flex-1 px-4 py-3 bg-gradient-to-r from-[#FF10F0] to-[#00D4FF] rounded-lg font-semibold hover:opacity-90 transition-opacity"
//                   >
//                     {editingItem ? 'Update' : 'Add Item'}
//                   </button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default WardrobePage;
