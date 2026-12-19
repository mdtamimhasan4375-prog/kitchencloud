/* KitchenCloud — multi-brand cloud kitchen. Static front-end; all state in localStorage (kc_ prefix). */
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>"$"+Number(n).toFixed(2);
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{const v=localStorage.getItem("kc_"+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem("kc_"+k,JSON.stringify(v))}catch(e){}}};
const uid=p=>p+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const stars=r=>"★★★★★".slice(0,Math.round(r))+"☆☆☆☆☆".slice(0,5-Math.round(r));
const params=new URLSearchParams(location.search);
const img=id=>"images/"+id+".jpg";

/* ---------- brands & catalogue ---------- */
const BRANDS=[
 {id:"dum-and-co",name:"Dum & Co.",cuisine:"Biryani & North Indian",color:"#e8762d",rating:4.8,reviews:5214,time:"25–35 min",min:12,img:img(1624487),story:"Born in a family kitchen where Friday meant a sealed handi and saffron milk, Dum & Co. slow-cooks every biryani on dum — layered, sealed and rested — exactly the way it was taught at home, now fired to order in our cloud kitchen.",chef:"Head chef Farhana Rahman, 14 years on dum cooking"},
 {id:"stack-theory",name:"Stack Theory",cuisine:"Smash Burgers & Shakes",color:"#e33e2b",rating:4.7,reviews:6102,time:"20–30 min",min:10,img:img(1639557),story:"Stack Theory started as a late-night argument about the perfect crust. We smash every patty to order on a screaming-hot plancha, bake our potato buns each morning and never freeze a fry.",chef:"Head chef Marcus Lee, former diner grill master"},
 {id:"verde-bowls",name:"Verde Bowls",cuisine:"Healthy Bowls & Salads",color:"#2e9e5b",rating:4.9,reviews:3988,time:"15–25 min",min:11,img:img(1640777),story:"Verde Bowls is our nutritionist-led kitchen: every bowl is built to a macro target, dressings are whisked daily and greens are chopped through the day so nothing wilts in a fridge.",chef:"Nutritionist-led menu by Dr. Ana Silva"},
 {id:"umami-lane",name:"Umami Lane",cuisine:"Sushi, Ramen & Noodles",color:"#3b5bdb",rating:4.8,reviews:4471,time:"25–40 min",min:14,img:img(2098085),story:"Umami Lane pairs a sushi counter's precision with a ramen bar's soul. Rice is seasoned in small batches, broths simmer for nine hours and noodles are pulled fresh for every ticket.",chef:"Head chef Kenji Watanabe, trained in Osaka"},
 {id:"sugar-circuit",name:"Sugar Circuit",cuisine:"Desserts & Celebration Cakes",color:"#e34a8a",rating:4.9,reviews:3540,time:"20–30 min",min:9,img:img(3026804),story:"Sugar Circuit is the pastry lab inside KitchenCloud — brownies baked in small trays all day, celebration cakes finished to order and gelato churned every morning.",chef:"Head pastry chef Lina Moreau"},
 {id:"daybreak-club",name:"Daybreak Club",cuisine:"All-Day Breakfast & Coffee",color:"#d98e04",rating:4.7,reviews:2876,time:"15–25 min",min:8,img:img(103124),story:"Daybreak Club serves the breakfast you wish you had time to cook — eggs any style, buttermilk pancakes and single-origin coffee — from 7am until late, every single day.",chef:"Head chef Tom Okafor, brunch specialist"}
];
const brandById=id=>BRANDS.find(b=>b.id===id);
const DISHES=[
 /* Dum & Co. */
 {id:"royal-chicken-biryani",brand:"dum-and-co",name:"Royal Chicken Biryani",cat:"Biryani",price:14.99,img:img(1624487),veg:0,spicy:1,kcal:820,rating:4.9,reviews:2412,tag:"Bestseller",desc:"Saffron-layered basmati sealed on dum with marinated chicken, crisp onions, mint and a boiled egg, served with mirchi ka salan and raita.",ing:"Basmati, chicken, saffron, fried onion, mint, whole spices, egg"},
 {id:"grand-dum-feast",brand:"dum-and-co",name:"Grand Dum Feast Platter",cat:"Sharing",price:34.99,img:img(958545),veg:0,spicy:1,kcal:1980,rating:4.8,reviews:864,tag:"For 3–4",desc:"A table spread of curries, kebabs, buttered naan and dips — the full Dum & Co. experience in one generous platter.",ing:"Mixed curries, kebabs, naan, chutneys, salad"},
 {id:"charcoal-chicken-skewers",brand:"dum-and-co",name:"Charcoal Chicken Skewers",cat:"Grill",price:12.49,img:img(106343),veg:0,spicy:1,kcal:540,rating:4.7,reviews:1105,tag:"",desc:"Overnight-marinated chicken chargrilled over charcoal with herb salad and a chilli-lime dip.",ing:"Chicken, yoghurt marinade, herb salad, chilli-lime dip"},
 {id:"crisp-punjabi-samosa",brand:"dum-and-co",name:"Crisp Punjabi Samosa (4)",cat:"Starters",price:6.99,img:img(2474658),veg:1,spicy:1,kcal:420,rating:4.6,reviews:733,tag:"",desc:"Flaky pastry folded around spiced potato and peas, fried to order with tamarind and mint chutneys.",ing:"Potato, peas, cumin, pastry, tamarind, mint"},
 {id:"pav-bhaji-rolls",brand:"dum-and-co",name:"Mumbai Pav Bhaji & Rolls",cat:"Street Food",price:11.49,img:img(5410400),veg:1,spicy:1,kcal:680,rating:4.7,reviews:592,tag:"Street classic",desc:"Buttery mashed vegetable curry showered with coriander and onion, with toasted pav rolls for scooping.",ing:"Mixed vegetables, tomato, butter, pav rolls, coriander"},
 {id:"smoky-chicken-kathi",brand:"dum-and-co",name:"Smoky Chicken Kathi Roll",cat:"Wraps",price:10.99,img:img(461198),veg:0,spicy:1,kcal:610,rating:4.5,reviews:486,tag:"",desc:"Charred chicken, crunchy slaw and chipotle mayo rolled in a flaky paratha with a squeeze of lime.",ing:"Chicken, paratha, slaw, chipotle mayo, lime"},
 /* Stack Theory */
 {id:"double-smash-classic",brand:"stack-theory",name:"Double Smash Classic",cat:"Burgers",price:13.99,img:img(1639557),veg:0,spicy:0,kcal:890,rating:4.9,reviews:3204,tag:"Bestseller",desc:"Two smashed patties with lacy edges, American cheese, shredded lettuce, tomato and house sauce in a toasted potato bun.",ing:"Beef, American cheese, lettuce, tomato, house sauce, potato bun"},
 {id:"stack-and-fries",brand:"stack-theory",name:"Stack Burger & Fries Plate",cat:"Burgers",price:15.49,img:img(70497),veg:0,spicy:0,kcal:1120,rating:4.7,reviews:1543,tag:"",desc:"Our signature stack with skin-on fries and a garlic dip — the full diner plate, delivered hot.",ing:"Beef, cheese, fries, garlic dip, salad"},
 {id:"bbq-brisket-burger",brand:"stack-theory",name:"BBQ Brisket Burger",cat:"Burgers",price:16.99,img:img(660282),veg:0,spicy:1,kcal:1040,rating:4.8,reviews:987,tag:"Smoky",desc:"Smoked brisket folded through melted cheese and sticky barbecue sauce with waffle fries on the side.",ing:"Beef brisket, cheese, BBQ sauce, waffle fries"},
 {id:"double-trouble",brand:"stack-theory",name:"Double Trouble & Fries",cat:"Burgers",price:17.49,img:img(2983101),veg:0,spicy:0,kcal:1240,rating:4.8,reviews:1218,tag:"For big appetites",desc:"A double-decker tower with double cheese, pickles and secret sauce, piled next to a mountain of fries.",ing:"Double beef, double cheese, pickles, secret sauce, fries"},
 {id:"classic-cheeseburger",brand:"stack-theory",name:"Classic Cheeseburger Meal",cat:"Burgers",price:12.99,img:img(3219483),veg:0,spicy:0,kcal:960,rating:4.6,reviews:2087,tag:"",desc:"The timeless one: seared patty, melted cheese, crisp lettuce and fries, exactly as it should be.",ing:"Beef, cheese, lettuce, tomato, fries"},
 {id:"golden-fries",brand:"stack-theory",name:"Golden Skin-On Fries",cat:"Sides",price:5.49,img:img(1583884),veg:1,spicy:0,kcal:420,rating:4.6,reviews:1760,tag:"",desc:"Twice-cooked skin-on fries tossed in smoked paprika salt with house garlic dip.",ing:"Potato, paprika salt, garlic dip"},
 /* Verde Bowls */
 {id:"rainbow-grain-bowl",brand:"verde-bowls",name:"Rainbow Grain Bowl",cat:"Bowls",price:12.99,img:img(1640777),veg:1,spicy:0,kcal:560,rating:4.9,reviews:1876,tag:"Bestseller",desc:"Quinoa, roasted vegetables, chickpeas and greens with a lemon-tahini drizzle — 24g of plant protein in every bowl.",ing:"Quinoa, chickpeas, roasted vegetables, greens, tahini"},
 {id:"avocado-strawberry-salad",brand:"verde-bowls",name:"Avocado & Strawberry Salad",cat:"Salads",price:11.99,img:img(1213710),veg:1,spicy:0,kcal:430,rating:4.7,reviews:764,tag:"",desc:"Avocado, strawberries, feta and olives over crisp greens with toasted sourdough and balsamic.",ing:"Avocado, strawberry, feta, olives, greens, sourdough"},
 {id:"village-greek-salad",brand:"verde-bowls",name:"Village Greek Salad",cat:"Salads",price:9.99,img:img(1059905),veg:1,spicy:0,kcal:340,rating:4.7,reviews:912,tag:"",desc:"Tomatoes, cucumber, olives, red onion and creamy feta with oregano and lemon-olive dressing.",ing:"Tomato, cucumber, feta, olives, red onion, oregano"},
 {id:"green-goddess-salad",brand:"verde-bowls",name:"Green Goddess Salad",cat:"Salads",price:10.99,img:img(1152237),veg:1,spicy:0,kcal:390,rating:4.6,reviews:548,tag:"",desc:"Peppery leaves, feta crumbles, cherry tomatoes and chilli crunch under our herby green goddess dressing.",ing:"Mixed leaves, feta, cherry tomato, herbs, chilli crunch"},
 {id:"loaded-sweet-potato",brand:"verde-bowls",name:"Loaded Sweet Potato Wedges",cat:"Bowls",price:11.49,img:img(1640772),veg:1,spicy:1,kcal:520,rating:4.8,reviews:831,tag:"Chef's pick",desc:"Roasted sweet potato wedges loaded with salsa, herbed yoghurt and crunchy slaw.",ing:"Sweet potato, salsa, yoghurt, slaw, coriander"},
 {id:"roasted-tomato-soup",brand:"verde-bowls",name:"Roasted Tomato Soup",cat:"Soups",price:7.99,img:img(539451),veg:1,spicy:0,kcal:280,rating:4.5,reviews:402,tag:"",desc:"Slow-roasted tomatoes blended with basil and a swirl of cream, with warm crusty bread.",ing:"Tomato, basil, cream, crusty bread"},
 /* Umami Lane */
 {id:"nigiri-sets-board",brand:"umami-lane",name:"Chef's Nigiri Board",cat:"Sushi",price:21.99,img:img(2098085),veg:0,spicy:0,kcal:480,rating:4.9,reviews:1320,tag:"Bestseller",desc:"Hand-pressed nigiri of salmon, tuna and prawn with fresh wasabi, pickled ginger and house soy.",ing:"Sushi rice, salmon, tuna, prawn, wasabi, ginger"},
 {id:"salmon-maki-platter",brand:"umami-lane",name:"Salmon Maki Platter",cat:"Sushi",price:24.99,img:img(2323398),veg:0,spicy:0,kcal:640,rating:4.8,reviews:965,tag:"For sharing",desc:"A generous board of salmon maki, uramaki and nigiri — made for two, fought over by three.",ing:"Salmon, sushi rice, nori, avocado, cucumber"},
 {id:"garden-maki-rolls",brand:"umami-lane",name:"Garden Maki Rolls (8)",cat:"Sushi",price:12.99,img:img(357756),veg:1,spicy:0,kcal:360,rating:4.6,reviews:587,tag:"",desc:"Crisp cucumber, avocado and pickled carrot rolled in seasoned rice and nori with sesame.",ing:"Cucumber, avocado, carrot, sushi rice, nori, sesame"},
 {id:"tonkotsu-ramen",brand:"umami-lane",name:"Tonkotsu-Style Ramen",cat:"Ramen",price:16.99,img:img(884600),veg:0,spicy:1,kcal:780,rating:4.9,reviews:1745,tag:"9-hour broth",desc:"Rich nine-hour broth, chashu slices, a jammy egg, spring onion and nori over springy noodles.",ing:"Noodles, broth, chashu, egg, spring onion, nori"},
 {id:"wok-tossed-noodles",brand:"umami-lane",name:"Wok-Tossed Sesame Noodles",cat:"Noodles",price:13.49,img:img(2456435),veg:1,spicy:1,kcal:690,rating:4.7,reviews:1102,tag:"",desc:"Noodles tossed in a smoking wok with peppers, broccoli, sesame and a glossy chilli-soy glaze.",ing:"Noodles, peppers, broccoli, sesame, chilli-soy glaze"},
 {id:"spicy-salmon-noodle-soup",brand:"umami-lane",name:"Spicy Salmon Noodle Soup",cat:"Noodles",price:15.99,img:img(699953),veg:0,spicy:1,kcal:620,rating:4.7,reviews:693,tag:"Spicy",desc:"Silky rice noodles in a chilli-lime broth with salmon, peanuts, herbs and fresh red chilli.",ing:"Rice noodles, salmon, chilli, lime, peanuts, herbs"},
 /* Sugar Circuit */
 {id:"raspberry-fudge-brownie",brand:"sugar-circuit",name:"Raspberry Fudge Brownie",cat:"Bakes",price:5.99,img:img(3026804),veg:1,spicy:0,kcal:450,rating:4.9,reviews:2134,tag:"Bestseller",desc:"Warm, dense chocolate brownie studded with raspberries and dark chocolate chips.",ing:"Dark chocolate, raspberry, butter, cocoa"},
 {id:"black-forest-celebration",brand:"sugar-circuit",name:"Black Forest Celebration Cake",cat:"Cakes",price:32.99,img:img(2144200),veg:1,spicy:0,kcal:2640,rating:4.9,reviews:764,tag:"Serves 8",desc:"Chocolate sponge, cherries and whipped cream under dark chocolate curls — finished to order for your occasion.",ing:"Chocolate sponge, cherry, cream, chocolate curls"},
 {id:"strawberry-cheesecake",brand:"sugar-circuit",name:"Strawberry Glaze Cheesecake",cat:"Cakes",price:7.49,img:img(1098592),veg:1,spicy:0,kcal:480,rating:4.8,reviews:918,tag:"",desc:"Baked vanilla cheesecake on a biscuit base with a glossy strawberry glaze and fresh berries.",ing:"Cream cheese, strawberry, biscuit base, vanilla"},
 {id:"gelato-cups-pair",brand:"sugar-circuit",name:"Gelato Cups (Pair)",cat:"Gelato",price:6.49,img:img(1362534),veg:1,spicy:0,kcal:380,rating:4.7,reviews:1105,tag:"",desc:"Two cups of morning-churned gelato — strawberry and stracciatella — with sprinkles on top.",ing:"Strawberry gelato, stracciatella gelato, sprinkles"},
 {id:"glazed-donut-stack",brand:"sugar-circuit",name:"Glazed Donut Stack (6)",cat:"Bakes",price:9.99,img:img(3338681),veg:1,spicy:0,kcal:1080,rating:4.6,reviews:642,tag:"For sharing",desc:"Six pillowy ring donuts in rotating glazes — chocolate, strawberry sprinkle and vanilla.",ing:"Donut dough, chocolate glaze, strawberry glaze, sprinkles"},
 {id:"tiramisu-slice",brand:"sugar-circuit",name:"Classic Tiramisu Slice",cat:"Cakes",price:7.99,img:img(1854652),veg:1,spicy:0,kcal:520,rating:4.8,reviews:855,tag:"",desc:"Espresso-soaked layers, mascarpone cream and a dusting of cocoa — the Italian classic, done properly.",ing:"Mascarpone, espresso, ladyfingers, cocoa"},
 /* Daybreak Club */
 {id:"full-daybreak-plate",brand:"daybreak-club",name:"Full Daybreak Plate",cat:"Breakfast",price:13.99,img:img(103124),veg:0,spicy:0,kcal:860,rating:4.8,reviews:1548,tag:"Bestseller",desc:"Eggs any style on sourdough with crispy hash, grilled tomato and a proper cup of coffee.",ing:"Eggs, sourdough, hash, tomato, coffee"},
 {id:"buttermilk-pancakes",brand:"daybreak-club",name:"Buttermilk Pancake Stack",cat:"Breakfast",price:11.99,img:img(376464),veg:1,spicy:0,kcal:740,rating:4.9,reviews:1922,tag:"Weekend favourite",desc:"Fluffy buttermilk pancakes with berries, maple syrup and whipped mascarpone.",ing:"Buttermilk pancakes, berries, maple syrup, mascarpone"},
 {id:"avocado-egg-toast",brand:"daybreak-club",name:"Avocado & Egg Toast",cat:"Breakfast",price:10.99,img:img(566566),veg:1,spicy:0,kcal:520,rating:4.7,reviews:986,tag:"",desc:"Smashed avocado and jammy eggs on seeded sourdough with seeds and chilli flakes.",ing:"Avocado, eggs, sourdough, seeds, chilli"},
 {id:"berry-smoothie-bowl",brand:"daybreak-club",name:"Berry Smoothie Bowl",cat:"Healthy Start",price:9.99,img:img(1099680),veg:1,spicy:0,kcal:410,rating:4.8,reviews:733,tag:"",desc:"Blended berries and mango topped with fresh fruit, nuts and coconut — sunshine in a bowl.",ing:"Berries, mango, banana, nuts, coconut"},
 {id:"pomegranate-egg-toast",brand:"daybreak-club",name:"Pomegranate Egg Toast",cat:"Breakfast",price:10.49,img:img(793785),veg:1,spicy:0,kcal:490,rating:4.6,reviews:521,tag:"",desc:"Avocado toast crowned with soft eggs, pomegranate jewels and fresh herbs.",ing:"Avocado, eggs, pomegranate, herbs, sourdough"},
 {id:"single-origin-cold-brew",brand:"daybreak-club",name:"Single-Origin Cold Brew",cat:"Coffee",price:5.49,img:img(2067404),veg:1,spicy:0,kcal:15,rating:4.7,reviews:664,tag:"18-hour steep",desc:"Ethiopian beans steeped for 18 hours for a smooth, chocolatey cold brew with zero bitterness.",ing:"Single-origin coffee, filtered water"}
];
const dishById=id=>DISHES.find(d=>d.id===id);
const ADDONS=[{id:"extra-protein",label:"Extra protein portion",price:3.49},{id:"extra-sauce",label:"Extra house sauce",price:0.99},{id:"garlic-bread",label:"Garlic bread (2 pc)",price:2.99},{id:"side-salad",label:"Side salad",price:3.49},{id:"chilli-oil",label:"Chilli oil pot",price:0.79},{id:"cheese-top",label:"Melted cheese top",price:1.99}];
const COMBOS=[
 {id:"family-cloud-feast",name:"Family Cloud Feast",img:img(958545),price:44.99,was:58.96,serves:"Serves 4",desc:"Royal chicken biryani, grand dum feast platter and a raspberry fudge brownie to finish — three brands, one delivery.",items:["royal-chicken-biryani","grand-dum-feast","raspberry-fudge-brownie"]},
 {id:"burger-brownie-night",name:"Burger & Brownie Night",img:img(1639557),price:27.99,was:35.96,serves:"Serves 2",desc:"Two double smash classics, golden fries and brownies from Sugar Circuit for the perfect night in.",items:["double-smash-classic","double-smash-classic","golden-fries","raspberry-fudge-brownie"]},
 {id:"sushi-date-box",name:"Sushi Date Box",img:img(2323398),price:39.99,was:49.97,serves:"Serves 2",desc:"Salmon maki platter, garden maki rolls and a strawberry cheesecake — date night, sorted.",items:["salmon-maki-platter","garden-maki-rolls","strawberry-cheesecake"]},
 {id:"green-reset",name:"Green Reset Combo",img:img(1640777),price:24.99,was:31.97,serves:"Serves 2",desc:"Rainbow grain bowl, avocado salad and roasted tomato soup — light, fresh and properly filling.",items:["rainbow-grain-bowl","avocado-strawberry-salad","roasted-tomato-soup"]},
 {id:"slow-sunday-brunch",name:"Slow Sunday Brunch",img:img(376464),price:29.99,was:37.96,serves:"Serves 2–3",desc:"Pancake stack, full daybreak plate and two cold brews — Sunday, delivered.",items:["buttermilk-pancakes","full-daybreak-plate","single-origin-cold-brew","single-origin-cold-brew"]},
 {id:"ramen-and-gelato",name:"Ramen & Gelato Duo",img:img(884600),price:26.99,was:33.97,serves:"Serves 2",desc:"Two tonkotsu-style ramens with gelato cups to cool things down afterwards.",items:["tonkotsu-ramen","tonkotsu-ramen","gelato-cups-pair"]}
];
const PROMOS={
 "CLOUD20":{type:"percent",value:20,min:25,label:"20% off orders over $25"},
 "FIRSTORDER":{type:"percent",value:30,min:15,firstOnly:1,label:"30% off your first order over $15"},
 "FAMILY15":{type:"percent",value:15,min:40,label:"15% off family orders over $40"},
 "FREEDEL":{type:"freedel",value:0,min:30,label:"Free delivery on orders over $30"}
};
const ZONES=[
 {id:"central",name:"KitchenCloud Central Kitchen",area:"Downtown",address:"Unit 4, Meridian Food Hub, Downtown",phone:"+1 (555) 720-4101",hours:"07:00 – 23:00",rating:4.8,zones:["100","101","102"],brands:"All 6 brands"},
 {id:"riverside",name:"KitchenCloud Riverside",area:"Riverside",address:"18 Quay Walk, Riverside",phone:"+1 (555) 720-4102",hours:"07:00 – 22:30",rating:4.7,zones:["103","104"],brands:"All 6 brands"},
 {id:"university",name:"KitchenCloud University Quarter",area:"University Quarter",address:"52 College Green, University Quarter",phone:"+1 (555) 720-4103",hours:"07:00 – 00:00",rating:4.6,zones:["105","106"],brands:"5 brands (no Sugar Circuit cakes)"},
 {id:"northgate",name:"KitchenCloud Northgate",area:"Northgate",address:"Unit 9, Northgate Retail Park",phone:"+1 (555) 720-4104",hours:"08:00 – 22:00",rating:4.5,zones:["107","108"],brands:"All 6 brands"},
 {id:"old-town",name:"KitchenCloud Old Town",area:"Old Town",address:"7 Cobble Lane, Old Town",phone:"+1 (555) 720-4105",hours:"08:00 – 23:00",rating:4.9,zones:["109","110"],brands:"All 6 brands"},
 {id:"harbor",name:"KitchenCloud Harbor Point",area:"Harbor Point",address:"Pier 6, Harbor Point",phone:"+1 (555) 720-4106",hours:"07:00 – 23:00",rating:4.7,zones:["111","112"],brands:"All 6 brands"}
];
const REVIEWS=[
 {name:"Maya R.",stars:5,text:"Ordered biryani for me and a burger for my partner from the same cart — both arrived hot together in 28 minutes. This is how delivery should work."},
 {name:"Daniel K.",stars:5,text:"The tonkotsu broth tastes like it really simmered all day. Umami Lane has ruined other ramen for me."},
 {name:"Priya S.",stars:5,text:"Verde Bowls lists macros on every dish and the rainbow bowl actually keeps me full until dinner. Rare and wonderful."},
 {name:"Tom H.",stars:4,text:"Pancakes at 9pm because Daybreak Club serves breakfast all day. No notes. Well, one: more maple syrup next time."},
 {name:"Lena M.",stars:5,text:"Black forest cake for my mum's birthday arrived boxed like a gift and tasted like a proper patisserie made it — because one did."},
 {name:"Omar F.",stars:5,text:"Tracking was accurate to the minute and the multi-brand routing note meant my sushi and brownie travelled in separate bags. Smart."}
];

