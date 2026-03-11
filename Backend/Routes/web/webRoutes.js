const { getController, postController, deleteController, getOneController, updateController } = require("../../controllers/Web/webController");
const express=require('express');
const UserRouter=express.Router();

UserRouter.get("/get", getController);

// POST endpoint - add new expense
UserRouter.post("/send",postController );

// DELETE endpoint - delete expense by ID
UserRouter.delete("/delete-data/:id",deleteController);

UserRouter.get("/getOne/:id",getOneController)
UserRouter.put("/update/:id",updateController)

module.exports={UserRouter}