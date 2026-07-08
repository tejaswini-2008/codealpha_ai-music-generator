const synth = new Tone.Synth().toDestination();

const notes = [
"C4","D4","E4","F4",
"G4","A4","B4","C5"
];

let melodies = [];

function createMelody(){

let melody=[];

for(let i=0;i<8;i++){

let randomNote=notes[Math.floor(Math.random()*notes.length)];

melody.push(randomNote);

}

return melody;

}

document.getElementById("generateBtn").addEventListener("click",()=>{

melodies=[];

const container=document.getElementById("melodies");

container.innerHTML="";

for(let i=0;i<5;i++){

let melody=createMelody();

melodies.push(melody);

let btn=document.createElement("button");

btn.innerHTML="▶ Play Melody "+(i+1);

btn.className="melody";

btn.onclick=()=>playMelody(melody);

container.appendChild(btn);

container.appendChild(document.createElement("br"));

}

});

async function playMelody(melody){

await Tone.start();

let now=Tone.now();

for(let i=0;i<melody.length;i++){

synth.triggerAttackRelease(

melody[i],

"8n",

now+i*0.5

);

}

}