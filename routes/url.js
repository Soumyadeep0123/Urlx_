const express = require('express');
const { handleUrlRequest } = require('../controllers/url');
const router=express.Router();

router.post('/', handleUrlRequest);

module.exports=router;