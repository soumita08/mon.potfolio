        class Portfolio {
            constructor() {
                this.currentPage = 'home';
                this.init();
            }

            init() {
                this.setupNavigation();
                this.setupScrollEffects();
                this.setupFormValidation();
                this.setupSkillsAnimation();
                this.setupProjectHover();
            }

            // Navigation entre les pages
            setupNavigation() {
                const navLinks = document.querySelectorAll('.nav-link');
                const pages = document.querySelectorAll('.page');

                navLinks.forEach(link => {
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        const targetPage = link.getAttribute('data-page');
                        this.showPage(targetPage);
                        this.updateActiveNav(link);
                    });
                });
            }

            showPage(pageId) {
                // Masquer toutes les pages
                document.querySelectorAll('.page').forEach(page => {
                    page.classList.remove('active');
                });

                // Afficher la page sélectionnée
                const targetPage = document.getElementById(pageId);
                if (targetPage) {
                    targetPage.classList.add('active');
                    this.currentPage = pageId;
                    
                    // Animation des barres de compétences si on va sur la page skills
                    if (pageId === 'skills') {
                        setTimeout(() => this.animateSkills(), 500);
                    }
                }
            }

            updateActiveNav(activeLink) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                activeLink.classList.add('active');
            }

            // Effets de scroll pour la navigation
            setupScrollEffects() {
                window.addEventListener('scroll', () => {
                    const navbar = document.getElementById('navbar');
                    if (window.scrollY > 50) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                });
            }

            // Validation du formulaire de contact
            setupFormValidation() {
                const form = document.getElementById('contactForm');
                
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.validateAndSubmitForm();
                });

                // Validation en temps réel
                const inputs = form.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    input.addEventListener('blur', () => {
                        this.validateField(input);
                    });
                    
                    input.addEventListener('input', () => {
                        this.clearFieldError(input);
                    });
                });
            }

            validateField(field) {
                const value = field.value.trim();
                const fieldName = field.name;
                let isValid = true;
                let errorMessage = '';

                switch(fieldName) {
                    case 'name':
                        if (value.length < 2) {
                            isValid = false;
                            errorMessage = 'Le nom doit contenir au moins 2 caractères';
                        }
                        break;
                    case 'email':
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(value)) {
                            isValid = false;
                            errorMessage = 'Veuillez entrer une adresse email valide';
                        }
                        break;
                    case 'subject':
                        if (value.length < 3) {
                            isValid = false;
                            errorMessage = 'Le sujet doit contenir au moins 3 caractères';
                        }
                        break;
                    case 'message':
                        if (value.length < 10) {
                            isValid = false;
                            errorMessage = 'Le message doit contenir au moins 10 caractères';
                        }
                        break;
                }

                const formGroup = field.closest('.form-group');
                const errorElement = formGroup.querySelector('.error-message');

                if (!isValid) {
                    formGroup.classList.add('error');
                    errorElement.textContent = errorMessage;
                    errorElement.style.display = 'block';
                } else {
                    formGroup.classList.remove('error');
                    errorElement.style.display = 'none';
                }

                return isValid;
            }

            clearFieldError(field) {
                const formGroup = field.closest('.form-group');
                formGroup.classList.remove('error');
                formGroup.querySelector('.error-message').style.display = 'none';
            }

            validateAndSubmitForm() {
                const form = document.getElementById('contactForm');
                const fields = form.querySelectorAll('input, textarea');
                let isFormValid = true;

                // Valider tous les champs
                fields.forEach(field => {
                    if (!this.validateField(field)) {
                        isFormValid = false;
                    }
                });

                if (isFormValid) {
                    // Simulation d'envoi du formulaire
                    this.submitForm();
                }
            }

            submitForm() {
                const successMessage = document.getElementById('successMessage');
                const form = document.getElementById('contactForm');
                
                // Afficher le message de succès
                successMessage.style.display = 'block';
                
                // Réinitialiser le formulaire
                form.reset();
                
                // Masquer le message après 5 secondes
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);

                // Animation de soumission
                const submitButton = form.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                submitButton.textContent = 'Message envoyé !';
                submitButton.style.background = '#2ecc71';
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.style.background = '';
                }, 3000);
            }

            // Animation des barres de compétences
            setupSkillsAnimation() {
                const skillBars = document.querySelectorAll('.skill-progress');
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            this.animateSkillBar(entry.target);
                        }
                    });
                });

                skillBars.forEach(bar => observer.observe(bar));
            }

            animateSkills() {
                const skillBars = document.querySelectorAll('.skill-progress');
                skillBars.forEach((bar, index) => {
                    setTimeout(() => {
                        this.animateSkillBar(bar);
                    }, index * 200);
                });
            }

            animateSkillBar(bar) {
                const width = bar.getAttribute('data-width');
                bar.style.width = width + '%';
            }

            // Effets de survol sur les projets
            setupProjectHover() {
                const projectCards = document.querySelectorAll('.card');
                
                projectCards.forEach(card => {
                    card.addEventListener('mouseenter', () => {
                        card.style.transform = 'translateY(-10px) scale(1.02)';
                    });
                    
                    card.addEventListener('mouseleave', () => {
                        card.style.transform = 'translateY(0) scale(1)';
                    });
                });

                // Effet de clic sur les projets
                const projectImages = document.querySelectorAll('.project-image');
                projectImages.forEach(image => {
                    image.addEventListener('click', () => {
                        this.showProjectDetails(image);
                    });
                });
            }

            showProjectDetails(projectElement) {
                // Animation de clic
                projectElement.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    projectElement.style.transform = 'scale(1)';
                }, 150);

                // Ici vous pouvez ajouter une modal ou rediriger vers le projet
                alert('Redirection vers le projet... (Fonctionnalité à implémenter)');
            }

            // Méthodes utilitaires
            scrollToTop() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }

            // Gestion des objets JavaScript pour le portfolio
            getPortfolioData() {
                return {
                    personalInfo: {
                        name: "Addaibouni Soumaya",
                        title: "Développeuse Web",
                        email: "soumita0899@gmail.com",
                        bio: "Passionné par le développement web avec une expertise en HTML, CSS, JavaScript."
                    },
                    skills: [
                        { name: "HTML5", level: 80, category: "Frontend" },
                        { name: "CSS3", level: 70, category: "Frontend" },
                        { name: "JavaScript", level: 60, category: "Frontend" },
                        { name: "Angular", level: 50, category: "Framework" },
                        { name: "Git/GitHub", level: 70, category: "Tools" },
                        { name: "Responsive Design", level: 85, category: "Design" }
                    ],
                    projects: [
                        {
                            name: "Employee Management Application",
                            description: "Application de management des employées",
                            technologies: ["HTML", "CSS", "JavaScript, Angular, Mock API"],
                            status: "Terminé",
                            url: "#"
                        },
                
                        {
                            name: "Portfolio Créatif",
                            description: "Site portfolio responsive et interactif",
                            technologies: ["CSS3", "Animations", "Responsive"],
                            status: "Terminé",
                            url: "#"
                        }
                    ],
                    hobbies: [
                        { name: "Course à Pied", icon: "🏃‍♂️" },
                        { name: "Lecture", icon: "📚" },
                        { name: "Musique", icon: "🎸" },
            
                    ]
                };
            }

            // Méthode pour sauvegarder les données (simulation)
            saveUserData(data) {
                console.log("Données utilisateur sauvegardées:", data);
                // En production, vous pourriez utiliser une API ou localStorage
                // localStorage.setItem('portfolioData', JSON.stringify(data));
            }

            // Méthode pour charger les données (simulation)
            loadUserData() {
                // return JSON.parse(localStorage.getItem('portfolioData')) || this.getPortfolioData();
                return this.getPortfolioData();
            }

            // Mise à jour dynamique du contenu
            updatePortfolioContent(newData) {
                const data = { ...this.getPortfolioData(), ...newData };
                this.saveUserData(data);
                this.renderPortfolio(data);
            }

            renderPortfolio(data) {
                // Mise à jour du nom et titre
                if (data.personalInfo) {
                    const heroName = document.querySelector('.hero h1');
                    const heroTitle = document.querySelector('.hero p');
                    if (heroName) heroName.textContent = `Bonjour, je suis ${data.personalInfo.name}`;
                    if (heroTitle) heroTitle.textContent = data.personalInfo.title;
                }
                
                console.log("Portfolio mis à jour avec les nouvelles données");
            }

            // Méthodes d'export pour les données du portfolio
            exportPortfolioAsJSON() {
                const data = this.loadUserData();
                const dataStr = JSON.stringify(data, null, 2);
                const dataBlob = new Blob([dataStr], { type: 'application/json' });
                
                const link = document.createElement('a');
                link.href = URL.createObjectURL(dataBlob);
                link.download = 'portfolio-data.json';
                link.click();
            }

            // Gestion des animations avancées
            addAdvancedAnimations() {
                // Animation d'entrée pour les cartes
                const cards = document.querySelectorAll('.card');
                cards.forEach((card, index) => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(50px)';
                    
                    setTimeout(() => {
                        card.style.transition = 'all 0.8s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 100);
                });

                // Animation de typing pour le titre
                this.typeWriterEffect('.hero h1', 'Bonjour, je suis Addaibouni Soumaya', 50);
            }

            typeWriterEffect(selector, text, speed) {
                const element = document.querySelector(selector);
                if (!element) return;
                
                element.textContent = '';
                let i = 0;
                
                const typing = setInterval(() => {
                    if (i < text.length) {
                        element.textContent += text.charAt(i);
                        i++;
                    } else {
                        clearInterval(typing);
                    }
                }, speed);
            }

            // Gestion de la compatibilité navigateur
            checkBrowserSupport() {
                const features = {
                    flexbox: 'flex' in document.body.style,
                    grid: 'grid' in document.body.style,
                    customProperties: window.CSS && CSS.supports('color', 'var(--test)'),
                    intersectionObserver: 'IntersectionObserver' in window
                };

                console.log('Support navigateur:', features);
                
                if (!features.intersectionObserver) {
                    // Fallback pour les navigateurs anciens
                    this.setupSkillsAnimationFallback();
                }
            }

            setupSkillsAnimationFallback() {
                // Animation alternative pour les navigateurs ne supportant pas IntersectionObserver
                window.addEventListener('scroll', () => {
                    const skillsSection = document.getElementById('skills');
                    if (skillsSection && skillsSection.classList.contains('active')) {
                        const rect = skillsSection.getBoundingClientRect();
                        if (rect.top < window.innerHeight && rect.bottom > 0) {
                            this.animateSkills();
                        }
                    }
                });
            }
        }

        // Initialisation du portfolio quand le DOM est chargé
        document.addEventListener('DOMContentLoaded', () => {
            const portfolio = new Portfolio();
            
            // Vérification du support navigateur
            portfolio.checkBrowserSupport();
            
            // Animation d'entrée après un court délai
            setTimeout(() => {
                portfolio.addAdvancedAnimations();
            }, 500);

            // Exposer l'instance globalement pour les tests
            window.portfolioApp = portfolio;
            
            console.log('Portfolio initialisé avec succès!');
        });

        // Gestion des erreurs globales
        window.addEventListener('error', (e) => {
            console.error('Erreur JavaScript détectée:', e.error);
        });

        // Performance monitoring
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`Page chargée en ${loadTime.toFixed(2)}ms`);
        });
