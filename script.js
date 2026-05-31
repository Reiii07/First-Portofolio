// efek typednya
var typed = new Typed('#typed', {
    strings: ['Programmer', 'Web Developer', 'Mahasiswa'],
    typeSpeed: 100,
    backSpeed: 70,
    loop: true
});

// aos
AOS.init({
    duration: 850,
    once: false
});


history.scrollRestoration = 'manual';
window.scrollTo(0, 0);