let currentStream;
let useRearCamera = true;

async function startCamera() {
    if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
    }

    const constraints = {
        video: {
            facingMode: useRearCamera ? "environment" : "user"
        }
    };

    try {
        currentStream = await navigator.mediaDevices.getUserMedia(constraints);
        document.getElementById('webcam').srcObject = currentStream;
    } catch (err) {
        console.error("Error akses kamera: ", err);
    }
}

// Button Switch Camera
document.getElementById('switch-camera').addEventListener('click', () => {
    useRearCamera = !useRearCamera;
    startCamera();
});