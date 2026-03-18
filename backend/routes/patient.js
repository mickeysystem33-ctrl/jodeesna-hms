
const router = require('express').Router();

router.post('/create', (req,res)=>{
  res.json({message:"Patient created"});
});

router.get('/', (req,res)=>{
  res.json({message:"All patients"});
});

module.exports = router;
