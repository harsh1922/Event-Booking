const mongoose = require('mongoose');

const Schema = mongoose.Schema;  ///Consturctor fuctiion to create new schemea objects

const bookingSchema = new Schema(
    {
    event: {
        type:Schema.Types.ObjectId,
        ref:'Event'
    },
    user: {
        type:Schema.Types.ObjectId,
        ref:'User'
    }
},
{timestamps: true}
);

module.exports = mongoose.model('Booking',bookingSchema);