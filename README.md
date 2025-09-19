# PDF Generator Sample Project

A comprehensive sample project demonstrating how to generate various types of PDF documents using the [jsPDF](https://github.com/parallax/jsPDF) library.

## Features

This project showcases different PDF generation capabilities:

- ✅ **Basic Text PDF** - Simple text document generation
- ✅ **Form Data PDF** - Generate PDFs from form inputs
- ✅ **Table PDF** - Create structured data tables
- ✅ **Invoice PDF** - Professional invoice generation
- ✅ **Multi-page PDF** - Documents with multiple pages
- ✅ **Graphics PDF** - Shapes, lines, and visual elements

## Project Structure

```
pdf-generator/
├── index.html          # Main HTML interface
├── package.json         # Node.js dependencies
├── css/
│   └── style.css       # Stylesheet for the interface
├── js/
│   └── app.js          # Main JavaScript application
├── assets/             # Static assets (images, etc.)
└── node_modules/       # Dependencies (after npm install)
```

## Installation

1. **Clone or download this project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   
   Or alternatively:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to the provided local server URL (typically `http://localhost:8080` or `http://127.0.0.1:8080`)

## Usage

### Running the Application

1. Open `index.html` in your web browser (or use the development server)
2. Fill out the forms for different PDF types
3. Click the respective "Generate" buttons to create and download PDFs

### PDF Types Available

#### 1. Basic Text PDF
- Enter any text in the textarea
- Generates a simple PDF with formatted text
- Includes timestamp and basic styling

#### 2. Form Data PDF
- Fill out contact information (name, email, phone, message)
- Creates a formatted contact form submission PDF
- Professional layout with labeled fields

#### 3. Table PDF
- No input required - uses sample sales data
- Demonstrates table creation with headers and borders
- Includes calculated totals

#### 4. Invoice PDF
- Enter invoice number, client name, and date
- Generates a complete invoice with:
  - Company and client information
  - Itemized services
  - Tax calculations
  - Professional formatting

#### 5. Multi-page PDF
- No input required
- Creates a 4-page document with:
  - Table of contents
  - Multiple sections
  - Page numbering
  - Consistent formatting

#### 6. Graphics PDF
- No input required
- Demonstrates drawing capabilities:
  - Rectangles (filled, outlined, both)
  - Circles with different styles
  - Lines and shapes
  - Gradient effects
  - Color variations

## Code Examples

### Basic Text PDF Generation

```javascript
function generateTextPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text('My Document', 20, 30);
    
    // Add content
    doc.setFontSize(12);
    doc.text('Hello World!', 20, 50);
    
    // Save the PDF
    doc.save('my-document.pdf');
}
```

### Table Generation

```javascript
// Sample table data
const tableData = [
    ['Header 1', 'Header 2', 'Header 3'],
    ['Row 1 Col 1', 'Row 1 Col 2', 'Row 1 Col 3'],
    ['Row 2 Col 1', 'Row 2 Col 2', 'Row 2 Col 3']
];

// Draw table with borders and styling
tableData.forEach((row, rowIndex) => {
    row.forEach((cell, cellIndex) => {
        // Draw cell border
        doc.rect(x, y, width, height, 'S');
        // Add text
        doc.text(cell, x + 2, y + 7);
    });
});
```

### Adding Graphics

```javascript
// Draw filled rectangle
doc.setFillColor(255, 0, 0); // Red
doc.rect(20, 50, 40, 30, 'F');

// Draw circle
doc.circle(100, 120, 15, 'S');

// Draw line
doc.line(20, 160, 180, 160);
```

## API Reference

### Key jsPDF Methods Used

- `new jsPDF()` - Create new PDF document
- `doc.text(text, x, y)` - Add text at position
- `doc.setFontSize(size)` - Set font size
- `doc.setFont(family, style)` - Set font family and style
- `doc.rect(x, y, width, height, style)` - Draw rectangle
- `doc.circle(x, y, radius, style)` - Draw circle
- `doc.line(x1, y1, x2, y2)` - Draw line
- `doc.addPage()` - Add new page
- `doc.save(filename)` - Download PDF file
- `doc.splitTextToSize(text, maxWidth)` - Split text for wrapping

### Style Options

- `'F'` - Filled shape
- `'S'` - Stroked (outline) shape
- `'FD'` - Filled and stroked shape

## Browser Compatibility

This project works in all modern browsers that support:
- ES6 JavaScript features
- HTML5
- CSS3

### Tested Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Dependencies

- **jsPDF** (^2.5.1) - Core PDF generation library
- **live-server** (^1.2.2) - Development server
- **serve** (^14.2.1) - Production server

## Development

### Adding New PDF Types

1. Add a new section to `index.html` with appropriate form fields
2. Create a new function in `js/app.js` following the existing pattern
3. Add styling in `css/style.css` if needed
4. Update this README with the new feature

### Customization

You can customize:
- **Colors**: Modify the color scheme in `style.css`
- **Fonts**: Change font families and sizes in the JavaScript functions
- **Layout**: Adjust positioning and spacing in the PDF generation functions
- **Content**: Modify sample data and text content

## Troubleshooting

### Common Issues

1. **PDF not downloading**
   - Check browser console for JavaScript errors
   - Ensure jsPDF library is loaded properly
   - Verify browser allows file downloads

2. **Styling issues**
   - Clear browser cache
   - Check CSS file path in HTML
   - Verify responsive design on different screen sizes

3. **Text not appearing**
   - Check text positioning (x, y coordinates)
   - Verify font size is set appropriately
   - Ensure text fits within page boundaries

### Debug Mode

To enable debug logging, add this to your JavaScript:

```javascript
// Add at the top of app.js
console.log('jsPDF loaded:', typeof window.jspdf !== 'undefined');
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License. See the `package.json` file for details.

## Resources

- [jsPDF Documentation](https://rawgit.com/MrRio/jsPDF/master/docs/)
- [jsPDF GitHub Repository](https://github.com/parallax/jsPDF)
- [PDF Reference Manual](https://www.adobe.com/content/dam/acom/en/devnet/pdf/pdfs/PDF32000_2008.pdf)

## Support

For issues related to this sample project, please check:
1. Browser console for errors
2. jsPDF documentation for API changes
3. This README for troubleshooting steps

For jsPDF-specific issues, refer to the [official jsPDF repository](https://github.com/parallax/jsPDF/issues).