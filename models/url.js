const mongo=require('mongoose');
const schema=new mongo.Schema({
    shortid:{
        type:String,
        unique:true,
        required:true
    }
,
    redirecturl:{
        type:String,
        required:true
    },
    createdat:{

        type:String,
        required:true
    },
    visited:{

        type:[String],
        required:true
    }
})
const model=mongo.model('url',schema);
module.exports={model};
