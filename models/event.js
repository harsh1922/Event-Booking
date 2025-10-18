const mongoose = require('mongoose');

const Schema = mongoose.Schema;  ///Consturctor fuctiion to create new schemea objects

const eventSchema = new Schema({
title: {                   /// DEfining event structure
    type: String,
    required: true    ///it tells that its should not  be null
},
description: {
    type: String,
    required: true
},
price: {
    type: Number,
    required: true
},
date: {
    type: Date,
    required: true
},
creator:{   //to tell the user id of the creator
    type: Schema.Types.ObjectId,
    ref: 'User'   // refering that it related to user schema
}
});

module.exports =mongoose.model('Event', eventSchema);