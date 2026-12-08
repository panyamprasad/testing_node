import express from 'express';

const app = express();
const router = express.Router();

const users = [
    { id: 1, name: 'Prasad'},
    { id: 2, name: 'Goud' }
]

// Get Users
router.get('/', (req, res) => {
    res.json(users);
});

// Get User By ID
router.get('/:id', (req, res, next) => {
    try{
        const user = users.find(u => u.id === parseInt(req.params.id));
        if(!user){
            throw new Error('User not found');
        }
        res.json(user);
    }catch(err){
        next(err);
    }
});

// Add New User
router.post('/', (req, res, next) => {
    try{
        const {name} = req.body;
        if(!name){
            throw new Error('Name is required');
        }
        const newUser = { id: users.length + 1, name };
        users.push(newUser);
        res.status(201).json(newUser);
    }catch(err){
        next(err);
    }
});

app.use('/users', router);

app.listen(3000, () => {
    console.log('http://localhost:3000/users');
});
