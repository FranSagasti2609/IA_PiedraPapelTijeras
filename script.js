let model,webcam,maxPredictions;

const status=document.getElementById("status");
const prediction=document.getElementById("prediction");
const confidence=document.getElementById("confidence");

document.getElementById("btnLoad").addEventListener("click",init);

async function init(){

    try{

        let URL=document.getElementById("modelURL").value.trim();

        if(URL===""){
            status.textContent="🔴 Ingresa una URL.";
            return;
        }

        if(!URL.endsWith("/")) URL+="/";

        status.textContent="🟡 Cargando modelo...";

        const modelURL=URL+"model.json";
        const metadataURL=URL+"metadata.json";

        model=await tmImage.load(modelURL,metadataURL);

        maxPredictions=model.getTotalClasses();

        status.textContent="🟡 Iniciando cámara...";

        webcam=new tmImage.Webcam(400,300,true);

        await webcam.setup();

        await webcam.play();

        window.requestAnimationFrame(loop);

        const container=document.getElementById("webcam-container");
        container.innerHTML="";
        container.appendChild(webcam.canvas);

        status.textContent="🟢 Modelo y cámara listos.";

    }

    catch(error){

        console.error(error);

        status.textContent="🔴 Error: "+error.message;

    }

}

async function loop(){

    webcam.update();

    await predict();

    window.requestAnimationFrame(loop);

}

async function predict(){

    const predictionArray=await model.predict(webcam.canvas);

    predictionArray.sort((a,b)=>b.probability-a.probability);

    prediction.textContent=predictionArray[0].className;

    confidence.textContent=(predictionArray[0].probability*100).toFixed(1)+" %";

}
