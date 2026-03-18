
const router = require('express').Router();

router.post('/add', (req,res)=>{
  res.json({message:"Item added"});
});

module.exports = router;
