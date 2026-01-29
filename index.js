async function fetchD() {

 try {

    const name = document.getElementById("name").value.toLowerCase();
    // console.log(name);

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)

    if(!response.ok)
    
        {
            throw new Error("couldn't Fetch API")
        }
    
    const data = await response.json()

    pSprite = data.sprites.front_default;
    const imagE=document.getElementById("sprite");
    imagE.src=pSprite;

    imagE.style.display = "block"

    console.log(imagE);
    

 } catch (error) {

    console.error(error);
    
 }
}