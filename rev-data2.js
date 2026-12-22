const UNITS2 = [
{
  id:"u4", icon:"⚡", title:"Unit 4 – Resources Around Us",
  ar:"الوحدة الرابعة: الموارد من حولنا",
  blurb:"Gifts from under the ground, the High Dam and must / should",
  vocab:[
    {w:"natural resources", m:"things from nature that we use, like water and oil"},
    {w:"granite", m:"a very hard grey rock"},
    {w:"clay", m:"heavy earth we use to make bricks and pots"},
    {w:"bricks", m:"blocks of baked clay used to build houses"},
    {w:"linen", m:"cloth made from flax"},
    {w:"papyrus", m:"a plant the Ancient Egyptians used to make paper"},
    {w:"steel", m:"a strong metal made from iron"},
    {w:"solar panels", m:"boards that turn sunshine into electricity"},
    {w:"electricity", m:"power that comes through wires and lights our homes"},
    {w:"the High Dam", m:"a huge wall across the Nile in Aswan"},
    {w:"valuable", m:"worth a lot of money, or very useful"},
    {w:"metals", m:"materials like iron, gold and copper"},
    {w:"liquid", m:"something that flows, like water or oil"},
    {w:"irrigation", m:"bringing water to the land to grow crops"},
    {w:"flooding", m:"when water covers land that is usually dry"},
    {w:"pollute", m:"to make the air, water or land dirty"},
    {w:"wisely", m:"in a clever and careful way"},
    {w:"man-made", m:"made by people, not by nature"},
    {w:"amulet", m:"a small object people wore to bring good luck"},
    {w:"shiny", m:"bright and reflecting light"}
  ],
  rules:[
    {t:"must", b:"Use <b>must + base verb</b> when something is very important or a rule.", eg:"You <em>must turn off</em> the lights to save energy."},
    {t:"mustn't", b:"Use <b>mustn't + base verb</b> when something is not allowed.", eg:"You <em>mustn't throw</em> rubbish on the ground."},
    {t:"should / shouldn't", b:"Use <b>should</b> for advice and <b>shouldn't</b> for a bad idea.", eg:"You <em>should walk</em> to school. You <em>shouldn't waste</em> water."},
    {t:"made from", b:"Use <b>is made from</b> when the material changes.", eg:"Glass <em>is made from</em> sand. Paper <em>is made from</em> trees."}
  ],
  quiz:[
    {type:"mcq", q:"You ______ throw rubbish on the ground. It is not allowed.", opts:["must","mustn't","should","aren't"], a:1, why:"Not allowed means mustn't."},
    {type:"mcq", q:"You ______ turn off the lights to save energy.", opts:["mustn't","shouldn't","must","don't"], a:2, why:"Saving energy is very important, so we use must."},
    {type:"mcq", q:"Glass is made ______ sand.", opts:["from","of","with","in"], a:0, why:"The material changes, so we use made from."},
    {type:"mcq", q:"Bricks are used to ______ houses and schools.", opts:["build","building","built","builds"], a:0, why:"Used to + base verb: used to build."},
    {type:"type", q:"We must use energy ______ . (wise - adverb)", a:["wisely"], why:"The adverb of wise is wisely."},
    {type:"type", q:"Farmers use the water from the Nile for ______ . (irrigate - noun)", a:["irrigation"], why:"The noun is irrigation."},
    {type:"order", q:"Put the words in the correct order.", words:["We","should","walk","to","school"], a:"We should walk to school", why:"Subject + should + base verb."}
  ]
},
{
  id:"u5", icon:"🏛️", title:"Unit 5 – Made in Egypt",
  ar:"الوحدة الخامسة: صُنع في مصر",
  blurb:"The Grand Egyptian Museum, Benban Solar Park and the past simple",
  vocab:[
    {w:"exhibition", m:"a public show of interesting things"},
    {w:"guided tour", m:"a visit with a person who explains things"},
    {w:"brochure", m:"a small book with pictures and information"},
    {w:"souvenir", m:"something you buy to remember a place"},
    {w:"luggage", m:"the bags you take when you travel"},
    {w:"book", m:"to reserve a room, a seat or a ticket"},
    {w:"pack", m:"to put your clothes in a bag"},
    {w:"sustainable", m:"able to continue without harming the future"},
    {w:"smart city", m:"a modern city that uses technology"},
    {w:"solar energy", m:"energy that comes from the sun"},
    {w:"plateau", m:"a high, flat area of land"},
    {w:"over-crowded", m:"with too many people in one place"},
    {w:"peaceful", m:"quiet and calm"},
    {w:"vision", m:"a plan or idea for the future"},
    {w:"cable car", m:"a small cabin that carries people up a mountain"}
  ],
  rules:[
    {t:"Past simple - regular", b:"Add <b>-ed</b> to the verb.", eg:"She <em>listened</em> to music. They <em>visited</em> the museum."},
    {t:"Past simple - irregular", b:"Irregular verbs have their own second form.", eg:"He <em>built</em> our city. We <em>bought</em> tickets."},
    {t:"Past simple - negative", b:"Use <b>didn't + base verb</b>.", eg:"He <em>didn't go</em> to the library."},
    {t:"was / were", b:"Use <b>was</b> with I, he, she, it and <b>were</b> with we, you, they.", eg:"I <em>was</em> tired. They <em>were</em> happy."}
  ],
  quiz:[
    {type:"mcq", q:"The tourist phoned the hotel to ______ a room.", opts:["pack","book","buy","sell"], a:1, why:"We book a room: we reserve it."},
    {type:"mcq", q:"Did he ______ to the cinema last week?", opts:["went","go","goes","going"], a:1, why:"After Did we use the base verb: go."},
    {type:"mcq", q:"My uncle ______ his car last year.", opts:["buy","buys","bought","buying"], a:2, why:"Last year needs the past simple: bought."},
    {type:"mcq", q:"Benban is one of the world's largest solar ______ .", opts:["parks","stations","panels","supports"], a:1, why:"Benban Solar Park is one of the largest solar stations."},
    {type:"type", q:"In the past, work on the museum ______ (take) almost 20 years.", a:["took"], why:"Take is irregular: took."},
    {type:"type", q:"The Grand Egyptian Museum ______ (be) built near the Pyramids in the past.", a:["was"], why:"Singular subject in the past: was."},
    {type:"order", q:"Put the words in the correct order.", words:["Visitors","can","see","real","mummies","there"], a:"Visitors can see real mummies there", why:"Subject + can + base verb + object."}
  ]
},
{
  id:"u6", icon:"📖", title:"Unit 6 – The Story",
  ar:"الوحدة السادسة: القصة المقررة",
  blurb:"The story words, the moral and the past simple",
  vocab:[
    {w:"strength", m:"being strong"},
    {w:"wisdom", m:"good judgement; knowing the right thing to do"},
    {w:"bundle", m:"a group of things tied together"},
    {w:"sticks", m:"thin pieces of wood"},
    {w:"unity", m:"being together as one"},
    {w:"unite", m:"to come together"},
    {w:"argue", m:"to give reasons for or against something"},
    {w:"plateau", m:"a high, flat area of land"},
    {w:"lotus chalice", m:"a cup shaped like a lotus flower"},
    {w:"alabaster", m:"a white stone used for beautiful objects"},
    {w:"ceremonies", m:"special events with rituals"},
    {w:"eternal life", m:"life that never ends"},
    {w:"funeral rituals", m:"the ceremonies after someone dies"},
    {w:"wonder", m:"something amazing, like one of the wonders of the world"},
    {w:"moral", m:"the lesson a story teaches"}
  ],
  rules:[
    {t:"Story parts", b:"A story has a <b>beginning</b> (who and where), a <b>middle</b> (the problem) and an <b>end</b> (the lesson).", eg:"One day ... Then ... In the end ..."},
    {t:"Past simple questions", b:"Use <b>Did</b> + subject + base verb.", eg:"<em>Did</em> they <em>travel</em> to the Galala Plateau?"},
    {t:"Past simple negatives", b:"Use <b>didn't</b> + base verb.", eg:"They <em>didn't give</em> up."},
    {t:"The moral", b:"The moral is the lesson. For this story it is: unity is strength.", eg:"<em>Unity gives us strength.</em>"}
  ],
  quiz:[
    {type:"mcq", q:"A ______ is a group of things tied together.", opts:["bundle","plateau","chalice","petal"], a:0, why:"A bundle is a group of things tied together."},
    {type:"mcq", q:"The lesson a story teaches is called the ______ .", opts:["moral","brochure","vision","landscape"], a:0, why:"The moral is the lesson of the story."},
    {type:"mcq", q:"______ they travel to the Galala Plateau last summer?", opts:["Do","Does","Did","Are"], a:2, why:"Last summer needs Did + base verb."},
    {type:"mcq", q:"The sticks were strong only when they were ______ .", opts:["united","broken","lost","argued"], a:0, why:"Together they were united, and unity is strength."},
    {type:"type", q:"The Ancient Egyptians believed in ______ life. (eternity - adjective)", a:["eternal"], why:"The adjective is eternal: eternal life."},
    {type:"type", q:"He ______ (not / agree) with his friends yesterday.", a:["didn't agree","did not agree","didnt agree"], why:"Past simple negative: didn't + agree."},
    {type:"order", q:"Put the words in the correct order.", words:["Unity","gives","us","strength"], a:"Unity gives us strength", why:"Subject + verb + object + object."}
  ]
}
];

