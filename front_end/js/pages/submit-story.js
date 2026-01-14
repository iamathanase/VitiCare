/* ============================================
   SUBMIT STORY PAGE - VITICARE
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('story-form');
    const storyTextarea = document.getElementById('story');
    const charCount = document.getElementById('char-count');
    const photoInput = document.getElementById('photo');
    const uploadArea = document.getElementById('upload-area');
    const previewContainer = document.getElementById('preview-container');
    const photoPreview = document.getElementById('photo-preview');
    const removePhotoBtn = document.getElementById('remove-photo');

    // Character count
    if (storyTextarea && charCount) {
        storyTextarea.addEventListener('input', () => {
            const count = storyTextarea.value.length;
            charCount.textContent = count;
            
            if (count > 2000) {
                charCount.style.color = 'var(--error)';
            } else if (count > 1800) {
                charCount.style.color = 'var(--warning)';
            } else {
                charCount.style.color = '';
            }
        });
    }

    // Photo upload handling
    if (photoInput && uploadArea) {
        // Click to upload
        uploadArea.addEventListener('click', () => {
            photoInput.click();
        });

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleFile(files[0]);
            }
        });

        // File input change
        photoInput.addEventListener('change', () => {
            if (photoInput.files.length > 0) {
                handleFile(photoInput.files[0]);
            }
        });

        // Remove photo
        if (removePhotoBtn) {
            removePhotoBtn.addEventListener('click', () => {
                photoInput.value = '';
                previewContainer.style.display = 'none';
                uploadArea.style.display = 'flex';
            });
        }
    }

    function handleFile(file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
            showToast('Please upload an image file', 'error');
            return;
        }

        // Validate file size (5MB)
        if (file.size > 5 * 1024 * 1024) {
            showToast('Image must be less than 5MB', 'error');
            return;
        }

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            photoPreview.src = e.target.result;
            previewContainer.style.display = 'inline-block';
            uploadArea.style.display = 'none';
        };
        reader.readAsDataURL(file);
    }

    // Form submission
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Validate story length
            if (storyTextarea.value.length > 2000) {
                showToast('Story must be 2000 characters or less', 'error');
                return;
            }

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="20"></circle>
                </svg>
                Submitting...
            `;

            try {
                const formData = new FormData(form);
                
                const response = await fetch(form.action, {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                if (result.success) {
                    showToast('Thank you for sharing your story!', 'success');
                    form.reset();
                    previewContainer.style.display = 'none';
                    uploadArea.style.display = 'flex';
                    charCount.textContent = '0';
                    
                    // Redirect after delay
                    setTimeout(() => {
                        window.location.href = 'stories.html';
                    }, 2000);
                } else {
                    showToast(result.message || 'Something went wrong', 'error');
                }
            } catch (error) {
                console.error('Submission error:', error);
                showToast('Unable to submit. Please try again.', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    }

    // Toast helper
    function showToast(message, type = 'info') {
        if (typeof Toast !== 'undefined') {
            Toast.show(message, type);
        } else {
            alert(message);
        }
    }
});
