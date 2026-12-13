let qrGenerator = null;
let currentTitle = "";

function generateQR() {

    const text = document.getElementById("qrText").value.trim();

    currentTitle = document.getElementById("qrTitle").value.trim();

    if (!text) {
        alert("Please enter text or URL!");
        return;
    }

    if (typeof QRCode === "undefined") {
        alert("QR library failed to load. Please check your internet connection and reload the page.");
        return;
    }

    const qrDiv = document.getElementById("qrcode");
    const titleDisplay = document.getElementById("qrTitleDisplay");

    qrDiv.innerHTML = "";
    qrDiv.style.display = "block";

    titleDisplay.textContent = currentTitle;

    // Generate QR code
    try {
        qrGenerator = new QRCode(qrDiv, {
            text: text,
            width: 250,
            height: 250,
            colorDark: "#000000",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    } catch (error) {
        console.error(error);
        alert("Unable to generate QR code!");
        qrGenerator = null;
    }
}


function downloadQR() {

    if (!qrGenerator) {
        alert("Please generate a QR code first!");
        return;
    }

    const qrDiv = document.getElementById("qrcode");

    const qrImage = qrDiv.querySelector("img");
    const qrCanvas = qrDiv.querySelector("canvas");

    const padding = 20;
    const titleFontSize = 28;
    const titleHeight = currentTitle ? 65 : 10;

    const downloadCanvas = document.createElement("canvas");

    downloadCanvas.width = 250 + padding * 2;
    downloadCanvas.height = 250 + padding * 2 + titleHeight;

    const ctx = downloadCanvas.getContext("2d");

    // White background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, downloadCanvas.width, downloadCanvas.height);

    function finishDownload(source) {

        // Draw QR code
        ctx.drawImage(source, padding, padding, 250, 250);

        // Draw larger title below QR
        if (currentTitle) {

            ctx.fillStyle = "#222222";
            ctx.font = `bold ${titleFontSize}px Arial`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.fillText(
                currentTitle,
                downloadCanvas.width / 2,
                250 + padding + 32
            );
        }

        // Download PNG
        const link = document.createElement("a");
        link.download = "qr.png";
        link.href = downloadCanvas.toDataURL("image/png");
        link.click();
    }

    if (qrCanvas) {
        finishDownload(qrCanvas);
    } 
    else if (qrImage && qrImage.complete) {
        finishDownload(qrImage);
    } 
    else if (qrImage) {
        qrImage.onload = function () {
            finishDownload(qrImage);
        };
    } 
    else {
        alert("QR code is not ready. Please generate it again.");
    }
}
