let launched = false;


function launchRocket(){

    if(launched) return;


    launched = true;


    document
    .getElementById("rocket")
    .classList.add("launch");


    let altitude = 0;
    let speed = 0;
    let fuel = 100;


    let interval = setInterval(()=>{


        altitude += 50;

        speed += 2;

        fuel -= 3;


        document.getElementById("altitude")
        .innerHTML = altitude;


        document.getElementById("speed")
        .innerHTML = speed;


        document.getElementById("fuel")
        .innerHTML = fuel;


        if(fuel <= 0){

            clearInterval(interval);

        }


    },300);


}