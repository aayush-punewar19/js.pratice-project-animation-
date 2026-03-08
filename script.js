var tl = gsap.timeline();


tl.from("#nav h3",{
   y: -50 ,
   duration:.8,
   opacity: 0,
   stagger: 0.3,


})
tl.from("#main h1",{
   x: -500,
   duration: .8,
   opacity:0,
   stagger:.2,
})
tl.from("img",{
   x:100,
   rotate:45,
   opacity:0,
   duration:.4,
   stagger: 0.4

})
tl.from("#footer h3",{
   y:50,
   duration:.8,
   stagger:.4,
   opacity:0,
})