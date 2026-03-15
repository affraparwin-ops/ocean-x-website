document.addEventListener('DOMContentLoaded', function() {
    // Loading spinner
    const spinner = document.getElementById('loading-spinner');
    spinner.style.display = 'flex';
    setTimeout(() => {
        spinner.style.display = 'none';
    }, 2000);
    // Smooth scrolling
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        });
    });
    // Mobile menu
    const hamburger = document.querySelector('.hamburger');
    const navLinksUl = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinksUl.classList.toggle('active');
    });
    // Modal
    const modal = document.getElementById('demo-modal');
    const liveDemoBtn = document.getElementById('live-demo-btn');
    const closeBtn = document.querySelector('.close');
    liveDemoBtn.addEventListener('click', () => {
        modal.style.display = 'block';
    });
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    // Map
    const map = L.map('map').setView([20, 80], 3);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    // Add some markers for demo
    L.marker([13.0827, 80.2707]).addTo(map).bindPopup('Bay of Bengal');
    L.marker([0, 0]).addTo(map).bindPopup('Atlantic Ocean');
    L.marker([-20, -160]).addTo(map).bindPopup('Pacific Ocean');
    // Charts
    const waveCtx = document.getElementById('wave-chart').getContext('2d');
    const waveChart = new Chart(waveCtx, {
        type: 'line',
        data: {
            labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
            datasets: [{
                label: 'Wave Height (m)',
                data: [2.5, 3.2, 2.8, 3.5, 2.1],
                borderColor: '#0074D9',
                backgroundColor: 'rgba(0, 116, 217, 0.2)',
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#fff'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#fff'
                    }
                },
                y: {
                    ticks: {
                        color: '#fff'
                    }
                }
            }
        }
    });
    const windCtx = document.getElementById('wind-chart').getContext('2d');
    const windChart = new Chart(windCtx, {
        type: 'doughnut',
        data: {
            labels: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
            datasets: [{
                label: 'Wind Direction',
                data: [10, 15, 20, 25, 15, 10, 5, 0],
                backgroundColor: [
                    '#FF6384',
                    '#36A2EB',
                    '#FFCE56',
                    '#4BC0C0',
                    '#9966FF',
                    '#FF9F40',
                    '#FF6384',
                    '#C9CBCF'
                ],
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#fff'
                    }
                }
            }
        }
    });
    // Demo controls
    const dateRange = document.getElementById('date-range');
    const dateDisplay = document.getElementById('date-display');
    const locationSelect = document.getElementById('location');
    const forecastText = document.getElementById('forecast-text');
    dateRange.addEventListener('input', updateForecast);
    locationSelect.addEventListener('change', updateForecast);
    function updateForecast() {
        const days = dateRange.value;
        const location = locationSelect.value;
        let risk = 'Low';
        if (days > 5) risk = 'Medium';
        if (days > 8) risk = 'High';
        dateDisplay.textContent = `Day ${parseInt(days) + 1}`;
        forecastText.textContent = `Wave Height: ${(2.5 + days * 0.1).toFixed(1)}m | Wind Speed: ${15 + days * 2} knots | Cyclone Risk: ${risk}`;
        forecastText.style.animation = 'none';
        setTimeout(() => {
            forecastText.style.animation = 'fadeInUp 0.5s ease-out';
        }, 10);
    }
    // Form validation
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        if (name && email && message) {
            alert('Message sent successfully!');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
});