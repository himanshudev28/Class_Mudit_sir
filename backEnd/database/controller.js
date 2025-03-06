//todo it is the route 

const userData = require('./userSchema');

let getDataApi = async (req, res) => {
    try {
        const users = await userData.find();
        res.json(users);
       
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

let postDataApi = async (req, res) => {
    console.log("Post Data API");
    
    let{firstname,lastname,status}=req.body;


    try{
        let existinUser=await userData.findOne({firstname:firstname});
        if(existinUser){
            return res.json({
                message:"User already exists"
            })
        }
        let saveData=await userData({
            firstname:firstname,
            lastname:lastname,
            status:status,
        }).save()
        res.json({
            message:"data inserted successfully"
            
        })
        console.log(saveData);
        
    }
    catch(error){
        res.json({
            message:error
        })
        
    }

};



module.exports = { getDataApi, postDataApi };