const express = require('express');

const app = express();

const PORT = 8081;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({ 
    message: 'Welcome to the To-Do List App!' });
});

/**
 * Routes : /api
 * method : GET
 * description : Get all tasks
 * access : public
 * parameters : none
 */
app.get('/api', (req, res) => {

 });



app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});