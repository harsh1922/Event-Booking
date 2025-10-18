/// for validating authentication and if it is then providing token to it
// Mjaorly used In gtym Mnagement APP to 
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
const authHeader = req.get('Authorization');
if(!authHeader) {
    req.isAuth = false;
return next();
}

const token = authHeader.split(' ')[1];
if(!token || token === ''){
    req.isAuth = false;
    return next();
}
let decodedToken;
try {
    decodedToken = jwt.verify(token, 'supersecurekey');
}
catch (err) {
    req.isAuth = false;
    return next();
}

if(!decodedToken){
    req.isAuth = false;
    return next();
}

req.isAuth = true;
req.userId = decodedToken.userId;
next();
};