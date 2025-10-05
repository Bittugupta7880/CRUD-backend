let express=require('express');
let enquryrouter=express.Router();
const { enquiryInsert,enquiryGet,enquiryDelete,enquiryUpdate } = require("../controller/web/userEnquiryController");


enquryrouter.post('/users-insert', enquiryInsert);

// READ all users
enquryrouter.get("/users-get",enquiryGet);
enquryrouter.delete('/userDelete/:id',enquiryDelete);

enquryrouter.put('/userUpdate/:id',enquiryUpdate);

module.exports=enquryrouter;