const LISTENING = [
{
  id:"l1", icon:"🎧", title:"Listening 1 – Eyad's School Day",
  intro:"Listen, then choose True or False.",
  script:"Eyad is a good student. He is in primary six. His school day starts early. He wakes up around 6:30 a.m. and gets dressed. He has bread, cheese and fruit for breakfast. He goes to school by bus. The school day begins at 7:30. They start it by standing in line, saluting the flag and singing the national anthem.",
  items:[
    {q:"Eyad is in primary six.", a:true},
    {q:"He goes to school by car.", a:false, why:"He goes to school by bus."},
    {q:"He has bread, cheese and fruit for breakfast.", a:true},
    {q:"The school day begins at 8:30.", a:false, why:"It begins at 7:30."}
  ]
},
{
  id:"l2", icon:"🎧", title:"Listening 2 – Hassan's Village",
  intro:"Listen, then choose True or False.",
  script:"Hassan is from a quiet village in the Dakhla Oasis in the Western Desert. People in his village make carpets and crafts. His family spins wool and weaves it on looms. Hassan helps his mother dye the wool with natural colours. Some visitors come to buy carpets from the village shops.",
  items:[
    {q:"Hassan lives in a busy city.", a:false, why:"He lives in a quiet village."},
    {q:"His family spins wool and weaves it on looms.", a:true},
    {q:"Hassan helps his mother dye the wool.", a:true},
    {q:"Visitors come to buy carpets.", a:true}
  ]
},
{
  id:"l3", icon:"🎧", title:"Listening 3 – The Nile",
  intro:"Listen, then choose True or False.",
  script:"The Nile is very important for Egyptian people. In the past, the river flooded and brought good soil. Farmers used this soil to grow food like wheat and vegetables. The Nile provides people and animals with water to drink. People also use the river to travel in boats.",
  items:[
    {q:"In the past, the Nile flooded and brought good soil.", a:true},
    {q:"Farmers used the soil to grow wheat and vegetables.", a:true},
    {q:"The Nile gives water only to animals.", a:false, why:"It gives water to people and animals."},
    {q:"People travel on the river in boats.", a:true}
  ]
}
];

