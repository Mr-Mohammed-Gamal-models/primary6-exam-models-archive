/* English Revision – 6th Primary – First Term | Mr. Mohammed Gamal */
const UNITS = [
{
  id:"u1", icon:"🏝️", title:"Unit 1 – Amazing Places in Egypt",
  ar:"الوحدة الأولى: أماكن رائعة في مصر",
  blurb:"Ras Mohamed, the Red Sea and the present simple",
  vocab:[
    {w:"souvenirs", m:"things you buy to remember a place"},
    {w:"ancient sites", m:"very old places that people visit"},
    {w:"coral reefs", m:"colourful rocks under the sea where fish live"},
    {w:"mangrove trees", m:"trees that grow in salty water near the sea"},
    {w:"landscape", m:"the view of the land around you"},
    {w:"marine life", m:"the animals and plants that live in the sea"},
    {w:"snorkel", m:"to swim with a tube so you can look under the water"},
    {w:"protected area", m:"a place that the law keeps safe"},
    {w:"national park", m:"a large protected area of beautiful nature"},
    {w:"loom", m:"a machine for making cloth"},
    {w:"dye", m:"to colour cloth or wool"},
    {w:"accompany", m:"to go somewhere with another person"},
    {w:"harvest", m:"to pick the crops from the fields"},
    {w:"fishing net", m:"a tool made of rope used to catch fish"},
    {w:"responsibilities", m:"the jobs you must do"},
    {w:"repair", m:"to fix something broken"},
    {w:"salute the flag", m:"to stand and show respect to the flag"}
  ],
  rules:[
    {t:"Present simple", b:"Add <b>-s</b> (or -es) with he, she and it.", eg:"Maria <em>visits</em> ancient sites. He <em>watches</em> the fish."},
    {t:"Negatives", b:"Use <b>don't / doesn't</b> + the base verb.", eg:"He <em>doesn't go</em> snorkeling in winter."},
    {t:"Questions", b:"Use <b>Do / Does</b> + subject + base verb.", eg:"<em>Does</em> Mariam <em>listen</em> to music on the bus?"},
    {t:"Adverbs of frequency", b:"always, usually, often, sometimes, never - before the main verb.", eg:"I <em>never walk</em> to school. I always go by bus."}
  ],
  quiz:[
    {type:"mcq", q:"People come from all over the world to ______ in the clear blue sea at Ras Mohamed.", opts:["snorkel","dye","harvest","spin"], a:0, why:"Snorkel means swimming with a tube to look under the water."},
    {type:"mcq", q:"A ______ is a place that the law keeps safe for animals and plants.", opts:["playground","protected area","factory","village"], a:1, why:"A protected area is kept safe by law."},
    {type:"mcq", q:"He ______ go snorkeling in winter. It is too cold.", opts:["don't","doesn't","isn't","aren't"], a:1, why:"He needs doesn't + base verb."},
    {type:"mcq", q:"I ______ walk to school. I always go by bus.", opts:["always","never","often","usually"], a:1, why:"If he always goes by bus, he never walks."},
    {type:"type", q:"Farmers ______ (harvest) the crops every September.", a:["harvest"], why:"Farmers is plural, so the verb has no -s."},
    {type:"type", q:"______ Mariam listen to music on the bus? (Do / Does)", a:["does"], why:"Mariam = she, so we use Does."},
    {type:"order", q:"Put the words in the correct order.", words:["People","visit","ancient","sites","in","Luxor"], a:"People visit ancient sites in Luxor", why:"Subject + verb + object + place."}
  ]
},
{
  id:"u2", icon:"🌿", title:"Unit 2 – Our Nature",
  ar:"الوحدة الثانية: طبيعتنا",
  blurb:"Herbs, weather, the Nile and the present continuous",
  vocab:[
    {w:"herbs", m:"plants we use to add flavour to food"},
    {w:"basil", m:"a green herb with a strong, lovely smell"},
    {w:"mint", m:"a small green herb that tastes fresh"},
    {w:"parsley", m:"a green herb we add to salads and dishes"},
    {w:"hibiscus", m:"a red plant we use to make a tasty drink"},
    {w:"weeds", m:"wild plants that grow where we do not want them"},
    {w:"pull out", m:"to remove a plant from the ground"},
    {w:"shade", m:"a cool place away from the sun"},
    {w:"flow", m:"to move like water in a river"},
    {w:"water", m:"to give water to plants"},
    {w:"tilapia", m:"a common Egyptian fish"},
    {w:"crocodiles", m:"big, dangerous animals that live in rivers"},
    {w:"kingfisher", m:"a small colourful bird that catches fish"},
    {w:"heron", m:"a tall bird with long legs that lives near water"},
    {w:"rare", m:"not common; there are not many of them"},
    {w:"fossils", m:"the remains of animals that lived long ago"},
    {w:"sand dunes", m:"hills of sand in the desert"},
    {w:"skeleton", m:"the bones of a body"},
    {w:"waterfall", m:"water that falls from a high place"},
    {w:"weather", m:"the state of the air: sunny, rainy or windy"}
  ],
  rules:[
    {t:"Present continuous", b:"Use <b>am / is / are + verb-ing</b> for something happening now.", eg:"Ahmed <em>is playing</em> tennis in the club now."},
    {t:"Negatives", b:"Use <b>am / is / are + not</b> + verb-ing.", eg:"They <em>aren't revising</em> hard."},
    {t:"Questions", b:"Use <b>Am / Is / Are</b> + subject + verb-ing.", eg:"<em>Are</em> your aunts <em>visiting</em> you tonight?"},
    {t:"Spelling", b:"Drop the e (make -> making) and double the last letter (sit -> sitting).", eg:"He is <em>making</em> tea. They are <em>sitting</em> in the shade."}
  ],
  quiz:[
    {type:"mcq", q:"Farmers ______ the plants early in the morning.", opts:["water","waters","watering","watered"], a:0, why:"Farmers is plural, so the present simple has no -s."},
    {type:"mcq", q:"Why ______ they revising hard?", opts:["aren't","don't","didn't","wasn't"], a:0, why:"Present continuous question: why aren't they revising?"},
    {type:"mcq", q:"Ahmed ______ tennis in the club now.", opts:["is playing","play","playing","played"], a:0, why:"Now shows the present continuous: is playing."},
    {type:"mcq", q:"It is ______ today, so take an umbrella.", opts:["sunny","rainy","windy","dry"], a:1, why:"We take an umbrella when it is rainy."},
    {type:"type", q:"Look! The sun ______ (shine) over the lake.", a:["is shining"], why:"Present continuous: is + shining."},
    {type:"type", q:"There are many ______ (fossil) of ancient whales in Wadi El-Hitan.", a:["fossils"], why:"Many shows we need the plural: fossils."},
    {type:"order", q:"Put the words in the correct order.", words:["People","are","sitting","in","the","shade"], a:"People are sitting in the shade", why:"Subject + are + verb-ing + place."}
  ]
},
{
  id:"u3", icon:"👷", title:"Unit 3 – Community Builders",
  ar:"الوحدة الثالثة: بُناة المجتمع",
  blurb:"The jobs that help us, and can / can't",
  vocab:[
    {w:"community", m:"a group of people who live or work together"},
    {w:"paramedic", m:"a person who gives first help in an emergency"},
    {w:"architect", m:"a person who designs buildings"},
    {w:"mechanic", m:"a person who fixes cars and machines"},
    {w:"tailor", m:"a person who makes and repairs clothes"},
    {w:"traffic officer", m:"a person who keeps the traffic safe"},
    {w:"street cleaner", m:"a person who keeps the streets clean"},
    {w:"water resources engineer", m:"a person who makes sure we have clean water"},
    {w:"emergency", m:"a sudden situation that needs quick help"},
    {w:"brave", m:"not afraid to do difficult or scary things"},
    {w:"research", m:"to look for information to learn more"},
    {w:"award", m:"a prize you get for good work"},
    {w:"nanoscience", m:"the study of very tiny things"},
    {w:"chemistry", m:"the science of substances"},
    {w:"thorns", m:"the sharp points that grow on a plant"},
    {w:"petals", m:"the soft, coloured parts of a flower"},
    {w:"peck", m:"to pick something up with a beak"},
    {w:"unpleasant", m:"not nice; it makes you uncomfortable"},
    {w:"permission", m:"when someone allows you to do something"},
    {w:"safely", m:"in a safe way"}
  ],
  rules:[
    {t:"can / can't", b:"Use <b>can + base verb</b> for ability, and <b>can't</b> for no ability.", eg:"She <em>can draw</em> a picture. I <em>can't do</em> the research alone."},
    {t:"Questions with can", b:"Use <b>Can</b> + subject + base verb.", eg:"<em>Can</em> you <em>drive</em> a car?"},
    {t:"be able to", b:"Use <b>am / is / are able to + base verb</b>.", eg:"I <em>am able to</em> draw. Mostafa <em>isn't able to</em> read French."},
    {t:"Adverbs", b:"An adverb tells us how: safely, quickly, beautifully.", eg:"A paramedic must drive fast but <em>safely</em>."}
  ],
  quiz:[
    {type:"mcq", q:"A ______ fixes cars and machines.", opts:["mechanic","architect","tailor","paramedic"], a:0, why:"A mechanic repairs cars."},
    {type:"mcq", q:"My sister ______ swim, so she wears a life jacket in the pool.", opts:["can","can't","cann't","not can"], a:1, why:"A life jacket means she can't swim."},
    {type:"mcq", q:"______ you drive a car?", opts:["Can","Are","Do","Is"], a:0, why:"Ability question: Can you drive?"},
    {type:"mcq", q:"Dr. El-Sayed is a global expert in ______, the study of very tiny things.", opts:["nanoscience","traffic","weather","agriculture"], a:0, why:"Nanoscience is the study of very tiny things."},
    {type:"type", q:"A ______ designs buildings. (architect / mechanic)", a:["architect"], why:"Architects design buildings."},
    {type:"type", q:"She is able ______ swim very well. (to / for)", a:["to"], why:"We say able to + verb."},
    {type:"order", q:"Put the words in the correct order.", words:["A","paramedic","helps","people","in","an","emergency"], a:"A paramedic helps people in an emergency", why:"Subject + verb + object + place."}
  ]
}
];
