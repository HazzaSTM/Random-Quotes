let quote = document.getElementById('quote');
let author = document.getElementById('author');

console.log(quote);
console.log(author);

async function getDataApi() {

    try {
        let result = await fetch('https://dummyjson.com/quote/random');

        let data = await result.json();
        quote.textContent = data.quote;
        author.textContent = data.author;
        
        console.log(data);

      } catch (error) {
        console.log("Error Nya " + error);
      }
    
    }