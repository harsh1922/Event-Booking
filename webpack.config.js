module.exports = {
    // other config options...
    resolve: {
        fallback: {
            "util": require.resolve('util'),
            // add other fallbacks as necessary
        }
    }
};
