// User Name Modal Functionality
function showUserNameModal() {
    const modal = document.getElementById('userNameModal');
    if (modal) {
        modal.classList.add('show');
        document.getElementById('userNameInput').focus();
    }
}

function hideUserNameModal() {
    const modal = document.getElementById('userNameModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function saveUserName(name) {
    if (name && name.trim()) {
        const trimmedName = name.trim();
        console.log('Saving user name:', trimmedName);
        
        // IMMEDIATE UPDATE - No delay, no refresh needed
        updateAllUserNameElementsImmediately(trimmedName);
        
        // Save to localStorage
        localStorage.setItem('zencompUserName', trimmedName);
        
        // Hide modal
        hideUserNameModal();
        
        // Show success feedback
        showNameUpdateSuccess(trimmedName);
        
        // Auto refresh page after showing success message
        setTimeout(() => {
            console.log('Auto refreshing page to show updated name...');
            window.location.reload();
        }, 2000); // Refresh after 2 seconds
    }
}

function updateUserNameDisplay(name) {
    console.log('=== UPDATING USER NAME DISPLAY ===');
    console.log('New name:', name);
    
    // Method 1: Direct ID selection
    const userNameElement = document.getElementById('user-name');
    const headerUserNameElement = document.getElementById('header-user-name');
    
    console.log('Found hero element:', !!userNameElement);
    console.log('Found header element:', !!headerUserNameElement);
    
    // Method 2: Query selector as backup
    const heroUserName = document.querySelector('.hero-title #user-name');
    const headerUserName = document.querySelector('#header-user-name');
    
    console.log('Found hero element (querySelector):', !!heroUserName);
    console.log('Found header element (querySelector):', !!headerUserName);
    
    // Update hero section
    if (userNameElement) {
        updateElementWithAnimation(userNameElement, name, 'Hero section');
    } else if (heroUserName) {
        updateElementWithAnimation(heroUserName, name, 'Hero section (backup)');
    } else {
        console.error('Hero user name element not found by any method');
    }
    
    // Update header section
    if (headerUserNameElement) {
        updateElementWithAnimation(headerUserNameElement, name, 'Header section');
    } else if (headerUserName) {
        updateElementWithAnimation(headerUserName, name, 'Header section (backup)');
    } else {
        console.error('Header user name element not found by any method');
    }
    
    // Method 3: Force update all matching elements
    const allMatchingElements = document.querySelectorAll('[id*="user-name"], [id*="header-user-name"]');
    console.log('Total matching elements found:', allMatchingElements.length);
    
    allMatchingElements.forEach((element, index) => {
        console.log(`Element ${index}:`, element.id, element.tagName, element.textContent);
        if (element.textContent !== name) {
            updateElementWithAnimation(element, name, `Element ${index}`);
        }
    });
    
    console.log('=== USER NAME DISPLAY UPDATE COMPLETE ===');
}

function updateElementWithAnimation(element, newName, location) {
    console.log(`Updating ${location} with name:`, newName);
    
    // Store original styles
    const originalTransition = element.style.transition;
    const originalTransform = element.style.transform;
    const originalColor = element.style.color;
    const originalFontWeight = element.style.fontWeight;
    
    // Apply animation styles
    element.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    element.style.transform = 'scale(1.15)';
    element.style.color = '#667eea';
    element.style.fontWeight = 'bold';
    
    // Update the text content
    element.textContent = newName;
    
    console.log(`${location} updated successfully to:`, element.textContent);
    
    // Reset styles after animation
    setTimeout(() => {
        element.style.transform = 'scale(1)';
        element.style.color = 'inherit';
        element.style.fontWeight = 'normal';
        element.style.transition = originalTransition;
    }, 400);
}

function updateAllUserNameElementsImmediately(name) {
    console.log('=== IMMEDIATE UPDATE STARTED ===');
    console.log('Updating all elements to:', name);
    
    // Method 1: Direct DOM manipulation - FASTEST
    const heroElement = document.getElementById('user-name');
    const headerElement = document.getElementById('header-user-name');
    
    if (heroElement) {
        heroElement.textContent = name;
        console.log('Hero element updated immediately');
    }
    
    if (headerElement) {
        headerElement.textContent = name;
        console.log('Header element updated immediately');
    }
    
    // Method 2: Query selector - RELIABLE
    const allUserElements = document.querySelectorAll('#user-name, #header-user-name');
    allUserElements.forEach((element, index) => {
        if (element.textContent !== name) {
            element.textContent = name;
            console.log(`Element ${index} updated via querySelector`);
        }
    });
    
    // Method 3: Pattern matching - COMPREHENSIVE
    const patternElements = document.querySelectorAll('[id*="user-name"], [id*="header-user-name"]');
    patternElements.forEach((element, index) => {
        if (element.textContent !== name) {
            element.textContent = name;
            console.log(`Pattern element ${index} updated`);
        }
    });
    
    // Method 4: Text content search - FALLBACK
    const allTextElements = document.querySelectorAll('*');
    allTextElements.forEach((element) => {
        if (element.childNodes.length === 1 && element.childNodes[0].nodeType === Node.TEXT_NODE) {
            if (element.textContent === 'Guest') {
                element.textContent = name;
                console.log('Found and updated Guest text element');
            }
        }
    });
    
    console.log('=== IMMEDIATE UPDATE COMPLETE ===');
}

function verifyAndUpdateUserName(name) {
    console.log('=== VERIFICATION UPDATE ===');
    
    // Double-check all elements have the correct name
    const allElements = document.querySelectorAll('#user-name, #header-user-name');
    let allUpdated = true;
    
    allElements.forEach((element, index) => {
        if (element.textContent !== name) {
            console.log(`Element ${index} still has old name:`, element.textContent);
            element.textContent = name;
            allUpdated = false;
        }
    });
    
    if (allUpdated) {
        console.log('All elements verified and updated successfully');
    } else {
        console.log('Some elements needed re-updating');
    }
}

function showNameUpdateSuccess(name) {
    // Create a simple success message
    const successMessage = document.createElement('div');
    successMessage.className = 'name-update-success';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>Nama berhasil diubah menjadi "${name}"!</span>
    `;
    
    // Add to body
    document.body.appendChild(successMessage);
    
    // Show the message
    setTimeout(() => {
        successMessage.classList.add('show');
    }, 100);
    
    // Remove message and refresh page after 1 second
    setTimeout(() => {
        successMessage.classList.remove('show');
        setTimeout(() => {
            if (successMessage.parentNode) {
                successMessage.parentNode.removeChild(successMessage);
            }
            console.log('Auto refreshing page to show updated name...');
            window.location.reload();
        }, 300);
    }, 1000);
}

function forceUpdateUserNameElements(name) {
    // Force update all elements that display the user name
    const allUserNameElements = document.querySelectorAll('[id*="user-name"], [id*="header-user-name"]');
    
    console.log('Found elements to update:', allUserNameElements.length);
    
    allUserNameElements.forEach((element, index) => {
        console.log(`Updating element ${index}:`, element.id, element.textContent);
        
        // Force immediate text update
        element.textContent = name;
        
        // Add visual feedback
        element.style.transition = 'all 0.3s ease';
        element.style.transform = 'scale(1.1)';
        element.style.color = '#667eea';
        element.style.fontWeight = 'bold';
        
        // Reset after animation
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            element.style.color = 'inherit';
            element.style.fontWeight = 'normal';
        }, 500);
    });
    
    // Also update any other elements that might contain the user name
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const userNameSpan = heroTitle.querySelector('#user-name');
        if (userNameSpan) {
            userNameSpan.textContent = name;
            console.log('Hero title updated with new name');
        }
    }
    
    // Update header display
    const headerUserName = document.querySelector('#header-user-name');
    if (headerUserName) {
        headerUserName.textContent = name;
        console.log('Header user name updated');
    }
}

function loadUserName() {
    const savedName = localStorage.getItem('zencompUserName');
    if (savedName) {
        updateUserNameDisplay(savedName);
        return false; // Don't show modal if name exists
    }
    return true; // Show modal if no name exists
}

function setupUserNameModal() {
    const modal = document.getElementById('userNameModal');
    const input = document.getElementById('userNameInput');
    const submitBtn = document.getElementById('submitUserName');
    
    if (modal && input && submitBtn) {
        // Submit button click
        submitBtn.addEventListener('click', function() {
            const userName = input.value.trim();
            if (userName) {
                console.log('Submit button clicked with name:', userName);
                
                // IMMEDIATE UPDATE - No delay, no refresh
                updateAllUserNameElementsImmediately(userName);
                
                // Then save and process
                saveUserName(userName);
            } else {
                input.focus();
                input.style.borderColor = '#ff6b6b';
                setTimeout(() => {
                    input.style.borderColor = '#e1e5e9';
                }, 2000);
            }
        });
        
        // Enter key press
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const userName = input.value.trim();
                if (userName) {
                    console.log('Enter key pressed with name:', userName);
                    
                    // IMMEDIATE UPDATE - No delay, no refresh
                    updateAllUserNameElementsImmediately(userName);
                    
                    // Then save and process
                    saveUserName(userName);
                }
            }
        });
        
        // Input focus and validation
        input.addEventListener('input', function() {
            if (this.value.trim()) {
                this.style.borderColor = '#667eea';
            } else {
                this.style.borderColor = '#e1e5e9';
            }
        });
        
        // Close modal when clicking outside
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                // Don't allow closing by clicking outside on first visit
                if (!localStorage.getItem('zencompUserName')) {
                    return;
                }
                hideUserNameModal();
            }
        });
    }
}

// Setup edit button functionality
function setupEditUserNameButton() {
    const editBtn = document.getElementById('editUserName');
    const input = document.getElementById('userNameInput');
    
    if (editBtn && input) {
        editBtn.addEventListener('click', function() {
            // Clear input and show modal for editing
            input.value = '';
            input.placeholder = 'Masukkan nama baru...';
            showUserNameModal();
        });
    }
}

// Update current time every second
function updateCurrentTime() {
    const currentTimeElement = document.getElementById('current-time');
    if (currentTimeElement) {
        const now = new Date();
        currentTimeElement.textContent = `Current time: ${now.toString()}`;
    }
}

// Update time every second
setInterval(updateCurrentTime, 1000);
updateCurrentTime(); // Initial call

// Function to scroll to Our Profile section
function scrollToProfile() {
    const profileSection = document.getElementById('profile');
    if (profileSection) {
        profileSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Mobile menu functionality
function setupMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navigation = document.querySelector('.navigation');
    
    if (mobileMenuBtn && navigation) {
        mobileMenuBtn.addEventListener('click', function() {
            // Toggle mobile menu
            navigation.classList.toggle('active');
            
            // Toggle hamburger button active state for animation
            this.classList.toggle('active');
            
            // Toggle body scroll
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenuBtn.contains(e.target) && !navigation.contains(e.target)) {
                navigation.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
        
        // Close menu when clicking on navigation links
        const navLinks = navigation.querySelectorAll('.nav-btn');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navigation.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
        
        // Close menu on window resize (if switching to desktop)
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navigation.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }
}

// Form submission function
function submitForm() {
    const nama = document.getElementById('nama').value;
    const tanggal = document.getElementById('tanggal').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const pesan = document.getElementById('pesan').value;

    // Validate form
    if (!nama || !tanggal || !pesan) {
        alert('Mohon lengkapi semua field!');
        return;
    }

    // Format date for display
    const dateObj = new Date(tanggal);
    const formattedDate = dateObj.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });

    // Format gender for display
    const genderDisplay = gender === 'laki-laki' ? 'Laki - Laki' : 'Perempuan';

    // Create form data object
    const formData = {
        nama: nama,
        tanggal: formattedDate,
        gender: genderDisplay,
        pesan: pesan,
        timestamp: new Date().toISOString()
    };

    // Save to localStorage
    saveFormData(formData);

    // Update the display
    displayFormData(formData);

    // Clear form
    document.getElementById('nama').value = '';
    document.getElementById('tanggal').value = '2023-04-02';
    document.querySelector('input[value="laki-laki"]').checked = true;
    document.getElementById('pesan').value = '';

    // Show success message
    alert('Pesan berhasil dikirim dan tersimpan!');
}

// Function to save form data to localStorage
function saveFormData(formData) {
    try {
        // Get existing data or create empty array
        let savedData = JSON.parse(localStorage.getItem('zencompFormData') || '[]');
        
        // Add new data
        savedData.push(formData);
        
        // Keep only last 10 submissions to prevent storage overflow
        if (savedData.length > 10) {
            savedData = savedData.slice(-10);
        }
        
        // Save to localStorage
        localStorage.setItem('zencompFormData', JSON.stringify(savedData));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

// Function to display form data
function displayFormData(formData) {
    const submittedInfo = document.getElementById('submitted-info');
    submittedInfo.innerHTML = `
        <h4>Data yang Dikirim:</h4>
        <div class="info-item">
            <strong>Nama:</strong> <span>${formData.nama}</span>
        </div>
        <div class="info-item">
            <strong>Tanggal Lahir:</strong> <span>${formData.tanggal}</span>
        </div>
        <div class="info-item">
            <strong>Jenis Kelamin:</strong> <span>${formData.gender}</span>
        </div>
        <div class="info-item">
            <strong>Pesan:</strong> <span>${formData.pesan}</span>
        </div>
        <div class="info-item">
            <strong>Waktu Kirim:</strong> <span>${new Date(formData.timestamp).toLocaleString('id-ID')}</span>
        </div>
    `;
}

// Function to load and display saved form data
function loadSavedFormData() {
    try {
        const savedData = JSON.parse(localStorage.getItem('zencompFormData') || '[]');
        
        if (savedData.length > 0) {
            // Display the most recent submission
            const latestData = savedData[savedData.length - 1];
            displayFormData(latestData);
        } else {
            // Show default message if no data
            const submittedInfo = document.getElementById('submitted-info');
            submittedInfo.innerHTML = `
                <h4>Data yang Dikirim:</h4>
                <div class="info-item">
                    <strong>Nama:</strong> <span>-</span>
                </div>
                <div class="info-item">
                    <strong>Tanggal Lahir:</strong> <span>-</span>
                </div>
                <div class="info-item">
                    <strong>Jenis Kelamin:</strong> <span>-</span>
                </div>
                <div class="info-item">
                    <strong>Pesan:</strong> <span>-</span>
                </div>
                <div class="info-item">
                    <strong>Waktu Kirim:</strong> <span>-</span>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading from localStorage:', error);
    }
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Setup mobile menu first
    setupMobileMenu();
    
    // Setup user name modal
    setupUserNameModal();
    
    // Setup edit user name button
    setupEditUserNameButton();
    
    // Check if user name exists and show modal if needed
    const shouldShowModal = loadUserName();
    console.log('Should show modal:', shouldShowModal);
    
    if (shouldShowModal) {
        // Show modal after a short delay for better UX
        setTimeout(() => {
            showUserNameModal();
        }, 1000);
    } else {
        // If name exists, ensure it's displayed immediately
        const savedName = localStorage.getItem('zencompUserName');
        if (savedName) {
            console.log('Loading saved name:', savedName);
            
            // IMMEDIATE UPDATE - No delay, no refresh needed
            updateAllUserNameElementsImmediately(savedName);
        }
    }
    
    // Multiple verification checks to ensure names are displayed
    const verificationChecks = [100, 300, 500, 1000];
    
    verificationChecks.forEach((delay, index) => {
        setTimeout(() => {
            const savedName = localStorage.getItem('zencompUserName');
            if (savedName) {
                console.log(`Verification check ${index + 1} - ensuring name is displayed:`, savedName);
                updateAllUserNameElementsImmediately(savedName);
            }
        }, delay);
    });
    
    const navLinks = document.querySelectorAll('.nav-btn');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add active state to navigation
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-btn');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Add click event to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.classList.contains('primary')) {
                // Get Started button - scroll to profile
                scrollToProfile();
            } else if (this.classList.contains('secondary')) {
                // Learn More button - scroll to profile
                scrollToProfile();
            }
        });
    });
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Load saved form data when page loads
    loadSavedFormData();
    
    // Add hover effect to headquarters circles
    const circles = document.querySelectorAll('.circle-outline');
    circles.forEach(circle => {
        circle.addEventListener('mouseenter', function() {
            this.style.borderColor = '#007bff';
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'all 0.3s ease';
        });
        
        circle.addEventListener('mouseleave', function() {
            this.style.borderColor = '#ddd';
            this.style.transform = 'scale(1)';
        });
    });

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 500);
    }

    // Auto-scrolling slideshow functionality (only if slides exist)
    const slides = document.querySelectorAll('.slide');
    if (slides && slides.length > 0) {
        let currentSlide = 0;
        
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            if (slides[index]) {
                slides[index].classList.add('active');
            }
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        setInterval(nextSlide, 3000);
        showSlide(0);
    }
});

