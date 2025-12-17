$(document).ready(function() {
    
    // Configurações gerais
    const CONFIG = {
        animationDelay: 100,
        scrollOffset: 80,
        formSubmitDelay: 2000
    };

    // Inicialização
    init();

    function init() {
        setupNavigation();
        setupFormValidation();
        setupAnimations();
        setupInteractiveEffects();
        setupScrollEffects();
        console.log('TechStore - Sistema inicializado com sucesso!');
    }

    // ===== NAVEGAÇÃO =====
    function setupNavigation() {
        // Smooth scroll para links de navegação
        $('.nav-link[href^="#"]').on('click', function(e) {
            e.preventDefault();
            const target = $(this.getAttribute('href'));
            
            if (target.length) {
                $('html, body').animate({
                    scrollTop: target.offset().top - CONFIG.scrollOffset
                }, 800, 'easeInOutQuart');
                
                // Atualizar link ativo
                $('.nav-link').removeClass('active');
                $(this).addClass('active');
                
                // Fechar menu mobile se estiver aberto
                $('.navbar-collapse').collapse('hide');
            }
        });

        // Destacar seção ativa no scroll
        $(window).on('scroll', function() {
            updateActiveNavLink();
        });
    }

    function updateActiveNavLink() {
        const scrollPos = $(window).scrollTop() + CONFIG.scrollOffset + 50;
        
        $('section[id]').each(function() {
            const section = $(this);
            const sectionTop = section.offset().top;
            const sectionHeight = section.outerHeight();
            const sectionId = section.attr('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                $('.nav-link').removeClass('active');
                $(`.nav-link[href="#${sectionId}"]`).addClass('active');
            }
        });
    }

    // ===== VALIDAÇÃO DO FORMULÁRIO =====
    function setupFormValidation() {
        const form = $('#form-contato');
        
        // Validação em tempo real
        form.find('input, select, textarea').on('blur', function() {
            validateField($(this));
        });

        // Validação no envio do formulário
        form.on('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                submitForm();
            }
        });

        // Máscara para telefone
        $('#telefone').on('input', function () {
    let value = $(this).val().replace(/\D/g, '');

    // Limita a 11 dígitos
    if (value.length > 11) {
        value = value.slice(0, 11);
    }

    // Aplica a máscara
    if (value.length > 2 && value.length <= 6) {
        value = value.replace(/(\d{2})(\d+)/, '($1) $2');
    } else if (value.length > 6) {
        value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    }

    $(this).val(value);
});
    }
    
    

    function validateField(field) {
        const fieldName = field.attr('name');
        const fieldValue = field.val().trim();
        let isValid = true;
        let errorMessage = '';

        // Remover classes de erro anteriores
        field.removeClass('is-invalid is-valid');
        field.siblings('.invalid-feedback').hide();

        // Validações específicas por campo
        switch (fieldName) {
            case 'nome':
                if (fieldValue.length < 2) {
                    isValid = false;
                    errorMessage = 'Nome deve ter pelo menos 2 caracteres.';
                } else if (!/^[a-zA-ZÀ-ÿ\s]+$/.test(fieldValue)) {
                    isValid = false;
                    errorMessage = 'Nome deve conter apenas letras e espaços.';
                }
                break;

            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(fieldValue)) {
                    isValid = false;
                    errorMessage = 'Por favor, informe um e-mail válido.';
                }
                break;

                 case 'telefone':
        const digits = fieldValue.replace(/\D/g, '');
        const ddd = digits.substring(0, 2);

        const validDDDs = [
            '11','12','13','14','15','16','17','18','19',
            '21','22','24','27','28',
            '31','32','33','34','35','37','38',
            '41','42','43','44','45','46',
            '47','48','49',
            '51','53','54','55',
            '61','62','63','64','65','66','67','68','69',
            '71','73','74','75','77','79',
            '81','82','83','84','85','86','87','88','89',
            '91','92','93','94','95','96','97','98','99'
        ];

        function hasRepetitivePattern(num) {
            if (/^(\d)\1+$/.test(num)) return true;
            for (let size = 2; size <= Math.floor(num.length / 2); size++) {
                const pattern = num.substring(0, size);
                const repeated = pattern.repeat(Math.ceil(num.length / size)).substring(0, num.length);
                if (repeated === num) return true;
            }
            return false;
        }

        if (
            digits.length !== 11 ||
            !validDDDs.includes(ddd) ||
            hasRepetitivePattern(digits)
        ) {
            isValid = false;
            errorMessage = 'Número de telefone inválido.';
        }
        break;

                


            case 'assunto':
                if (!fieldValue) {
                    isValid = false;
                    errorMessage = 'Por favor, selecione um assunto.';
                }
                break;

            case 'mensagem':
                if (fieldValue.length < 10) {
                    isValid = false;
                    errorMessage = 'Mensagem deve ter pelo menos 10 caracteres.';
                } else if (fieldValue.length > 1000) {
                    isValid = false;
                    errorMessage = 'Mensagem não pode exceder 1000 caracteres.';
                }
                break;
        }

        

        // Aplicar classes de validação
        if (field.prop('required') && !fieldValue) {
            field.addClass('is-invalid');
            field.siblings('.invalid-feedback').text('Este campo é obrigatório.').show();
        } else if (!isValid) {
            field.addClass('is-invalid');
            field.siblings('.invalid-feedback').text(errorMessage).show();
        } else if (fieldValue) {
            field.addClass('is-valid');
        }

        return isValid;
    }

    

    function validateForm() {
        const form = $('#form-contato');
        let isFormValid = true;

        // Validar todos os campos
        form.find('input[required], select[required], textarea[required]').each(function() {
            if (!validateField($(this))) {
                isFormValid = false;
            }
        });

        // Validar checkbox de termos
        const termsCheckbox = $('#aceito-termos');
        if (!termsCheckbox.is(':checked')) {
            termsCheckbox.addClass('is-invalid');
            termsCheckbox.siblings('.invalid-feedback').show();
            isFormValid = false;
        } else {
            termsCheckbox.removeClass('is-invalid');
            termsCheckbox.siblings('.invalid-feedback').hide();
        }

        return isFormValid;
    }

    function submitForm() {
        const form = $('#form-contato');
        const submitBtn = form.find('button[type="submit"]');
        const originalBtnText = submitBtn.html();

        // Mostrar loading
        submitBtn.prop('disabled', true)
                 .html('<i class="bi bi-hourglass-split me-2"></i>Enviando...')
                 .addClass('loading');

        // Simular envio do formulário (substituir por requisição real)
        setTimeout(function() {
            // Sucesso
            showSuccessMessage();
            form[0].reset();
            form.find('.is-valid').removeClass('is-valid');
            
            // Restaurar botão
            submitBtn.prop('disabled', false)
                     .html(originalBtnText)
                     .removeClass('loading');
                     
        }, CONFIG.formSubmitDelay);
    }

    function showSuccessMessage() {
        const successAlert = $(`
            <div class="alert alert-success alert-dismissible fade show animate-fadeInUp" role="alert">
                <i class="bi bi-check-circle-fill me-2"></i>
                <strong>Mensagem enviada com sucesso!</strong> 
                Entraremos em contato em breve.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `);
        
        $('#form-contato').prepend(successAlert);
        
        // Remover alerta após 5 segundos
        setTimeout(function() {
            successAlert.fadeOut(function() {
                $(this).remove();
            });
        }, 5000);
    }

    // ===== ANIMAÇÕES =====
    function setupAnimations() {
        // Intersection Observer para animações no scroll
        if ('IntersectionObserver' in window) {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const element = $(entry.target);
                        
                        // Adicionar animação baseada na posição
                        if (element.hasClass('animate-on-scroll')) {
                            element.addClass('animate-fadeInUp');
                        }
                        
                        // Animar cards com delay
                        if (element.hasClass('card')) {
                            const delay = element.index() * CONFIG.animationDelay;
                            setTimeout(function() {
                                element.addClass('animate-fadeInUp');
                            }, delay);
                        }
                        
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Observar elementos
            $('.card, .section-title, .contact-info').each(function() {
                observer.observe(this);
            });
        }
    }

    // ===== EFEITOS INTERATIVOS =====
    function setupInteractiveEffects() {
        // Efeito parallax no hero
        $(window).on('scroll', function() {
            const scrolled = $(this).scrollTop();
            const parallax = $('.carousel-bg');
            const speed = 0.5;
            
            parallax.css('transform', `translateY(${scrolled * speed}px)`);
        });

        // Efeito hover nos cards de produto
        $('.product-card, .category-card').hover(
            function() {
                $(this).addClass('hover-lift hover-glow');
            },
            function() {
                $(this).removeClass('hover-lift hover-glow');
            }
        );

        // Contador de caracteres para textarea
        $('#mensagem').on('input', function() {
            const maxLength = 1000;
            const currentLength = $(this).val().length;
            const remaining = maxLength - currentLength;
            
            let counterElement = $(this).siblings('.char-counter');
            if (counterElement.length === 0) {
                counterElement = $('<small class="char-counter text-muted"></small>');
                $(this).after(counterElement);
            }
            
            counterElement.text(`${remaining} caracteres restantes`);
            
            if (remaining < 50) {
                counterElement.removeClass('text-muted').addClass('text-warning');
            } else if (remaining < 0) {
                counterElement.removeClass('text-warning').addClass('text-danger');
            } else {
                counterElement.removeClass('text-warning text-danger').addClass('text-muted');
            }
        });

        // Filtro de produtos (simulado)
        $('.nav-produtos .nav-link').on('click', function() {
            const target = $(this).data('bs-target');
            
            // Adicionar efeito de loading
            $(target).addClass('loading');
            
            setTimeout(function() {
                $(target).removeClass('loading');
            }, 500);
        });

        // Efeito de digitação no hero
        typewriterEffect();
    }

    function typewriterEffect() {
        const texts = [
            'A melhor tecnologia está aqui',
            'Computadores de alta performance',
            'Notebooks para todas as necessidades'
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        const typeSpeed = 100;
        const deleteSpeed = 50;
        const pauseTime = 2000;
        
        const heroTitle = $('.carousel-item.active .display-4');
        
        function type() {
            if (charIndex < texts[textIndex].length) {
                heroTitle.text(texts[textIndex].substring(0, charIndex + 1));
                charIndex++;
                setTimeout(type, typeSpeed);
            } else {
                setTimeout(deleteText, pauseTime);
            }
        }
        
        function deleteText() {
            if (charIndex > 0) {
                heroTitle.text(texts[textIndex].substring(0, charIndex - 1));
                charIndex--;
                setTimeout(deleteText, deleteSpeed);
            } else {
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, typeSpeed);
            }
        }
        
        // Iniciar efeito apenas se o elemento existir
        if (heroTitle.length) {
            type();
        }
    }

    // ===== EFEITOS DE SCROLL =====
    function setupScrollEffects() {
        // Mostrar/ocultar botão de voltar ao topo
        const backToTopBtn = $(`
            <button id="back-to-top" class="btn btn-primary position-fixed" 
                    style="bottom: 20px; right: 20px; z-index: 1000; border-radius: 50%; 
                           width: 50px; height: 50px; display: none;">
                <i class="bi bi-arrow-up"></i>
            </button>
        `);
        
        $('body').append(backToTopBtn);
        
        $(window).on('scroll', function() {
            if ($(this).scrollTop() > 300) {
                backToTopBtn.fadeIn();
            } else {
                backToTopBtn.fadeOut();
            }
        });
        
        backToTopBtn.on('click', function() {
            $('html, body').animate({
                scrollTop: 0
            }, 800, 'easeInOutQuart');
        });

        // Efeito de fade no header
        $(window).on('scroll', function() {
            const scrolled = $(this).scrollTop();
            const header = $('#cabecalho');
            
            if (scrolled > 100) {
                header.addClass('scrolled');
            } else {
                header.removeClass('scrolled');
            }
        });
    }

    // ===== UTILITÁRIOS =====
    
    // Easing personalizado para jQuery
    $.easing.easeInOutQuart = function(x, t, b, c, d) {
        if ((t /= d / 2) < 1) return c / 2 * t * t * t * t + b;
        return -c / 2 * ((t -= 2) * t * t * t - 2) + b;
    };

    // Debounce function para otimizar eventos de scroll
    function debounce(func, wait, immediate) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

    // Aplicar debounce aos eventos de scroll
    $(window).on('scroll', debounce(function() {
        updateActiveNavLink();
    }, 10));

    // ===== EASTER EGGS =====
    
    // Konami Code
    let konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    let konamiIndex = 0;
    
    $(document).on('keydown', function(e) {
        if (e.keyCode === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateEasterEgg();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
    
    function activateEasterEgg() {
        $('body').addClass('matrix-mode');
        
        const matrix = $('<div class="matrix-overlay"></div>');
        $('body').append(matrix);
        
        setTimeout(function() {
            matrix.fadeOut(1000, function() {
                $(this).remove();
                $('body').removeClass('matrix-mode');
            });
        }, 8000);
    }
});