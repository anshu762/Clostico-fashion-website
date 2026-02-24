import { WardrobeItem } from '../models/WardrobeItem.js';

// Get all wardrobe items for user
export const getWardrobeItems = async (req, res) => {
  try {
    const { category, season, favorite } = req.query;

    const filter = { clerkUserId: req.auth.userId };

    if (category) filter.category = category;
    if (season) filter.season = season;
    if (favorite === 'true') filter.favorite = true;

    const items = await WardrobeItem.find(filter).sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    console.error('Get wardrobe items error:', error);
    res.status(500).json({ error: 'Failed to fetch wardrobe items' });
  }
};

// Get single wardrobe item
export const getWardrobeItem = async (req, res) => {
  try {
    const item = await WardrobeItem.findOne({
      _id: req.params.id,
      clerkUserId: req.auth.userId,
    });

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json(item);
  } catch (error) {
    console.error('Get wardrobe item error:', error);
    res.status(500).json({ error: 'Failed to fetch item' });
  }
};

// Create new wardrobe item
export const createWardrobeItem = async (req, res) => {
  try {
    const {
      name,
      category,
      color,
      brand,
      season,
      occasion,
      imageUrl,
      notes,
      favorite,
      tags,
    } = req.body;

    // Validation
    if (!name || !category) {
      return res.status(400).json({ error: 'Name and category are required' });
    }

    const newItem = new WardrobeItem({
      clerkUserId: req.auth.userId,
      name,
      category,
      color,
      brand,
      season: season || 'all-season',
      occasion: occasion || [],
      imageUrl,
      notes,
      favorite: favorite || false,
      tags: tags || [],
    });

    await newItem.save();

    res.status(201).json(newItem);
  } catch (error) {
    console.error('Create wardrobe item error:', error);
    res.status(500).json({ error: 'Failed to create item' });
  }
};

// Update wardrobe item
export const updateWardrobeItem = async (req, res) => {
  try {
    const allowedUpdates = [
      'name',
      'category',
      'color',
      'brand',
      'season',
      'occasion',
      'imageUrl',
      'notes',
      'favorite',
      'tags',
    ];

    const updates = {};
    Object.keys(req.body).forEach((key) => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const item = await WardrobeItem.findOneAndUpdate(
      { _id: req.params.id, clerkUserId: req.auth.userId },
      updates,
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json(item);
  } catch (error) {
    console.error('Update wardrobe item error:', error);
    res.status(500).json({ error: 'Failed to update item' });
  }
};

// Delete wardrobe item
export const deleteWardrobeItem = async (req, res) => {
  try {
    const item = await WardrobeItem.findOneAndDelete({
      _id: req.params.id,
      clerkUserId: req.auth.userId,
    });

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json({ message: 'Item deleted successfully', item });
  } catch (error) {
    console.error('Delete wardrobe item error:', error);
    res.status(500).json({ error: 'Failed to delete item' });
  }
};

// Get wardrobe statistics
export const getWardrobeStats = async (req, res) => {
  try {
    const stats = await WardrobeItem.aggregate([
      { $match: { clerkUserId: req.auth.userId } },
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
        },
      },
    ]);

    const totalItems = await WardrobeItem.countDocuments({
      clerkUserId: req.auth.userId,
    });

    const favoriteCount = await WardrobeItem.countDocuments({
      clerkUserId: req.auth.userId,
      favorite: true,
    });

    res.json({
      totalItems,
      favoriteCount,
      byCategory: stats.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {}),
    });
  } catch (error) {
    console.error('Get wardrobe stats error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};
