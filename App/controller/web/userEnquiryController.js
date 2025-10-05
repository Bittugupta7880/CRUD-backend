const User = require("../../module/enqury.module");

//insert the data
let enquiryInsert = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    let user = new User({ name, email, phone, message });
    await user.save();
    res.json({ status: "1", message: "User created", data: user });
  } catch (err) {
    res.json({ status: "0", error: err.message });
  }
}


//get all data
 let enquiryGet= async (req, res) => {
  try {
    let users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


//delete the specific data
let enquiryDelete=async (req, res) => {
  try {
    let userId = req.params.id;
    let deleteResult = await User.deleteOne({ _id: userId })
    if (deleteResult.deletedCount > 0) {
      res.send({ status: 1, message: "Successfully deleted", deleteResult });
    } else {
      res.send({ status: 0, message: "User not found", deleteResult });
    }
  } catch (error) {
    res.status(500).send({ status: 0, message: "Error deleting user", error });
  }
};


//update the user data
let enquiryUpdate=async (req, res) => {
  let userId=req.params.id;
  let {name,email,phone,message}=req.body;
  let updatedObj={
    name:name,
    email:email,
    phone:phone,
    message:message
  }
  let result=await User.updateOne({_id:userId},updatedObj);
  res.send({status:1,message:"successfully updated",result})
}

//export all functions
module.exports = { enquiryInsert,enquiryGet,enquiryDelete,enquiryUpdate };