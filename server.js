const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const app = express();

dotenv.config();
app.use(cors());
app.use(bodyParser.urlencoded({extended: false}));
app.use(express.json());

const port = process.env.PORT || 5050;
const User = require('./user.js'); 
//--------------------------------- database connection -------------------------//
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true})
        .then(()=>{console.log(`Successfully connected to database`)})
        .catch((err)=>{
              console.log(`Error connecting to database`)
              console.log(`Error: ${err.message}`);
        });

//------------------------------handling req--------------------------------//
app.post('/user', async (req, res)=>{
    try{
       const user = new User(req.body);
       const saved = await user.save();
       res.status(201).json(saved);
    }
    catch(err){
        res.status(400).json({error: err.message});
    }
}); 

app.get('/user/logs', async (req, res)=>{
   const username = req.query.username;
   if(!username) return res.status(400).json({error: "Username is not provided"}); 
   try{
    const logs = await User.find({username: req.query.username});
    res.status(200).json(logs);
   }
   catch(err){
      res.status(400).json({error: err.message});
   }
});

app.get('/user/logs/week', async (req, res) => {
  const username = req.query.username;
  if (!username) {
    return res.status(400).json({ error: "Username is not provided" });
  }

  try {
    // Calculate the starting date for the 7-day window
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    // Query activities from the last 7 days for this user
    const logs = await User.find({
      username: username,
      date: { $gte: sevenDaysAgo }
    }).sort({ date: -1 }); // Newest first

    res.status(200).json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.listen(port, (err)=>{
    if(!err) console.log(`Server is listening to port ${port}`);
    else console.log('Error Connecting to port');
})