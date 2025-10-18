const mongoose = require('mongoose');

const Schema = mongoose.Schema;  ///Consturctor fuctiion to create new schemea objects

const userSchema = new Schema({  //here we can what user can have ie contact,email..etc
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    createdEvents: [  /// tells that user have this created events
        {
            type: Schema.Types.ObjectId, //To store id's f multiple events created
            ref:'Event'   //ref field will allow mongoose to know that the two modules are related which heli later infetching data
        }
    ]
});

module.exports =mongoose.model('User', userSchema);