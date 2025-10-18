/// MAin resolver/ root resover which have access of all resolver ie auth/user,events,bookings

const authResolver = require('./auth');
const eventsResolver = require('./events');
const bookingResolver = require('./bookings');

const rootResolver = {
  ...authResolver,
  ...eventsResolver,
  ...bookingResolver,
};

module.exports = rootResolver;
