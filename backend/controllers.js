const { model } = require('../models/url.js');
const allowed='23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const crypto=require('crypto');
const {  customRandom } = require('nanoid');
const generator=customRandom(allowed,4,(size)=>crypto.randomBytes(size));
async function loadurl (req,res){

const data=await model.findOneAndUpdate({'shortid':req.params.url},{$push:{visited:new Date().toString()}});
if(!data){
    res.status(400).json({'error':"url not found"});
}
else{
    res.status(200).redirect(data.redirecturl);
}

}



async function posturl(req,res)
{
{
    
    let  shortid = generator();
// if it exists gen a new one

while(true){
shortid=generator();
console.log(shortid.length)
const data=await model.findOne({'shortid':shortid}).select('shortid').lean();
if(!data) {
   break;

}

}
    const redirecturl = req.body.url;
    const createdat = new Date().toString();
    const visited = [];
    await model.create({
        "shortid": shortid,
        "redirecturl": redirecturl,
        "createdat": createdat,
        "visited": visited
    });
    const response = { 'shortid': shortid }
        ;
    res.json(response).end();

}


}
module.exports={loadurl,posturl};
