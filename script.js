function navAnimation() {
    const nav = document.querySelector("nav");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 10) {
            nav.classList.add("scrolled");
        } else {
            nav.classList.remove("scrolled");
        }
    });
}

navAnimation();

function experienceAnimation() {
    const rightElems = document.querySelectorAll("#right-elem");

    rightElems.forEach(function (elem) {
        elem.addEventListener('mouseenter', function () {
            const img = elem.querySelector('img');
            gsap.to(img, {
                opacity: 1,
                scale: 1,
            })
        })
        elem.addEventListener('mouseleave', function () {
            const img = elem.querySelector('img');
            gsap.to(img, {
                opacity: 0,
                scale: 0,
            });
        })
        elem.addEventListener('mousemove', function (dets) {
            gsap.to(elem.querySelector('img'), {
                x: dets.x - elem.getBoundingClientRect().x - 30,
                y: dets.y - elem.getBoundingClientRect().y - 60,
            });
        });
    });
}

experienceAnimation();

const page3Center = document.querySelector('#page3-center')
const video = document.querySelector('#page3 video')

page3Center.addEventListener('click', function(){
    video.play()
    gsap.to(video, {
        transform: 'scaleX(1) scaleY(1)',
        opacity: 1,
        borderRadius: 0,
        zIndex: 9999
    })
})
video.addEventListener('click', function(){
    video.pause()
    gsap.to(video, {
        transform: 'scaleX(0.7) scaleY(0)',
        opacity: 0,
        borderRadius: '1.9vw'
    })
})