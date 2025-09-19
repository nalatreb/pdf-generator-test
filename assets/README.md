<!-- This is a placeholder for a sample image -->
<!-- In a real project, you would place actual image files here -->
<!-- For example: logo.png, sample.jpg, etc. -->

Sample Images Directory
======================

This directory is intended for static assets like images that can be embedded in PDFs.

To add image support to your PDF generation:

1. Place image files in this directory
2. Use jsPDF's addImage() method:

```javascript
// Example of adding an image to PDF
const img = new Image();
img.onload = function() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);
    const imgData = canvas.toDataURL('image/jpeg');
    
    doc.addImage(imgData, 'JPEG', 15, 40, 180, 160);
    doc.save('document-with-image.pdf');
};
img.src = 'assets/your-image.jpg';
```

Supported image formats:
- JPEG
- PNG
- GIF (static)