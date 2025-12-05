var now = new Date()
var christmas = new Date("2025-12-25T00:00:00")

var daysUntilChristmas = Math.ceil((christmas - now) / 86400000)
var countdownElement = document.getElementById("days")
countdownElement.innerText = daysUntilChristmas

var snowflakes = document.querySelectorAll(".snowflake")    

for(var i=0; i<snowflakes.length; i++){
    var snowflake = snowflakes[i]
    snowflake.style.left = Math.random() * window.innerWidth + "px"
    snowflake.style.animationDelay = (Math.random() * 120) + "s"
    snowflake.style.animationDuration = (10 + Math.random() * 30) + "s"
}