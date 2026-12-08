interface Users {
    id: number;
    name: string;
    email: string;
    phone: string;
}

interface response{
    id: number;
    name: string;
    email: string;
}

async function getUserDetails(): Promise<response[]> {
    let url = "https://jsonplaceholder.typicode.com/users";

    try{
        const response = await fetch(url);
        const users: Users[] = await response.json();
        return users.map((user) => ({
            id: user.id,
            name: user.name,
            email: user.email
        }));
    }catch(error){
        console.log(error);
        throw error;
    }
}

async function getUserData(){
    try{
        const users = await getUserDetails();
        console.log(users);
    }catch(err){
        throw err;
    }
}

getUserData();