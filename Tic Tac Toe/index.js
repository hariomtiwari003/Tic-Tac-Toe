const ticTac = document.querySelector('.ticTac')

let currntPlayer = "X"

ticTac.addEventListener('click' , (e) => {

  

     e.target.textContent = currntPlayer
    currntPlayer = (currntPlayer === "X") ? "0" : "X"

    
   


})