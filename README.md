# Photo Gallery

A beautiful and feature-rich web application for managing your photo collection. Perfect for organizing daily life photos, landscapes, nature shots, and more.

## Features

### Photo Management
- 📸 **Easy Upload**: Drag & drop or click to upload multiple photos
- 🏷️ **Categorization**: Organize photos by categories (Nature, Landscape, Daily, Food, Travel, Pets, etc.)
- 🔖 **Tags**: Add custom tags for better organization
- 📝 **Descriptions**: Add titles and descriptions to your photos
- 📅 **Date Tracking**: Record and filter by photo dates

### Viewing Options
- 🎨 **Multiple Views**: Switch between Grid and List views
- 🔍 **Smart Search**: Search by title, tags, or description
- 🎯 **Advanced Filtering**: Filter by category and date
- 🖼️ **Lightbox Modal**: View photos in full screen with navigation
- ⌨️ **Keyboard Navigation**: Use arrow keys to navigate photos in modal view

### Data Management
- 💾 **Local Storage**: All photos saved in browser's localStorage
- 📥 **Download**: Download individual photos
- 🗑️ **Delete**: Remove unwanted photos
- 📊 **Statistics**: Track total and filtered photo counts

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/woohyee/my-laundry-photo.git
   ```

2. Navigate to the project directory:
   ```bash
   cd my-laundry-photo
   ```

3. Open `index.html` in your web browser:
   ```bash
   # On macOS
   open index.html

   # On Linux
   xdg-open index.html

   # On Windows
   start index.html
   ```

   Or use a local server (recommended):
   ```bash
   # Python 3
   python -m http.server 8000

   # Node.js (with http-server)
   npx http-server
   ```

## Usage

### Uploading Photos

1. Fill in the photo information:
   - **Title**: Give your photo a meaningful title
   - **Category**: Select from predefined categories
   - **Date**: Set the photo date (defaults to today)
   - **Tags**: Add comma-separated tags (e.g., "sunset, mountain, hiking")
   - **Description**: Add a detailed description

2. Click the upload area or drag & drop your photos
3. Preview your selected photos
4. Click "Upload" to add them to your gallery

### Viewing Photos

- Click any photo to view it in full screen
- Use arrow buttons or keyboard arrows (←/→) to navigate
- Press ESC to close the modal view
- Click "Download" to save a photo
- Click "Delete" to remove a photo

### Searching and Filtering

- Use the search box to find photos by title or tags
- Select a category from the dropdown
- Choose a specific date to filter
- Click "Clear Filters" to reset all filters

## Project Structure

```
my-laundry-photo/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Stylesheet
├── js/
│   └── app.js          # JavaScript application logic
├── LICENSE             # MIT License
└── README.md           # This file
```

## Technologies Used

- **HTML5**: Semantic markup and modern APIs
- **CSS3**: Responsive design with Grid and Flexbox
- **JavaScript (ES6+)**: Modern JavaScript with classes and modules
- **LocalStorage API**: Client-side data persistence

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## Features in Detail

### Responsive Design
The gallery is fully responsive and works seamlessly on:
- Desktop computers
- Tablets
- Mobile phones

### Data Persistence
All photos are stored in your browser's localStorage, which means:
- No server required
- Fast performance
- Privacy-focused (data stays on your device)
- Limited by browser storage quota (~5-10MB)

### Keyboard Shortcuts (in modal view)
- `←` Previous photo
- `→` Next photo
- `ESC` Close modal

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with vanilla JavaScript (no frameworks required)
- Icons: Unicode emoji characters
- Design inspired by modern photo gallery applications
