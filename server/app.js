const express=require('express')
const path=require('path')

const dbCon=require('./app/config/dbcon')
const cors=require('cors')

const dotenv=require('dotenv').config()

const app=express()
dbCon()



app.use(cors())
//setup json
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(express.static(__dirname + '/public'));
app.use('/uploads',express.static(path.join(__dirname, 'uploads')))


const ProductApiRoute=require('./app/routes/productApiRoute')
app.use('/api',ProductApiRoute)

const authroute=require('./app/routes/authapiroute')
app.use('/api',authroute)



const port=3005

app.listen(port,()=>{
    console.log(`server running port ${port}`);
    
})