document.getElementById('start-camera').addEventListener('click', async () => {
    const video = document.getElementById('video');
    const canvas = document.getElementById('canvas');
    const cameraSection = document.getElementById('camera-section');

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
            // Start the camera stream
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            video.srcObject = stream;
            cameraSection.style.display = 'block';

            // Automatically capture the image after 3 seconds
            setTimeout(async () => {
                const context = canvas.getContext('2d');
                canvas.style.display = 'block';
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                const imageData = canvas.toDataURL('image/png');

                // Vision API setup
                const apiKey = 'AIzaSyBi5kWIzYw2aWga3mFvOsjj80-E-eiOJI4';
                const apiUrl = `https://vision.googleapis.com/v1/images:annotate?key=${apiKey}`;
                
                const requestBody = {
                    requests: [
                        {
                            image: {
                                content: imageData.split(',')[1]  // Base64 image data
                            },
                            features: [
                                {
                                    type: 'FACE_DETECTION'
                                }
                            ]
                        }
                    ]
                };

                try {
                    const response = await fetch(apiUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(requestBody)
                    });

                    const result = await response.json();
                    const faceAnnotations = result.responses[0].faceAnnotations;

                    if (faceAnnotations && faceAnnotations.length > 0) {
                        const joyLikelihood = faceAnnotations[0].joyLikelihood;
                        const sorrowLikelihood = faceAnnotations[0].sorrowLikelihood;

                        let emotion = 'neutral'; // Default fallback

                        if (joyLikelihood === 'VERY_LIKELY' || joyLikelihood === 'LIKELY') {
                            emotion = 'happy';
                        } else if (sorrowLikelihood === 'VERY_LIKELY' || sorrowLikelihood === 'LIKELY') {
                            emotion = 'sad';
                        }

                        // Redirect to the respective playlist page
                        window.location.href = `${emotion}.html`;
                    } else {
                        alert('No faces detected. Please try again.');
                    }

                } catch (error) {
                    alert('Error processing the image: ' + error.message);
                }

            }, 3000);

        } catch (error) {
            alert('Error accessing the camera: ' + error.message);
        }
    } else {
        alert('Camera not supported in this browser.');
    }
});
