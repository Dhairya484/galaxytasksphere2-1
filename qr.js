let qrCanvas;

function generateQR() {
    const text = document.getElementById('qrText').value.trim();
    if (!text) return alert("Please enter text or URL!");

    const qrDiv = document.getElementById('qrcode');
    qrDiv.innerHTML = ""; // clear previous QR

    // Create a canvas
    qrCanvas = document.createElement('canvas');

    // Generate QR code on canvas
    QRCode.toCanvas(qrCanvas, text, { 
        errorCorrectionLevel: 'H', 
        color: { dark: '#000000', light: '#ffffff' } 
    }, function (error) {
        if (error) console.error(error);
        qrDiv.appendChild(qrCanvas);
    });
}

function downloadQR() {
    if (!qrCanvas) return alert("Generate QR first!");

    // Convert canvas to PNG and download
    const link = document.createElement('a');
    link.download = 'qr.png';
    link.href = qrCanvas.toDataURL('image/png');
    link.click();
}