const WRITING = [
{
  id:"w1", icon:"✍️", title:"Ras Mohamed National Park",
  task:"Write a paragraph of about 50 words about Ras Mohamed National Park. What is it famous for? What can visitors do there? Why must we keep it clean?",
  hints:["clear blue sea and coral reefs","swim, snorkel, dive","protected area","keep it clean and safe"],
  model:"Ras Mohamed is a special place because it has beautiful nature. It is known for its clear blue sea, colourful fish and coral reefs. Many people visit Ras Mohamed to swim, snorkel and dive. The park is home to turtles, dolphins and birds. It is a protected area, so people must keep it clean and safe."
},
{
  id:"w2", icon:"✍️", title:"Life in my village",
  task:"Write a paragraph of about 50 words about life in a village. What do people do? How do they help each other?",
  hints:["fishing or farming","spin and dye wool","the market","help each other"],
  model:"Life in the village is simple but busy. Many people work hard to support their families. Some go fishing early in the morning, and others work in fish factories or fix boats. People grow fruits and vegetables, and on Fridays they go to the market to sell food. Everyone helps each other."
},
{
  id:"w3", icon:"✍️", title:"My typical school day",
  task:"Write a paragraph of about 50 words about your school day. When does it start? What do you do first? What is your favourite subject?",
  hints:["wake up at","salute the flag","first subject","favourite subject"],
  model:"My school day starts early. I wake up around 6:30 a.m., get dressed and eat a quick breakfast. The school day begins at 7:30. We stand in line, salute the flag and sing the national anthem. The first subject is usually Arabic. My favourite subject is English. The school day ends at 1:30 p.m."
},
{
  id:"w4", icon:"✍️", title:"My favourite weather",
  task:"Write a paragraph of about 50 words about your favourite weather. What is it like? What can you do? How does it make you feel?",
  hints:["warm and sunny","clear blue sky","park and fresh air","feel happy"],
  model:"My favourite weather is warm and sunny. I like it when the sky is clear and blue. I enjoy walking outside and seeing the birds flying. On sunny days I can go to the park and play, or read in the fresh air. Warm weather makes me feel happy and active."
},
{
  id:"w5", icon:"✍️", title:"The High Dam",
  task:"Write a paragraph of about 50 words about the High Dam. Where is it? Why did Egyptians build it? How does it help people?",
  hints:["Aswan","stop flooding","irrigation","electricity"],
  model:"The High Dam is a huge wall that crosses the Nile River in Aswan. Egyptians built it to solve the problems of flooding and drought. Farmers use the water for irrigation to grow vegetables, fruits and grains all year. The dam also sends electricity to homes, schools, hospitals and factories across Egypt."
}
];

