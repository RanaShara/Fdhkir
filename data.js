// بيانات فَذْكِر: أضف حزمة جديدة بإضافة عنصر إلى PACKS دون تعديل بقية الكود.
// نوع الخلفية: g تدرج | p ورق | l ظلال أوراق | m جبال | c غيوم | s شمس | n ليل | f زهور
const ADHKAR = [
  "سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ","لَا إِلَهَ إِلَّا اللَّهُ","أَسْتَغْفِرُ اللَّهَ",
  "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
  "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ"
];
const FONTS = [
  { id: "amiri", name: "أميري", css: "'Amiri'" },
  { id: "tajawal", name: "تجوال", css: "'Tajawal'" },
  { id: "ruqaa", name: "عرف رقعة", css: "'Aref Ruqaa'" }
];
const SIZES = [
  { id: "sq", name: "منشور مربع", w: 1080, h: 1080 },
  { id: "st", name: "ستوري", w: 1080, h: 1920 },
  { id: "pt", name: "منشور عمودي", w: 1080, h: 1440 }
];
const PACKS = [
  { id: "calm", order: 1, name: "الهادئة", color: "#EBDFC9", desc: "خلفيات كريمية وناعمة: ورق وكتان ورخام وظلال نافذة وأوراق.", bgs: [
    ["#F4ECDD","#F4ECDD"],
    ["#F3EBDC","#E9DFCB",["grain","#8a7a5a",.12]],
    ["#EFE4D1","#E6D8C0",["shade","tr","olive","#5f6b4a",.2,1.2,3],["shade","tr","olive","#5f6b4a",.14,.8,4]],
    ["#FBF6E8","#F0E4CC",["glow",.85,.08,.9,"#FFF3C8",.8]],
    ["#F6EEDF","#E8DAC2"],
    ["#F6F2EA","#ECE6DA",["marble","#8f897a"]],
    ["#F4EEE0","#EEE6D4",["linen","#8c826c"]],
    ["#EDE3D1","#E2D6C0",["win"]],
    ["#F3E9D8","#EBDFC8",["branch","bl","olive","#7d8a66",.75,.85,5]],
    ["#E9E3DA","#D9D1C5"],
    ["#F8F1E2","#EEE2CB",["glow",.15,.15,.95,"#FFF8E0",.9]],
    ["#EDE6DA","#E4DCCD",["grain","#6b6350",.1],["glow",.5,0,.9,"#FFFFFF",.4]]] },
  { id: "nature", order: 2, v: true, name: "الطبيعة", color: "#B9CDB0", desc: "جبال وتلال وغابات ضبابية وأغصان بأخضر هادئ.", bgs: [
    ["#E4E9DD","#CAD6C5",["glow",.7,.3,.6,"#FFF3CF",.5],["ridge",.55,.14,"#9DB39B","#E6EBDF",.6],["ridge",.68,.14,"#7C987F","#E6EBDF",.5],["ridge",.82,.12,"#5A7B63","#E6EBDF",.25]],
    ["#E3ECD5","#F1F2DC",["sun",.7,.28,.05,"#FFF6D8"],["hills",.6,"#B7D09A"],["hills",.73,"#92B87F"],["hills",.87,"#6F9C63","#FFFFFF"]],
    ["#F4F5EA","#E5EBD8",["branch","tl","broad","#6E9558",.85,1,11],["branch","tr","broad","#7BA064",.8,.75,12]],
    ["#DDE8CF","#BFD3AE",["branch","bl","broad","#5E8A4E",.85,1.4,13],["branch","br","broad","#6A9858",.8,1.1,14]],
    ["#DCE3DB","#C4D0C6",["glow",.5,.2,.7,"#FFFFFF",.5],["pines",.72,"#6B8A75",14,.16,"#DCE3DB"],["pines",.9,"#456450",9,.26,"#DCE3DB"]],
    ["#F2EBCB","#E4EDD0",["sun",.3,.3,.06,"#FFF3C4"],["hills",.62,"#C5D89A"],["hills",.77,"#9CC27A","#FFF3C4"],["hills",.9,"#7DAA66"]],
    ["#EDEFE0","#DDE3CA",["branch","tr","olive","#7f9560",.9,1.2,15],["branch","bl","olive","#7f9560",.85,1,16]],
    ["#E9EEE9","#D3DED8",["ridge",.6,.09,"#A9BDB0","#E9EEE9",.6],["ridge",.71,.1,"#8CA595","#E9EEE9",.5],["ridge",.83,.1,"#6E8C7B","#E9EEE9",.25]],
    ["#EAF0DE","#D9E5C8",["hills",.88,"#A9CB93"],["branch","bl","fern","#5F8F55",.85,.8,21],["branch","br","fern","#5F8F55",.8,.7,22],["branch","b","fern","#6FA063",.7,.5,23]],
    ["#E3E8DF","#B9C7BA"],
    ["#F1EFE4","#E6E3D3",["shade","tl","broad","#4f6b47",.18,1.6,16],["shade","tr","broad","#4f6b47",.12,1.2,17]],
    ["#F8E8BC","#E1E8C4",["sun",.5,.35,.07,"#FFF1BE"],["ridge",.6,.1,"#A9BE86","#F8E8BC",.5],["hills",.77,"#8DB06B"],["hills",.9,"#6E9B58"]]] },
  { id: "sky", order: 3, v: true, name: "السماء", color: "#BBD7EC", desc: "سماء وغيوم وشروق وغروب وليل بهلال ونجوم.", bgs: [
    ["#78B4E6","#D6EAF8",["cloud",.22,.22,.18,"#FFFFFF",.9],["cloud",.8,.5,.2,"#FFFFFF",.85],["cloud",.3,.85,.22,"#FFFFFF",.9]],
    ["#A9A6D6","#F9CFC3",["cloud",.2,.3,.2,"#F8B7C0",.8],["cloud",.82,.58,.22,"#FBD0C8",.8],["cloud",.25,.88,.2,"#F4A9B5",.7]],
    ["#C5D6EC","#FCDDBA",["sun",.5,.75,.06,"#FFF1CC"],["cloud",.2,.82,.2,"#FFE6C8",.6],["cloud",.8,.9,.2,"#FFE6C8",.6]],
    ["#F8D5C2","#F8EBDD",["glow",.5,.95,.8,"#FFF1DF",.7]],
    ["#1B2A4E","#465683",["moon",.7,.18,.06],["stars",40]],
    ["#C9DDEF","#EAF2F9"],
    ["#C9E0F0","#F4F8FC",["cloud",.15,.12,.2,"#FFFFFF",.6],["cloud",.85,.3,.2,"#FFFFFF",.55],["cloud",.2,.7,.22,"#FFFFFF",.55],["cloud",.85,.92,.22,"#FFFFFF",.6]],
    ["#8A8CBF","#F7C2A2",["sun",.5,.6,.05,"#FFE9C4"],["ridge",.64,.1,"#6B6A9A","#F7C2A2",.4],["ridge",.8,.1,"#4C4B7A","#F7C2A2",.2]],
    ["#D2C8EA","#F5E6EE",["cloud",.2,.2,.2,"#FFFFFF",.5],["cloud",.82,.82,.2,"#F3D7E8",.6]],
    ["#F3C9B0","#FBE7C9",["sun",.5,.55,.05,"#FFF3D0"],["sea",.6,"#9BBBD0","#5F8BAA",.5]],
    ["#162341","#3A4A78",["glow",.3,.2,.5,"#6C7DB5",.25],["stars",100]],
    ["#B5DBF3","#F7FBFE"]] },
  { id: "simple", order: 4, name: "البساطة", color: "#E8E2D3", desc: "ألوان سادة وتدرجات ناعمة وملمس ورقي أبيض.", bgs: [
    ["#FBF8F0","#F3EDE0"],["#F4ECDC","#EDE2CE"],["#B7C4AE","#A6B59D"],["#F4D9D6","#EFC9C5"],["#DDD6CC","#CEC6BA"],["#C6D3DC","#B3C4D0"],
    ["#FBF3E3","#EEDFC2"],["#EAF2DF","#C9DDBA"],["#FBE3D2","#F4C9AE"],["#FFFFFF","#F5F3EE",["grain","#777777",.12]],["#F0F0EE","#DFDFDC"],["#F5E4DA","#E9CFC9"]] },
  { id: "rose", order: 5, name: "الوردية", color: "#F2CFC9", desc: "زهور كرز وأغصان رقيقة وبتلات بألوان باستيل.", bgs: [
    ["#FBEFEC","#F6DCDA",["bloom","tl","#F4A9B8",.9,1],["bloom","br","#F4A9B8",.9,2]],
    ["#FCF1EC","#F7E1DB",["bloom","tr","#F2B5BF",1,3]],
    ["#F8DCDC","#F8DCDC"],
    ["#F5DDDA","#F0CDCB",["bloom","bl","#FFFFFF",.8,4],["bloom","tr","#FFFFFF",.7,5]],
    ["#F9D9D6","#FCE6D2"],
    ["#F8EEDF","#F0E3D0",["shade","tr","round","#C98791",.16,1.2,6],["shade","bl","round","#C98791",.12,1,7]],
    ["#F8E1E3","#F3CFD6",["bloom","tl","#EFA7B6",1.1,8,.45],["bloom","br","#EFA7B6",1,9,.45],["glow",.5,.5,.7,"#FFFFFF",.35]],
    ["#F3E3EA","#E8D8EA",["glow",.3,.25,.8,"#FFFFFF",.5]],
    ["#FBF1EE","#F6E3DE",["bloom","bl","#F4A9B8",.75,10]],
    ["#FAECEA","#F5DAD7",["petals",24,"#F2A8B5",.6]],
    ["#FADFCB","#F8E8DC",["glow",.8,.1,.9,"#FFF3E3",.8]],
    ["#FFFFFF","#FBF1F0",["bloom","br","#F4B9C4",.65,11],["bloom","tl","#F4B9C4",.55,12]]] },
  { id: "emerald", order: 6, name: "الخضراء", color: "#4E7A62", desc: "درجات الأخضر الهادئ: زيتوني وزمردي ومريمي وأوراق.", bgs: [
    ["#6F7F5C","#6A7A58"],["#3F6B57","#2E5545"],["#9CAF92","#8DA284"],
    ["#F1F4E8","#DDE7D0",["branch","tl","broad","#5E8A4E",.85,1,31],["branch","br","broad","#5E8A4E",.8,.9,32]],
    ["#E6EDDC","#D4E0C6",["shade","tr","broad","#3f5f45",.2,1.6,33],["shade","bl","broad","#3f5f45",.12,1.2,34]],
    ["#F3F4E8","#E2E8D2",["branch","r","olive","#6F8A55",.9,1.1,35]],
    ["#C9D8BF","#A8BE9E",["glow",.3,.2,.8,"#FFFFFF",.5],["glow",.8,.8,.7,"#FFFFFF",.3]],
    ["#DCE8D2","#4F7358"],
    ["#EEF2E3","#DCE6CD",["branch","bl","fern","#5F8F55",.85,.8,36],["branch","br","fern","#5F8F55",.8,.7,37]],
    ["#BFD3AE","#8FB07B",["branch","t","broad","#4a7a3f",.85,1.5,38]],
    ["#B8C4B6","#9DAD9C"],
    ["#E4EDD8","#CBDCB9",["hills",.72,"#A9CB93"],["hills",.86,"#86B073"]]] }
];
// قوالب جاهزة: bg = معرف الحزمة-رقم الخلفية
const TEMPLATES = [
  { id: "t1", name: "سبحان الله", text: "سُبْحَانَ اللَّهِ", bg: "nature-0", font: "ruqaa", size: 120, sz: "sq" },
  { id: "t2", name: "الحمد لله", text: "الْحَمْدُ لِلَّهِ", bg: "calm-2", font: "amiri", size: 110, sz: "pt" },
  { id: "t3", name: "أستغفر الله", text: "أَسْتَغْفِرُ اللَّهَ", bg: "sky-0", font: "tajawal", size: 100, sz: "sq" },
  { id: "t4", name: "لا إله إلا الله", text: "لَا إِلَهَ إِلَّا اللَّهُ", bg: "emerald-1", font: "amiri", size: 110, sz: "st" },
  { id: "t5", name: "أذكار الصباح", text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ", bg: "sky-2", font: "amiri", size: 90, sz: "pt" },
  { id: "t6", name: "أذكار المساء", text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ", bg: "sky-4", font: "ruqaa", size: 90, sz: "st" },
  { id: "t7", name: "الصلاة على النبي", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ", bg: "rose-1", font: "amiri", size: 80, sz: "sq" }
];