/* ---------- state ---------- */
const getCart=()=>store.get("cart",[]), setCart=c=>{store.set("cart",c);paintBadges()};
const cartCount=()=>getCart().reduce((a,i)=>a+i.qty,0);
const cartSubtotal=()=>getCart().reduce((a,i)=>a+i.unit*i.qty,0);
const getFavs=()=>store.get("favs",[]), isFav=id=>getFavs().includes(id);
function toggleFav(id){let f=getFavs();if(f.includes(id)){f=f.filter(x=>x!==id);toast("Removed from favourites")}else{f.push(id);toast("Saved to favourites")}store.set("favs",f);paintBadges();$$("[data-fav='"+id+"']").forEach(b=>{b.classList.toggle("on",f.includes(id));b.textContent=f.includes(id)?"♥":"♡"})}
const users=()=>store.get("users",[]), saveUsers=u=>store.set("users",u), session=()=>store.get("session",null);
const currentUser=()=>users().find(u=>u.email===session())||null;
async function hashPw(pw,salt){
  if(window.crypto&&crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+":"+pw));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
  let h=5381;const s=salt+":"+pw;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return "h"+h.toString(16);
}
function toast(msg,err){const t=document.createElement("div");t.className="toast"+(err?" err":"");t.textContent=msg;$("#toasts").appendChild(t);setTimeout(()=>t.remove(),3400)}
function addToCart(item){const c=getCart();const key=item.key;const ex=c.find(i=>i.key===key);if(ex)ex.qty+=item.qty;else c.push(item);setCart(c);toast(item.name+" added to your cart")}
function quickAdd(id){const d=dishById(id);addToCart({key:id+"|full|medium|",dishId:id,name:d.name,brand:d.brand,img:d.img,unit:d.price,qty:1,meta:"Full portion · Medium spice"})}
function paintBadges(){$$("[data-cart-count]").forEach(e=>e.textContent=cartCount());$$("[data-fav-count]").forEach(e=>e.textContent=getFavs().length);const bar=$("#mobilebar-total");if(bar)bar.textContent=cartCount()?money(cartSubtotal()):""}
function applyTheme(){document.documentElement.dataset.theme=store.get("theme","light")}
function toggleTheme(){const t=store.get("theme","light")==="dark"?"light":"dark";store.set("theme",t);applyTheme();toast(t==="dark"?"Dark theme on":"Light theme on")}

