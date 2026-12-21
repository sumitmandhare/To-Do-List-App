const express = require('express');
// const {tasks} = require('./data/tasks.json');

const taskRouter = require("./routers/tasks");
const apisRouter = require("./routers/apis");

const app = express();

const PORT = 8081;

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({ 
    message: 'Welcome to the To-Do List App!' });
});

app.use("/tasks", taskRouter);
app.use("/apis", apisRouter);

/**
 * Routes : /tasks
 * method : GET
 * description : Get all tasks
 * access : public
 * parameters : none
 */
app.get('/tasks', (req, res) => {
    res.status(200).json({
        success: true,
        data: tasks
    });
 });

 /**
 * Routes : /tasks/:id
 * method : GET
 * description : Get a single task by ID
 * access : public
 * parameters : id (task ID)
 */
app.get('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const task = tasks.find((t) => t.id === id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: `Task not found for ID: ${id}`
        });
    }

/**
 * Routes : /tasks
 * Method : POST
 * Description : Create a new tasks
 * Access : Public
 * Parameters : None
 */
app.post('/tasks', (req, res) => {

    const {id, title, description, completed} = req.body;

    if(!id || !title || !description || !completed) {
        return res.status(400).json({
            success: false,
            message: "Please provide all the required fields"
        })
    }

  const task = tasks.find((t) => t.id === id);
  if(task) {
    return res.status(400).json({
        success: false,
        message: `Task already exists with ID: ${id}`
    })
  }

  tasks.push({
    id,
    title,
    description,
    completed
  })

  res.status(201).json({
    success: true,
    message: "Task created Successfully"
  })


})

    res.status(200).json({
        success: true,
        data: task
    });
});

/**
 * Routes : /tasks
 * method : POST
 * description : Creating a new Tasks
 * access : public
 * parameters : id (task ID)
 */
app.post('/tasks', (req, res) => {

    const { id, title, description, completed } = req.body;

    // Validate required fields
    if (
        id === undefined ||
        typeof title !== 'string' ||
        !title.trim() ||
        typeof description !== 'string' ||
        typeof completed !== 'boolean'
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid required fields"
        });
    }

    // Check whether task ID already exists
    const task = tasks.find((t) => t.id === id);

    if (task) {
        return res.status(409).json({
            success: false,
            message: `Task already exists with ID: ${id}`
        });
    }

    // Create new task
    const newTask = {
        id,
        title: title.trim(),
        description,
        completed
    };

    tasks.push(newTask);

    // Send response
    res.status(201).json({
        success: true,
        message: "Task created successfully",
        task: newTask
    });

});

/**
 * Routes : /tasks/:id
 * method : PUT
 * description : Updating a Tasks by their ID
 * access : public
 * parameters : id (task ID)
 */
app.put('/tasks/:id', (req, res) => {

    const id = Number(req.params.id);

    const task = tasks.find((t) => t.id === id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    const { title, description, completed } = req.body;

    task.title = title;
    task.description = description;
    task.completed = completed;

    res.status(200).json({
        success: true,
        message: "Task Updated Successfully",
        data: task
    });

});



/**
 * Routes : /tasks/:id
 * method : DELETE
 * description : DELETING a Tasks by their ID
 * access : public
 * parameters : id (task ID)
 */

app.delete('/tasks/:id', (req, res) => {

    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            success: false,
            message: `Task not found for ID: ${id}`
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: 'Task deleted successfully',
        data: deletedTask
    });
});

// INVALID ROUTE
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});




app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});