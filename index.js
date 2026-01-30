// document.addEventListener("DOMContentLoaded", () => {

//   const app = document.getElementById("app");

//   /* ---------- MENU HANDLER ---------- */
//   document.querySelector(".menu").addEventListener("click", e => {
//     if (!e.target.dataset.app) return;

//     const actions = {
//       calculator,
//       stopwatch,
//       clock,
//       temperature,
//       qr,
//       quiz,
//       tictactoe,
//       password,
//       prime,
//       table
//     };

//     actions[e.target.dataset.app]();
//   });

//   /* ---------- CALCULATOR ---------- */
//   function calculator() {
//     app.innerHTML = `
//       <h2>Calculator</h2>
//       <input id="calc" readonly><br><br>
//       <div id="keys"></div>
//     `;

//     const keys = "789+456-123*0C=/".split("");
//     const box = document.getElementById("keys");

//     keys.forEach(k => {
//       const b = document.createElement("button");
//       b.textContent = k;
//       b.onclick = () => press(k);
//       box.appendChild(b);
//     });
//   }

//   function press(k) {
//     const d = document.getElementById("calc");
//     if (k === "C") d.value = "";
//     else if (k === "=") {
//       try { d.value = eval(d.value); }
//       catch { alert("Error"); }
//     }
//     else d.value += k;
//   }

//   /* ---------- STOPWATCH ---------- */
//   let sw = 0, timer = null;
//   function stopwatch() {
//     app.innerHTML = `
//       <h2>Stopwatch</h2>
//       <h3 id="sw">${sw}</h3>
//       <button id="start">Start</button>
//       <button id="stop">Stop</button>
//       <button id="reset">Reset</button>
//     `;

//     start.onclick = () => {
//       if (!timer)
//         timer = setInterval(() => swEl(), 1000);
//     };
//     stop.onclick = () => { clearInterval(timer); timer = null; };
//     reset.onclick = () => { sw=0; swEl(); };
//   }

//   function swEl() {
//     sw++;
//     document.getElementById("sw").textContent = sw;
//   }

//   /* ---------- CLOCK ---------- */
//   function clock() {
//     app.innerHTML = `<h2 id="clk"></h2>`;
//     setInterval(() => {
//       document.getElementById("clk").textContent =
//         new Date().toLocaleTimeString();
//     }, 1000);
//   }

//   /* ---------- TEMPERATURE ---------- */
//   function temperature() {
//     app.innerHTML = `
//       <h2>Temperature</h2>
//       <input id="t">
//       <select id="m">
//         <option>C to F</option>
//         <option>F to C</option>
//       </select>
//       <button id="go">Convert</button>
//       <p id="o"></p>
//     `;
//     go.onclick = () => {
//       let v = parseFloat(t.value);
//       o.textContent = m.value === "C to F"
//         ? (v*9/5+32).toFixed(2)
//         : ((v-32)*5/9).toFixed(2);
//     };
//   }

//   /* ---------- QR ---------- */
//   function qr() {
//     app.innerHTML = `
//       <h2>QR Code</h2>
//       <input id="q">
//       <button id="g">Generate</button><br>
//       <img id="i">
//     `;
//     g.onclick = () => {
//       i.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
//         encodeURIComponent(q.value);
//     };
//   }

//   /* ---------- QUIZ ---------- */
//   let qi=0, score=0;
//   const data=[["Preserver?","Vishnu"],["Obstacle remover?","Ganesha"]];
//   function quiz() {
//     qi=0; score=0;
//     next();
//   }
//   function next() {
//     if (qi>=data.length) {
//       app.innerHTML = `<h2>Score ${score}/${data.length}</h2>`;
//       return;
//     }
//     app.innerHTML = `
//       <h2>${data[qi][0]}</h2>
//       <input id="a">
//       <button id="s">Submit</button>
//     `;
//     s.onclick = () => {
//       if (a.value===data[qi][1]) score++;
//       qi++; next();
//     };
//   }

//   /* ---------- TIC TAC TOE ---------- */
//   let b,t;
//   function tictactoe() {
//     b=Array(9).fill("");
//     t="X";
//     draw();
//   }
//   function draw() {
//     app.innerHTML="<h2>Tic Tac Toe</h2>";
//     b.forEach((v,i)=>{
//       let bt=document.createElement("button");
//       bt.textContent=v;
//       bt.onclick=()=>{if(!b[i]){b[i]=t;t=t==="X"?"O":"X";draw();}};
//       app.appendChild(bt);
//     });
//   }

//   /* ---------- PASSWORD ---------- */
//   function password() {
//     app.innerHTML=`
//       <input id="l" placeholder="Length">
//       <button id="p">Generate</button>
//       <p id="r"></p>
//     `;
//     p.onclick=()=>{
//       let c="abcABC123!@#", out="";
//       for(let i=0;i<l.value;i++)
//         out+=c[Math.floor(Math.random()*c.length)];
//       r.textContent=out;
//     };
//   }

//   /* ---------- PRIME ---------- */
//   function prime() {
//     app.innerHTML=`
//       <input id="n">
//       <button id="c">Check</button>
//       <p id="r"></p>
//     `;
//     c.onclick=()=>{
//       let x=parseInt(n.value);
//       if(x<2)return r.textContent="Not Prime";
//       for(let i=2;i<=Math.sqrt(x);i++)
//         if(x%i===0)return r.textContent="Not Prime";
//       r.textContent="Prime ✅";
//     };
//   }

//   /* ---------- TABLE ---------- */
//   function table() {
//     app.innerHTML=`
//       <input id="n">
//       <button id="p">Print</button>
//       <pre id="o"></pre>
//     `;
//     p.onclick=()=>{
//       let out="";
//       for(let i=1;i<=10;i++)
//         out+=`${n.value} x ${i} = ${n.value*i}\n`;
//       o.textContent=out;
//     };
//   }

// });
