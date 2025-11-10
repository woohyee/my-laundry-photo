// Photo Gallery Application
class PhotoGallery {
    constructor() {
        this.photos = this.loadPhotos();
        this.currentPhotoIndex = 0;
        this.selectedFiles = [];
        this.currentView = 'grid';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderGallery();
        this.updateStats();
        this.setDefaultDate();
    }

    // Initialize all event listeners
    setupEventListeners() {
        // Upload area events
        const uploadArea = document.getElementById('uploadArea');
        const photoUpload = document.getElementById('photoUpload');

        uploadArea.addEventListener('click', () => photoUpload.click());
        photoUpload.addEventListener('change', (e) => this.handleFileSelect(e));

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            this.handleFileSelect(e);
        });

        // Form submit
        document.getElementById('photoForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.uploadPhotos();
        });

        // Search and filter
        document.getElementById('searchInput').addEventListener('input', () => this.filterPhotos());
        document.getElementById('categoryFilter').addEventListener('change', () => this.filterPhotos());
        document.getElementById('filterDate').addEventListener('change', () => this.filterPhotos());
        document.getElementById('clearFilter').addEventListener('click', () => this.clearFilters());

        // View toggle
        document.getElementById('gridView').addEventListener('click', () => this.setView('grid'));
        document.getElementById('listView').addEventListener('click', () => this.setView('list'));

        // Modal events
        document.querySelector('.close').addEventListener('click', () => this.closeModal());
        document.getElementById('deletePhoto').addEventListener('click', () => this.deleteCurrentPhoto());
        document.getElementById('downloadPhoto').addEventListener('click', () => this.downloadCurrentPhoto());
        document.getElementById('prevPhoto').addEventListener('click', () => this.navigatePhoto(-1));
        document.getElementById('nextPhoto').addEventListener('click', () => this.navigatePhoto(1));

        // Close modal on outside click
        document.getElementById('photoModal').addEventListener('click', (e) => {
            if (e.target.id === 'photoModal') {
                this.closeModal();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            const modal = document.getElementById('photoModal');
            if (modal.classList.contains('show')) {
                if (e.key === 'Escape') this.closeModal();
                if (e.key === 'ArrowLeft') this.navigatePhoto(-1);
                if (e.key === 'ArrowRight') this.navigatePhoto(1);
            }
        });
    }

    // Set default date to today
    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('photoDate').value = today;
    }

    // Handle file selection
    handleFileSelect(e) {
        const files = e.target.files || e.dataTransfer.files;
        this.selectedFiles = Array.from(files);
        this.showPreview();
    }

    // Show preview of selected files
    showPreview() {
        const previewArea = document.getElementById('previewArea');
        previewArea.innerHTML = '';

        this.selectedFiles.forEach((file, index) => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const preview = document.createElement('div');
                    preview.className = 'preview-item';
                    preview.innerHTML = `
                        <img src="${e.target.result}" alt="Preview">
                        <button class="remove-preview" onclick="gallery.removePreview(${index})">×</button>
                    `;
                    previewArea.appendChild(preview);
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Remove preview item
    removePreview(index) {
        this.selectedFiles.splice(index, 1);
        this.showPreview();
    }

    // Upload photos
    uploadPhotos() {
        if (this.selectedFiles.length === 0) {
            alert('사진을 선택해주세요.');
            return;
        }

        const title = document.getElementById('photoTitle').value || '제목 없음';
        const category = document.getElementById('photoCategory').value;
        const date = document.getElementById('photoDate').value;
        const tags = document.getElementById('photoTags').value;
        const description = document.getElementById('photoDescription').value;

        this.selectedFiles.forEach((file) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const photo = {
                    id: Date.now() + Math.random(),
                    title: this.selectedFiles.length > 1 ? `${title} (${this.photos.length + 1})` : title,
                    category,
                    date,
                    tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
                    description,
                    image: e.target.result,
                    uploadDate: new Date().toISOString()
                };

                this.photos.unshift(photo);
                this.savePhotos();
                this.renderGallery();
                this.updateStats();
            };
            reader.readAsDataURL(file);
        });

        // Reset form
        document.getElementById('photoForm').reset();
        this.selectedFiles = [];
        document.getElementById('previewArea').innerHTML = '';
        this.setDefaultDate();

        alert('사진이 업로드되었습니다!');
    }

    // Render gallery
    renderGallery(photosToRender = null) {
        const gallery = document.getElementById('gallery');
        const emptyState = document.getElementById('emptyState');
        const photos = photosToRender || this.photos;

        if (photos.length === 0) {
            gallery.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        gallery.style.display = this.currentView === 'grid' ? 'grid' : 'flex';
        gallery.className = this.currentView === 'grid' ? 'gallery-grid' : 'gallery-list';
        emptyState.style.display = 'none';

        gallery.innerHTML = photos.map((photo, index) => `
            <div class="gallery-item" onclick="gallery.openModal(${this.photos.indexOf(photo)})">
                <img src="${photo.image}" alt="${photo.title}">
                <div class="gallery-item-info">
                    <h3>${photo.title}</h3>
                    <span class="category-badge">${this.getCategoryName(photo.category)}</span>
                    ${photo.tags.length > 0 ? `<div class="tags">${photo.tags.map(tag => `#${tag}`).join(' ')}</div>` : ''}
                    <div class="date">${this.formatDate(photo.date)}</div>
                </div>
            </div>
        `).join('');
    }

    // Get category display name
    getCategoryName(category) {
        const categories = {
            'all': '전체',
            'nature': '자연',
            'landscape': '경치',
            'daily': '일상',
            'food': '음식',
            'travel': '여행',
            'pet': '반려동물',
            'other': '기타'
        };
        return categories[category] || category;
    }

    // Format date
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
    }

    // Filter photos
    filterPhotos() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const categoryFilter = document.getElementById('categoryFilter').value;
        const dateFilter = document.getElementById('filterDate').value;

        const filtered = this.photos.filter(photo => {
            const matchesSearch = photo.title.toLowerCase().includes(searchTerm) ||
                                photo.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
                                photo.description.toLowerCase().includes(searchTerm);

            const matchesCategory = categoryFilter === 'all' || photo.category === categoryFilter;
            const matchesDate = !dateFilter || photo.date === dateFilter;

            return matchesSearch && matchesCategory && matchesDate;
        });

        this.renderGallery(filtered);
        document.getElementById('filteredPhotos').textContent = filtered.length;
    }

    // Clear filters
    clearFilters() {
        document.getElementById('searchInput').value = '';
        document.getElementById('categoryFilter').value = 'all';
        document.getElementById('filterDate').value = '';
        this.renderGallery();
        this.updateStats();
    }

    // Set view mode
    setView(view) {
        this.currentView = view;
        document.getElementById('gridView').classList.toggle('active', view === 'grid');
        document.getElementById('listView').classList.toggle('active', view === 'list');
        this.renderGallery();
    }

    // Open modal
    openModal(index) {
        this.currentPhotoIndex = index;
        const photo = this.photos[index];

        document.getElementById('modalImage').src = photo.image;
        document.getElementById('modalTitle').textContent = photo.title;
        document.getElementById('modalCategory').textContent = this.getCategoryName(photo.category);
        document.getElementById('modalDate').textContent = this.formatDate(photo.date);
        document.getElementById('modalTags').textContent = photo.tags.length > 0
            ? photo.tags.map(tag => `#${tag}`).join(' ')
            : '없음';
        document.getElementById('modalDescription').textContent = photo.description || '설명 없음';

        document.getElementById('photoModal').classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    closeModal() {
        document.getElementById('photoModal').classList.remove('show');
        document.body.style.overflow = 'auto';
    }

    // Navigate between photos in modal
    navigatePhoto(direction) {
        this.currentPhotoIndex += direction;

        if (this.currentPhotoIndex < 0) {
            this.currentPhotoIndex = this.photos.length - 1;
        } else if (this.currentPhotoIndex >= this.photos.length) {
            this.currentPhotoIndex = 0;
        }

        this.openModal(this.currentPhotoIndex);
    }

    // Delete current photo
    deleteCurrentPhoto() {
        if (confirm('이 사진을 삭제하시겠습니까?')) {
            this.photos.splice(this.currentPhotoIndex, 1);
            this.savePhotos();
            this.closeModal();
            this.renderGallery();
            this.updateStats();
        }
    }

    // Download current photo
    downloadCurrentPhoto() {
        const photo = this.photos[this.currentPhotoIndex];
        const link = document.createElement('a');
        link.href = photo.image;
        link.download = `${photo.title}.jpg`;
        link.click();
    }

    // Update stats
    updateStats() {
        document.getElementById('totalPhotos').textContent = this.photos.length;
        document.getElementById('filteredPhotos').textContent = this.photos.length;
    }

    // Save photos to localStorage
    savePhotos() {
        localStorage.setItem('photoGallery', JSON.stringify(this.photos));
    }

    // Load photos from localStorage
    loadPhotos() {
        const saved = localStorage.getItem('photoGallery');
        return saved ? JSON.parse(saved) : [];
    }
}

// Initialize gallery when DOM is ready
let gallery;
document.addEventListener('DOMContentLoaded', () => {
    gallery = new PhotoGallery();
});
