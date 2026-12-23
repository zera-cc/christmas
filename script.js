const music =
  document.getElementById("music");

const musicButton =
  document.getElementById("musicButton");

musicButton.addEventListener(
  "click",
  async()=>{

    if(music.paused){

      try{
        await music.play();
      }catch(error){
        console.log(
          "Musik tidak dapat diputar:",
          error
        );
      }

    }else{

      music.pause();

    }

  }
);

music.addEventListener(
  "play",
  ()=>{

    musicButton.classList.add(
      "playing"
    );

  }
);

music.addEventListener(
  "pause",
  ()=>{

    musicButton.classList.remove(
      "playing"
    );

  }
);

const giftImage =
  document.getElementById(
    "giftImage"
  );

giftImage.addEventListener(
  "click",
  event=>{

    event.stopPropagation();

    const link =
      document.createElement("a");

    link.href =
      "Βιντσέντια.png";

    link.download =
      "Βιντσέντια.png";

    document.body.appendChild(
      link
    );

    link.click();

    link.remove();

  }
);

const snow =
  document.createElement(
    "div"
  );

snow.className =
  "snow-container";

document.body.appendChild(
  snow
);

for(let i=0;i<55;i++){

  const flake =
    document.createElement(
      "div"
    );

  flake.className =
    "snowflake";

  const size =
    Math.random()*4+2;

  const fall =
    Math.random()*8+9;

  const sway =
    Math.random()*3+2.5;

  flake.style.left =
    Math.random()*100+"vw";

  flake.style.width =
    size+"px";

  flake.style.height =
    size+"px";

  flake.style.opacity =
    Math.random()*.5+.4;

  flake.style.animationDuration =
    `${fall}s,${sway}s`;

  flake.style.animationDelay =
    `${-Math.random()*fall}s,${-Math.random()*sway}s`;

  snow.appendChild(
    flake
  );

}

function rotate3D(
  viewport,
  target,
  opt={}
){

  let x =
    opt.x || 0;

  let y =
    opt.y || 0;

  let dragging =
    false;

  let lastX;
  let lastY;

  let moved =
    false;

  let idle;

  const clamp =
    opt.clamp ||
    [-60,60];

  const sensitivity =
    opt.sensitivity ||
    .4;

  const apply=()=>{

    target.style.transform =
      `rotateX(${x}deg) rotateY(${y}deg)`;

  };

  const stopIdle=()=>{

    if(idle){

      cancelAnimationFrame(
        idle
      );

      idle=null;

    }

  };

  const startIdle=()=>{

    stopIdle();

    let t=0;

    const loop=()=>{

      t+=.006;

      y+=
        Math.sin(t)*.05;

      apply();

      idle =
        requestAnimationFrame(
          loop
        );

    };

    idle =
      requestAnimationFrame(
        loop
      );

  };

  viewport.addEventListener(
    "pointerdown",
    e=>{

      dragging=true;

      moved=false;

      lastX =
        e.clientX;

      lastY =
        e.clientY;

      stopIdle();

      try{

        viewport.setPointerCapture(
          e.pointerId
        );

      }catch{}

    }
  );

  window.addEventListener(
    "pointermove",
    e=>{

      if(!dragging)
        return;

      const dx =
        e.clientX-lastX;

      const dy =
        e.clientY-lastY;

      if(
        Math.abs(dx)+
        Math.abs(dy)>4
      ){

        moved=true;

      }

      y +=
        dx*sensitivity;

      x -=
        dy*sensitivity;

      x =
        Math.max(
          clamp[0],
          Math.min(
            clamp[1],
            x
          )
        );

      lastX =
        e.clientX;

      lastY =
        e.clientY;

      apply();

      e.preventDefault();

    },
    {
      passive:false
    }
  );

  window.addEventListener(
    "pointerup",
    ()=>{

      if(!dragging)
        return;

      dragging=false;

      if(
        !moved &&
        opt.tap
      ){

        opt.tap();

      }

      if(opt.idle){

        setTimeout(
          ()=>{

            if(!dragging)
              startIdle();

          },
          3000
        );

      }

    }
  );

  apply();

  if(opt.idle)
    startIdle();

}

