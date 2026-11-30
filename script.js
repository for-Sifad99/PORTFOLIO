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

navAnimation();
experienceAnimation();

function animateBottomParts() {
    gsap.utils.toArray('.btm6-parts').forEach((part) => {
        gsap.to(part.querySelectorAll('h4'), {
            x: 0,
            duration: 1,
            scrollTrigger: {
                trigger: part,
                scroller: 'body',
                start: 'top 60%',
                end: 'top 10%',
                scrub: true
            }
        });
    });
}

animateBottomParts();

