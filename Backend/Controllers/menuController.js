import MenuItem from '../Models/Menu.js';
export const getMenuItems = async (req, res) => {
    try {
        const { category, search, popular } = req.query;

        let query = {};

        if (category && category !== 'all') {
            query.category = category;
        }

        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        if (popular === 'true') {
            query.popular = true;
        }

        const menuItems = await MenuItem.find(query);

        res.status(200).json({
            success: true,
            count: menuItems.length,
            data: menuItems
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const getMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.findById(req.params.id);

        if (!menuItem) {
            return res.status(404).json({ success: false, error: 'Menu item not found' });
        }

        res.status(200).json({ success: true, data: menuItem });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const createMenuItem = async (req, res) => {
    try {
        const { name, description, price, category, image, popular, dietary, prepTime } = req.body;

        console.log("Received image URL:", image); // Debug log

        if (!name || !description || !price || !category || !image) {
            return res.status(400).json({
                success: false,
                error: 'All fields including image are required'
            });
        }

        const menuItem = await MenuItem.create({
            name,
            description,
            price,
            category,
            image,  // This must be included
            popular: popular || false,
            dietary: dietary || [],
            prepTime: prepTime || '15-20 min'
        });

        res.status(201).json({ success: true, data: menuItem });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
export const updateMenuItem = async (req, res) => {
    try {
        const { price } = req.body;

        if (price && price <= 0) {
            return res.status(400).json({ success: false, error: 'Price must be greater than 0' });
        }

        const menuItem = await MenuItem.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!menuItem) {
            return res.status(404).json({ success: false, error: 'Menu item not found' });
        }

        res.status(200).json({ success: true, data: menuItem });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

export const deleteMenuItem = async (req, res) => {
    try {
        const menuItem = await MenuItem.findByIdAndDelete(req.params.id);

        if (!menuItem) {
            return res.status(404).json({ success: false, error: 'Menu item not found' });
        }

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};