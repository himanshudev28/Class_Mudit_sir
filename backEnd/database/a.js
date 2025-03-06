




let userData=require("./userSchema")  ;

let getDataApi=(req,res)=>{
    res.json({
        name:"Rahul",
        age:25,
        city:"Bangalore",
    })
}


let postDataApi = (req, res) => {
    console.log("Post Data API");
    
    const data = req.body;
    res.json({
      message: 'Data received successfully',
      receivedData: data
    });
  };

  module.exports={getDataApi,postDataApi}  ;