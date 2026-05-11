import { Router } from 'express';
import { items } from '../data/items.js';

const router = Router();

// GET all items - filter?
router.get('/', (req, res) => {
    const { category, claimed } = req.query;
    let filtered = [...items];

    if(category) {
        filtered = filtered.filter(i => i.category.toLowerCase() === category.toLowerCase());
    }
    
    if(claimed !== undefined) {
        filtered = filtered.filter(i => i.claimed === (claimed === 'true'));
    }

    res.json({
        success : true,
        items : filtered
    });
});

// GET item by id
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const item = items.find(i => i.id === id);
    if(item) {
        res.json({
            success : true,
            item
        });
    } else [
        res.status(400).json({
            success : false,
            message : 'No item with the corresponding id found'
        })
    ]
});

// POST new item
router.post('/', (req, res) => {
    const item = req.body;
    if(item) {
        items.push({
            id : crypto.randomUUID().substring(0, 5),
            ...item,
            claimed : false
        });

        res.status(201).json({
            success : true,
            message : 'New item created successfully'
        });
    } else {
        res.status(400).json({
            success : false,
            message : 'No body provided in request body'
        });
    }
});

// PATCH item status
router.patch('/:id', (req, res) => {
    const { id } = req.params;
    if(items.some(i => i.id === id)) {
        items.map(i => {
            if(i.id === id) i.claimed = !i.claimed;
        });
        
        res.json({
            success : true,
            message : "Item status updated successfully"
        });
    } else {
        res.status(400).json({
            success : false,
            message : 'No item with the corresponding id found'
        });
    }
});

// DELETE item
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    if(items.some(i => i.id === id)) {
        const filtered = items.filter(i => i.id !== id);
        const removed = items.find(i => i.id === id);
        items.length = 0;
        items.push(...filtered);
        res.json({
            success : true,
            message : 'Item removed successfully',
            item : removed
        });
    } else {
        res.status(400).json({
            success : false,
            message : 'No item with the corresponding id found'
        });
    }
})

export default router;