// Add CSS for active navigation state and mobile menu
const style = document.createElement('style');
style.textContent = `
    .nav-btn.active {
        background-color: #007bff !important;
        color: white !important;
        border-color: #007bff !important;
    }
    
    /* Base navigation styles */
    .navigation {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .nav-btn {
        text-decoration: none;
        font-weight: 500;
        transition: all 0.3s ease;
    }
    
    /* Mobile menu styles */
    .mobile-menu-btn {
        display: none;
        cursor: pointer;
        z-index: 1001;
        position: relative;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        align-items: center;
        justify-content: center;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }
    
    .mobile-menu-btn:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
    }
    
    .mobile-menu-btn:active {
        transform: scale(0.95);
    }
    
    @media (max-width: 768px) {
        .mobile-menu-btn {
            display: flex !important;
        }
        
        .navigation {
            display: flex;
        }
    }
    
    @media (min-width: 769px) {
        .mobile-menu-btn {
            display: none !important;
        }
        
        .navigation {
            display: flex !important;
            position: static;
            width: auto;
            height: auto;
            background: none;
            backdrop-filter: none;
            flex-direction: row;
            justify-content: center;
            align-items: center;
            gap: 1rem;
            padding: 0;
            border-radius: 0;
            box-shadow: none;
            transform: none;
            opacity: 1;
            z-index: auto;
        }
        
        .nav-btn {
            font-size: 1rem;
            padding: 0.5rem 1rem;
            width: auto;
            text-align: center;
            border-radius: 25px;
            transition: all 0.3s ease;
            margin: 0;
            opacity: 1;
            transform: none;
            background: transparent;
            border: 2px solid transparent;
            color: #333;
            font-weight: 500;
            position: relative;
            overflow: hidden;
        }
        
        .nav-btn:hover {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-color: #667eea;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
        }
        
        .nav-btn::before {
            display: none;
        }
    }
    
    @media (max-width: 768px) {
        .navigation {
            position: fixed;
            top: 0;
            right: -100%;
            width: 70%;
            height: 100vh;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(102, 126, 234, 0.1) 100%);
            backdrop-filter: blur(20px);
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            gap: 0;
            padding-top: 80px;
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 1000;
            border-radius: 20px 0 0 20px;
            box-shadow: -10px 0 30px rgba(0, 0, 0, 0.2);
            transform: translateX(100%);
            opacity: 0;
        }
        
        .navigation.active {
            right: 0;
            transform: translateX(0);
            opacity: 1;
        }
        
        .nav-btn {
            font-size: 1.2rem;
            padding: 1.2rem 2rem;
            width: 85%;
            text-align: center;
            border-radius: 15px;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            margin: 0.5rem 0;
            opacity: 0;
            transform: translateX(50px);
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(102, 126, 234, 0.1) 100%);
            border: 2px solid transparent;
            color: #333;
            font-weight: 500;
            position: relative;
            overflow: hidden;
        }
        
        .navigation.active .nav-btn {
            opacity: 1;
            transform: translateX(0);
        }
        
        .navigation.active .nav-btn:nth-child(1) { transition-delay: 0.1s; }
        .navigation.active .nav-btn:nth-child(2) { transition-delay: 0.2s; }
        .navigation.active .nav-btn:nth-child(3) { transition-delay: 0.3s; }
        .navigation.active .nav-btn:nth-child(4) { transition-delay: 0.4s; }
        .navigation.active .nav-btn:nth-child(5) { transition-delay: 0.5s; }
        
        .nav-btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
            transition: left 0.5s ease;
        }
        
        .nav-btn:hover::before {
            left: 100%;
        }
        
        .nav-btn:hover {
            transform: translateX(5px) scale(1.02);
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%);
            color: white;
            border-color: rgba(102, 126, 234, 0.3);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
        }
        
        /* Prevent body scroll when menu is open */
        body.menu-open {
            overflow: hidden;
        }
        
        /* Hamburger icon animation */
        .mobile-menu-btn i {
            font-size: 1.5rem;
            color: white;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .mobile-menu-btn.active i {
            transform: rotate(180deg);
        }
        
        /* Menu overlay background */
        .navigation::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.3);
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: -1;
            pointer-events: none;
        }
        
        .navigation.active::before {
            opacity: 1;
            pointer-events: auto;
        }
    }
`;
document.head.appendChild(style);

// Portfolio filter functionality
function setupPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Initialize portfolio filters when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupPortfolioFilters();
});

