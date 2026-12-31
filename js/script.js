/**
 * Sanju.codes — Portfolio Interactive Scripts (jQuery 3.7.1)
 */
$(function () {
    'use strict';

    // Active Navigation Highlighting
    var currentPage = $('body').data('page');
    if (currentPage) {
        $('.s-nav-link[data-nav="' + currentPage + '"]').addClass('is-active');
    }

    // Mobile Navigation Toggle
    $('#mobileToggle').on('click', function () {
        var $nav = $('#primaryNav');
        var isOpen = $nav.toggleClass('is-open').hasClass('is-open');
        $(this).attr('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Dynamic Year & Bio-data Today Date
    $('.js-current-year').text(new Date().getFullYear());
    $('.js-today-date').text(
        new Date().toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        })
    );

    // Smooth Scrolling for Hash Links
    $('a[href^="#"]').on('click', function (e) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').animate({ scrollTop: target.offset().top - 72 }, 420);
        }
    });

    // Scroll-to-Top Visibility & Click
    var $scrollBtn = $('#scrollTopBtn');
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 220) {
            $scrollBtn.fadeIn(180);
        } else {
            $scrollBtn.fadeOut(180);
        }
    });

    $scrollBtn.on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 360);
    });

    // Print / Save Resume or Bio-data
    $('#printResumeBtn, #printBiodataBtn').on('click', function () {
        window.print();
    });

    var params = new URLSearchParams(window.location.search);
    if (params.get('print') === '1' && currentPage === 'resume') {
        setTimeout(function () {
            window.print();
        }, 350);
    }

    // Contact Form Validation + Mailto Composer
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();

        var valid = true;
        var $name = $('#cName');
        var $email = $('#cEmail');
        var $msg = $('#cMessage');

        $('.s-field').removeClass('has-err');
        $('.s-err').text('');

        if ($.trim($name.val()).length < 2) {
            $name.closest('.s-field').addClass('has-err').find('.s-err').text('Please enter your name.');
            valid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($.trim($email.val()))) {
            $email.closest('.s-field').addClass('has-err').find('.s-err').text('Please enter a valid email address.');
            valid = false;
        }
        if ($.trim($msg.val()).length < 10) {
            $msg.closest('.s-field').addClass('has-err').find('.s-err').text('Message must be at least 10 characters.');
            valid = false;
        }

        if (!valid) {
            return;
        }

        var subject = encodeURIComponent('Portfolio Inquiry from ' + $.trim($name.val()));
        var body = encodeURIComponent(
            'Sender: ' + $.trim($name.val()) + '\nEmail: ' + $.trim($email.val()) + '\n\n' + $.trim($msg.val())
        );

        $('#contactStatus')
            .text('Validation passed! Opening your email client for sanjukumar55@gmail.com...')
            .removeAttr('hidden');

        window.location.href = 'mailto:sanjukumar55@gmail.com?subject=' + subject + '&body=' + body;
    });

    // Subtle Scroll Reveal
    function revealOnScroll() {
        var winBottom = $(window).scrollTop() + $(window).height();
        $('.reveal').each(function () {
            if ($(this).offset().top < winBottom - 20) {
                $(this).addClass('is-visible');
            }
        });
    }
    revealOnScroll();
    $(window).on('scroll', revealOnScroll);
});
