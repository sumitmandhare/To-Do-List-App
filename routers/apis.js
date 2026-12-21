const express =require('express');
const {apis} = require('../data/apis.json');

const router = express.Router();


/**
 * Routes : /apis
 * method : GET
 * description : Get all apis
 * access : public
 * parameters : none
 */
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        data: apis
    });
 });


/**
 * Routes : /apis/:id
 * method : GET
 * description : Get a single apis by ID
 * access : public
 * parameters : id 
 */
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const api = apis.find((each) => each.id === id);

    if (!api) {
        return res.status(404).json({
            success: false,
            message: `Task not found for ID: ${id}`
        });
    }
    res.status(200).json({
        success: true,
        data: api
    });
});

/**
 * Routes : /apis
 * method : POST
 * description : Updating a book by its ID
 * access : public
 * parameters : id 
 */
router.post('/', (req, res) => {

    // req.body should have the following fields
    const {id, name, method, endpoint, description} = req.body;           

    // Check if all the required fields are present
    if(!id || !name || !method || !endpoint || !description) {
        return res.status(400).json({   
            success: false,
            message: "All fields are required: id, name, method, endpoint, description"
        })
    }

    // check if the book with the same ID already exists
    const existingApi = apis.find((each) => each.id === id);
    if(existingApi) {
        return res.status(400).json({
            success: false,
            message: `Api with ID: ${id} already exists`
        })
    }

     // Create the new book
     apis.push({
        id,
        name,
        method,
        endpoint,
        description
    }); 

    res.status(201).json({
        success: true,
        message: "Api created successfully",
        data :  {
            id,
            name,
            method,
            endpoint,
            description
        }
    })
})


/**
 * Route: /apis/:id
 * Method: PUT
 * Description: Updating a api by its ID
 * Access: Public   
 * Parameters: id
 */
router.put('/:id', (req, res) => {

    const {id} = req.params;
    const {data} = req.body;  
    
   

    // Check if the book exists
    const api = apis.find((each) => each.id === id);
    if(!api) {
        return res.status(404).json({
            success: false,
            message: `Api not found for ID: ${id}`
        })
    }

    // Update the book
    const updatedApi = apis.map((each) => {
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
        message: "Api updated successfully",
        data: updatedApi
    })
})


/**
 * Route: /apis/:id
 * Method: DELETE
 * Description: Delete a Api by its ID
 * Access: Public   
 * Parameters: id
 */
router.delete('/:id', (req, res) => {

    const {id} = req.params;    

    // Check if the book exists
    const api = apis.find((each) => each.id === id);
    if(!api) {
        return res.status(404).json({
            success: false,
            message: `Api not found for ID: ${id}`
        })
    }

    // Delete the book from the list
    const updatedApis = apis.filter((each) => each.id !== id);

    res.status(200).json({
        success: true,
        message: "Api deleted successfully",
        data: updatedApis
    })
})





module.exports = router;