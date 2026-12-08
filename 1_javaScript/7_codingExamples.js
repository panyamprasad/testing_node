//  How to fetch the data from an end point, routing and middle were need like this function?

//---------- NodeJe Example----------
@Get('/users')
getUsers(){
    return this.userService.getUsers();
}

async function getUsers(){
    try{
        const response = await fetch('url');
        const data = await response.join();
        return data;''
    }catch(err){
        console.group(err);
    }
}

//---------- ExpressJs -------------
//--> Middleware
app.use((req, res, next) => {
    console.log("Request");
    next();
})

//--> Routing
app.get('/users', async(req, res) => {
    const users = await getUsers();
    res.json(users);
})

//--> Service

async function getUsers(){
    try{
        const response = await fetch('url');
        return response.json();
    }catch(err){
        console.log(err)
    }
}

// ------------------------------------------------------------------------------

// -- Asked to write  a program to fetch the data from url and router everything.Asked
// ---> Asked to input validation program and use middleware how will show the error message in cloudwatch.
//          1. I will use middleware to validate the incoming request.
//          2. Will check all required field are available or not before it reached controller.
//          3. If any thing miss will throw the 400 bad request error.

const validateUserId = (req, res, next) => {
    const {id} = req.params;

    if (!id) {
        console.log('UserId is not Valid');

        return res.status(400).json({
            message: 'Invalid UserId',
            status: 400
        });
    }
    next();
}

app.post('/users/:id', validateUserId, getUsers, (req, res) => {
    res.status(200).json({
        data: res
    });
});

const getUsers = async() => {
    try{
        const response = await fetch('');
        const data = response.json();
        return{
            statusCode: 200,
            body: JSON.stringify({
                res: data,
                mess: 'SUCCESS'
            })
        }
    }catch(err){
        return{
            statusCode: 500,
            body: JSON.stringify({
                res: err,
                mess: 'FAILURE'
            })
        }
    }
}