// PDF Generator Application using jsPDF
// Make sure jsPDF is loaded globally

// Initialize jsPDF when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set current date for invoice
    const today = new Date();
    const dateInput = document.getElementById('invoiceDate');
    if (dateInput) {
        dateInput.value = today.toISOString().split('T')[0];
    }
});

/**
 * Generate a basic text PDF
 */
function generateTextPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const text = document.getElementById('textInput').value || 'Hello World! This is a sample PDF.';
    
    // Add title
    doc.setFontSize(20);
    doc.text('Text PDF Sample', 20, 30);
    
    // Add content
    doc.setFontSize(12);
    const splitText = doc.splitTextToSize(text, 170);
    doc.text(splitText, 20, 50);
    
    // Add timestamp
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 280);
    
    // Save the PDF
    doc.save('text-sample.pdf');
}

/**
 * Generate a PDF from form data
 */
function generateFormPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get form data
    const name = document.getElementById('userName').value || 'N/A';
    const email = document.getElementById('userEmail').value || 'N/A';
    const phone = document.getElementById('userPhone').value || 'N/A';
    const message = document.getElementById('userMessage').value || 'N/A';
    
    // Title
    doc.setFontSize(20);
    doc.text('Contact Form Submission', 20, 30);
    
    // Form data
    doc.setFontSize(12);
    let yPos = 50;
    
    doc.setFont(undefined, 'bold');
    doc.text('Name:', 20, yPos);
    doc.setFont(undefined, 'normal');
    doc.text(name, 50, yPos);
    yPos += 15;
    
    doc.setFont(undefined, 'bold');
    doc.text('Email:', 20, yPos);
    doc.setFont(undefined, 'normal');
    doc.text(email, 50, yPos);
    yPos += 15;
    
    doc.setFont(undefined, 'bold');
    doc.text('Phone:', 20, yPos);
    doc.setFont(undefined, 'normal');
    doc.text(phone, 50, yPos);
    yPos += 20;
    
    doc.setFont(undefined, 'bold');
    doc.text('Message:', 20, yPos);
    yPos += 10;
    doc.setFont(undefined, 'normal');
    const splitMessage = doc.splitTextToSize(message, 170);
    doc.text(splitMessage, 20, yPos);
    
    // Footer
    doc.setFontSize(10);
    doc.text(`Submitted on: ${new Date().toLocaleString()}`, 20, 280);
    
    doc.save('form-submission.pdf');
}

/**
 * Generate a PDF with a table
 */
function generateTablePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(20);
    doc.text('Sales Report', 20, 30);
    
    // Sample data
    const tableData = [
        ['Product', 'Quantity', 'Price', 'Total'],
        ['Laptop', '2', '$999.99', '$1999.98'],
        ['Mouse', '5', '$29.99', '$149.95'],
        ['Keyboard', '3', '$79.99', '$239.97'],
        ['Monitor', '1', '$299.99', '$299.99'],
        ['Headphones', '4', '$149.99', '$599.96']
    ];
    
    // Table styling
    let yPos = 50;
    const cellHeight = 10;
    const cellWidths = [60, 30, 40, 40];
    
    // Draw table
    tableData.forEach((row, rowIndex) => {
        let xPos = 20;
        
        // Header row styling
        if (rowIndex === 0) {
            doc.setFillColor(200, 200, 200);
            doc.setFont(undefined, 'bold');
        } else {
            doc.setFillColor(255, 255, 255);
            doc.setFont(undefined, 'normal');
        }
        
        row.forEach((cell, cellIndex) => {
            // Draw cell border
            doc.rect(xPos, yPos, cellWidths[cellIndex], cellHeight, rowIndex === 0 ? 'FD' : 'S');
            
            // Add text
            doc.text(cell, xPos + 2, yPos + 7);
            xPos += cellWidths[cellIndex];
        });
        
        yPos += cellHeight;
    });
    
    // Calculate total
    doc.setFont(undefined, 'bold');
    doc.text('Grand Total: $3289.85', 130, yPos + 20);
    
    // Footer
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 280);
    
    doc.save('sales-report.pdf');
}

