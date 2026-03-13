// --- TEXT SPLIT UTIL ---
document.querySelectorAll('.split-text').forEach(el => {
    const text = el.innerHTML;
    el.innerHTML = '';
    const span = document.createElement('span');
    span.innerHTML = text.replace(/([^\x00-\x80]|\w|\S)/g, "<span class='char' style='display:inline-block'>$&</span>");
    el.appendChild(span);
});

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// --- LOAD SEQUENCE ---
window.addEventListener("load", () => {
    const tlIntro = gsap.timeline();

    tlIntro.to(".progress", { width: "100%", duration: 1.5, ease: "power2.inOut" })
           .to(".loader-text .char", { y: -50, opacity: 0, stagger: 0.05, ease: "power2.in" }, "-=0.2")
           .to(".loader", { yPercent: -100, duration: 1, ease: "power3.inOut" })
           // Fade in initial Hero layers natively before the scroll timeline takes over
           .to("#bg-glow", { opacity: 1, duration: 1 }, "-=0.5")
           .fromTo("#visual-hero", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out" }, "-=0.5")
           .fromTo("#text-1", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, "-=1");
});


// Wait for DOM
document.addEventListener("DOMContentLoaded", () => {

    // --- MAGNETIC BUTTONS ---
    const magnets = document.querySelectorAll('.magnetic-item');
    magnets.forEach((magnet) => {
        magnet.addEventListener('mousemove', function(e) {
            const position = magnet.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;
            const btnText = magnet.querySelector('.btn-text');
            gsap.to(magnet, { x: x * 0.4, y: y * 0.4, duration: 0.5, ease: "power3.out" });
            if(btnText) gsap.to(btnText, { x: x * 0.2, y: y * 0.2, duration: 0.5, ease: "power3.out" });
        });
        magnet.addEventListener('mouseleave', function() {
            const btnText = magnet.querySelector('.btn-text');
            gsap.to(magnet, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1.2, 0.4)" });
            if(btnText) gsap.to(btnText, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1.2, 0.4)" });
        });
    });


    // --- THE MASTER SCROLL SEQUENCE (THE "MOVIE") ---
    // We attach a timeline to the massive 1000vh .story-container
    // As you scroll down, it scrubs through this precise cinematic timeline.
    
    // Calculate total scroll duration locally for GSAP timings
    // We'll use absolute timing in the timeline (1, 2, 3...) mapped to scroll progress.
    
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".story-container",
            start: "top top",
            end: "bottom bottom",
            scrub: 1 // 1 second smoothing when reversing direction
        }
    });

    // ----------------------------------------------------
    // SCENE 1: THE DIVE (0s to 2s)
    // ----------------------------------------------------
    // Fade out Hero Text
    tl.to("#text-1", { opacity: 0, y: -50, filter: "blur(10px)", duration: 0.5 }, 0);
    
    // Glow turns deeper purple
    tl.to("#bg-glow", { 
        background: "radial-gradient(circle, rgba(76,17,130,0.8) 0%, rgba(0,0,0,0) 80%)", 
        duration: 1 
    }, 0);

    // Zoom the hero image massively into the chassis to create darkness
    tl.to("#visual-hero img", { 
        scale: 5, 
        transformOrigin: "40% 60%", // Zoom into a dark spot on the body
        filter: "brightness(0.1)",  // Plunge into darkness
        duration: 2, 
        ease: "power1.inOut" 
    }, 0);

    // "Look Closer" text pops up briefly through the darkness
    tl.fromTo("#text-2", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5 }, 0.8);
    tl.to("#text-2", { opacity: 0, y: -100, filter: "blur(20px)", duration: 0.5 }, 1.5);

    // Fade entire hero visual layer out once it's dark
    tl.to("#visual-hero", { opacity: 0, duration: 0.1 }, 1.9);


    // ----------------------------------------------------
    // SCENE 2: THE SWITCH REVEAL (2s to 4s)
    // ----------------------------------------------------
    // Glow shifts to Cyan
    tl.to("#bg-glow", { 
        background: "radial-gradient(circle, rgba(0,229,255,0.4) 0%, rgba(0,0,0,0) 60%)", 
        duration: 0.5 
    }, 1.9);

    // Switch image drifts up out of the darkness
    tl.fromTo("#visual-switch", 
        { opacity: 0, y: 300, scale: 0.8 }, 
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power2.out" }, 
    2);

    // Tactility Text slides in from left
    tl.fromTo("#text-3", 
        { opacity: 0, x: -100 }, 
        { opacity: 1, x: 0, duration: 0.8 }, 
    2.2);

    // Fade both out as we transition into Exploded View
    tl.to("#text-3", { opacity: 0, x: -100, duration: 0.5 }, 3.5);
    tl.to("#visual-switch", { opacity: 0, scale: 1.2, filter: "blur(20px)", duration: 0.5 }, 3.5);


    // ----------------------------------------------------
    // SCENE 3: THE EXPLODED ANATOMY (4s to 7s)
    // ----------------------------------------------------
    // We fade in the CSS 3D switch elements *already matched* roughly to the size/position of the previous img
    tl.set("#visual-exploded", { opacity: 1 }, 3.9);
    
    // Anatomy text panel fades in
    tl.fromTo("#text-4", { opacity: 0, x: 100 }, { opacity: 1, x: 0, duration: 0.5 }, 3.9);

    // We do a complex pullback and separate on the CSS switch parts
    // It starts as a compacted brick
    tl.fromTo(".part", 
        { y: 0, rotationX: 15, rotationZ: -10 }, 
        { y: 0, rotationX: 0, rotationZ: 0, duration: 0.1 }, // Align flat real quick
    3.9);

    // POP APART SEQUENCE in slow motion
    const popDur = 2;
    // 1. Keycap flies high
    tl.to(".keycap", { y: -450, rotation: -15, scale: 1.1, duration: popDur }, 4);
    tl.to("#li-1", { color: "#fff", textShadow: "0 0 10px #00e5ff", duration: 0.2 }, 4.3);
    
    // 2. Top Housing
    tl.to(".top-housing", { y: -300, duration: popDur-0.2 }, 4.2);
    tl.to("#li-2", { color: "#fff", textShadow: "0 0 10px #00e5ff", duration: 0.2 }, 4.6);
    
    // 3. Stem protrudes
    tl.to(".stem", { y: -200, duration: popDur-0.4 }, 4.4);
    tl.to("#li-3", { color: "#fff", textShadow: "0 0 10px #00e5ff", duration: 0.2 }, 4.9);
    
    // 4. Spring extends
    tl.to(".spring", { y: -100, scaleY: 2, transformOrigin: "bottom center", duration: popDur-0.6 }, 4.6);
    tl.to("#li-4", { color: "#fff", textShadow: "0 0 10px #00e5ff", duration: 0.2 }, 5.2);
    
    // 5. Bottom Housing stays roughly in place or slightly sinks
    tl.to(".bottom-housing", { y: 0, duration: popDur-0.8 }, 4.8);
    tl.to("#li-5", { color: "#fff", textShadow: "0 0 10px #00e5ff", duration: 0.2 }, 5.5);

    // Shift glow back to purple
    tl.to("#bg-glow", { background: "radial-gradient(circle, rgba(138,43,226,0.3) 0%, rgba(0,0,0,0) 60%)", duration: 1 }, 5);

    // Fade out Anatomy
    tl.to("#visual-exploded", { opacity: 0, x: -300, filter: "blur(20px)", duration: 0.8 }, 6.5);
    tl.to("#text-4", { opacity: 0, duration: 0.8 }, 6.5);


    // ----------------------------------------------------
    // SCENE 4: PROFILE PAN DOWN (7s to 9s)
    // ----------------------------------------------------
    // Profile Image slides into view from off-screen right
    tl.fromTo("#visual-profile", 
        { opacity: 0, x: "50%", scale: 1.2 }, 
        { opacity: 1, x: "0%", scale: 1, duration: 1, ease: "power2.out" }, 
    7);
    
    // "Defy Logic" Text from left
    tl.fromTo("#text-5", 
        { opacity: 0, x: -100 }, 
        { opacity: 1, x: 0, duration: 0.8 }, 
    7.2);

    // Fade out Profile
    tl.to("#visual-profile", { opacity: 0, y: -200, filter: "blur(10px)", duration: 0.8 }, 8.5);
    tl.to("#text-5", { opacity: 0, y: -100, duration: 0.8 }, 8.5);


    // ----------------------------------------------------
    // SCENE 5: FINAL CTA (9s to 10s)
    // ----------------------------------------------------
    // Heavy glow for finale
    tl.to("#bg-glow", { 
        filter: "blur(150px)",
        scale: 1.5,
        background: "radial-gradient(circle, rgba(138,43,226,0.5) 0%, rgba(0,229,255,0.2) 60%)", 
        duration: 1 
    }, 9);

    tl.fromTo("#text-6", 
        { opacity: 0, scale: 0.5 }, 
        { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.5)" }, 
    9);

    // Master Timeline ends here.
});
