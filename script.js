$(document).ready(function() {
  // sticky navbar on scroll
  $(window).scroll(function() {
    if (this.scrollY > 20) {
      $('#navbar').addClass('sticky');
    } else {
      $('#navbar').removeClass('sticky');
    }
    if (this.scrollY > 500) {
      $('.scroll-up-btn').addClass('show');
    } else {
      $('.scroll-up-btn').removeClass('show');
    }
  });

  // scroll-up button click
  $('.scroll-up-btn').click(function() {
    $('html').animate({ scrollTop: 0 });
    $('html').css('scrollBehavior', 'auto');
  });

  // toggle menu on mobile
  $('#menuToggle').click(function() {
    $('#menu').toggleClass('active');
    $(this).find('i').toggleClass('active');
  });

  // smooth scroll for menu links + close mobile menu
  $('.menu-btn-link').click(function() {
    $('html').css('scrollBehavior', 'smooth');
    $('#menu').removeClass('active');
    $('#menuToggle i').removeClass('active');
  });

  // Typing animations
  var typed = new Typed('.typing', {
    strings: ['Software Engineer', 'Full Stack Developer', 'Blockchain Developer', 'Web Developer'],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1200,
    loop: true
  });

  var typed2 = new Typed('.typing-2', {
    strings: ['Software Engineer', 'Blockchain Enthusiast', 'Web Developer', 'Problem Solver'],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1200,
    loop: true
  });

  // Projects carousel (Owl Carousel)
  $('.projects-carousel').owlCarousel({
    margin: 20,
    loop: true,
    autoplay: true,
    autoplayTimeout: 2800,
    autoplayHoverPause: true,
    responsive: {
      0: { items: 1 },
      600: { items: 2 },
      1000: { items: 3 }
    }
  });

  // Contact form -> sends via Formspree without leaving the page
  $('#contactForm').on('submit', function(e) {
    e.preventDefault();

    var $form = $(this);
    var $btn = $('#sendBtn');
    var $status = $('#formStatus');
    var action = $form.attr('action');

    if (!action || action.indexOf('YOUR_FORM_ID') !== -1) {
      $status
        .removeClass('success')
        .addClass('error')
        .text('Form is not connected yet — add your Formspree form ID in index.html.');
      return;
    }

    $btn.prop('disabled', true).text('Sending...');
    $status.removeClass('success error').text('');

    fetch(action, {
      method: 'POST',
      body: new FormData(this),
      headers: { 'Accept': 'application/json' }
    })
      .then(function(response) {
        if (response.ok) {
          $status.removeClass('error').addClass('success').text('Thanks! Your message has been sent — I\'ll reply soon.');
          $form[0].reset();
        } else {
          return response.json().then(function(data) {
            var msg = (data && data.errors) ? data.errors.map(function(er){ return er.message; }).join(', ') : 'Something went wrong. Please try again.';
            $status.removeClass('success').addClass('error').text(msg);
          });
        }
      })
      .catch(function() {
        $status.removeClass('success').addClass('error').text('Network error — please try again in a moment.');
      })
      .finally(function() {
        $btn.prop('disabled', false).text('Send message');
      });
  });
});