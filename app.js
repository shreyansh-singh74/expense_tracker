const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Expense = require('./models/Expense');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/auth');
const { authenticateToken } = require('./middleware/auth');

const app = express();

// Increase header size limits to handle larger requests
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Middleware
app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    credentials: true
}));
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static(path.join(__dirname, 'client/build')));



mongoose.connect('mongodb+srv://admin:xIc1h7vuhe19ZI0z@cluster0.ky93nr4.mongodb.net/expenseDB?retryWrites=true&w=majority', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
})
.then(() => {
    console.log("✅ MongoDB Atlas connected successfully");
})
.catch(err => {
    console.log("❌ MongoDB connection error:", err.message);
    console.log("Make sure MongoDB Atlas is accessible and the connection string is correct");
});


// API Routes

// Auth routes (no authentication required)
app.use('/api/auth', authRoutes);

// Protected expense routes (require authentication)
// Get all expenses for the authenticated user
app.get('/api/expenses', authenticateToken, async (req, res) => {
    try {
        const expenses = await Expense.find({ userId: req.user._id }).sort({ date: -1 });
        const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
        res.json({ expenses, total });
    } catch (err) {
        res.status(500).json({ error: "Error loading expenses: " + err.message });
    }
});

// Filter expenses - MUST be before /api/expenses/:id route
app.get('/api/expenses/filter', authenticateToken, async (req, res) => {
    const { category, month, search, sortBy = 'date' } = req.query;
    let filter = { userId: req.user._id }; // Filter by user ID

    try {
        console.log('Filter endpoint called with:', { category, month, search, sortBy });
        
        // Build filter object
        if (category && category.trim() !== '') {
            filter.category = category; // Use exact match instead of regex for better performance
        }

        if (search && search.trim() !== '') {
            const searchRegex = new RegExp(search.trim(), 'i');
            if (filter.category) {
                // If category is set, only search in title
                filter.title = { $regex: searchRegex };
            } else {
                // Search in both title and category
                filter.$or = [
                    { title: { $regex: searchRegex } },
                    { category: { $regex: searchRegex } }
                ];
            }
        }

        if (month && month.trim() !== '') {
            const [year, monthNum] = month.split('-');
            if (year && monthNum && !isNaN(year) && !isNaN(monthNum)) {
                const start = new Date(year, monthNum - 1, 1);
                const end = new Date(year, monthNum, 0, 23, 59, 59);
                filter.date = { $gte: start, $lte: end };
            }
        }

        // Build sort object
        let sortObj = { date: -1 }; // Default sort by date descending
        if (sortBy === 'name' || sortBy === 'title') {
            sortObj = { title: 1 }; // Sort by title ascending
        } else if (sortBy === 'amount') {
            sortObj = { amount: -1 }; // Sort by amount descending
        } else if (sortBy === 'category') {
            sortObj = { category: 1 }; // Sort by category ascending
        }

        console.log('MongoDB filter:', JSON.stringify(filter, null, 2));
        console.log('MongoDB sort:', JSON.stringify(sortObj, null, 2));

        const expenses = await Expense.find(filter).sort(sortObj);
        const total = expenses.reduce((sum, exp) => sum + (exp.amount || 0), 0);
        res.json({ expenses, total });
    } catch (err) {
        console.error('Filter error:', err);
        console.error('Error stack:', err.stack);
        res.status(500).json({ error: "Error filtering: " + err.message });
    }
});

// Get single expense
app.get('/api/expenses/:id', authenticateToken, async (req, res) => {
    // Prevent "filter" from being treated as an ID
    if (req.params.id === 'filter') {
        return res.status(404).json({ error: "Invalid expense ID" });
    }
    
    try {
        const expense = await Expense.findOne({ _id: req.params.id, userId: req.user._id });
        if (!expense) {
            return res.status(404).json({ error: "Expense not found" });
        }
        res.json(expense);
    } catch (err) {
        res.status(500).json({ error: "Error loading expense: " + err.message });
    }
});

// Create expense
app.post('/api/expenses', authenticateToken, async (req, res) => {
    const { title, amount, category, date } = req.body;
    try {
        const expense = await Expense.create({ 
            title, 
            amount, 
            category, 
            date,
            userId: req.user._id 
        });
        res.status(201).json(expense);
    } catch (err) {
        res.status(500).json({ error: "Error adding expense: " + err.message });
    }
});

// Update expense
app.put('/api/expenses/:id', authenticateToken, async (req, res) => {
    const { title, amount, category, date } = req.body;
    try {
        const expense = await Expense.findOneAndUpdate(
            { _id: req.params.id, userId: req.user._id },
            { title, amount, category, date },
            { new: true }
        );
        if (!expense) {
            return res.status(404).json({ error: "Expense not found" });
        }
        res.json(expense);
    } catch (err) {
        res.status(500).json({ error: "Error updating expense: " + err.message });
    }
});

// Delete expense
app.delete('/api/expenses/:id', authenticateToken, async (req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
        if (!expense) {
            return res.status(404).json({ error: "Expense not found" });
        }
        res.json({ message: "Expense deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: "Error deleting expense: " + err.message });
    }
});

// Serve React app for all other routes (must be after API routes)
app.use((req, res, next) => {
    // Don't serve React app for API routes
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({ error: 'API endpoint not found' });
    }
    // Serve React app for all other routes
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});



const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`🚀 Server started on http://localhost:${PORT}`);
    console.log(`📡 React app will proxy API requests from port 3000 to this server`);
});




