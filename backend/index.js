const express = require('express');
const app = express();
options={
methods:'*',
allowedHeaders:'*',
origin:"*"
}
require('dotenv').config();
const cors=require("cors");
app.use(cors(options));
const {loadurl,posturl}=require('./controllers.js');

const { connect } = require('./connect.js');
const { model } = require('../models/url.js');
app.use(express.json());


app.post('/', posturl);
app.get('/:url',loadurl);



start();

async function start(){
    const connection = await connect(process.env.url);
    app.listen(8000, () => { console.log("server has been started ") })
}