const REVIEW = [
  {type:"mcq", q:"Maria ______ to music on the bus every morning.", opts:["listen","listens","listening","is listen"], a:1, why:"Maria = she, so the present simple takes -s."},
  {type:"mcq", q:"Look! The children ______ in the garden now.", opts:["play","plays","are playing","played"], a:2, why:"Now needs the present continuous."},
  {type:"mcq", q:"A ______ designs buildings.", opts:["mechanic","architect","tailor","heron"], a:1, why:"An architect designs buildings."},
  {type:"mcq", q:"You ______ waste water. It is very precious.", opts:["must","mustn't","can","are"], a:1, why:"Wasting water is not allowed: mustn't."},
  {type:"mcq", q:"They ______ the Grand Egyptian Museum last Friday.", opts:["visit","visits","visited","visiting"], a:2, why:"Last Friday needs the past simple."},
  {type:"type", q:"She ______ (not / go) snorkeling in winter.", a:["doesn't go","does not go","doesnt go"], why:"Present simple negative with she: doesn't go."},
  {type:"type", q:"______ you able to swim? (Is / Are)", a:["are"], why:"You takes are: Are you able to swim?"},
  {type:"type", q:"Bricks are made ______ clay. (from / of)", a:["from"], why:"Clay changes when it is baked, so we use made from."},
  {type:"type", q:"The Nile is the ______ river in the world. (long)", a:["longest"], why:"Superlative of long: the longest."},
  {type:"type", q:"He ______ (build) a small boat last year.", a:["built"], why:"Build is irregular: built."}
];
