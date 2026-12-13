<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>QR Code Generator</title>

    <link rel="stylesheet" href="qr.css">
</head>

<body>

    <div class="container">

        <h1>QR Code Generator</h1>

        <!-- QR Code Title -->
        <input
            type="text"
            id="qrTitle"
            placeholder="Enter QR Code Title"
        >

        <!-- QR Code Details -->
        <input
            type="text"
            id="qrText"
            placeholder="Enter text or URL"
        >

        <!-- Buttons -->
        <div class="buttons">
            <button onclick="generateQR()">Generate QR</button>
            <button onclick="downloadQR()">Download QR</button>
        </div>

        <!-- QR Code -->
        <div id="qrcode"></div>

        <!-- Title Display -->
        <div id="qrTitleDisplay"></div>

    </div>

    <!-- QRCode Library -->
    <script src="https://cdn.jsdelivr.net/npm/qrcode/build/qrcode.min.js"></script>

    <!-- JavaScript -->
    <script src="qr.js"></script>

</body>
</html>
