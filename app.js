// ==========================================
// ResumeRoast - Main Application
// ==========================================

class ResumeRoast {
    constructor() {
        this.selectedLevel = 'medium';
        this.roastCounter = 247892;
        this.referralCode = this.generateReferralCode();
        
        this.init();
    }

    init() {
        this.bindElements();
        this.bindEvents();
        this.startCounterAnimation();
        this.populateSocialProof();
        this.initFAQ();
        this.setCurrentDate();
    }

    bindElements() {
        // Upload elements
        this.uploadZone = document.getElementById('uploadZone');
        this.fileInput = document.getElementById('fileInput');
        this.uploadBtn = document.getElementById('uploadBtn');
        this.uploadContent = document.getElementById('uploadContent');
        this.uploadProgress = document.getElementById('uploadProgress');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');

        // Level buttons
        this.levelBtns = document.querySelectorAll('.level-btn');

        // Results elements
        this.resultsSection = document.getElementById('resultsSection');
        this.heroSection = document.querySelector('.hero-section');
        this.socialProof = document.getElementById('socialProof');
        this.roastContent = document.getElementById('roastContent');
        this.roastTags = document.getElementById('roastTags');
        this.scoreValue = document.getElementById('scoreValue');
        this.scoreFill = document.getElementById('scoreFill');
        this.roastLevelDisplay = document.getElementById('roastLevelDisplay');
        this.roastDate = document.getElementById('roastDate');

        // Action buttons
        this.shareTwitter = document.getElementById('shareTwitter');
        this.downloadCard = document.getElementById('downloadCard');
        this.copyLink = document.getElementById('copyLink');
        this.tryAgainBtn = document.getElementById('tryAgainBtn');
        this.copyReferral = document.getElementById('copyReferral');
        this.referralLink = document.getElementById('referralLink');

        // Email form
        this.emailForm = document.getElementById('emailForm');
        this.emailInput = document.getElementById('emailInput');

        // Counter
        this.counterNumber = document.querySelector('.counter-number');

        // Toast container
        this.toastContainer = document.getElementById('toastContainer');

        // Feed
        this.roastsFeed = document.getElementById('roastsFeed');
    }

