//Auth/user js for sign in and creating token for user
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../../models/user');  //importing user model by Module export()

module.exports= {     ///Bundle of Resolvers
    
     createUser: async args => {
        try {
      const existingUser = await User.findOne({email: args.userInput.email}) 
      if(existingUser){
        throw new Error('User exists alread.');
      }
        const hashedPassword = await bcrypt.hash(args.userInput.password,12)  //12 is salt it defines security of pass.
    
        const user = new User ({
          email: args.userInput.email,
          password: hashedPassword,
        })
      const result = await user.save();
     return{...result._doc,password: null,_id: result._id};
        }
    catch(err){
      throw err;
    }
  },
  login: async ({ email, password }) => {  //here we have to validate user eamil and p/w is correct then we have to create a Token
const user = await User.findOne({email: email});  // check that particular user is present or not
  if(!user){
    throw new Error('User not Exits!');
  }
   const isEqual = await bcrypt.compare(password, user.password);
   if(!isEqual){
    throw new Error('Password is incorrect');
  }
  //If b0th condition is correct then it simply means that user is valid and now we just have to create a token
  const token = jwt.sign({userId: user.id, email: user.email}, 'supersecurekey', {
    expiresIn: '1h'
  });
  return {userId: user.id, token: token, tokenExpiration: 1};
  }
};