/**
 * Generate an invoice PDF
 */
function generateInvoicePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get form data
    const invoiceNumber = document.getElementById('invoiceNumber').value || 'INV-001';
    const clientName = document.getElementById('clientName').value || 'Sample Client';
    const invoiceDate = document.getElementById('invoiceDate').value || new Date().toISOString().split('T')[0];
    
    // Header
    doc.setFontSize(24);
    doc.text('INVOICE', 20, 30);
    
    // Invoice details
    doc.setFontSize(12);
    doc.text(`Invoice #: ${invoiceNumber}`, 20, 50);
    doc.text(`Date: ${invoiceDate}`, 20, 65);
    doc.text(`Due Date: ${new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}`, 20, 80);
    
    // Billing information
    doc.setFont(undefined, 'bold');
    doc.text('Bill To:', 20, 100);
    doc.setFont(undefined, 'normal');
    doc.text(clientName, 20, 115);
    doc.text('123 Client Street', 20, 130);
    doc.text('Client City, ST 12345', 20, 145);
    
    // Company information
    doc.setFont(undefined, 'bold');
    doc.text('From:', 120, 100);
    doc.setFont(undefined, 'normal');
    doc.text('Your Company Name', 120, 115);
    doc.text('456 Your Street', 120, 130);
    doc.text('Your City, ST 67890', 120, 145);
    
    // Invoice items
    const items = [
        ['Description', 'Qty', 'Rate', 'Amount'],
        ['Web Development Services', '40', '$100.00', '$4,000.00'],
        ['UI/UX Design', '20', '$85.00', '$1,700.00'],
        ['Project Management', '10', '$75.00', '$750.00']
    ];
    
    let yPos = 170;
    const cellHeight = 12;
    const cellWidths = [80, 20, 30, 40];
    
    items.forEach((row, rowIndex) => {
        let xPos = 20;
        
        if (rowIndex === 0) {
            doc.setFillColor(230, 230, 230);
            doc.setFont(undefined, 'bold');
        } else {
            doc.setFillColor(255, 255, 255);
            doc.setFont(undefined, 'normal');
        }
        
        row.forEach((cell, cellIndex) => {
            doc.rect(xPos, yPos, cellWidths[cellIndex], cellHeight, rowIndex === 0 ? 'FD' : 'S');
            doc.text(cell, xPos + 2, yPos + 8);
            xPos += cellWidths[cellIndex];
        });
        
        yPos += cellHeight;
    });
    
    // Totals
    doc.setFont(undefined, 'bold');
    doc.text('Subtotal: $6,450.00', 120, yPos + 20);
    doc.text('Tax (8%): $516.00', 120, yPos + 35);
    doc.text('Total: $6,966.00', 120, yPos + 50);
    
    // Payment terms
    doc.setFont(undefined, 'normal');
    doc.setFontSize(10);
    doc.text('Payment Terms: Net 30 days', 20, yPos + 70);
    doc.text('Thank you for your business!', 20, yPos + 85);
    
    doc.save(`invoice-${invoiceNumber}.pdf`);
}

/**
 * Generate a multi-page PDF
 */
function generateMultiPagePDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Page 1 - Title Page
    doc.setFontSize(24);
    doc.text('Multi-Page Document', 20, 50);
    
    doc.setFontSize(16);
    doc.text('Table of Contents', 20, 80);
    
    doc.setFontSize(12);
    doc.text('1. Introduction ............................ 2', 30, 100);
    doc.text('2. Content .............................. 3', 30, 115);
    doc.text('3. Conclusion ........................... 4', 30, 130);
    
    // Page footer
    doc.setFontSize(10);
    doc.text('Page 1', 180, 280);
    
    // Page 2 - Introduction
    doc.addPage();
    doc.setFontSize(18);
    doc.text('1. Introduction', 20, 30);
    
    doc.setFontSize(12);
    const introText = 'This is a sample multi-page PDF document created using jsPDF. This library allows you to generate PDF documents entirely in the browser using JavaScript. It supports various features including text, images, shapes, and multi-page documents.';
    const splitIntro = doc.splitTextToSize(introText, 170);
    doc.text(splitIntro, 20, 50);
    
    doc.text('Page 2', 180, 280);
    
    // Page 3 - Content
    doc.addPage();
    doc.setFontSize(18);
    doc.text('2. Content', 20, 30);
    
    doc.setFontSize(12);
    const contentText = 'Here you can add any content you need. The jsPDF library supports various formatting options, including different fonts, sizes, colors, and positioning. You can also add images, tables, and shapes to make your documents more visually appealing.';
    const splitContent = doc.splitTextToSize(contentText, 170);
    doc.text(splitContent, 20, 50);
    
    // Add some bullet points
    doc.text('Key Features:', 20, 100);
    doc.text('• Text formatting and positioning', 30, 115);
    doc.text('• Multi-page support', 30, 130);
    doc.text('• Table generation', 30, 145);
    doc.text('• Shape and line drawing', 30, 160);
    doc.text('• Client-side generation', 30, 175);
    
    doc.text('Page 3', 180, 280);
    
    // Page 4 - Conclusion
    doc.addPage();
    doc.setFontSize(18);
    doc.text('3. Conclusion', 20, 30);
    
    doc.setFontSize(12);
    const conclusionText = 'jsPDF is a powerful library for generating PDF documents in web applications. It provides a comprehensive API for creating professional-looking documents without requiring server-side processing.';
    const splitConclusion = doc.splitTextToSize(conclusionText, 170);
    doc.text(splitConclusion, 20, 50);
    
    doc.text('Page 4', 180, 280);
    
    doc.save('multi-page-document.pdf');
}

/**
 * Generate a PDF with graphics and shapes
 */
function generateGraphicsPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(20);
    doc.text('Graphics and Shapes Demo', 20, 30);
    
    // Draw rectangles
    doc.setFillColor(255, 0, 0); // Red
    doc.rect(20, 50, 40, 30, 'F'); // Filled rectangle
    
    doc.setDrawColor(0, 0, 255); // Blue border
    doc.setLineWidth(2);
    doc.rect(80, 50, 40, 30, 'S'); // Stroked rectangle
    
    doc.setFillColor(0, 255, 0); // Green
    doc.rect(140, 50, 40, 30, 'FD'); // Filled and stroked
    
    // Draw circles
    doc.setFillColor(255, 255, 0); // Yellow
    doc.circle(40, 120, 15, 'F');
    
    doc.setDrawColor(255, 0, 255); // Magenta
    doc.setLineWidth(3);
    doc.circle(100, 120, 15, 'S');
    
    doc.setFillColor(0, 255, 255); // Cyan
    doc.circle(160, 120, 15, 'FD');
    
    // Draw lines
    doc.setDrawColor(0, 0, 0); // Black
    doc.setLineWidth(1);
    doc.line(20, 160, 180, 160); // Horizontal line
    doc.line(100, 170, 100, 200); // Vertical line
    
    // Draw diagonal lines
    doc.line(20, 180, 60, 220);
    doc.line(140, 180, 180, 220);
    
    // Draw triangles using lines
    doc.setLineWidth(2);
    doc.setDrawColor(128, 0, 128); // Purple
    doc.line(80, 180, 120, 180); // Base
    doc.line(80, 180, 100, 160); // Left side
    doc.line(120, 180, 100, 160); // Right side
    
    // Add labels
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text('Rectangles', 20, 45);
    doc.text('Circles', 20, 105);
    doc.text('Lines & Shapes', 20, 175);
    
    // Add gradient effect simulation with multiple rectangles
    doc.setFontSize(12);
    doc.text('Gradient Effect:', 20, 240);
    
    for (let i = 0; i < 20; i++) {
        const grayValue = 255 - (i * 12);
        doc.setFillColor(grayValue, grayValue, grayValue);
        doc.rect(20 + (i * 5), 250, 5, 20, 'F');
    }
    
    doc.save('graphics-demo.pdf');
}

// Utility function to show success message
function showMessage(message) {
    // Create a temporary message element
    const messageDiv = document.createElement('div');
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        font-family: Arial, sans-serif;
    `;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        document.body.removeChild(messageDiv);
    }, 3000);
}