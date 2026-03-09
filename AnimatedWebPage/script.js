function firstpageAnimation() {
    var t1 =gsap.timeline();
    t1.from("nav h1 , nav h4 , navbutton",{
        y:-30,
        opacity:0,
        delay:1,
        duration:0.7,
        stagger:0.3
    })
    t1.from(".center-part1 ",{
        x:-100,
        opacity:0,
        duration:0.3
    })
    t1.from(".center-part1 button",{
        opacity:0,
        duration:0.4
    })
    t1.from(".center-part2 img",{
        opacity:0,
        duration:0.5
    },"-=0.5")//time line ke andar delay htane ke liye.

    t1.from(".section1bottom img",{
        opacity:0,
        y:30,
        stagger:0.15,
        duration:0.6,
})
}
firstpageAnimation();
function secondPageAnimation() {

    var t12 = gsap.timeline({
        scrollTrigger:{
            trigger:".section2",
            scroller:"body",
            start:"top 50%",
            end:"top 0%",
            scrub:2,
        }
    });
    gsap.from(".services h3",{
    x:-100,
    opacity:0,
    duration:0.5,
    scrollTrigger:{
        trigger:"#services h3",
        scroller:"body",
        // markers:true,
        start:"top 50%"
    }
    })
    
    t12.from(".services",{
        y:30,
        opacity:0,
        duration:0.5
    })
    t12.from(".line1.elem.left",{
        x:-300,
        opacity:0,
        duration:1
    },"anim")
    t12.from(".elem.line1.right",{
        x:300,
        opacity:0,
        duration:1
    },"anim")
    t12.from(".line2.elem.left",{
        x:-300,
        opacity:0,
        duration:1
    },"anim2")
    t12.from(".elem.line2.right",{
        x:300,
        opacity:0,
        duration:1
    },"anim2")
}
secondPageAnimation();




