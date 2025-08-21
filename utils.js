

// const url = "https://v2.jokeapi.dev/joke/Any";

// async function getJoke(){
//     //l1 
//     //l2
//     const response = await fetch(url)
    
//     const data = await response.json()
//     console.log(data);
//     //l3
//     //l4
// }


// getJoke()


const crypto = require("crypto");

function findHash(){

    while(true){
        
        let inputString = '0'
        let hash = crypto.createHash('sha256').update(inputString).digest('hex')
        if(hash.startsWith('00000')){
            return {
                hash,
                msg :"found"
            }
        }
        inputString++;
    }
}

findHash()

