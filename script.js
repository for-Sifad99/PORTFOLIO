function locomotiveAnimation() {
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("#main"),
        smooth: true,

        // for tablet smooth
        tablet: { smooth: true },

        // for mobile
        smartphone: { smooth: true }
    });
    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("#main", {
        scrollTop(value) {
            return arguments.length
                ? locoScroll.scrollTo(value, 0, 0)
                : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        }
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

    ScrollTrigger.refresh();

}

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

function animateBottomParts() {
    gsap.utils.toArray('.btm6-parts').forEach((part) => {
        gsap.to(part.querySelectorAll('h4'), {
            x: 0,
            duration: 1,
            scrollTrigger: {
                trigger: part,
                scroller: '#main',
                start: 'top 80%',
                end: 'top 10%',
                scrub: true
            }
        });
    });
}

function logoAnimation(){
    
const tl = gsap.timeline();

tl.from('#page1', {
    opacity: 0,
    duration: 0.2,
    delay: 0.2
})

tl.from('#page1', {
    transform: 'scaleX(0.7) scaleY(0.2) translateY(90%)',
    borderradius: '150px',
    duration: 2,
    ease: 'expo.out'
})

tl.from('header', {
    opacity: 0,
})

tl.from('#page1 h1, #page1 p, #page1 div', {
    opacity: 0
})
}



locomotiveAnimation()
navAnimation();
experienceAnimation();
animateBottomParts();
logoAnimation()

