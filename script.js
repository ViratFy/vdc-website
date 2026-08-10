const glow = document.getElementById("cursor-glow");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let lastX = mouseX;
let lastY = mouseY;

let particleCounter = 0;


document.addEventListener("mousemove", (e) => {

    mouseX = e.clientX;
    mouseY = e.clientY;

    glow.style.left = mouseX + "px";
    glow.style.top = mouseY + "px";


    const distance = Math.hypot(
        mouseX - lastX,
        mouseY - lastY
    );


    if (distance > 12) {

        createParticle(mouseX, mouseY);

        /*
           Every few particles,
           create a tiny spark burst.
        */

        particleCounter++;

        if (particleCounter % 6 === 0) {
            createSparkBurst(mouseX, mouseY);
        }

        lastX = mouseX;
        lastY = mouseY;
    }

});


function createParticle(x, y) {

    const particle =
        document.createElement("span");

    particle.className =
        "cursor-particle";

    particle.style.left = x + "px";
    particle.style.top = y + "px";


    const angle =
        Math.random() * Math.PI * 2;

    const distance =
        12 + Math.random() * 30;


    particle.style.setProperty(
        "--move-x",
        Math.cos(angle) * distance + "px"
    );

    particle.style.setProperty(
        "--move-y",
        Math.sin(angle) * distance + "px"
    );


    const size =
        3 + Math.random() * 4;

    particle.style.width =
        size + "px";

    particle.style.height =
        size + "px";


    document.body.appendChild(particle);


    setTimeout(() => {
        particle.remove();
    }, 800);
}


function createSparkBurst(x, y) {

    for (let i = 0; i < 4; i++) {

        const spark =
            document.createElement("span");

        spark.className =
            "cursor-spark";

        spark.style.left = x + "px";
        spark.style.top = y + "px";


        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            15 + Math.random() * 28;


        spark.style.setProperty(
            "--spark-x",
            Math.cos(angle) * distance + "px"
        );

        spark.style.setProperty(
            "--spark-y",
            Math.sin(angle) * distance + "px"
        );


        document.body.appendChild(spark);


        setTimeout(() => {
            spark.remove();
        }, 600);
    }
}


/* Bigger glow on interactive elements */

document
    .querySelectorAll("a, button")
    .forEach((element) => {

        element.addEventListener(
            "mouseenter",
            () => {
                glow.style.width = "250px";
                glow.style.height = "250px";
            }
        );

        element.addEventListener(
            "mouseleave",
            () => {
                glow.style.width = "180px";
                glow.style.height = "180px";
            }
        );

    });