const boxViewport =
  document.getElementById(
    "boxViewport"
  );

const box =
  document.getElementById(
    "box3d"
  );

const giftScene =
  document.getElementById(
    "giftScene"
  );

const cardScene =
  document.getElementById(
    "cardScene"
  );

const card =
  document.getElementById(
    "card3d"
  );

let opened=false;

function sparks(){

  const rect =
    boxViewport.getBoundingClientRect();

  const colors=[
    "#fff",
    "#f1f1f1",
    "#ffeaa7",
    "#ff3333"
  ];

  for(
    let i=0;
    i<16;
    i++
  ){

    const s =
      document.createElement(
        "div"
      );

    s.className =
      "spark";

    const size =
      5+Math.random()*6;

    const angle =
      Math.random()*
      Math.PI*2;

    const distance =
      60+Math.random()*90;

    s.style.width =
      size+"px";

    s.style.height =
      size+"px";

    s.style.background =
      colors[
        i%colors.length
      ];

    s.style.left =
      rect.left+
      rect.width/2+
      "px";

    s.style.top =
      rect.top+
      rect.height*.3+
      "px";

    s.style.setProperty(
      "--dx",
      Math.cos(angle)*
      distance+
      "px"
    );

    s.style.setProperty(
      "--dy",
      Math.sin(angle)*
      distance+
      "px"
    );

    document.body.appendChild(
      s
    );

    setTimeout(
      ()=>s.remove(),
      950
    );

  }

}

rotate3D(
  boxViewport,
  box,
  {

    x:-16,

    y:-28,

    clamp:[
      -45,
      45
    ],

    sensitivity:.4,

    idle:true,

    tap(){

      if(opened)
        return;

      opened=true;

      music.play().catch(
        error=>{
          console.log(
            "Musik gagal diputar:",
            error
          );
        }
      );

      box.classList.add(
        "open"
      );

      document
        .querySelector(".biskuit")
        .classList.add("senang");

      document
        .querySelector(".manusia-salju")
        .classList.add("senang");

    

      sparks();

      setTimeout(
        ()=>{

          giftScene.classList.remove(
            "active"
          );

          cardScene.classList.add(
            "active"
          );

          card.classList.add(
            "entering"
          );

        },
        600
      );

    }

  }
);

const cardViewport =
  document.getElementById(
    "cardViewport"
  );

card.addEventListener(
  "animationend",
  ()=>{

    card.classList.remove(
      "entering"
    );

  }
);

rotate3D(
  cardViewport,
  card,
  {

    x:-8,

    y:-16,

    clamp:[
      -50,
      50
    ],

    sensitivity:.5,

    idle:true

  }
);

document.querySelectorAll(".tempat-rusa").forEach(tempat=>{

  const salinan =
    document.getElementById("rusa").cloneNode(true);

  salinan.removeAttribute("id");

  tempat.appendChild(salinan);

});

const rusaEl =
  document.querySelector(".rusa-terbang");

const muatanEl =
  rusaEl.querySelector(".muatan");

const hemat =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

function acak(a, b){

  return a + Math.random()*(b-a);

}

const SUDUT = ["kiriAtas","kananAtas","kiriBawah","kananBawah"];

let sudutSebelumnya = null;

function pilihSudut(){

  if(!sudutSebelumnya)
    return "kiriAtas";

  const pilihan =
    SUDUT.filter(s=> s !== sudutSebelumnya);

  return pilihan[
    Math.floor(Math.random()*pilihan.length)
  ];

}

