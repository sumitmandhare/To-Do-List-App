const express = require('express');
const {tasks} =  require("../data/tasks.json");

const router = express.Router();

/**
 * Routes : /tasks
 * method : GET
 * description : Get all tasks
 * access : public
 * parameters : none
 */
router.get('/', (req, res) => {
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
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const task = tasks.find((each) => each.id === id);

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

  const task = tasks.find((each) => each.id === id);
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
 * Route: /tasks/:id
 * Method: PUT
 * Description: Updating a task by its ID
 * Access: Public   
 * Parameters: id
 */
router.put('/:id', (req, res) => {

    const {id} = req.params;
    const {data} = req.body;  
    
   

    // Check if the book exists
    const task = tasks.find((each) => each.id === id);
    if(!task) {
        return res.status(404).json({
            success: false,
            message: `Task not found for ID: ${id}`
        })
    }

    // Update the book
    const updatedTask = tasks.map((each) => {
        if(each.id === id) {
            return {
                ...each,
                ...data
            };
        }
        return each;
    });


    res.status(200).json({
        success: true,
        message: "Task updated successfully",
        data: updatedTask
    })
})

/**
 * Route: /tasks/:id
 * Method: DELETE
 * Description: Delete a Task by its ID
 * Access: Public   
 * Parameters: id
 */
router.delete('/:id', (req, res) => {

    const {id} = req.params;    

    // Check if the book exists
    const task = tasks.find((each) => each.id === id);
    if(!task) {
        return res.status(404).json({
            success: false,
            message: `Task not found for ID: ${id}`
        })
    }

    // Delete the book from the list
    const updatedTasks = tasks.filter((each) => each.id !== id);

    res.status(200).json({
        success: true,
        message: "Task deleted successfully",
        data: updatedTasks
    })
})


module.exports = router;