/* ---------- chrome ---------- */
function header(){const u=currentUser();return `<div class="topbar">Six brands, one cart, one delivery — free delivery on orders over $30 with code FREEDEL</div>
<header class="site"><div class="nav"><a class="logo" href="index.html"><span class="mark">☁</span>KitchenCloud</a>
<nav><a href="brands.html">Brands</a><a href="menu.html">Menu</a><a href="combos.html">Combos</a><a href="deals.html">Deals</a><a href="zones.html">Delivery Zones</a><a href="about.html">About</a></nav>
<button class="iconbtn" onclick="toggleTheme()" aria-label="Toggle theme">◐</button>
<a class="iconbtn" href="menu.html?fav=1">♥<span class="badge" data-fav-count>0</span></a>
<a class="iconbtn" href="cart.html">Cart<span class="badge" data-cart-count>0</span></a>
${u?`<a class="btn small dark" href="dashboard.html">${esc(u.name.split(" ")[0])}'s account</a>`:`<a class="btn small" href="login.html">Log in</a>`}
</div></header>`}
function footer(){return `<footer class="site"><div class="wrap cols">
<div><a class="logo" style="color:var(--lime)" href="index.html"><span class="mark">☁</span>KitchenCloud</a>
<p>Six specialist brands cooking side by side in neighbourhood cloud kitchens — one cart, one rider, one delivery.</p>
<p class="small">Central kitchen: Unit 4, Meridian Food Hub, Downtown<br>+1 (555) 720-4101 · hello@kitchencloud.example</p></div>
<div><h3>Order</h3><a href="brands.html">All brands</a><a href="menu.html">Full menu</a><a href="combos.html">Combos</a><a href="deals.html">Deals</a><a href="tracking.html">Track an order</a></div>
<div><h3>Company</h3><a href="about.html">About us</a><a href="zones.html">Delivery zones</a><a href="faq.html">FAQ</a><a href="contact.html">Contact</a></div>
<div><h3>Account</h3><a href="login.html">Log in</a><a href="signup.html">Create account</a><a href="dashboard.html">Dashboard</a><a href="forgot.html">Forgot password</a></div>
</div><div class="wrap small" style="margin-top:26px;opacity:.75">© ${new Date().getFullYear()} KitchenCloud. Prices include packaging; a 5% service tax applies at checkout. Allergen information is listed on every dish page.</div></footer>
<div class="mobilebar"><a href="index.html">Home</a><a href="brands.html">Brands</a><a href="menu.html">Menu</a><a class="btn small" href="cart.html">Cart · <span id="mobilebar-total"></span></a></div>
<div id="toasts"></div>`}
function shell(main){applyTheme();$("#app").innerHTML=header()+main+footer();paintBadges()}

function brandCard(b){return `<article class="card"><a href="brand.html?id=${b.id}"><img class="ph" src="${b.img}" alt="${esc(b.name)}"></a><div class="body">
<span class="chip brand" style="background:${b.color}">${esc(b.cuisine)}</span>
<h3><a href="brand.html?id=${b.id}">${esc(b.name)}</a></h3>
<p class="muted small">${esc(b.story.split(".")[0])}.</p>
<p class="small"><span class="stars">${stars(b.rating)}</span> <b>${b.rating}</b> (${b.reviews.toLocaleString()} reviews) · ${b.time} · Min ${money(b.min)}</p>
<div class="cardfoot"><a class="btn small dark" href="brand.html?id=${b.id}">View menu</a><span class="small muted">${DISHES.filter(d=>d.brand===b.id).length} dishes</span></div>
</div></article>`}
function dishCard(d){const b=brandById(d.brand);return `<article class="card"><a href="dish.html?id=${d.id}"><img class="ph" src="${d.img}" alt="${esc(d.name)}"></a><div class="body">
<div><span class="chip brand" style="background:${b.color}">${esc(b.name)}</span> ${d.tag?`<span class="chip">${esc(d.tag)}</span>`:""} ${d.veg?`<span class="chip tag-veg">Veg</span>`:""} ${d.spicy?`<span class="chip tag-spicy">Spicy</span>`:""}</div>
<h3><a href="dish.html?id=${d.id}">${esc(d.name)}</a></h3>
<p class="muted small">${esc(d.desc)}</p>
<p class="small"><span class="stars">${stars(d.rating)}</span> <b>${d.rating}</b> (${d.reviews.toLocaleString()}) · ${d.kcal} kcal · ${esc(d.cat)}</p>
<div class="cardfoot"><span class="price">${money(d.price)}</span><span><button class="fav ${isFav(d.id)?"on":""}" data-fav="${d.id}" onclick="toggleFav('${d.id}')" aria-label="Favourite">${isFav(d.id)?"♥":"♡"}</button>
<button class="btn small" onclick="quickAdd('${d.id}')">Add +</button></span></div>
</div></article>`}
function zoneCheckHTML(id){return `<div class="zonebox"><b>Check delivery to your area</b><div class="row" style="margin-top:10px">
<input id="${id}-input" placeholder="Enter postcode, e.g. 10124" maxlength="10" inputmode="numeric">
<button class="btn" onclick="checkZone('${id}')">Check</button></div><p id="${id}-result" class="small" style="margin-top:10px"></p></div>`}
function checkZone(id){const v=($("#"+id+"-input").value||"").trim();const out=$("#"+id+"-result");
  if(!/^\d{3,6}$/.test(v)){out.textContent="Please enter a numeric postcode (3–6 digits), for example 10124.";toast("Enter a valid postcode",1);return}
  const z=ZONES.find(z=>z.zones.includes(v.slice(0,3)));
  if(z){store.set("zone",{postcode:v,kitchen:z.id});out.innerHTML=`Great news — <b>${esc(z.name)}</b> delivers to <b>${esc(v)}</b> in about 25–35 minutes. <a href="brands.html" style="text-decoration:underline">Browse brands →</a>`;toast("We deliver to "+v)}
  else{out.innerHTML=`We are not in <b>${esc(v)}</b> yet — our kitchens cover postcodes starting 100–112. <a href="zones.html" style="text-decoration:underline">See all zones →</a>`;toast("Outside our current zones",1)}}

/* ---------- pages ---------- */
function pageIndex(){
 const best=[...DISHES].sort((a,b)=>b.reviews-a.reviews).slice(0,8);
 shell(`<section class="hero"><div class="wrap"><div>
 <p class="eyebrow">Multi-brand cloud kitchen</p>
 <h1>Six kitchens. One cart. Zero compromise.</h1>
 <p style="font-size:1.12rem">Biryani for you, smash burgers for them, sushi and a brownie to share — order across all six KitchenCloud brands and it arrives together, hot, in one delivery.</p>
 ${zoneCheckHTML("hero-zone")}
 <p class="small" style="margin-top:14px"><span class="stars">★★★★★</span> 4.8 from 26,191 reviews · Average delivery 27 minutes · 6 neighbourhood kitchens</p>
 </div><img src="${img(1624487)}" alt="Royal chicken biryani from Dum and Co."></div></section>
 <section class="section wrap"><p class="eyebrow" style="color:var(--teal2)">Our virtual brands</p><h2>Pick a craving — or pick three</h2>
 <div class="grid3">${BRANDS.map(brandCard).join("")}</div></section>
 <section class="section wrap" style="padding-top:0"><h2>Bestsellers across the cloud</h2>
 <div class="grid">${best.map(dishCard).join("")}</div>
 <p style="margin-top:18px"><a class="btn dark" href="menu.html">Browse the full menu (${DISHES.length} dishes)</a></p></section>
 <section class="section wrap" style="padding-top:0"><h2>How KitchenCloud works</h2><div class="steps">
 ${[["1","Choose across brands","Add dishes from any of our six specialist brands into one shared cart — no separate orders, no separate fees."],
 ["2","We route it smartly","Each brand's dishes are fired in its own section of the kitchen and packed separately, so sushi never meets brownie steam."],
 ["3","One rider, one drop","A single rider collects the complete order and delivers everything together, tracked live from our door to yours."],
 ["4","Earn Cloud Points","Every $1 earns a point. Points turn into free dishes, free delivery and birthday treats in your dashboard."]]
 .map(s=>`<div class="step"><div class="n">${s[0]}</div><h3>${s[1]}</h3><p class="muted">${s[2]}</p></div>`).join("")}</div></section>
 <section class="section wrap" style="padding-top:0"><div class="panel" style="display:grid;grid-template-columns:1fr 1fr;gap:26px;align-items:center">
 <div><p class="eyebrow" style="color:var(--teal2)">Today's offers</p><h2>20% off with CLOUD20</h2>
 <p class="muted">Use code <b>CLOUD20</b> for 20% off orders over $25, <b>FIRSTORDER</b> for 30% off your first order, or <b>FAMILY15</b> for 15% off family feasts over $40.</p>
 <a class="btn" href="deals.html">See all deals</a> <a class="btn ghost" href="combos.html">Combo bundles</a></div>
 <img src="${img(5718076)}" alt="Friends sharing a KitchenCloud feast" style="border-radius:20px;height:270px;width:100%;object-fit:cover"></div></section>
 <section class="section wrap" style="padding-top:0"><h2>What the neighbourhood says</h2><div class="grid3">
 ${REVIEWS.map(r=>`<article class="card"><div class="body"><span class="stars">${stars(r.stars)}</span><p>“${esc(r.text)}”</p><p class="muted small"><b>${esc(r.name)}</b> · Verified order</p></div></article>`).join("")}</div></section>
 <section class="section wrap" style="padding-top:0"><div class="panel" style="background:var(--ink);color:#eaffd8;text-align:center;padding:44px">
 <h2 style="color:#fff">Get the KitchenCloud app experience</h2>
 <p>Save favourites, reorder in two taps, track your rider live and unlock app-only Cloud Points boosts.</p>
 <button class="btn" onclick="toast('App link sent — check your messages to install KitchenCloud')">Text me the app link</button>
 <a class="btn ghost" style="border-color:var(--lime);color:var(--lime)" href="signup.html">Create free account</a></div></section>`);
}
function pageBrands(){
 shell(`<section class="section wrap"><p class="eyebrow" style="color:var(--teal2)">Virtual brands</p><h1>All six brands, one kitchen roof</h1>
 <p class="muted" style="max-width:720px">Every brand has its own head chef, its own section and its own packaging — but they share one cart and one delivery.</p>
 <div class="toolbar"><div><label>Search brands</label><input id="bq" placeholder="Try sushi, burgers, breakfast…"></div>
 <div><label>Cuisine</label><select id="bcat"><option value="">All cuisines</option>${BRANDS.map(b=>`<option>${esc(b.cuisine)}</option>`).join("")}</select></div>
 <div><label>Sort by</label><select id="bsort"><option value="rating">Top rated</option><option value="reviews">Most reviewed</option><option value="min">Lowest minimum order</option><option value="name">Name A–Z</option></select></div></div>
 <div class="grid3" id="brand-grid"></div><p id="brand-empty" class="muted"></p></section>`);
 const draw=()=>{const q=$("#bq").value.toLowerCase(),c=$("#bcat").value,s=$("#bsort").value;
  let list=BRANDS.filter(b=>(!q||(b.name+" "+b.cuisine+" "+b.story).toLowerCase().includes(q))&&(!c||b.cuisine===c));
  list.sort((a,b)=>s==="reviews"?b.reviews-a.reviews:s==="min"?a.min-b.min:s==="name"?a.name.localeCompare(b.name):b.rating-a.rating);
  $("#brand-grid").innerHTML=list.map(brandCard).join("");
  $("#brand-empty").textContent=list.length?"":"No brands match that search — try clearing the filters."};
 ["bq","bcat","bsort"].forEach(id=>$("#"+id).addEventListener("input",draw));draw();
}
function pageBrand(){
 const b=brandById(params.get("id"))||BRANDS[0];const dishes=DISHES.filter(d=>d.brand===b.id);
 document.title=b.name+" — KitchenCloud";
 shell(`<section class="wrap"><div class="brandhero" style="background:linear-gradient(120deg,${b.color},var(--ink))">
 <p class="eyebrow">${esc(b.cuisine)}</p><h1 style="color:#fff">${esc(b.name)}</h1>
 <p style="max-width:760px">${esc(b.story)}</p>
 <p><span class="stars">${stars(b.rating)}</span> <b>${b.rating}</b> (${b.reviews.toLocaleString()} reviews) · ${b.time} · Minimum order ${money(b.min)} · ${esc(b.chef)}</p>
 <a class="btn" href="menu.html?brand=${b.id}">See in full menu</a> <a class="btn ghost" style="border-color:#fff;color:#fff" href="brands.html">All brands</a></div>
 <img src="${b.img}" alt="${esc(b.name)} signature dish" style="border-radius:26px;height:340px;width:100%;object-fit:cover">
 <h2 style="margin-top:34px">${esc(b.name)} menu</h2>
 <div class="toolbar"><div><label>Search this menu</label><input id="dq" placeholder="Search dishes…"></div>
 <div><label>Category</label><select id="dcat"><option value="">All categories</option>${[...new Set(dishes.map(d=>d.cat))].map(c=>`<option>${esc(c)}</option>`).join("")}</select></div>
 <div class="check"><label><input type="checkbox" id="dveg"> Veg only</label></div></div>
 <div class="grid" id="dish-grid"></div><p id="dish-empty" class="muted"></p>
 <div class="panel" style="margin-top:30px"><h3>Mixing brands? Go ahead.</h3><p class="muted">Your cart is shared across all six KitchenCloud brands. Add a dessert from Sugar Circuit or a cold brew from Daybreak Club and everything still arrives in one delivery.</p>
 <a class="btn dark" href="brands.html">Add from another brand</a></div></section>`);
 const draw=()=>{const q=$("#dq").value.toLowerCase(),c=$("#dcat").value,v=$("#dveg").checked;
  const list=dishes.filter(d=>(!q||(d.name+" "+d.desc).toLowerCase().includes(q))&&(!c||d.cat===c)&&(!v||d.veg));
  $("#dish-grid").innerHTML=list.map(dishCard).join("");
  $("#dish-empty").textContent=list.length?"":"No dishes match — try a different search."};
 ["dq","dcat","dveg"].forEach(id=>$("#"+id).addEventListener("input",draw));draw();
}
function pageMenu(){
 const cats=[...new Set(DISHES.map(d=>d.cat))];
 shell(`<section class="section wrap"><p class="eyebrow" style="color:var(--teal2)">Full menu</p><h1>Every dish, every brand</h1>
 <p class="muted">${DISHES.length} dishes from six brands — mix and match in one cart.</p>
 <div class="toolbar"><div style="flex:2"><label>Search dishes</label><input id="mq" placeholder="Search biryani, ramen, pancakes…"></div>
 <div><label>Brand</label><select id="mbrand"><option value="">All brands</option>${BRANDS.map(b=>`<option value="${b.id}">${esc(b.name)}</option>`).join("")}</select></div>
 <div><label>Category</label><select id="mcat"><option value="">All categories</option>${cats.map(c=>`<option>${esc(c)}</option>`).join("")}</select></div>
 <div><label>Sort by</label><select id="msort"><option value="pop">Most popular</option><option value="rating">Top rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="kcal">Lowest kcal</option></select></div>
 <div class="check"><label><input type="checkbox" id="mveg"> Veg</label><label><input type="checkbox" id="mspicy"> Spicy</label><label><input type="checkbox" id="mfav"> Favourites</label></div></div>
 <p class="small muted" id="mcount"></p><div class="grid" id="menu-grid"></div><p id="menu-empty" class="muted"></p></section>`);
 if(params.get("brand"))$("#mbrand").value=params.get("brand");
 if(params.get("fav"))$("#mfav").checked=true;
 const draw=()=>{const q=$("#mq").value.toLowerCase(),br=$("#mbrand").value,c=$("#mcat").value,s=$("#msort").value;
  let list=DISHES.filter(d=>(!q||(d.name+" "+d.desc+" "+d.ing).toLowerCase().includes(q))&&(!br||d.brand===br)&&(!c||d.cat===c)
   &&(!$("#mveg").checked||d.veg)&&(!$("#mspicy").checked||d.spicy)&&(!$("#mfav").checked||isFav(d.id)));
  list.sort((a,b)=>s==="rating"?b.rating-a.rating:s==="low"?a.price-b.price:s==="high"?b.price-a.price:s==="kcal"?a.kcal-b.kcal:b.reviews-a.reviews);
  $("#menu-grid").innerHTML=list.map(dishCard).join("");
  $("#mcount").textContent="Showing "+list.length+" of "+DISHES.length+" dishes";
  $("#menu-empty").textContent=list.length?"":"Nothing matches those filters yet — favourite a dish with the heart, or clear a filter."};
 ["mq","mbrand","mcat","msort","mveg","mspicy","mfav"].forEach(id=>$("#"+id).addEventListener("input",draw));draw();
}
let dishState={portion:"full",spice:"medium",addons:new Set(),qty:1};
function pageDish(){
 const d=dishById(params.get("id"))||DISHES[0];const b=brandById(d.brand);
 dishState={portion:"full",spice:"medium",addons:new Set(),qty:1};
 document.title=d.name+" — KitchenCloud";
 const related=DISHES.filter(x=>x.brand===d.brand&&x.id!==d.id).slice(0,4);
 const revs=REVIEWS.slice(d.name.length%3,d.name.length%3+3);
 shell(`<section class="section wrap"><p class="small"><a href="brands.html">Brands</a> › <a href="brand.html?id=${b.id}">${esc(b.name)}</a> › ${esc(d.name)}</p>
 <div class="split"><div><img class="big" src="${d.img}" alt="${esc(d.name)}">
 <div class="panel" style="margin-top:18px"><h3>Ingredients & allergens</h3><p class="muted">${esc(d.ing)}. Prepared in a kitchen that handles nuts, gluten, dairy, egg and shellfish — tell us about allergies in the checkout notes and the ${esc(b.name)} section will take extra care.</p>
 <p class="small muted">Nutrition: ${d.kcal} kcal (full portion) · Category: ${esc(d.cat)} · ${d.veg?"Vegetarian":"Non-vegetarian"}${d.spicy?" · Contains chilli heat":""}</p></div></div>
 <div><span class="chip brand" style="background:${b.color}">${esc(b.name)}</span> ${d.tag?`<span class="chip">${esc(d.tag)}</span>`:""}
 <h1>${esc(d.name)}</h1>
 <p><span class="stars">${stars(d.rating)}</span> <b>${d.rating}</b> (${d.reviews.toLocaleString()} reviews) · ${d.kcal} kcal · ${b.time}</p>
 <p class="muted" style="font-size:1.05rem">${esc(d.desc)}</p>
 <label>Portion</label><div class="opt" id="portion">
 <button data-v="half" onclick="setPortion('half',this)">Half · ${money(d.price*0.65)}</button>
 <button data-v="full" class="on" onclick="setPortion('full',this)">Full · ${money(d.price)}</button></div>
 <label>Spice level</label><div class="opt" id="spice">
 ${["mild","medium","hot","extra-hot"].map(s=>`<button data-v="${s}" class="${s==="medium"?"on":""}" onclick="setSpice('${s}',this)">${s.replace("-"," ")}</button>`).join("")}</div>
 <label>Add-ons</label><div id="addons">${ADDONS.map(a=>`<label style="display:flex;gap:9px;align-items:center;font-weight:600"><input type="checkbox" style="width:auto" onchange="toggleAddon('${a.id}',this.checked)"> ${esc(a.label)} <span class="muted">+${money(a.price)}</span></label>`).join("")}</div>
 <div style="display:flex;gap:16px;align-items:center;margin-top:20px;flex-wrap:wrap">
 <span class="qty"><button onclick="setQty(-1)">−</button><b id="qty">1</b><button onclick="setQty(1)">+</button></span>
 <button class="fav ${isFav(d.id)?"on":""}" data-fav="${d.id}" onclick="toggleFav('${d.id}')">${isFav(d.id)?"♥":"♡"}</button>
 <button class="btn" id="addbtn" onclick="addDish('${d.id}')"></button></div>
 <p class="small muted" style="margin-top:12px">Multi-brand note: this dish travels in its own ${esc(b.name)} packaging, routed with anything else in your cart into one delivery.</p>
 </div></div>
 <h2 style="margin-top:44px">Reviews for ${esc(d.name)}</h2><div class="grid3">
 ${revs.map(r=>`<article class="card"><div class="body"><span class="stars">${stars(r.stars)}</span><p>“${esc(r.text)}”</p><p class="muted small"><b>${esc(r.name)}</b> · Verified order</p></div></article>`).join("")}</div>
 <h2 style="margin-top:44px">More from ${esc(b.name)}</h2><div class="grid">${related.map(dishCard).join("")}</div></section>`);
 paintDishPrice(d);
}
function dishUnit(d){let u=d.price*(dishState.portion==="half"?0.65:1);dishState.addons.forEach(id=>{const a=ADDONS.find(x=>x.id===id);if(a)u+=a.price});return Math.round(u*100)/100}
function paintDishPrice(d){const btn=$("#addbtn");if(btn)btn.textContent="Add to cart · "+money(dishUnit(d)*dishState.qty);const q=$("#qty");if(q)q.textContent=dishState.qty}
function setPortion(v,el){dishState.portion=v;$$("#portion button").forEach(b=>b.classList.toggle("on",b===el));paintDishPrice(dishById(params.get("id"))||DISHES[0])}
function setSpice(v,el){dishState.spice=v;$$("#spice button").forEach(b=>b.classList.toggle("on",b===el));toast("Spice level: "+v.replace("-"," "))}
function toggleAddon(id,on){on?dishState.addons.add(id):dishState.addons.delete(id);paintDishPrice(dishById(params.get("id"))||DISHES[0])}
function setQty(n){dishState.qty=Math.max(1,Math.min(20,dishState.qty+n));paintDishPrice(dishById(params.get("id"))||DISHES[0])}
function addDish(id){const d=dishById(id);const adds=[...dishState.addons];
 const meta=(dishState.portion==="half"?"Half":"Full")+" portion · "+dishState.spice.replace("-"," ")+" spice"+(adds.length?" · "+adds.map(a=>ADDONS.find(x=>x.id===a).label).join(", "):"");
 addToCart({key:id+"|"+dishState.portion+"|"+dishState.spice+"|"+adds.sort().join(","),dishId:id,name:d.name,brand:d.brand,img:d.img,unit:dishUnit(d),qty:dishState.qty,meta})}

function pageCombos(){
 shell(`<section class="section wrap"><p class="eyebrow" style="color:var(--teal2)">Combo bundles</p><h1>Cross-brand combos, one price</h1>
 <p class="muted" style="max-width:720px">Bundles that pull the best from different brands into a single delivery — priced below ordering the dishes separately.</p>
 <div class="grid3">${COMBOS.map(c=>`<article class="card"><img class="ph" src="${c.img}" alt="${esc(c.name)}"><div class="body">
 <div><span class="chip">${esc(c.serves)}</span> <span class="chip tag-veg">Save ${money(c.was-c.price)}</span></div>
 <h3>${esc(c.name)}</h3><p class="muted small">${esc(c.desc)}</p>
 <p class="small">${c.items.map(id=>esc(dishById(id).name)).join(" + ")}</p>
 <div class="cardfoot"><span><span class="price">${money(c.price)}</span> <s class="muted">${money(c.was)}</s></span>
 <button class="btn small" onclick="addCombo('${c.id}')">Add combo +</button></div></div></article>`).join("")}</div></section>`);
}
function addCombo(id){const c=COMBOS.find(x=>x.id===id);
 addToCart({key:"combo|"+id,dishId:null,name:c.name+" (combo)",brand:"kitchencloud",img:c.img,unit:c.price,qty:1,meta:c.serves+" · "+c.items.map(i=>dishById(i).name).join(", ")})}
function cartBrandsNote(c){const bs=[...new Set(c.map(i=>i.brand).filter(x=>x!=="kitchencloud"))];
 return bs.length>1?`Your cart spans <b>${bs.length} brands</b> (${bs.map(id=>esc(brandById(id).name)).join(", ")}). Each brand packs separately; one rider brings it all together.`:"Add dishes from another brand any time — one cart, one delivery, no extra fee."}
function pageCart(){
 const c=getCart();
 shell(`<section class="section wrap"><h1>Your cart</h1><div id="cart-area"></div></section>`);
 drawCart();
}
function drawCart(){
 const c=getCart(),area=$("#cart-area");if(!area)return;
 if(!c.length){area.innerHTML=`<div class="panel" style="text-align:center;padding:48px"><h2>Your cart is hungry</h2>
 <p class="muted">Add something delicious from any of our six brands.</p>
 <a class="btn" href="brands.html">Browse brands</a> <a class="btn ghost" href="combos.html">See combos</a></div>`;return}
 const sub=cartSubtotal();
 area.innerHTML=`<div class="split" style="grid-template-columns:1.6fr 1fr"><div class="panel">
 <p class="small" style="background:color-mix(in srgb,var(--lime) 22%,transparent);padding:12px 14px;border-radius:14px">${cartBrandsNote(c)}</p>
 <table><tr><th>Dish</th><th>Qty</th><th>Total</th><th></th></tr>
 ${c.map((i,ix)=>`<tr><td><div style="display:flex;gap:12px;align-items:center"><img src="${i.img}" alt="" style="width:64px;height:52px;object-fit:cover;border-radius:12px">
 <div><b>${i.dishId?`<a href="dish.html?id=${i.dishId}">${esc(i.name)}</a>`:esc(i.name)}</b><br><span class="small muted">${esc(i.meta||"")}</span><br><span class="small muted">${money(i.unit)} each</span></div></div></td>
 <td><span class="qty"><button onclick="cartQty(${ix},-1)">−</button><b>${i.qty}</b><button onclick="cartQty(${ix},1)">+</button></span></td>
 <td><b>${money(i.unit*i.qty)}</b></td>
 <td><button class="iconbtn" onclick="cartRemove(${ix})" aria-label="Remove">✕</button></td></tr>`).join("")}</table>
 <p style="margin-top:16px"><button class="btn ghost small" onclick="clearCart()">Clear cart</button> <a class="btn ghost small" href="menu.html">Add more dishes</a></p></div>
 <div class="panel"><h3>Order summary</h3>
 <table><tr><td>Subtotal</td><td style="text-align:right">${money(sub)}</td></tr>
 <tr><td>Delivery</td><td style="text-align:right">${sub>=30?"Free over $30":"Calculated at checkout"}</td></tr>
 <tr><td>Service tax (5%)</td><td style="text-align:right">${money(sub*0.05)}</td></tr></table>
 <p class="small muted">Promo codes are applied at checkout — try CLOUD20, FIRSTORDER or FAMILY15.</p>
 <a class="btn" style="width:100%;justify-content:center" href="checkout.html">Go to checkout</a>
 <p class="small muted" style="text-align:center;margin-top:10px">Earn ${Math.floor(sub)} Cloud Points with this order</p></div></div>`;
}
function cartQty(ix,n){const c=getCart();c[ix].qty+=n;if(c[ix].qty<1)c.splice(ix,1);setCart(c);drawCart()}
function cartRemove(ix){const c=getCart();const name=c[ix].name;c.splice(ix,1);setCart(c);drawCart();toast(name+" removed")}
function clearCart(){setCart([]);drawCart();toast("Cart cleared")}

let checkoutState={method:"delivery",promo:null};
function orderTotals(){
 const sub=cartSubtotal();let discount=0,delivery=checkoutState.method==="pickup"?0:2.99;
 const p=checkoutState.promo?PROMOS[checkoutState.promo]:null;
 if(p&&sub>=p.min){if(p.type==="percent")discount=sub*p.value/100;if(p.type==="freedel")delivery=0}
 if(sub>=30&&checkoutState.method==="delivery"&&!p)delivery=2.99;
 const tax=(sub-discount)*0.05;
 return {sub,discount,delivery,tax,total:Math.max(0,sub-discount+delivery+tax)};
}
function pageCheckout(){
 const c=getCart();const u=currentUser();checkoutState={method:"delivery",promo:store.get("promo",null)};
 if(!c.length){shell(`<section class="section wrap"><div class="panel" style="text-align:center;padding:48px"><h1>Nothing to check out yet</h1>
 <p class="muted">Your cart is empty — add a dish or two first.</p><a class="btn" href="menu.html">Browse the menu</a></div></section>`);return}
 const times=[];const now=new Date();for(let i=1;i<=8;i++){const t=new Date(now.getTime()+i*30*60000);times.push(t.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}))}
 shell(`<section class="section wrap"><h1>Checkout</h1><div class="split" style="grid-template-columns:1.5fr 1fr">
 <form class="panel" id="checkout-form" novalidate>
 <h3>How would you like it?</h3><div class="opt">
 <button type="button" id="m-delivery" class="on" onclick="setMethod('delivery')">Delivery</button>
 <button type="button" id="m-pickup" onclick="setMethod('pickup')">Pickup from kitchen</button></div>
 <label>Your name</label><input id="co-name" value="${u?esc(u.name):""}" placeholder="Full name">
 <label>Phone</label><input id="co-phone" value="${u?esc(u.phone||""):""}" placeholder="+1 555 000 1234">
 <div id="addr-fields"><label>Delivery address</label><input id="co-address" placeholder="Street, building, flat">
 <label>Postcode</label><input id="co-postcode" placeholder="e.g. 10124" maxlength="10"></div>
 <label>When?</label><select id="co-when"><option value="asap">As soon as possible (25–35 min)</option>${times.map(t=>`<option value="${t}">Scheduled · today ${t}</option>`).join("")}</select>
 <label>Payment</label><select id="co-pay"><option>Card on delivery</option><option>Cash on delivery</option><option>Wallet balance</option></select>
 <label>Notes for the kitchen (allergies, spice, doorbell…)</label><textarea id="co-notes" rows="2" placeholder="Anything we should know?"></textarea>
 <p class="err-text" id="co-err"></p>
 <button class="btn" style="width:100%;justify-content:center" type="submit">Place order</button>
 <p class="small muted" style="text-align:center">By ordering you agree to our terms. Multi-brand orders are packed per brand and delivered together.</p></form>
 <div class="panel"><h3>Your order</h3><div id="co-items"></div>
 <label>Promo code</label><div style="display:flex;gap:9px"><input id="co-promo" placeholder="CLOUD20" style="text-transform:uppercase">
 <button class="btn dark small" type="button" onclick="applyPromo()">Apply</button></div>
 <p class="small" id="promo-msg"></p><div id="co-totals"></div></div></div></section>`);
 drawCheckout();
 $("#checkout-form").addEventListener("submit",placeOrder);
}
function setMethod(m){checkoutState.method=m;
 $("#m-delivery").classList.toggle("on",m==="delivery");$("#m-pickup").classList.toggle("on",m==="pickup");
 $("#addr-fields").style.display=m==="delivery"?"":"none";drawCheckout();
 toast(m==="delivery"?"Delivery selected":"Pickup selected — collect from your nearest kitchen")}
function applyPromo(){
 const code=($("#co-promo").value||"").trim().toUpperCase();const msg=$("#promo-msg");const sub=cartSubtotal();
 const p=PROMOS[code];
 if(!p){checkoutState.promo=null;msg.innerHTML=`<span style="color:#c0392b">That code is not recognised. Try CLOUD20, FIRSTORDER, FAMILY15 or FREEDEL.</span>`;toast("Promo code not recognised",1)}
 else if(sub<p.min){checkoutState.promo=null;msg.innerHTML=`<span style="color:#c0392b">${code} needs a subtotal of at least ${money(p.min)} — yours is ${money(sub)}.</span>`;toast("Order below promo minimum",1)}
 else if(p.firstOnly&&store.get("orders",[]).length){checkoutState.promo=null;msg.innerHTML=`<span style="color:#c0392b">FIRSTORDER is for first orders only — CLOUD20 will still save you 20%.</span>`;toast("First-order code already used",1)}
 else{checkoutState.promo=code;store.set("promo",code);msg.innerHTML=`<b style="color:var(--teal2)">${code} applied — ${esc(p.label)}.</b>`;toast("Promo applied: "+code)}
 drawCheckout();
}
function drawCheckout(){
 const items=$("#co-items"),tot=$("#co-totals");if(!items)return;
 items.innerHTML=`<table>${getCart().map(i=>`<tr><td>${esc(i.name)} <span class="muted">× ${i.qty}</span><br><span class="small muted">${esc(i.meta||"")}</span></td><td style="text-align:right">${money(i.unit*i.qty)}</td></tr>`).join("")}</table>`;
 const t=orderTotals();
 tot.innerHTML=`<table style="margin-top:12px">
 <tr><td>Subtotal</td><td style="text-align:right">${money(t.sub)}</td></tr>
 ${t.discount?`<tr><td>Promo ${esc(checkoutState.promo||"")}</td><td style="text-align:right;color:var(--teal2)">−${money(t.discount)}</td></tr>`:""}
 <tr><td>${checkoutState.method==="pickup"?"Pickup":"Delivery fee"}</td><td style="text-align:right">${t.delivery?money(t.delivery):"Free"}</td></tr>
 <tr><td>Service tax (5%)</td><td style="text-align:right">${money(t.tax)}</td></tr>
 <tr><td><b>Total</b></td><td style="text-align:right"><b>${money(t.total)}</b></td></tr></table>
 <p class="small muted">You will earn ${Math.floor(t.sub)} Cloud Points.</p>`;
}
function placeOrder(e){
 e.preventDefault();
 const name=$("#co-name").value.trim(),phone=$("#co-phone").value.trim(),err=$("#co-err");
 const addr=checkoutState.method==="delivery"?$("#co-address").value.trim():"Pickup";
 const pc=checkoutState.method==="delivery"?$("#co-postcode").value.trim():"";
 if(name.length<2){err.textContent="Please enter your name.";toast("Name needed",1);return}
 if(!/^[+\d][\d\s-]{6,}$/.test(phone)){err.textContent="Please enter a valid phone number.";toast("Valid phone needed",1);return}
 if(checkoutState.method==="delivery"&&addr.length<6){err.textContent="Please enter your full delivery address.";toast("Address needed",1);return}
 if(checkoutState.method==="delivery"&&!/^\d{3,6}$/.test(pc)){err.textContent="Please enter a numeric postcode (3–6 digits).";toast("Postcode needed",1);return}
 err.textContent="";
 const t=orderTotals();const u=currentUser();
 const order={id:uid("KC"),items:getCart(),subtotal:t.sub,discount:t.discount,delivery:t.delivery,tax:t.tax,total:t.total,
  promo:checkoutState.promo,method:checkoutState.method,when:$("#co-when").value,pay:$("#co-pay").value,
  name,phone,address:addr,postcode:pc,notes:$("#co-notes").value.trim(),email:u?u.email:"guest",placedAt:Date.now(),points:Math.floor(t.sub)};
 const orders=store.get("orders",[]);orders.unshift(order);store.set("orders",orders);
 if(u){const us=users();const me=us.find(x=>x.email===u.email);if(me){me.points=(me.points||0)+order.points;saveUsers(us)}}
 setCart([]);store.set("promo",null);
 toast("Order placed — "+order.id);
 location.href="tracking.html?order="+encodeURIComponent(order.id);
}
function orderStage(o){
 const mins=(Date.now()-o.placedAt)/60000;
 const stages=o.method==="pickup"
  ?[["Received","We have your order"],["Cooking","Your brands are firing"],["Packing","Packed per brand"],["Ready","Ready for pickup"],["Collected","Enjoy your meal"]]
  :[["Received","We have your order"],["Cooking","Your brands are firing"],["Packing","Packed per brand"],["On its way","Rider is en route"],["Delivered","Enjoy your meal"]];
 const idx=mins<2?0:mins<10?1:mins<16?2:mins<26?3:4;
 return {stages,idx,mins};
}
function pageTracking(){
 const orders=store.get("orders",[]);
 const o=orders.find(x=>x.id===params.get("order"))||orders[0];
 if(!o){shell(`<section class="section wrap"><div class="panel" style="text-align:center;padding:48px"><h1>No order to track yet</h1>
 <p class="muted">Place an order and its live journey will appear here, stage by stage.</p><a class="btn" href="menu.html">Order something tasty</a></div></section>`);return}
 const {stages,idx}=orderStage(o);
 const eta=o.method==="pickup"?"Ready in about "+Math.max(2,Math.round(18-(Date.now()-o.placedAt)/60000))+" min":"Arriving in about "+Math.max(2,Math.round(30-(Date.now()-o.placedAt)/60000))+" min";
 shell(`<section class="section wrap"><p class="eyebrow" style="color:var(--teal2)">Live tracking</p>
 <h1>Order ${esc(o.id)}</h1>
 <p class="muted">Placed ${new Date(o.placedAt).toLocaleString()} · ${o.method==="pickup"?"Pickup":"Delivery to "+esc(o.address)} · ${o.when==="asap"?"As soon as possible":"Scheduled "+esc(o.when)} · ${esc(o.pay)}</p>
 <div class="panel"><h2 style="text-align:center">${idx>=4?"Delivered — enjoy!":esc(eta)}</h2>
 <div class="track">${stages.map((s,i)=>`<div class="tstage ${i<=idx?"done":""}"><div class="dot">${i<idx?"✓":i+1}</div><b>${s[0]}</b><br><span class="small muted">${s[1]}</span></div>`).join("")}</div>
 <p class="small muted" style="text-align:center">Stages advance in real time from when you placed the order. <button class="iconbtn" onclick="location.reload()">Refresh status</button></p></div>
 <div class="split" style="margin-top:22px"><div class="panel"><h3>Items</h3><table>
 ${o.items.map(i=>`<tr><td>${esc(i.name)} <span class="muted">× ${i.qty}</span><br><span class="small muted">${esc(i.meta||"")}</span></td><td style="text-align:right">${money(i.unit*i.qty)}</td></tr>`).join("")}</table></div>
 <div class="panel"><h3>Receipt</h3><table>
 <tr><td>Subtotal</td><td style="text-align:right">${money(o.subtotal)}</td></tr>
 ${o.discount?`<tr><td>Promo ${esc(o.promo||"")}</td><td style="text-align:right">−${money(o.discount)}</td></tr>`:""}
 <tr><td>Delivery</td><td style="text-align:right">${o.delivery?money(o.delivery):"Free"}</td></tr>
 <tr><td>Service tax</td><td style="text-align:right">${money(o.tax)}</td></tr>
 <tr><td><b>Total</b></td><td style="text-align:right"><b>${money(o.total)}</b></td></tr></table>
 <p class="small muted">Cloud Points earned: ${o.points}. Questions? Call +1 (555) 720-4101 with your order number.</p>
 <button class="btn dark" onclick="reorder('${o.id}')">Reorder this</button> <a class="btn ghost" href="dashboard.html">My orders</a></div></div></section>`);
}
function reorder(id){const o=store.get("orders",[]).find(x=>x.id===id);if(!o)return;
 const c=getCart();o.items.forEach(i=>{const ex=c.find(x=>x.key===i.key);if(ex)ex.qty+=i.qty;else c.push({...i})});
 setCart(c);toast("Order added back to your cart");location.href="cart.html"}
function pageDeals(){
 const offers=[
  {code:"CLOUD20",title:"20% off over $25",desc:"Our everyday hero code — works across all six brands in one cart.",img:img(958545)},
  {code:"FIRSTORDER",title:"30% off your first order",desc:"New to KitchenCloud? Take 30% off your first order over $15.",img:img(1639557)},
  {code:"FAMILY15",title:"15% off family orders",desc:"Feeding the crew? 15% off orders over $40, combos included.",img:img(5718076)},
  {code:"FREEDEL",title:"Free delivery over $30",desc:"Skip the delivery fee on any order over $30.",img:img(4252146)}
 ];
 shell(`<section class="section wrap"><p class="eyebrow" style="color:var(--teal2)">Deals</p><h1>Offers worth opening the app for</h1>
 <div class="grid">${offers.map(o=>`<article class="card"><img class="ph" src="${o.img}" alt="${esc(o.title)}"><div class="body">
 <span class="chip">${o.code}</span><h3>${esc(o.title)}</h3><p class="muted small">${esc(o.desc)}</p>
 <div class="cardfoot"><button class="btn small dark" onclick="copyCode('${o.code}')">Copy code</button><a class="btn small" href="menu.html">Order now</a></div>
 </div></article>`).join("")}</div>
 <div class="panel" style="margin-top:28px;display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:center">
 <div><h2>Combo bundles save even more</h2><p class="muted">Cross-brand combos are priced below the sum of their dishes — and promo codes still apply on top.</p>
 <a class="btn" href="combos.html">See combos</a></div>
 <img src="${img(3625372)}" alt="Strawberry shake from Sugar Circuit" style="border-radius:20px;height:230px;width:100%;object-fit:cover"></div></section>`);
}
function copyCode(code){
 const done=()=>toast("Code "+code+" copied — paste it at checkout");
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done).catch(()=>{store.set("promo",code);done()});
 else{store.set("promo",code);done()}
 store.set("promo",code);
}
function pageZones(){
 shell(`<section class="section wrap"><p class="eyebrow" style="color:var(--teal2)">Delivery zones</p><h1>Our neighbourhood kitchens</h1>
 <p class="muted" style="max-width:720px">Six cloud kitchens, each housing our brands under one roof. Enter your postcode to find yours.</p>
 <div class="panel" style="max-width:560px;background:var(--ink);color:#eaffd8">${zoneCheckHTML("zones-zone")}</div>
 <div class="grid3" style="margin-top:28px">${ZONES.map(z=>`<article class="card"><div class="body">
 <span class="chip">${esc(z.area)}</span><h3>${esc(z.name)}</h3>
 <p class="small muted">${esc(z.address)}<br>${esc(z.phone)} · ${esc(z.hours)}<br>Postcodes starting ${z.zones.join(", ")}<br>${esc(z.brands)}</p>
 <p class="small"><span class="stars">${stars(z.rating)}</span> <b>${z.rating}</b></p>
 <div class="cardfoot"><button class="btn small dark" onclick="toast('${esc(z.name)} set as your kitchen');store.set('zone',{postcode:'${z.zones[0]}',kitchen:'${z.id}'})">Order from here</button>
 <a class="btn small ghost" href="brands.html">Brands</a></div></div></article>`).join("")}</div></section>`);
}

function pageAbout(){
 shell(`<section class="section wrap"><p class="eyebrow" style="color:var(--teal2)">About KitchenCloud</p>
 <h1>One roof, six obsessions</h1>
 <div class="split"><div><p style="font-size:1.08rem">KitchenCloud began with a simple frustration: the best biryani, the best burger and the best brownie in the neighbourhood all lived in different apps, with different fees and different riders. So we built one kitchen where six specialist brands cook side by side — each with its own head chef, section and packaging — and one cart that brings them together.</p>
 <p class="muted">Today our six neighbourhood cloud kitchens serve postcodes across the city, firing every dish to order and routing multi-brand orders so everything arrives together, at the right temperature, in one delivery.</p>
 <div class="statgrid" style="margin-top:22px">
 <div class="stat"><b>6</b><br><span class="muted small">Specialist brands</span></div>
 <div class="stat"><b>6</b><br><span class="muted small">Cloud kitchens</span></div>
 <div class="stat"><b>27 min</b><br><span class="muted small">Average delivery</span></div>
 <div class="stat"><b>4.8★</b><br><span class="muted small">26,191 reviews</span></div></div></div>
 <img class="big" src="${img(4252146)}" alt="Chef at work in a KitchenCloud kitchen"></div>
 <h2 style="margin-top:44px">Meet the brands</h2><div class="grid3">${BRANDS.map(brandCard).join("")}</div>
 <div class="split" style="margin-top:44px"><img class="big" src="${img(2284166)}" alt="Fresh ingredients being prepared">
 <div><h2>How a multi-brand order really works</h2>
 <p class="muted">When your cart spans brands, our system splits the ticket by section: Dum & Co. seals the biryani, Stack Theory smashes the patties, Sugar Circuit boxes the brownie away from the heat. A quality checker reunites everything, and one rider delivers the complete order. That routing is the whole point of KitchenCloud — specialist food without specialist hassle.</p>
 <a class="btn" href="brands.html">Explore the brands</a> <a class="btn ghost" href="zones.html">Find your kitchen</a></div></div></section>`);
}
function pageContact(){
 shell(`<section class="section wrap"><h1>Contact us</h1>
 <div class="split"><div class="panel"><h3>Talk to a human</h3>
 <p class="muted">Central kitchen: Unit 4, Meridian Food Hub, Downtown<br>Phone: +1 (555) 720-4101 (07:00–23:00 daily)<br>Email: hello@kitchencloud.example</p>
 <p class="muted">For a live order, calling with your order number is fastest. For catering, brand partnerships and kitchen careers, use the form and we reply within one working day.</p>
 <img src="${img(2284166)}" alt="KitchenCloud team preparing fresh ingredients" style="border-radius:18px;height:230px;width:100%;object-fit:cover;margin-top:12px"></div>
 <form class="panel" id="contact-form" novalidate><h3>Send a message</h3>
 <label>Your name</label><input id="ct-name" placeholder="Full name">
 <label>Email</label><input id="ct-email" type="email" placeholder="you@example.com">
 <label>Topic</label><select id="ct-topic"><option>Order help</option><option>Catering</option><option>Feedback</option><option>Partnerships</option><option>Careers</option></select>
 <label>Message</label><textarea id="ct-msg" rows="5" placeholder="How can we help?"></textarea>
 <p class="err-text" id="ct-err"></p>
 <button class="btn" type="submit" style="width:100%;justify-content:center">Send message</button></form></div></section>`);
 $("#contact-form").addEventListener("submit",e=>{e.preventDefault();
  const n=$("#ct-name").value.trim(),em=$("#ct-email").value.trim(),m=$("#ct-msg").value.trim(),err=$("#ct-err");
  if(n.length<2){err.textContent="Please enter your name.";toast("Name needed",1);return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent="Please enter a valid email address.";toast("Valid email needed",1);return}
  if(m.length<10){err.textContent="Please write a little more (at least 10 characters).";toast("Message too short",1);return}
  const msgs=store.get("messages",[]);msgs.unshift({name:n,email:em,topic:$("#ct-topic").value,message:m,at:Date.now()});store.set("messages",msgs);
  err.textContent="";e.target.reset();toast("Message sent — we reply within one working day")});
}
function pageFaq(){
 const faqs=[
  ["How does ordering from multiple brands work?","Add dishes from any of our six brands into one shared cart. Each brand cooks and packs separately inside the same cloud kitchen, then one rider delivers everything together — one delivery fee, one tracking page."],
  ["What promo codes can I use?","CLOUD20 takes 20% off orders over $25, FIRSTORDER takes 30% off your first order over $15, FAMILY15 takes 15% off orders over $40, and FREEDEL removes the delivery fee over $30. One code per order, applied at checkout."],
  ["How long does delivery take?","Most orders arrive in 25–35 minutes depending on your zone and how many brands are in the cart. You can also schedule an order for a later time at checkout, or choose pickup from your nearest kitchen."],
  ["Which postcodes do you deliver to?","Our six kitchens cover postcodes starting 100–112. Use the checker on the home page or the delivery zones page to find your kitchen."],
  ["How do Cloud Points work?","Every $1 of subtotal earns 1 Cloud Point, credited to your account when you order while logged in. Points unlock free dishes, free delivery and birthday treats — see your balance in the dashboard."],
  ["What if something is wrong with my order?","Call +1 (555) 720-4101 with your order number within 24 hours and we will remake, refund or credit the affected items. Multi-brand orders are quality-checked before the rider leaves."],
  ["Do you cater events?","Yes — combos scale beautifully for offices and parties, and Sugar Circuit makes celebration cakes to order. Send a catering message on the contact page and we will build a menu with you."],
  ["Where is allergen information?","Every dish page lists ingredients and the allergens handled in that kitchen section. Add allergy notes at checkout and the relevant brand section takes extra care with your order."]
 ];
 shell(`<section class="section wrap" style="max-width:860px"><h1>Frequently asked questions</h1>
 ${faqs.map(f=>`<details><summary>${esc(f[0])}</summary><p class="muted">${esc(f[1])}</p></details>`).join("")}
 <div class="panel" style="margin-top:26px;text-align:center"><h3>Still hungry for answers?</h3>
 <p class="muted">Our team replies within one working day.</p><a class="btn" href="contact.html">Contact us</a></div></section>`);
}
function authShell(title,inner,foot){
 shell(`<section class="wrap"><div class="panel formbox"><p class="eyebrow" style="color:var(--teal2)">KitchenCloud account</p>
 <h1 style="font-size:2rem">${title}</h1>${inner}<p class="small muted" style="margin-top:16px;text-align:center">${foot}</p></div></section>`);
}
function pageLogin(){
 if(currentUser()){location.href="dashboard.html";return}
 authShell("Welcome back",`<form id="login-form" novalidate>
 <label>Email</label><input id="li-email" type="email" placeholder="you@example.com" autocomplete="email">
 <label>Password</label><input id="li-pass" type="password" placeholder="Your password" autocomplete="current-password">
 <p class="err-text" id="li-err"></p>
 <button class="btn" style="width:100%;justify-content:center" type="submit">Log in</button></form>`,
 `New here? <a href="signup.html" style="text-decoration:underline">Create an account</a> · <a href="forgot.html" style="text-decoration:underline">Forgot password?</a>`);
 $("#login-form").addEventListener("submit",async e=>{e.preventDefault();
  const em=$("#li-email").value.trim().toLowerCase(),pw=$("#li-pass").value,err=$("#li-err");
  const u=users().find(x=>x.email===em);
  if(!u){err.textContent="No account found for that email — create one first.";toast("Account not found",1);return}
  if(await hashPw(pw,u.salt)!==u.hash){err.textContent="That password does not match. Try again or reset it.";toast("Incorrect password",1);return}
  store.set("session",em);toast("Welcome back, "+u.name.split(" ")[0]);location.href="dashboard.html"});
}
function pageSignup(){
 if(currentUser()){location.href="dashboard.html";return}
 authShell("Create your account",`<form id="signup-form" novalidate>
 <label>Full name</label><input id="su-name" placeholder="Your name" autocomplete="name">
 <label>Email</label><input id="su-email" type="email" placeholder="you@example.com" autocomplete="email">
 <label>Phone</label><input id="su-phone" placeholder="+1 555 000 1234" autocomplete="tel">
 <label>Password (8+ characters)</label><input id="su-pass" type="password" placeholder="Choose a password" autocomplete="new-password">
 <p class="err-text" id="su-err"></p>
 <button class="btn" style="width:100%;justify-content:center" type="submit">Create account</button>
 <p class="small muted">Your password is hashed in your browser and never sent anywhere. Earn Cloud Points on every order.</p></form>`,
 `Already have an account? <a href="login.html" style="text-decoration:underline">Log in</a>`);
 $("#signup-form").addEventListener("submit",async e=>{e.preventDefault();
  const n=$("#su-name").value.trim(),em=$("#su-email").value.trim().toLowerCase(),ph=$("#su-phone").value.trim(),pw=$("#su-pass").value,err=$("#su-err");
  if(n.length<2){err.textContent="Please enter your name.";toast("Name needed",1);return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){err.textContent="Please enter a valid email address.";toast("Valid email needed",1);return}
  if(users().some(x=>x.email===em)){err.textContent="An account with that email already exists — log in instead.";toast("Email already registered",1);return}
  if(pw.length<8){err.textContent="Password must be at least 8 characters.";toast("Password too short",1);return}
  const salt=uid("s");const hash=await hashPw(pw,salt);
  const us=users();us.push({name:n,email:em,phone:ph,salt,hash,points:50,addresses:[],createdAt:Date.now()});saveUsers(us);
  store.set("session",em);toast("Account created — 50 welcome Cloud Points added");location.href="dashboard.html"});
}
function pageForgot(){
 authShell("Reset your password",`<form id="forgot-form" novalidate>
 <p class="muted">Enter your account email and choose a new password. For your security we verify the account exists before updating it.</p>
 <label>Email</label><input id="fp-email" type="email" placeholder="you@example.com">
 <label>New password (8+ characters)</label><input id="fp-pass" type="password" placeholder="New password">
 <p class="err-text" id="fp-err"></p>
 <button class="btn" style="width:100%;justify-content:center" type="submit">Update password</button></form>`,
 `Remembered it? <a href="login.html" style="text-decoration:underline">Log in</a>`);
 $("#forgot-form").addEventListener("submit",async e=>{e.preventDefault();
  const em=$("#fp-email").value.trim().toLowerCase(),pw=$("#fp-pass").value,err=$("#fp-err");
  const us=users();const u=us.find(x=>x.email===em);
  if(!u){err.textContent="No account found for that email.";toast("Account not found",1);return}
  if(pw.length<8){err.textContent="New password must be at least 8 characters.";toast("Password too short",1);return}
  u.salt=uid("s");u.hash=await hashPw(pw,u.salt);saveUsers(us);
  toast("Password updated — log in with your new password");location.href="login.html"});
}
function pageDashboard(){
 const u=currentUser();
 if(!u){shell(`<section class="section wrap"><div class="panel" style="text-align:center;padding:48px"><h1>Log in to see your dashboard</h1>
 <p class="muted">Orders, favourites, addresses and Cloud Points live here.</p>
 <a class="btn" href="login.html">Log in</a> <a class="btn ghost" href="signup.html">Create account</a></div></section>`);return}
 const orders=store.get("orders",[]).filter(o=>o.email===u.email);
 const favDishes=getFavs().map(dishById).filter(Boolean);
 const tier=(u.points||0)>=1000?"Gold Cloud":(u.points||0)>=400?"Silver Cloud":"Bronze Cloud";
 shell(`<section class="section wrap"><p class="eyebrow" style="color:var(--teal2)">Dashboard</p>
 <h1>Hello, ${esc(u.name.split(" ")[0])}</h1>
 <div class="statgrid">
 <div class="stat"><b>${orders.length}</b><br><span class="muted small">Orders placed</span></div>
 <div class="stat"><b>${u.points||0}</b><br><span class="muted small">Cloud Points · ${tier}</span></div>
 <div class="stat"><b>${favDishes.length}</b><br><span class="muted small">Favourite dishes</span></div>
 <div class="stat"><b>${money(orders.reduce((a,o)=>a+o.total,0))}</b><br><span class="muted small">Lifetime spend</span></div></div>
 <h2 style="margin-top:38px">Your orders</h2>
 ${orders.length?`<div class="panel"><table><tr><th>Order</th><th>Placed</th><th>Items</th><th>Total</th><th>Status</th><th></th></tr>
 ${orders.map(o=>{const s=orderStage(o);return `<tr><td><b>${esc(o.id)}</b></td><td class="small">${new Date(o.placedAt).toLocaleString()}</td>
 <td class="small">${o.items.map(i=>esc(i.name)).join(", ")}</td><td><b>${money(o.total)}</b></td>
 <td><span class="chip">${s.stages[s.idx][0]}</span></td>
 <td style="white-space:nowrap"><a class="btn small ghost" href="tracking.html?order=${encodeURIComponent(o.id)}">Track</a>
 <button class="btn small" onclick="reorder('${o.id}')">Reorder</button></td></tr>`}).join("")}</table></div>`
 :`<div class="panel"><p class="muted">No orders yet — your first one earns Cloud Points and unlocks FIRSTORDER savings.</p><a class="btn" href="menu.html">Browse the menu</a></div>`}
 <h2 style="margin-top:38px">Favourite dishes</h2>
 ${favDishes.length?`<div class="grid">${favDishes.map(dishCard).join("")}</div>`:`<p class="muted">Tap the heart on any dish to save it here. <a href="menu.html" style="text-decoration:underline">Find a favourite →</a></p>`}
 <div class="split" style="margin-top:38px">
 <div class="panel"><h3>Saved addresses</h3><div id="addr-list"></div>
 <label>New address label</label><input id="addr-label" placeholder="Home, Office…">
 <label>Address</label><input id="addr-text" placeholder="Street, building, flat, postcode">
 <p style="margin-top:14px"><button class="btn dark small" onclick="addAddress()">Save address</button></p></div>
 <div class="panel"><h3>Profile</h3>
 <label>Name</label><input id="pf-name" value="${esc(u.name)}">
 <label>Email</label><input value="${esc(u.email)}" disabled>
 <label>Phone</label><input id="pf-phone" value="${esc(u.phone||"")}">
 <p style="margin-top:14px"><button class="btn dark small" onclick="saveProfile()">Save profile</button>
 <button class="btn ghost small" onclick="logout()">Log out</button></p>
 <p class="small muted">Member since ${new Date(u.createdAt||Date.now()).toLocaleDateString()} · ${tier} tier · ${(u.points||0)>=1000?"Free delivery Fridays unlocked":(1000-(u.points||0))+" points to Gold Cloud"}</p></div>
 </div></section>`);
 drawAddresses();
}
function drawAddresses(){const u=currentUser();const el=$("#addr-list");if(!u||!el)return;
 el.innerHTML=(u.addresses&&u.addresses.length)?u.addresses.map((a,i)=>`<p style="display:flex;justify-content:space-between;gap:10px"><span><b>${esc(a.label)}</b> — ${esc(a.text)}</span>
 <button class="iconbtn" onclick="removeAddress(${i})">✕</button></p>`).join(""):`<p class="muted small">No saved addresses yet.</p>`}
function addAddress(){const label=$("#addr-label").value.trim()||"Address",text=$("#addr-text").value.trim();
 if(text.length<6){toast("Enter a full address first",1);return}
 const us=users();const me=us.find(x=>x.email===session());me.addresses=me.addresses||[];me.addresses.push({label,text});saveUsers(us);
 $("#addr-label").value="";$("#addr-text").value="";drawAddresses();toast("Address saved")}
function removeAddress(i){const us=users();const me=us.find(x=>x.email===session());me.addresses.splice(i,1);saveUsers(us);drawAddresses();toast("Address removed")}
function saveProfile(){const n=$("#pf-name").value.trim(),ph=$("#pf-phone").value.trim();
 if(n.length<2){toast("Name cannot be empty",1);return}
 const us=users();const me=us.find(x=>x.email===session());me.name=n;me.phone=ph;saveUsers(us);toast("Profile saved");pageDashboard()}
function logout(){store.set("session",null);toast("Logged out — see you soon");location.href="index.html"}

/* ---------- router ---------- */
const PAGES={index:pageIndex,brands:pageBrands,brand:pageBrand,menu:pageMenu,dish:pageDish,combos:pageCombos,cart:pageCart,
 checkout:pageCheckout,tracking:pageTracking,deals:pageDeals,zones:pageZones,about:pageAbout,contact:pageContact,
 faq:pageFaq,login:pageLogin,signup:pageSignup,forgot:pageForgot,dashboard:pageDashboard};
(PAGES[document.body.dataset.page]||pageIndex)();
