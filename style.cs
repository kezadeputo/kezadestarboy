/* ==========================================================
   PREMIUM PORTFOLIO DESIGN SYSTEM
   Author: Senior Frontend Architecture
   ========================================================== */

/* ==========================================================
   ROOT TOKENS
   ========================================================== */

:root {

    /* COLORS */

    --color-bg: #050505;
    --color-surface: rgba(255,255,255,0.04);
    --color-surface-2: rgba(255,255,255,0.06);

    --color-white: #ffffff;

    --color-text: rgba(255,255,255,0.92);
    --color-text-secondary: rgba(255,255,255,0.62);

    --color-border: rgba(255,255,255,0.08);

    --color-blue: #4d8dff;
    --color-blue-light: #7ab6ff;

    --color-silver: #c8d0dc;

    /* TYPOGRAPHY */

    --font-primary:
        "Inter",
        -apple-system,
        BlinkMacSystemFont,
        sans-serif;

    --fs-xs: clamp(.75rem, .7rem + .2vw, .85rem);
    --fs-sm: clamp(.875rem, .8rem + .2vw, 1rem);

    --fs-md: clamp(1rem, .95rem + .3vw, 1.125rem);

    --fs-lg: clamp(1.25rem, 1.1rem + .5vw, 1.6rem);

    --fs-xl: clamp(2rem, 1.5rem + 2vw, 3.5rem);

    --fs-xxl: clamp(3rem, 5vw, 7rem);

    /* SPACING */

    --space-1: .5rem;
    --space-2: 1rem;
    --space-3: 1.5rem;
    --space-4: 2rem;
    --space-5: 3rem;
    --space-6: 4rem;
    --space-7: 6rem;
    --space-8: 8rem;

    /* RADIUS */

    --radius-sm: 12px;
    --radius-md: 20px;
    --radius-lg: 30px;
    --radius-xl: 40px;

    /* SHADOW */

    --shadow-soft:
        0 10px 40px rgba(0,0,0,.25);

    --shadow-premium:
        0 20px 80px rgba(0,0,0,.45);

    --shadow-blue:
        0 0 40px rgba(77,141,255,.25);

    /* TRANSITION */

    --ease:
        cubic-bezier(.22,1,.36,1);

    --ease-smooth:
        cubic-bezier(.16,1,.3,1);

    --duration-fast: .25s;
    --duration-normal: .5s;
    --duration-slow: .9s;

    /* CONTAINER */

    --container: 1400px;

}

/* ==========================================================
   RESET
   ========================================================== */

