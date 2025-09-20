// This middleware is used to wrap asynchronous route handlers.
// It catches any errors that occur in the async function and passes them to the next middleware (error handler).
module.exports=(e=>(o,r,s)=>{Promise.resolve(e(o,r,s)).catch(s)});