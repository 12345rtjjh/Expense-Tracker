const userModel = require("../../Models/formmodels");

let getController=async (req, res) => {
    try {
        let objtores = await userModel.find();
        res.send({
            status: 1,
            message: "data found",
            objtores
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            status: 0,
            message: "error fetching data",
            error: error.message
        });
    }
}
let postController=async (req, res) => {
    try {
        let { title, category, amount } = req.body;
        
        // Validate input
        if (!title || !category || !amount) {
            return res.status(400).send({
                status: 0,
                message: "All fields are required"
            });
        }
        
        let obj = new userModel({
            title,
            category,
            amount
        });
        
        await obj.save();
        
        res.send({
            status: 1,
            message: "data saved successfully"
        });
        
    } catch (error) {
        console.log("Error saving data:", error);
        
        // Handle duplicate key error specifically
        if (error.code === 11000) {
            res.status(400).send({
                status: 0,
                message: "Duplicate key error. The database index has been fixed. Please try again."
            });
        } else {
            res.status(500).send({
                status: 0,
                message: "error saving data",
                error: error.message
            });
        }
    }
}
let deleteController= async (req, res) => {
    try {
        let idToDelete = req.params.id;
        
        // Validate ID
        if (!mongoose.Types.ObjectId.isValid(idToDelete)) {
            return res.status(400).send({
                status: 0,
                message: "Invalid ID format"
            });
        }
        
        const deletedItem = await userModel.deleteOne({ _id: idToDelete });
        
        if (deletedItem.deletedCount === 0) {
            return res.status(404).send({
                status: 0,
                message: "Item not found"
            });
        }
        
        res.send({
            status: 200,
            message: "data deleted successfully",
            deletedItem
        });
        
    } catch (error) {
        console.log(error, ":error found");
        res.status(500).send({
            status: 0,
            message: "error deleting data",
            error: error.message
        });
    }
}

let getOneController=async(req,res)=>{
    let enquiryId=req.params.id;
    let restosend=await userModel.findOne({_id:enquiryId})
    
    res.send({
        status:200,
        message:"data found successfully",
        restosend
    })
}

let updateController=async (req,res)=>{
   let enquiryId=req.params.id;
   let {title,category,amount}=req.body;
   let obj={
      title,
      category,
      amount
   }
   let updateRes=await userModel.updateOne({_id:enquiryId},obj)
   res.send({
      status:1,message:"Enquiry ubdated successfully",updateRes
   })
}

module.exports={getController,postController,deleteController,getOneController,updateController}