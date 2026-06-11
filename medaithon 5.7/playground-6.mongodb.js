/* global use, db */
// MongoDB Playground

// Switch to your backend database
use('medaithon57');

// Find all documents in the callbackrequests collection
db.callbackrequests.find().pretty();