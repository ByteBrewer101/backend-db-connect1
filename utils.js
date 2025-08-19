

const url = "https://v2.jokeapi.dev/joke/Any";

async function getJoke(){
    //l1 
    //l2
    const response = await fetch(url)
    
    const data = await response.json()
    console.log(data);
    //l3
    //l4
}


getJoke()