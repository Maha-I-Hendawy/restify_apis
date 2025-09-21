var restify = require('restify');


// Setup Restify Server
var server = restify.createServer();

server.use(restify.plugins.bodyParser());

data = [{id: 1, name: "Kiki", age: 20, hobbies: ["drawing", "reading"]}, 
        {id: 2, name: "Jiji", age: 19, hobbies: ["dancing", "quilling"]},
        {id: 3, name: "Jojo", age: 17, hobbies: ["crochet", "knitting"]}];


// get all users

server.get('/api/users', (req, res, next) => {
    res.send(data);
    next();
});


// add one user 

server.post('/api/users', (req, res, next) => {
    user = req.body;
    console.log(user);
    next();
   

});


// get only one user by id

server.get('/api/users/:id', (req, res, next) => {
    for(user of data){
        if (user.id == req.params.id){
            res.send(user);
            
        } else {
            res.send("user no found");
        }
    }
    next();
    
});

// update only one user by id

server.put('/api/users/:id/update', (req, res, next) => {
    for(user of users){
        if(user.id == req.params.id){
            user.name = req.body.name;
            user.age = req.body.age;
            user.hobbies = req.body.hobbies;

        } else {
            res.send("user not found");
        }
    }
    next();

});


// delete only one user by id 

server.del('/api/users/:id/delete', (req, res, next) => {
    for(user of data){
        if (user.id == req.params.id){
            res.send("user found");
            
        } else {
            res.send("user no found");
        }
    }
    next();
});


server.listen(8080, () => {
   console.log("Server is running on port 8080"); 
});
  
