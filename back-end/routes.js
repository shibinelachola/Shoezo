const express = require('express');
const usercontroller = require('./Controller/usercontroller');
const productcontroller = require('./Controller/productcontroller');
const checkMiddleware = require('./Middleware/example');
const authMiddleware = require('./Middleware/authmiddleware');

const route = express.Router();

route.post('/register', usercontroller.registercontroller);
route.post('/product',authMiddleware, productcontroller.createproduct);
route.get('/products',authMiddleware, checkMiddleware, productcontroller.getProduct);
route.patch(
  '/productupdate/:id',
  checkMiddleware,authMiddleware,
  productcontroller.updateProduct
);
route.delete('/delete/:id',authMiddleware, productcontroller.deleteProduct);
route.post('/login', usercontroller.logincontroller);

module.exports = route;