*,
*::before,
*::after{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

html{
    scroll-behavior:smooth;
}

body{

    font-family:var(--font-primary);

    background:var(--color-bg);

    color:var(--color-text);

    overflow-x:hidden;

    -webkit-font-smoothing:antialiased;
    text-rendering:optimizeLegibility;
}

img{
    display:block;
    width:100%;
}

a{
    color:inherit;
    text-decoration:none;
}

button,
input,
textarea{
    font:inherit;
}

ul{
    list-style:none;
}

/* ==========================================================
   GLOBAL
   ========================================================== */

.container{

    width:min(
        calc(100% - 48px),
        var(--container)
    );

    margin-inline:auto;
}

.section{
    padding-block:clamp(100px,12vw,180px);
}

.section-header{

    margin-bottom:80px;

    max-width:800px;
}

.section-header span{

    display:inline-block;

    color:var(--color-blue);

    margin-bottom:14px;

    font-size:var(--fs-sm);

    letter-spacing:.15em;

    text-transform:uppercase;
}

.section-header h2{

    font-size:clamp(2rem,5vw,5rem);

    line-height:.95;

    font-weight:800;

    letter-spacing:-.04em;
}

/* ==========================================================
   NOISE TEXTURE
   ========================================================== */

body::before{

    content:"";

    position:fixed;
    inset:0;

    pointer-events:none;

    opacity:.025;

    background-image:
        radial-gradient(
            rgba(255,255,255,.7) 1px,
            transparent 1px
        );

    background-size:3px 3px;

    z-index:999;
}

/* ==========================================================
   CURSOR
   ========================================================== */

.cursor{

    position:fixed;

    width:12px;
    height:12px;

    border-radius:50%;

    background:white;

    pointer-events:none;

    z-index:9999;

    mix-blend-mode:difference;
}

.cursor-follower{

    position:fixed;

    width:40px;
    height:40px;

    border-radius:50%;

    border:1px solid rgba(255,255,255,.3);

    pointer-events:none;

    z-index:9998;

    transition:
        width .3s,
        height .3s,
        border-color .3s;
}

/* ==========================================================
   AURORA
   ========================================================== */

.aurora-wrapper{

    position:fixed;

    inset:0;

    pointer-events:none;

    overflow:hidden;

    z-index:-1;
}

.aurora{

    position:absolute;

    filter:blur(120px);

    opacity:.35;

    border-radius:50%;
}

.aurora-1{

    width:600px;
    height:600px;

    background:#2f6dff;

    top:-150px;
    left:-100px;

    animation:floatOne 20s infinite alternate;
}

.aurora-2{

    width:500px;
    height:500px;

    background:#5bc4ff;

    right:-120px;
    top:10%;

    animation:floatTwo 24s infinite alternate;
}

.aurora-3{

    width:700px;
    height:700px;

    background:#18294a;

    bottom:-200px;
    left:30%;

    animation:floatThree 30s infinite alternate;
}

@keyframes floatOne{

    from{
        transform:translate3d(0,0,0);
    }

    to{
        transform:translate3d(
            150px,
            100px,
            0
        );
    }
}

@keyframes floatTwo{

    from{
        transform:translate3d(0,0,0);
    }

    to{
        transform:translate3d(
            -120px,
            150px,
            0
        );
    }
}

@keyframes floatThree{

    from{
        transform:translate3d(0,0,0);
    }

    to{
        transform:translate3d(
            80px,
            -120px,
            0
        );
    }
}

/* ==========================================================
   HEADER
   ========================================================== */

.header{

    position:fixed;

    top:0;
    left:0;

    width:100%;

    z-index:1000;

    padding-top:18px;
}

.navbar{

    display:flex;

    align-items:center;

    justify-content:space-between;

    min-height:72px;

    backdrop-filter:blur(25px);

    background:
        rgba(255,255,255,.04);

    border:1px solid
        rgba(255,255,255,.08);

    border-radius:999px;

    padding-inline:28px;

    transition:.4s var(--ease);
}

.logo{

    font-size:1.2rem;

    font-weight:800;

    letter-spacing:-.04em;
}

.nav-links{

    display:flex;
    gap:2rem;
}

.nav-links a{

    position:relative;

    color:var(--color-text-secondary);

    transition:.35s;
}

.nav-links a:hover{

    color:white;
}

.nav-links a::after{

    content:"";

    position:absolute;

    bottom:-8px;
    left:0;

    width:0;

    height:2px;

    background:white;

    transition:.4s var(--ease);
}

.nav-links a:hover::after{
    width:100%;
}

.menu-btn{

    display:none;

    border:none;

    background:none;

    cursor:pointer;
}

.menu-btn span{

    display:block;

    width:24px;
    height:2px;

    background:white;

    margin:5px 0;
}

/* ==========================================================
   HERO
   ========================================================== */

.hero{

    min-height:100vh;

    display:flex;

    align-items:center;

    position:relative;

    overflow:hidden;
}

.hero-content{

    position:relative;

    z-index:2;

    max-width:900px;
}

.hero-badge{

    display:inline-flex;

    align-items:center;

    gap:10px;

    padding:12px 18px;

    border-radius:999px;

    background:
        rgba(255,255,255,.06);

    border:1px solid
        rgba(255,255,255,.08);

    margin-bottom:28px;
}

.hero-title{

    font-size:var(--fs-xxl);

    line-height:.92;

    letter-spacing:-.06em;

    font-weight:900;

    max-width:1000px;
}

.hero-title span{

    display:block;

    color:var(--color-blue-light);
}

.hero-description{

    max-width:700px;

    margin-top:30px;

    color:var(--color-text-secondary);

    line-height:1.8;

    font-size:var(--fs-md);
}

.hero-actions{

    margin-top:40px;

    display:flex;

    gap:18px;

    flex-wrap:wrap;
}

/* ==========================================================
   BUTTONS
   ========================================================== */

.btn{

    position:relative;

    overflow:hidden;

    display:inline-flex;

    align-items:center;

    justify-content:center;

    padding:18px 28px;

    border-radius:999px;

    transition:.4s var(--ease);

    cursor:pointer;
}

.btn-primary{

    background:white;

    color:black;

    font-weight:700;
}

.btn-primary:hover{

    transform:
        translateY(-3px);

    box-shadow:
        var(--shadow-premium);
}

.btn-secondary{

    border:1px solid
        rgba(255,255,255,.1);

    background:
        rgba(255,255,255,.04);
}

.btn-secondary:hover{

    background:
        rgba(255,255,255,.08);
}

/* ==========================================================
   HERO ORBS
   ========================================================== */

.hero-orb{

    position:absolute;

    border-radius:50%;

    filter:blur(80px);

    pointer-events:none;
}

.orb-1{

    width:300px;
    height:300px;

    background:
        rgba(77,141,255,.35);

    right:15%;
    top:20%;
}

.orb-2{

    width:250px;
    height:250px;

    background:
        rgba(91,196,255,.25);

    bottom:15%;
    left:10%;
}