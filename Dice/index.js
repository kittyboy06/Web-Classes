function randic() 
{
    return Math.floor(Math.random() * 6) + 1;
}

function dicchange()
{
    var randomnum1 = randic();
    var randomnum2 = randic();
    document.querySelector(".img1").setAttribute("src", "images/dice" + randomnum1 + ".png");
    document.querySelector(".img2").setAttribute("src", "images/dice" + randomnum2 + ".png");
    if (randomnum1 > randomnum2)
    {
        document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
    }
    else if (randomnum2 > randomnum1)
    {
        document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
    }
    else
    {
        document.querySelector("h1").innerHTML = "It's a Draw!";
    }
}