function terbang(){

  const W = window.innerWidth;
  const H = window.innerHeight;

  const w = rusaEl.offsetWidth;
  const h = rusaEl.offsetHeight;

  const sudutAsal = pilihSudut();

  sudutSebelumnya = sudutAsal;

  const kanan = sudutAsal.startsWith("kanan");
  const bawah = sudutAsal.endsWith("Bawah");

  const cx0 = kanan ? W : 0;
  const cy0 = bawah ? H : 0;

  const sudut =
    acak(12,56) * Math.PI/180;

  const dx = Math.cos(sudut) * (kanan ? -1 : 1);
  const dy = Math.sin(sudut) * (bawah ? -1 : 1);

  const nx = -dy;
  const ny =  dx;

  const s0 = -(w/2 + h/2 + 20);

  const sX = dx>0 ? (W-cx0)/dx : (0-cx0)/dx;
  const sY = dy>0 ? (H-cy0)/dy : (0-cy0)/dy;

  const s1 =
    Math.min(sX,sY) + w/2 + h/2 + 20;

  const amp    = acak(0,34);
  const siklus = acak(.8,2.2);
  const fase   = acak(0,Math.PI*2);

  const kecepatan = acak(120,200);

  const durasi =
    (s1-s0)/kecepatan*1000;

  const tSudut =
    (-w/2 - s0)/(s1-s0);

  const N = 48;
  const frame = [];

  const balik = dx < 0;

  for(let i=0;i<=N;i++){

    const t = i/N;
    const s = s0 + (s1-s0)*t;

    const env =
      Math.min(1, Math.max(0,(t-tSudut)/.25));

    const ph =
      Math.PI*2*siklus*t + fase;

    const off =
      amp*env*Math.sin(ph);

    const lereng =
      amp*env*Math.cos(ph)
      * Math.PI*2*siklus/(s1-s0);

    const cx = cx0 + dx*s + nx*off;
    const cy = cy0 + dy*s + ny*off;

    const hx = dx + nx*lereng;
    const hy = dy + ny*lereng;

    const arah =
      balik
        ? Math.atan2(-hy,-hx)
        : Math.atan2(hy,hx);

    frame.push({
      offset:t,
      transform:
        `translate(${cx-w/2}px,${cy-h/2}px) rotate(${arah}rad)` +
        (balik ? " scaleX(-1)" : "")
    });

  }

  const anim =
    rusaEl.animate(
      frame,
      { duration:durasi, easing:"linear", fill:"forwards" }
    );

  rusaEl.style.visibility = "visible";

  anim.onfinish = ()=>{

    rusaEl.style.visibility = "hidden";

    anim.cancel();

    setTimeout(terbang, acak(300,1100));

  };

}

if(!hemat){

  setTimeout(terbang, 500);

}

function pasangLampuHuruf(){

  const NS = "http://www.w3.org/2000/svg";

  document.querySelectorAll(".lampu-run").forEach(potongan=>{

    potongan
      .querySelectorAll(":scope > .lampu-s")
      .forEach(e=> e.remove());

    let teks = "";

    potongan.childNodes.forEach(n=>{

      if(n.nodeType === 3)
        teks += n.nodeValue;

    });

    teks = teks.trim();

    if(!teks)
      return;

    const tanda =
      document.createElement("i");

    tanda.style.cssText =
      "display:inline-block;width:0;height:0;vertical-align:baseline";

    potongan.appendChild(tanda);

    const dasar =
      tanda.getBoundingClientRect().bottom -
      potongan.getBoundingClientRect().top;

    tanda.remove();

    const svg =
      document.createElementNS(NS, "svg");

    svg.setAttribute("class", "lampu-s");
    svg.setAttribute("aria-hidden", "true");

    ["ls-kabel","ls-a","ls-b","ls-c","ls-d"].forEach(kelas=>{

      const t =
        document.createElementNS(NS, "text");

      t.setAttribute("class", "ls " + kelas);
      t.setAttribute("x", "0");
      t.setAttribute("y", dasar.toFixed(1));

      t.textContent = teks;

      svg.appendChild(t);

    });

    potongan.appendChild(svg);

  });

}

pasangLampuHuruf();

if(document.fonts && document.fonts.ready)
  document.fonts.ready.then(pasangLampuHuruf);

window.addEventListener("resize", pasangLampuHuruf);