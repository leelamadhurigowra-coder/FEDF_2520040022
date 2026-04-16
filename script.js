function showPage(page){

let pages=document.querySelectorAll(".page")

pages.forEach(function(p){
p.style.display="none"
})

document.getElementById(page).style.display="block"

}



function showTopics(subject){

let topics=document.getElementById("topics")

if(subject=="math"){

topics.innerHTML=`
<h3>Topics</h3>
<button onclick="showContent('algebra')">Algebra</button>
<button onclick="showContent('geometry')">Geometry</button>
<button onclick="showContent('calculus')">Calculus</button>
`

}

if(subject=="science"){

topics.innerHTML=`
<h3>Topics</h3>
<button onclick="showContent('physics')">Physics</button>
<button onclick="showContent('chemistry')">Chemistry</button>
<button onclick="showContent('biology')">Biology</button>
`

}

if(subject=="english"){

topics.innerHTML=`
<h3>Topics</h3>
<button onclick="showContent('grammar')">Grammar</button>
<button onclick="showContent('literature')">Literature</button>
`

}

}



function showContent(topic){

let content=document.getElementById("content")

let data={

algebra:[
"Algebra focuses on mathematical symbols and equations used to represent relationships between numbers.",
"It helps students develop logical thinking and problem-solving abilities."
],

geometry:[
"Geometry studies shapes, angles, dimensions and spatial relationships.",
"It plays an important role in architecture, design and engineering."
],

physics:[
"Physics explains how matter and energy interact in the universe.",
"It covers concepts such as motion, force, electricity and gravity."
],

chemistry:[
"Chemistry studies substances, their properties and reactions.",
"It helps understand how materials change and interact."
],

biology:[
"Biology explores living organisms including plants, animals and humans.",
"It explains life processes such as growth, reproduction and evolution."
],

grammar:[
"Grammar provides the rules for constructing meaningful sentences.",
"It improves both written and spoken communication skills."
],

literature:[
"Literature allows students to explore stories, poems and plays.",
"It enhances imagination, empathy and critical thinking."
]

}

content.innerHTML=`<p>${data[topic][0]}</p><p>${data[topic][1]}</p>`

}



function checkAnswer(answer){

if(answer==8){

document.getElementById("quizResult").innerText="Correct Answer!"

}

else{

document.getElementById("quizResult").innerText="Incorrect. Try Again."

}

}