    bindEvents() {
        // Upload zone events
        this.uploadZone.addEventListener('click', () => this.fileInput.click());
        this.uploadBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.fileInput.click();
        });
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));

        // Drag and drop
        this.uploadZone.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadZone.addEventListener('dragleave', () => this.handleDragLeave());
        this.uploadZone.addEventListener('drop', (e) => this.handleDrop(e));

        // Level buttons
        this.levelBtns.forEach(btn => {
            btn.addEventListener('click', () => this.setLevel(btn));
        });

        // Action buttons
        this.shareTwitter.addEventListener('click', () => this.shareToTwitter());
        this.downloadCard.addEventListener('click', () => this.downloadRoastCard());
        this.copyLink.addEventListener('click', () => this.copyShareLink());
        this.tryAgainBtn.addEventListener('click', () => this.resetToUpload());
        this.copyReferral.addEventListener('click', () => this.copyReferralLink());

        // Email form
        this.emailForm.addEventListener('submit', (e) => this.handleEmailSubmit(e));
    }

    // ============ File Handling ============

    handleDragOver(e) {
        e.preventDefault();
        this.uploadZone.classList.add('drag-over');
    }

    handleDragLeave() {
        this.uploadZone.classList.remove('drag-over');
    }

    handleDrop(e) {
        e.preventDefault();
        this.uploadZone.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file) this.processFile(file);
    }

    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) this.processFile(file);
    }

    processFile(file) {
        // Validate file type
        const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|doc|docx)$/i)) {
            this.showToast('Please upload a PDF, DOC, or DOCX file', 'error');
            return;
        }

        // Show progress
        this.showProgress();
        
        // Simulate analysis (in production, would send to API)
        this.simulateAnalysis();
    }

    showProgress() {
        this.uploadContent.hidden = true;
        this.uploadProgress.hidden = false;

        const messages = [
            'Parsing your resume...',
            'Analyzing formatting...',
            'Checking for buzzwords...',
            'Finding weak spots...',
            'Preparing roast...',
            'Almost done...',
            'Generating savage feedback...'
        ];

        let progress = 0;
        let msgIndex = 0;

        const interval = setInterval(() => {
            progress += Math.random() * 15 + 5;
            if (progress > 95) progress = 95;
            
            this.progressFill.style.width = `${progress}%`;
            
            if (progress > (msgIndex + 1) * 14 && msgIndex < messages.length - 1) {
                msgIndex++;
                this.progressText.textContent = messages[msgIndex];
            }

            if (progress >= 95) {
                clearInterval(interval);
            }
        }, 200);
    }

    simulateAnalysis() {
        // Simulate API delay
        setTimeout(() => {
            this.progressFill.style.width = '100%';
            this.progressText.textContent = 'Roast complete! 🔥';
            
            setTimeout(() => {
                this.showResults();
            }, 500);
        }, 2500);
    }

    // ============ Level Selection ============

    setLevel(btn) {
        this.levelBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedLevel = btn.dataset.level;
    }

    // ============ Results Display ============

    showResults() {
        // Generate roast based on level
        const roast = this.generateRoast();
        
        // Hide hero, show results
        this.heroSection.hidden = true;
        this.socialProof.hidden = true;
        this.resultsSection.hidden = false;

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Display roast
        this.displayRoast(roast);
        
        // Increment counter
        this.incrementCounter();
    }

    generateRoast() {
        const roasts = {
            mild: {
                quotes: [
                    "Your resume is... trying its best. Like a participation trophy, it exists.",
                    "It's not the worst resume I've seen today. It's the worst I've seen this hour.",
                    "Your resume screams 'I used a template' in the most polite way possible."
                ],
                score: Math.floor(Math.random() * 20) + 50, // 50-70
                issues: [
                    "Your objective statement is so generic it could apply to literally anyone",
                    "You listed 'Microsoft Office' as a skill in 2026. Bold move.",
                    "The formatting is... functional. Not good, but functional.",
                    "Your bullet points are telling, not showing. We don't care what you were 'responsible for'."
                ],
                tags: [
                    { text: 'Generic Template', type: 'yellow' },
                    { text: 'Weak Action Verbs', type: 'orange' },
                    { text: 'Needs Work', type: 'yellow' }
                ]
            },
            medium: {
                quotes: [
                    "This resume looks like it was written by someone who Googled 'how to make a resume' at 2am.",
                    "I've seen more personality in a white wall. And better formatting.",
                    "Your resume is the human equivalent of a grey 2007 Toyota Camry."
                ],
                score: Math.floor(Math.random() * 20) + 35, // 35-55
                issues: [
                    "Your skills section lists 'teamwork' and 'communication' — so does everyone else's, and it means nothing",
                    "You described yourself as a 'hard worker' without proving you've ever worked hard at anything",
                    "The experience section reads like job descriptions you copied, not achievements you accomplished",
                    "No quantifiable results anywhere. Did you do anything that produced actual numbers?",
                    "Your formatting choices suggest you peaked in the Microsoft Word 2003 era"
                ],
                tags: [
                    { text: 'No Metrics', type: 'red' },
                    { text: 'Buzzword Soup', type: 'orange' },
                    { text: 'ATS Nightmare', type: 'red' },
                    { text: 'Forgettable', type: 'yellow' }
                ]
            },
            savage: {
                quotes: [
                    "If rejections were an Olympic sport, this resume would be a gold medalist.",
                    "I've seen rejection emails that were more compelling than this resume.",
                    "This resume is why recruiters invented the 6-second rule. They needed a reason to stop reading."
                ],
                score: Math.floor(Math.random() * 25) + 15, // 15-40
                issues: [
                    "You wrote 'detail-oriented' with three formatting inconsistencies on the same page",
                    "Your 'unique skills' section lists things they teach in high school. Congratulations on mastering Excel pivot tables.",
                    "The experience section is basically 'I showed up to work and did my job' — that's not an achievement, that's the minimum",
                    "You have more empty white space than actual content. Very minimalist. Very unemployed.",
                    "Your resume summary makes you sound like a ChatGPT hallucination",
                    "The font choices here are a crime against typography and humanity"
                ],
                tags: [
                    { text: 'Resume Black Hole', type: 'red' },
                    { text: 'ATS Auto-Reject', type: 'red' },
                    { text: 'Zero Personality', type: 'red' },
                    { text: 'Format Disaster', type: 'orange' },
                    { text: 'Needs CPR', type: 'red' }
                ]
            }
        };

        const levelData = roasts[this.selectedLevel];
        return {
            quote: levelData.quotes[Math.floor(Math.random() * levelData.quotes.length)],
            score: levelData.score,
            issues: levelData.issues.sort(() => Math.random() - 0.5).slice(0, 4),
            tags: levelData.tags,
            level: this.selectedLevel.toUpperCase()
        };
    }

    displayRoast(roast) {
        // Set level display
        this.roastLevelDisplay.textContent = `${roast.level} ROAST`;

        // Animate score
        this.animateScore(roast.score);

        // Set content
        this.roastContent.innerHTML = `
            <p class="roast-quote">"${roast.quote}"</p>
            <div class="roast-detail">
                <strong>The Damage Report:</strong>
                <ul>
                    ${roast.issues.map(issue => `<li>${issue}</li>`).join('')}
                </ul>
            </div>
        `;

        // Set tags
        this.roastTags.innerHTML = roast.tags.map(tag => 
            `<span class="roast-tag ${tag.type}">${tag.text}</span>`
        ).join('');

        // Set referral link
        this.referralLink.value = `resumeroast.ai/r/${this.referralCode}`;
    }

    animateScore(targetScore) {
        let currentScore = 0;
        const duration = 1500;
        const steps = 60;
        const increment = targetScore / steps;
        const interval = duration / steps;

        const animation = setInterval(() => {
            currentScore += increment;
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(animation);
            }

            this.scoreValue.textContent = Math.round(currentScore);
            
            // Calculate stroke offset (283 is the circumference)
            const offset = 283 - (283 * currentScore / 100);
            this.scoreFill.style.strokeDashoffset = offset;

            // Add gradient to SVG
            this.addScoreGradient();
        }, interval);
    }

    addScoreGradient() {
        // Check if gradient already exists
        if (!document.getElementById('scoreGradient')) {
            const svg = this.scoreFill.closest('svg');
            const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
            defs.innerHTML = `
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#ff6b35"/>
                    <stop offset="50%" style="stop-color:#f7c948"/>
                    <stop offset="100%" style="stop-color:#ff8c42"/>
                </linearGradient>
            `;
            svg.insertBefore(defs, svg.firstChild);
        }
    }

    // ============ Actions ============

    shareToTwitter() {
        const score = this.scoreValue.textContent;
        const level = this.selectedLevel;
        const text = `I just got my resume ROASTED 🔥\n\nMy hireability score: ${score}/100 (${level} roast)\n\nFind out why you're getting ghosted 👉 resumeroast.ai`;
        const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
        this.showToast('Opening Twitter...', 'success');
    }

    downloadRoastCard() {
        // In production, would use html2canvas or server-side rendering
        this.showToast('Download starting... (demo mode)', 'success');
    }

    copyShareLink() {
        const link = `resumeroast.ai/share/${this.generateShareId()}`;
        navigator.clipboard.writeText(link).then(() => {
            this.showToast('Link copied to clipboard!', 'success');
        });
    }

    copyReferralLink() {
        navigator.clipboard.writeText(this.referralLink.value).then(() => {
            this.showToast('Referral link copied!', 'success');
        });
    }

    resetToUpload() {
        // Show hero, hide results
        this.heroSection.hidden = false;
        this.socialProof.hidden = false;
        this.resultsSection.hidden = true;

        // Reset upload zone
        this.uploadContent.hidden = false;
        this.uploadProgress.hidden = true;
        this.progressFill.style.width = '0%';
        this.fileInput.value = '';

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    handleEmailSubmit(e) {
        e.preventDefault();
        const email = this.emailInput.value;
        
        // Validate email
        if (!email || !email.includes('@')) {
            this.showToast('Please enter a valid email', 'error');
            return;
        }

        // Simulate submission
        this.showToast('Check your email for detailed fixes! 📧', 'success');
        this.emailInput.value = '';
    }

    // ============ Utilities ============

    generateReferralCode() {
        return Math.random().toString(36).substring(2, 8);
    }

    generateShareId() {
        return Math.random().toString(36).substring(2, 10);
    }

    setCurrentDate() {
        const now = new Date();
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        this.roastDate.textContent = now.toLocaleDateString('en-US', options);
    }

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${type === 'success' ? '✅' : '❌'}</span>
            <span class="toast-message">${message}</span>
        `;
        
        this.toastContainer.appendChild(toast);

        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // ============ Counter Animation ============

    startCounterAnimation() {
        // Animate to initial value
        this.animateCounter(0, this.roastCounter, 2000);

        // Increment periodically
        setInterval(() => {
            const increment = Math.floor(Math.random() * 3) + 1;
            this.roastCounter += increment;
            this.counterNumber.textContent = this.roastCounter.toLocaleString();
        }, 5000);
    }

    animateCounter(start, end, duration) {
        const range = end - start;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + range * easeOut);
            
            this.counterNumber.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    incrementCounter() {
        this.roastCounter++;
        this.counterNumber.textContent = this.roastCounter.toLocaleString();
    }

    // ============ Social Proof Feed ============

    populateSocialProof() {
        const feedItems = [
            { name: 'Alex M.', text: 'Got roasted at 23/100... fixed it, now have 3 interviews!', score: 23, time: '2 min ago' },
            { name: 'Sarah K.', text: 'Brutal but needed. My resume really was that bad.', score: 41, time: '5 min ago' },
            { name: 'Dev R.', text: 'The savage mode destroyed my ego but saved my career', score: 17, time: '8 min ago' },
            { name: 'Jamie L.', text: 'Sent this to my whole team. We all got roasted.', score: 38, time: '12 min ago' },
            { name: 'Chris T.', text: 'Finally understand why I wasnt getting callbacks', score: 29, time: '15 min ago' }
        ];

        this.roastsFeed.innerHTML = feedItems.map(item => `
            <div class="feed-item">
                <div class="feed-avatar">${item.name.charAt(0)}</div>
                <div class="feed-content">
                    <div class="feed-text">${item.text}</div>
                    <div class="feed-time">${item.time}</div>
                </div>
                <div class="feed-score">${item.score}</div>
            </div>
        `).join('');

        // Add new items periodically
        this.startFeedAnimation();
    }

    startFeedAnimation() {
        const newItems = [
            { name: 'Mike P.', text: 'My resume got absolutely destroyed 💀', score: 19 },
            { name: 'Emma R.', text: 'The AI called out my buzzword addiction', score: 34 },
            { name: 'Jordan B.', text: 'Showed this to my recruiter friend, they agreed', score: 28 },
            { name: 'Taylor S.', text: 'Ouch. But also... thank you?', score: 45 },
            { name: 'Casey M.', text: 'Got roasted so hard I rewrote everything', score: 22 }
        ];

        let index = 0;

        setInterval(() => {
            const item = newItems[index % newItems.length];
            const feedItem = document.createElement('div');
            feedItem.className = 'feed-item';
            feedItem.innerHTML = `
                <div class="feed-avatar">${item.name.charAt(0)}</div>
                <div class="feed-content">
                    <div class="feed-text">${item.text}</div>
                    <div class="feed-time">just now</div>
                </div>
                <div class="feed-score">${item.score}</div>
            `;

            // Insert at top
            if (this.roastsFeed.firstChild) {
                this.roastsFeed.insertBefore(feedItem, this.roastsFeed.firstChild);
            } else {
                this.roastsFeed.appendChild(feedItem);
            }

            // Remove last item if too many
            if (this.roastsFeed.children.length > 5) {
                this.roastsFeed.lastChild.remove();
            }

            index++;
        }, 8000);
    }

    // ============ FAQ ============

    initFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                // Close others
                faqItems.forEach(other => {
                    if (other !== item) other.classList.remove('open');
                });
                // Toggle current
                item.classList.toggle('open');
            });
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ResumeRoast();
});

// Service Worker registration for PWA (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js');
    });
}
