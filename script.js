const webcam = document.getElementById("webcam");

const status = document.getElementById("status");

const startButton = document.getElementById("startCamera");

startButton.addEventListener("click", iniciarCamara);

async function iniciarCamara(){

    try{

        status.textContent = "🟡 Solicitando permisos...";

        const stream = await navigator.mediaDevices.getUserMedia({

            video:true,

            audio:false

        });

        webcam.srcObject = stream;
        startButton.disabled = true;
        startButton.textContent = "Cámara iniciada";
        status.textContent = "🟢 Cámara iniciada correctamente.";

    }

    catch(error){

        console.error(error);

        status.textContent = "🔴 No fue posible acceder a la cámara.";

    }

}