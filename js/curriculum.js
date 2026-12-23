// P3 Chinese Culture — Unit 1: Traditional Festivals (Panda Protagonist Edition)
// Decoupled Two-Phase Architecture: Fun 2D Arcade Skill Play + Zero-Reflex-Penalty Calm Assessment + Collectible Stamps.
// Strictly Standard Traditional Written Chinese — zero Cantonese colloquialisms.

export const GAMES_CATALOG = [
  {
    id: 'dragon-boat-dash',
    is3D: true,
    unit: { zh: '小三中國文化・傳統節日', en: 'P3 Chinese Culture · Traditional Festivals' },
    festival: { zh: '端午節', en: 'Dragon Boat Festival' },
    curriculumFocus: {
      zh: '龍舟競渡和粽子',
      en: 'Dragon Boat Racing & Zongzi'
    },
    title: {
      zh: '熊貓 3D 包粽與龍舟大作戰',
      en: 'Panda 3D Zongzi & Dragon Boat'
    },
    genre: { zh: '3D 包粽・組裝點睛・競渡', en: '3D Cook · Build & Eye-Dot · Race' },
    category: 'action',
    image: './assets/cards/dragon-boat.jpg?v=panda',
    palette: { primary: '#1f7a8c', secondary: '#e07a5f', accent: '#f2cc8f' },
    description: {
      zh: '零問答卡全 3D 模擬動作遊戲！先在 3D 料理台親手鋪竹葉、舀糯米鹹蛋黃摺出四角粽；再到船塢裝配木雕龍首、親手握毛筆「龍頭點睛」，最後下水展開三船熱血龍舟競渡！',
      en: 'Zero-Quiz Full-3D Simulation & Racing! Wrap handmade 3D zongzi on the bamboo kitchen table, outfit your Dragon Boat and dot its eyes with a brush, then race rival 3D boats!'
    },
    howToPlay: {
      zh: '【第一幕】在 3D 木桌上直接點選竹葉與糯米餡料，親手摺葉紮繩包好端午粽。【第二幕】在船塢展台點選 3D 龍首、艾草與戰鼓裝上船，並拿毛筆為龍頭雙眼點睛。【第三幕＆四幕】合拍擊鼓試航與三船正式競渡，分享自製粽子展開金龍光翼奪冠！',
      en: 'Act 1: Pick 3D bamboo leaves & sticky rice on the table and fold your zongzi. Act 2: Install 3D boat parts from pier pedestals and dot the Dragon\'s eyes with a calligraphy brush. Act 3-4: Drum on beat, steer currents, and share handmade zongzi to unleash Golden Wings!'
    },
    controls: {
      zh: ['工坊：直接點擊 3D 食材與船塢實物・拖曳 360° 旋轉龍舟', '河道：← / → 轉向・空白鍵擊鼓・E 鍵或按鈕分享粽子衝刺'],
      en: ['Workshop: Click 3D ingredients & parts directly · Drag to spin 360°', 'River: ← / → steer · Space to drum · E or button for Zongzi Wing Boost']
    },
    questions: [
      {
        id: 'db-1',
        stamp: '🐉',
        concept: { zh: '龍舟競渡與龍舟結構', en: 'Dragon Boat Racing & Craft' },
        prompt: { zh: '端午節在河上舉行的熱鬧競賽是甚麼？', en: 'Which exciting river race is held at Dragon Boat Festival?' },
        options: [
          { id: 'a', icon: '🐉', zh: '龍舟競渡', en: 'Dragon Boat', correct: true },
          { id: 'b', icon: '🦁', zh: '舞獅採青', en: 'Lion Dance', correct: false },
          { id: 'c', icon: '🪁', zh: '放風箏', en: 'Kite Flying', correct: false }
        ],
        hint: { zh: '提示：比賽在河面上舉行，選手會配合鼓聲一起划槳。', en: 'Hint: Teams paddle together on the river to drumbeats!' },
        feedback: { zh: '沒錯！端午節透過熱鬧的龍舟競渡展現團結與拼搏精神。', en: 'Correct! Dragon boat racing celebrates teamwork during the festival.' },
        variants: [
          {
            vid: 'db1-v1',
            prompt: { zh: '端午節在河道或海灣舉行的熱鬧划船競賽稱為什麼？', en: 'Which exciting paddling race is held on rivers and bays at Dragon Boat Festival?' },
            correctOption: { id: 'a', icon: '🐉', zh: '龍舟競渡', en: 'Dragon Boat Race', correct: true },
            distractors: [
              { id: 'b', icon: '🦁', zh: '舞獅採青', en: 'Lion Dance', correct: false },
              { id: 'c', icon: '🪁', zh: '秋日放風箏', en: 'Kite Flying', correct: false },
              { id: 'd', icon: '🏮', zh: '花燈猜謎', en: 'Lantern Riddles', correct: false }
            ],
            hint: { zh: '提示：比賽在水上舉行，船身雕刻成祥龍的模樣。', en: 'Hint: Teams race dragon-shaped boats across the water!' },
            feedback: { zh: '沒錯！端午節透過熱鬧的龍舟競渡展現團結與拼搏精神。', en: 'Correct! Dragon boat racing celebrates teamwork and spirit.' }
          },
          {
            vid: 'db1-v2',
            prompt: { zh: '龍舟下水比賽前，人們用毛筆為木雕龍頭畫上眼睛，這項傳統儀式叫甚麼？', en: 'Before launching a dragon boat, what is the ritual of painting the dragon\'s eyes called?' },
            correctOption: { id: 'a', icon: '🖌️', zh: '龍頭點睛', en: 'Eye-Dotting Ritual', correct: true },
            distractors: [
              { id: 'b', icon: '🧧', zh: '派發利是', en: 'Giving Red Packets', correct: false },
              { id: 'c', icon: '🧹', zh: '山徑掃墓', en: 'Tomb Sweeping', correct: false },
              { id: 'd', icon: '🌕', zh: '拜月祈福', en: 'Moon Offering', correct: false }
            ],
            hint: { zh: '提示：為龍頭「點」上炯炯有神的眼「睛」，寓意喚醒祥龍！', en: 'Hint: Dotting the eyes brings the carved dragon to life!' },
            feedback: { zh: '答對了！「龍頭點睛」象徵賦予龍舟生命力，祈求賽事平安順利。', en: 'Spot on! Eye-dotting awakens the dragon boat and wishes for a safe race.' }
          },
          {
            vid: 'db1-v3',
            prompt: { zh: '傳統木龍舟的首尾通常雕刻成哪一種中華神話瑞獸？', en: 'Which mythical Chinese creature is carved onto the bow and stern of the boat?' },
            correctOption: { id: 'a', icon: '🐉', zh: '威武祥龍', en: 'Auspicious Dragon', correct: true },
            distractors: [
              { id: 'b', icon: '🐇', zh: '月宮玉兔', en: 'Jade Rabbit', correct: false },
              { id: 'c', icon: '🦌', zh: '森林梅花鹿', en: 'Spotted Deer', correct: false },
              { id: 'd', icon: '🐓', zh: '報曉公雞', en: 'Morning Rooster', correct: false }
            ],
            hint: { zh: '提示：這種瑞獸頭上有分叉長角、嘴邊有長鬚，能呼風喚雨。', en: 'Hint: It has antlers, flowing whiskers, and symbolizes water and strength!' },
            feedback: { zh: '很棒！龍舟首尾裝上精雕細琢的龍頭與龍尾，氣勢十足！', en: 'Great! Carved dragon heads and tails give dragon boats their majestic look.' }
          },
          {
            vid: 'db1-v4',
            prompt: { zh: '龍舟競渡時，全船划手必須怎樣配合才能讓龍舟破浪疾馳？', en: 'How must paddlers work together so the dragon boat speeds ahead?' },
            correctOption: { id: 'a', icon: '🤝', zh: '齊心合拍划槳', en: 'Row in Unison', correct: true },
            distractors: [
              { id: 'b', icon: '🔀', zh: '各自隨意亂划', en: 'Row Randomly', correct: false },
              { id: 'c', icon: '😴', zh: '停下休息看風景', en: 'Stop to Nap', correct: false },
              { id: 'd', icon: '🏃', zh: '在船艙來回奔跑', en: 'Run on Deck', correct: false }
            ],
            hint: { zh: '提示：只有全隊動作一致，船槳才不會互相碰撞並能發揮最大推進力。', en: 'Hint: Every paddler strokes at the exact same rhythm!' },
            feedback: { zh: '非常正確！龍舟競渡最講求同舟共濟、齊心合拍的團隊精神。', en: 'Exactly! Dragon boat racing teaches unity and synchronized teamwork.' }
          }
        ]
      },
      {
        id: 'db-2',
        stamp: '🍙',
        concept: { zh: '應節食品：粽子與飲食文化', en: 'Festive Food: Zongzi Culture' },
        prompt: { zh: '以竹葉包裹糯米製成的端午節食品是甚麼？', en: 'Which festive food wraps sticky rice in bamboo leaves?' },
        options: [
          { id: 'a', icon: '🥮', zh: '月餅', en: 'Mooncake', correct: false },
          { id: 'b', icon: '🍙', zh: '粽子', en: 'Zongzi', correct: true },
          { id: 'c', icon: '🍡', zh: '湯圓', en: 'Tangyuan', correct: false }
        ],
        hint: { zh: '提示：它呈三角形，外層包著清香的竹葉。', en: 'Hint: It is wrapped in fragrant bamboo leaves.' },
        feedback: { zh: '答對了！香噴噴的粽子是端午節最具代表性的傳統食品。', en: 'Spot on! Zongzi rice dumplings are the iconic Dragon Boat treat.' },
        variants: [
          {
            vid: 'db2-v1',
            prompt: { zh: '以竹葉包裹糯米與餡料蒸煮而成的端午節傳統食品是甚麼？', en: 'Which traditional Dragon Boat food wraps sticky rice in bamboo leaves?' },
            correctOption: { id: 'a', icon: '🍙', zh: '粽子', en: 'Zongzi', correct: true },
            distractors: [
              { id: 'b', icon: '🥮', zh: '月餅', en: 'Mooncake', correct: false },
              { id: 'c', icon: '🍡', zh: '湯圓', en: 'Tangyuan', correct: false },
              { id: 'd', icon: '🥟', zh: '賀年年糕', en: 'New Year Cake', correct: false }
            ],
            hint: { zh: '提示：它常包成四角錐形，外層裹著清香的竹葉並用棉繩紮好。', en: 'Hint: Pyramid-shaped sticky rice wrapped in fragrant bamboo leaves!' },
            feedback: { zh: '答對了！香噴噴的粽子是端午節最具代表性的傳統食品。', en: 'Spot on! Zongzi rice dumplings are the iconic Dragon Boat treat.' }
          },
          {
            vid: 'db2-v2',
            prompt: { zh: '傳說古人把米糰（粽子）投入汨羅江中，原本有甚麼用意？', en: 'In legend, why did people toss rice dumplings into the Miluo River?' },
            correctOption: { id: 'a', icon: '🐟', zh: '避免魚蝦咬傷屈原', en: 'Protect Qu Yuan', correct: true },
            distractors: [
              { id: 'b', icon: '🌊', zh: '測試江水有多深', en: 'Measure Depth', correct: false },
              { id: 'c', icon: '🐢', zh: '飼養江中大烏龜', en: 'Raise Pet Turtles', correct: false },
              { id: 'd', icon: '🪨', zh: '在江中堆築石橋', en: 'Build a Bridge', correct: false }
            ],
            hint: { zh: '提示：百姓十分敬愛投江的愛國詩人屈原，希望魚蝦吃飽米飯。', en: 'Hint: Villagers wanted fish to eat the rice instead of harming Qu Yuan.' },
            feedback: { zh: '完全正確！百姓投粽入江是為了保護屈原，後來演變成端午吃粽子的習俗。', en: 'Correct! Villagers tossed rice into the river out of love for Qu Yuan.' }
          },
          {
            vid: 'db2-v3',
            prompt: { zh: '香港家庭在端午節常吃的傳統「鹹肉粽」，通常包含以下哪些食材？', en: 'Which ingredients are commonly found inside a savory Cantonese pork zongzi?' },
            correctOption: { id: 'a', icon: '🥚', zh: '糯米、綠豆與鹹蛋黃', en: 'Sticky Rice & Yolk', correct: true },
            distractors: [
              { id: 'b', icon: '🍦', zh: '雪糕與新鮮生果', en: 'Ice Cream & Fruit', correct: false },
              { id: 'c', icon: '🍟', zh: '炸薯條與番茄醬', en: 'Fries & Ketchup', correct: false },
              { id: 'd', icon: '🍫', zh: '朱古力與棉花糖', en: 'Chocolate & Candy', correct: false }
            ],
            hint: { zh: '提示：傳統鹹肉粽以軟糯米飯配搭綠豆、五花肉和甘香蛋黃蒸煮而成。', en: 'Hint: Think of traditional steamed Chinese savory rice ingredients!' },
            feedback: { zh: '答對了！糯米吸收了竹葉清香與綠豆、鹹蛋黃的滋味，十分可口。', en: 'Yum! Sticky rice, mung beans, pork, and salted egg yolk make classic savory zongzi.' }
          },
          {
            vid: 'db2-v4',
            prompt: { zh: '除了鹹肉粽外，端午節還有一種色澤金黃、常配砂糖或豆沙享用的粽子叫甚麼？', en: 'Besides savory pork zongzi, which golden sweet zongzi is dipped in sugar or filled with red bean?' },
            correctOption: { id: 'a', icon: '🍯', zh: '鹼水粽', en: 'Sweet Lye Zongzi', correct: true },
            distractors: [
              { id: 'b', icon: '🥮', zh: '雙黃蓮蓉月餅', en: 'Lotus Mooncake', correct: false },
              { id: 'c', icon: '🥣', zh: '芝麻糊湯圓', en: 'Sesame Tangyuan', correct: false },
              { id: 'd', icon: '🥮', zh: '臘味蘿蔔糕', en: 'Turnip Cake', correct: false }
            ],
            hint: { zh: '提示：名字裡有「粽」字，口感清甜爽滑。', en: 'Hint: Look for the sweet golden variety of zongzi!' },
            feedback: { zh: '很棒！鹹肉粽與甜美的鹼水粽都是香港端午節極受歡迎的應節美食。', en: 'Great! Both savory pork zongzi and sweet alkaline zongzi are festival favorites.' }
          }
        ]
      },
      {
        id: 'db-3',
        stamp: '📜',
        concept: { zh: '紀念屈原與端午驅邪習俗', en: 'Qu Yuan & Protective Customs' },
        prompt: { zh: '端午節划龍舟與包粽子主要紀念哪位愛國詩人？', en: 'Which ancient patriotic poet does Dragon Boat Festival honor?' },
        options: [
          { id: 'a', icon: '📜', zh: '屈原', en: 'Qu Yuan', correct: true },
          { id: 'b', icon: '🌙', zh: '嫦娥', en: "Chang'e", correct: false },
          { id: 'c', icon: '🏹', zh: '后羿', en: 'Hou Yi', correct: false }
        ],
        hint: { zh: '提示：他是一位古代楚國的愛國詩人。', en: 'Hint: He was a loyal ancient poet of the Chu Kingdom.' },
        feedback: { zh: '很棒！後人划龍舟與投粽子入江，是為了懷念愛國詩人屈原。', en: 'Great! The festival remembers the loyal ancient poet Qu Yuan.' },
        variants: [
          {
            vid: 'db3-v1',
            prompt: { zh: '端午節划龍舟與包粽子，最主要為了紀念戰國時代哪位愛國詩人？', en: 'Which ancient patriotic poet of the Warring States period does Dragon Boat Festival honor?' },
            correctOption: { id: 'a', icon: '📜', zh: '屈原', en: 'Qu Yuan', correct: true },
            distractors: [
              { id: 'b', icon: '🌙', zh: '嫦娥', en: "Chang'e", correct: false },
              { id: 'c', icon: '🏹', zh: '后羿', en: 'Hou Yi', correct: false },
              { id: 'd', icon: '🐒', zh: '孫悟空', en: 'Monkey King', correct: false }
            ],
            hint: { zh: '提示：他是古代楚國忠心愛國的大詩人，寫下了著名的《離騷》。', en: 'Hint: He was a loyal poet of the ancient Chu state.' },
            feedback: { zh: '很棒！後人划龍舟與投粽子入江，正是為了懷念愛國詩人屈原。', en: 'Great! The festival remembers the loyal ancient poet Qu Yuan.' }
          },
          {
            vid: 'db3-v2',
            prompt: { zh: '傳統上人們在端午節會把哪兩種芳香植物掛在門旁或船頭，祈求驅蟲避邪？', en: 'Which two fragrant plants are hung on doors or boats at Dragon Boat Festival to ward off pests?' },
            correctOption: { id: 'a', icon: '🌿', zh: '艾草與菖蒲', en: 'Mugwort & Calamus', correct: true },
            distractors: [
              { id: 'b', icon: '🌸', zh: '桃花與水仙', en: 'Peach & Narcissus', correct: false },
              { id: 'c', icon: '🌻', zh: '秋菊與紅葉', en: 'Chrysanthemum', correct: false },
              { id: 'd', icon: '🌵', zh: '仙人掌與玫瑰', en: 'Cactus & Rose', correct: false }
            ],
            hint: { zh: '提示：初夏蚊蟲漸多，這兩種翠綠草本植物散發獨特清香，能驅蚊防蟲。', en: 'Hint: Look at the green herbal bundles we hang on the dragon boat!' },
            feedback: { zh: '答對了！插艾草與菖蒲是端午節歷史悠久的衛生與祈福習俗。', en: 'Correct! Hanging mugwort and calamus is a classic early-summer protective custom.' }
          },
          {
            vid: 'db3-v3',
            prompt: { zh: '端午節小朋友常佩戴在胸前、內藏芳香草藥以驅蚊保平安的小布袋稱為什麼？', en: 'What is the small embroidered pouch filled with fragrant herbs worn by children at Dragon Boat Festival?' },
            correctOption: { id: 'a', icon: '👝', zh: '端午香囊', en: 'Fragrant Sachet', correct: true },
            distractors: [
              { id: 'b', icon: '🧧', zh: '新年利是封', en: 'Red Packet', correct: false },
              { id: 'c', icon: '🏮', zh: '中秋紙燈籠', en: 'Paper Lantern', correct: false },
              { id: 'd', icon: '🧤', zh: '禦寒厚手套', en: 'Winter Gloves', correct: false }
            ],
            hint: { zh: '提示：袋子以五彩絲線繡成，裡面裝有香料與中草藥，散發香氣。', en: 'Hint: A colorful pouch that smells wonderful and keeps mosquitoes away!' },
            feedback: { zh: '沒錯！精緻的端午香囊既能驅蚊避穢，也寄託長輩祝願孩子健康平安的心意。', en: 'Right! Wearing fragrant herb sachets protects against bugs and brings good wishes.' }
          },
          {
            vid: 'db3-v4',
            prompt: { zh: '我們在端午節認識屈原的故事，最主要是學習他哪一種可貴品格？', en: 'What admirable virtue do we learn from the story of Qu Yuan?' },
            correctOption: { id: 'a', icon: '❤️', zh: '熱愛國家與關懷人民', en: 'Patriotism & Care', correct: true },
            distractors: [
              { id: 'b', icon: '💤', zh: '害怕困難半途而廢', en: 'Giving Up Easily', correct: false },
              { id: 'c', icon: '💰', zh: '只顧個人享樂', en: 'Selfish Luxury', correct: false },
              { id: 'd', icon: '😠', zh: '與同伴爭吵不休', en: 'Arguing with Peers', correct: false }
            ],
            hint: { zh: '提示：屈原一生心繫家國與百姓安危，深受後世敬仰。', en: 'Hint: Qu Yuan cared deeply for his homeland and its people.' },
            feedback: { zh: '說得真好！屈原高潔愛國、心繫百姓的精神值得世世代代學習。', en: 'Wonderful! Qu Yuan\'s love for country and people inspires generations.' }
          }
        ]
      },
      {
        id: 'db-4',
        stamp: '📅',
        concept: { zh: '端午日期、節氣與戰鼓節奏', en: 'Festival Date, Season & War Drum' },
        prompt: { zh: '端午節在每年的農曆哪一天舉行？', en: 'On which lunar date is Dragon Boat Festival celebrated?' },
        options: [
          { id: 'a', icon: '📅', zh: '八月十五', en: '15th of 8th', correct: false },
          { id: 'b', icon: '📅', zh: '九月初九', en: '9th of 9th', correct: false },
          { id: 'c', icon: '📅', zh: '五月初五', en: '5th of 5th', correct: true }
        ],
        hint: { zh: '提示：日期中有兩個「五」字。', en: 'Hint: Both the month and day are number 5!' },
        feedback: { zh: '正確！農曆五月初五又稱為「端陽節」。', en: 'Right! It falls on the 5th day of the 5th lunar month.' },
        variants: [
          {
            vid: 'db4-v1',
            prompt: { zh: '端午節在每年的農曆哪一天舉行？', en: 'On which lunar calendar date is Dragon Boat Festival celebrated?' },
            correctOption: { id: 'a', icon: '📅', zh: '五月初五', en: '5th of 5th Month', correct: true },
            distractors: [
              { id: 'b', icon: '📅', zh: '八月十五', en: '15th of 8th Month', correct: false },
              { id: 'c', icon: '📅', zh: '九月初九', en: '9th of 9th Month', correct: false },
              { id: 'd', icon: '📅', zh: '正月初一', en: '1st of 1st Month', correct: false }
            ],
            hint: { zh: '提示：又稱「五月節」，月份和日子都是同一個數字「五」！', en: 'Hint: Both the lunar month and day are the number 5!' },
            feedback: { zh: '正確！農曆五月初五便是端午節，又稱「端陽節」。', en: 'Right! It falls on the 5th day of the 5th lunar month.' }
          },
          {
            vid: 'db4-v2',
            prompt: { zh: '龍舟船頭都會安裝一面大戰鼓，鼓手在比賽中擊鼓的主要作用是甚麼？', en: 'Why is a large war drum mounted at the front of a racing dragon boat?' },
            correctOption: { id: 'a', icon: '🥁', zh: '統一划槳節奏與提振士氣', en: 'Sync Rowing Rhythm', correct: true },
            distractors: [
              { id: 'b', icon: '🛌', zh: '催眠對手入睡', en: 'Make Rivals Sleepy', correct: false },
              { id: 'c', icon: '📏', zh: '測量河道水深', en: 'Measure River Depth', correct: false },
              { id: 'd', icon: '🍳', zh: '用來盛載食物', en: 'Hold Food Dishes', correct: false }
            ],
            hint: { zh: '提示：划手們聽著「咚、咚、咚」的鼓點聲，便能整齊一致地出槳！', en: 'Hint: Every paddler listens to the drumbeat to stroke in sync!' },
            feedback: { zh: '答對了！鼓手就像龍舟的指揮家，帶領全隊合拍發力衝刺！', en: 'Spot on! The drummer sets the pace and rallies the entire crew.' }
          },
          {
            vid: 'db4-v3',
            prompt: { zh: '端午節來臨時，香港的天氣通常踏入哪一個時節？', en: 'When Dragon Boat Festival arrives, what season is Hong Kong entering?' },
            correctOption: { id: 'a', icon: '☀️', zh: '炎熱多雨的初夏', en: 'Warm Early Summer', correct: true },
            distractors: [
              { id: 'b', icon: '❄️', zh: '寒冷乾燥的隆冬', en: 'Cold Mid-Winter', correct: false },
              { id: 'c', icon: '🍁', zh: '涼風習習的深秋', en: 'Crisp Late Autumn', correct: false },
              { id: 'd', icon: '⛄', zh: '漫天飄雪的寒冬', en: 'Snowy Winter', correct: false }
            ],
            hint: { zh: '提示：端午節一般在西曆六月前後，陽光充沛，人們也愛在此時游「龍舟水」。', en: 'Hint: It usually falls around June when the weather turns sunny and hot!' },
            feedback: { zh: '沒錯！端午正值初夏，因此也有游「龍舟水」消暑祈求健康的民間習俗。', en: 'Correct! Dragon Boat Festival marks warm early summer.' }
          },
          {
            vid: 'db4-v4',
            prompt: { zh: '因為在農曆五月初五舉行，端午節在中華文化裡還有哪一個傳統別稱？', en: 'Because it falls on the 5th day of the 5th lunar month, what is another traditional name for Dragon Boat Festival?' },
            correctOption: { id: 'a', icon: '🌞', zh: '端陽節（五月節）', en: 'Duan Yang (5th Month)', correct: true },
            distractors: [
              { id: 'b', icon: '🏔️', zh: '重九登高節', en: 'Double Ninth', correct: false },
              { id: 'c', icon: '🏮', zh: '上元元宵節', en: 'Lantern Festival', correct: false },
              { id: 'd', icon: '❄️', zh: '冬至團圓節', en: 'Winter Solstice', correct: false }
            ],
            hint: { zh: '提示：「端」有開端之意，初五午時陽氣最盛，又在農曆五月。', en: 'Hint: Look for the name connected to sunny Yang energy and the 5th month!' },
            feedback: { zh: '非常棒！端午節又稱「端陽節」、「重五節」或「五月節」。', en: 'Awesome! Duan Yang Festival and Fifth Month Festival are classic names for it.' }
          }
        ]
      },
      {
        id: 'db-5',
        stamp: '🎋',
        concept: { zh: '包粽手藝與香港端午傳承', en: 'Wrapping Craft & Local Heritage' },
        prompt: { zh: '傳統端午粽子外層包裹的是哪種植物葉片？', en: 'Which leaves are traditionally used to wrap zongzi?' },
        options: [
          { id: 'a', icon: '🎋', zh: '粽葉竹葉', en: 'Bamboo Leaf', correct: true },
          { id: 'b', icon: '🍁', zh: '楓樹紅葉', en: 'Maple Leaf', correct: false },
          { id: 'c', icon: '🌸', zh: '桃花花瓣', en: 'Peach Petal', correct: false }
        ],
        hint: { zh: '提示：這也是大熊貓最熟悉的綠色植物喔！', en: 'Hint: It comes from Panda\'s favorite green plant!' },
        feedback: { zh: '答對了！粽葉（竹葉或葦葉）煮熟後會散發陣陣清香。', en: 'Correct! Bamboo or reed leaves give zongzi their lovely aroma.' },
        variants: [
          {
            vid: 'db5-v1',
            prompt: { zh: '傳統端午粽子外層包裹糯米、煮熟後散發清香的是哪種植物葉片？', en: 'Which fragrant leaves are traditionally used to wrap zongzi dumplings?' },
            correctOption: { id: 'a', icon: '🎋', zh: '粽葉（竹葉或葦葉）', en: 'Bamboo or Reed Leaf', correct: true },
            distractors: [
              { id: 'b', icon: '🍁', zh: '楓樹紅葉', en: 'Red Maple Leaf', correct: false },
              { id: 'c', icon: '🌸', zh: '嬌嫩桃花花瓣', en: 'Tiny Peach Petals', correct: false },
              { id: 'd', icon: '🌵', zh: '帶刺仙人掌葉', en: 'Spiky Cactus', correct: false }
            ],
            hint: { zh: '提示：葉片寬大柔韌、耐煮清香，更是大熊貓最喜愛的植物！', en: 'Hint: Wide, fragrant green leaves from Panda\'s favorite plant!' },
            feedback: { zh: '答對了！竹葉或葦葉不僅能定型糯米，煮熟後更散發迷人竹香。', en: 'Correct! Bamboo or reed leaves give zongzi their wonderful fragrance.' }
          },
          {
            vid: 'db5-v2',
            prompt: { zh: '包粽子時，人們傳統上會用甚麼材料把粽葉牢牢紮緊，防止煮熟時散開？', en: 'What traditional material is tied around zongzi to hold the bamboo leaves securely while boiling?' },
            correctOption: { id: 'a', icon: '🧵', zh: '水草或食用棉繩', en: 'Reed String or Twine', correct: true },
            distractors: [
              { id: 'b', icon: '📎', zh: '透明膠紙與釘書針', en: 'Tape & Staples', correct: false },
              { id: 'c', icon: '🔩', zh: '鐵釘與金屬螺絲', en: 'Nails & Screws', correct: false },
              { id: 'd', icon: '🖍️', zh: '彩色漿糊膠水', en: 'Craft Glue', correct: false }
            ],
            hint: { zh: '提示：必須是天然安全、能放進沸水中長時間蒸煮的繩子或植物莖草。', en: 'Hint: A natural, food-safe string or grass that can be boiled safely!' },
            feedback: { zh: '完全正確！用柔韌的水草或棉繩捆紮粽子，既穩固又安全衛生。', en: 'Spot on! Natural reed grass or cotton twine holds zongzi safely while cooking.' }
          },
          {
            vid: 'db5-v3',
            prompt: { zh: '在香港，每逢端午節，赤柱、沙田城門河及香港仔海濱最常出現甚麼熱鬧景象？', en: 'In Hong Kong, what festive sight fills Stanley, Shing Mun River, and Aberdeen on Dragon Boat Festival?' },
            correctOption: { id: 'a', icon: '🚣', zh: '鑼鼓喧天的龍舟競渡', en: 'Lively Dragon Boat Races', correct: true },
            distractors: [
              { id: 'b', icon: '🏮', zh: '滿街猜中秋燈謎', en: 'Mid-Autumn Lanterns', correct: false },
              { id: 'c', icon: '🧧', zh: '年宵花市買年花', en: 'Lunar New Year Fair', correct: false },
              { id: 'd', icon: '⛰️', zh: '秋風中重陽登高', en: 'Autumn Hill Climbing', correct: false }
            ],
            hint: { zh: '提示：岸邊聚集大批市民吶喊打氣，海面和河道上多支隊伍奮力划槳奪標！', en: 'Hint: Crowds cheer along the waterfront as paddling teams race!' },
            feedback: { zh: '答對了！香港各區的國際與地區龍舟賽事已成為享譽世界的端午文化盛事！', en: 'Yes! Waterfront dragon boat races across Hong Kong are a vibrant local tradition.' }
          },
          {
            vid: 'db5-v4',
            prompt: { zh: '端午節一家大小分工洗粽葉、包糯米和分享粽子，體現了甚麼美好意義？', en: 'What warm cultural value is shown when family members wrap and share zongzi together?' },
            correctOption: { id: 'a', icon: '👨‍👩‍👧‍👦', zh: '親情融洽與手藝傳承', en: 'Family Bond & Heritage', correct: true },
            distractors: [
              { id: 'b', icon: '🏆', zh: '爭奪誰吃得最多', en: 'Eating Competition', correct: false },
              { id: 'c', icon: '🗑️', zh: '隨意浪費食材', en: 'Wasting Ingredients', correct: false },
              { id: 'd', icon: '📱', zh: '各自冷漠不交談', en: 'Ignoring Family', correct: false }
            ],
            hint: { zh: '提示：長輩教導晚輩包粽子手藝，一家人共享節日溫情。', en: 'Hint: Elders pass down traditional craft while bonding warmly as a family!' },
            feedback: { zh: '太棒了！親手包粽與分享美食，讓中華傳統文化在家庭溫情中代代相傳。', en: 'Wonderful! Wrapping zongzi together passes down heritage and warms family bonds.' }
          }
        ]
      }
    ]
  },
  {
    id: 'moonlight-slingshot',
    is3D: true,
    unit: { zh: '小三中國文化・傳統節日', en: 'P3 Chinese Culture · Traditional Festivals' },
    festival: { zh: '中秋節', en: 'Mid-Autumn Festival' },
    curriculumFocus: {
      zh: '賞月、月餅、燈籠和嫦娥的故事',
      en: "Moon-gazing, Mooncakes, Lanterns & Chang'e"
    },
    title: {
      zh: '熊貓 3D 物理彈弓點花燈',
      en: 'Panda 3D Lantern Slingshot'
    },
    genre: { zh: '3D 拋物線物理彈射', en: '3D Physics Slingshot' },
    category: 'aim',
    image: './assets/cards/mid-autumn.jpg?v=panda',
    palette: { primary: '#2d3b6b', secondary: '#e8a838', accent: '#f7d78c' },
    description: {
      zh: '3D 拋物線物理彈射玩法！在月夜庭園拖曳熊貓竹彈弓，看著 3D 發光拋物線準星發射花燈與月餅，逐一點亮寶塔燈籠、送月餅給玉兔與嫦娥，最後敲響滿月團圓鐘！',
      en: '3D Parabolic Physics Slingshot! Pull Panda\'s bamboo slingshot under the Full Moon, aim with a live 3D arc, and launch glowing lanterns & mooncakes to light pagoda roofs, visit Chang\'e & Jade Rabbit, and ring the Reunion Bell!'
    },
    howToPlay: {
      zh: '直接在 3D 畫布向後拖曳（或用方向鍵／底部按鈕微調）調整仰角與力度，觀察 3D 金色拋物線軌跡，放手發射花燈與月餅命中 5 大月夜目標！',
      en: 'Drag backward on the 3D canvas (or use arrow keys / aim buttons) to steer yaw, pitch, and power along the glowing 3D trajectory arc, then release to hit all 5 moonlit targets!'
    },
    controls: {
      zh: ['滑鼠／觸控：按住向後拖曳瞄準，放手發射', '鍵盤：方向鍵／WASD 微調・空白鍵發射'],
      en: ['Pointer/Touch: Pull back to aim, release to launch', 'Keyboard: Arrows/WASD aim · Space to launch']
    },
    questions: [
      {
        id: 'ma-1',
        stamp: '🌙',
        concept: { zh: '嫦娥奔月故事', en: "Legend of Chang'e" },
        prompt: { zh: '中秋傳說中，飛上月宮的仙子叫甚麼名字？', en: 'In the Mid-Autumn legend, who flew up to the Moon Palace?' },
        options: [
          { id: 'a', icon: '🌙', zh: '嫦娥', en: "Chang'e", correct: true },
          { id: 'b', icon: '📜', zh: '屈原', en: 'Qu Yuan', correct: false },
          { id: 'c', icon: '🐉', zh: '龍王', en: 'Dragon King', correct: false }
        ],
        hint: { zh: '提示：故事的名稱是「＿＿奔月」。', en: 'Hint: She lives peacefully in the Moon Palace.' },
        feedback: { zh: '答對了！嫦娥奔月是家喻戶曉的中秋神話故事。', en: "Correct! Chang'e flying to the moon is the classic Mid-Autumn legend." }
      },
      {
        id: 'ma-2',
        stamp: '🥮',
        concept: { zh: '應節食品：月餅', en: 'Festive Food: Mooncakes' },
        prompt: { zh: '中秋節一家人圍坐賞月時，常會分享哪種圓形餅食？', en: 'Which round pastry do families share while admiring the moon?' },
        options: [
          { id: 'a', icon: '🍙', zh: '粽子', en: 'Zongzi', correct: false },
          { id: 'b', icon: '🥮', zh: '月餅', en: 'Mooncake', correct: true },
          { id: 'c', icon: '🥟', zh: '年糕', en: 'Rice Cake', correct: false }
        ],
        hint: { zh: '提示：形狀像圓圓的滿月，餅皮香甜可口。', en: 'Hint: It is round like the glowing full moon.' },
        feedback: { zh: '很棒！圓圓的月餅象徵一家人團圓美滿。', en: 'Yes! Round mooncakes symbolize family reunion and completeness.' }
      },
      {
        id: 'ma-3',
        stamp: '🏮',
        concept: { zh: '提燈籠與賞月活動', en: 'Lanterns & Moon-gazing' },
        prompt: { zh: '中秋節夜晚，小朋友最喜愛拿著甚麼出外賞月？', en: 'What do children love carrying outdoors on Mid-Autumn night?' },
        options: [
          { id: 'a', icon: '🏮', zh: '彩繪燈籠', en: 'Lanterns', correct: true },
          { id: 'b', icon: '🧧', zh: '新年利是', en: 'Red Packet', correct: false },
          { id: 'c', icon: '🧹', zh: '掃墓工具', en: 'Broom', correct: false }
        ],
        hint: { zh: '提示：裡面會發出溫暖的光芒，有兔子或楊桃等造型。', en: 'Hint: They glow warmly in the dark night sky.' },
        feedback: { zh: '沒錯！提燈籠賞月、猜燈謎為中秋夜增添無限歡樂。', en: 'Correct! Carrying glowing lanterns under the full moon is a joyful tradition.' }
      },
      {
        id: 'ma-4',
        stamp: '🐇',
        concept: { zh: '月宮玉兔傳說', en: 'Jade Rabbit on the Moon' },
        prompt: { zh: '傳說在月宮中陪伴嫦娥搗藥的小動物是甚麼？', en: 'Which gentle animal keeps Chang\'e company on the moon?' },
        options: [
          { id: 'a', icon: '🦁', zh: '醒獅', en: 'Lion', correct: false },
          { id: 'b', icon: '🐇', zh: '玉兔', en: 'Jade Rabbit', correct: true },
          { id: 'c', icon: '🐢', zh: '烏龜', en: 'Turtle', correct: false }
        ],
        hint: { zh: '提示：牠有一雙長長的雪白耳朵，十分可愛。', en: 'Hint: It has soft white fur and long ears.' },
        feedback: { zh: '答對了！可愛的玉兔常出現在中秋燈籠與月餅圖案上。', en: 'Spot on! The Jade Rabbit is a beloved Mid-Autumn symbol.' }
      },
      {
        id: 'ma-5',
        stamp: '🌕',
        concept: { zh: '中秋團圓寓意', en: 'Symbol of Reunion' },
        prompt: { zh: '農曆八月十五的圓月，最主要象徵甚麼美好意義？', en: 'What does the bright full moon on the 15th of the 8th lunar month symbolize?' },
        options: [
          { id: 'a', icon: '👨‍👩‍👧‍👦', zh: '闔家團圓', en: 'Reunion', correct: true },
          { id: 'b', icon: '⛰️', zh: '秋日登高', en: 'Hiking', correct: false },
          { id: 'c', icon: '🛶', zh: '競渡比賽', en: 'Boat Race', correct: false }
        ],
        hint: { zh: '提示：成語說「人月兩＿＿」。', en: 'Hint: Families gather warmly under the round moon.' },
        feedback: { zh: '太棒了！「人月兩團圓」正是中秋節最溫暖的核心意義。', en: 'Wonderful! The full moon symbolizes family unity and togetherness.' }
      }
    ]
  },
  {
    id: 'lion-bounce-breaker',
    is3D: true,
    unit: { zh: '小三中國文化・傳統節日', en: 'P3 Chinese Culture · Traditional Festivals' },
    festival: { zh: '農曆新年', en: 'Lunar New Year' },
    curriculumFocus: {
      zh: '團年飯、利是、舞獅和新年祝賀',
      en: 'Reunion Dinner, Red Packets, Lion Dance & Greetings'
    },
    title: {
      zh: '熊貓 3D 醒獅鑼鼓音遊採青',
      en: 'Panda 3D Lion Dance Rhythm'
    },
    genre: { zh: '3D 鑼鼓音樂節奏', en: '3D Rhythm Action' },
    category: 'action',
    image: './assets/cards/lunar-new-year.jpg?v=panda',
    palette: { primary: '#b83227', secondary: '#e8a427', accent: '#ffe5a3' },
    description: {
      zh: '太鼓達人風格 3D 醒獅音遊！隨著五段喜慶樂章合拍敲擊紅鼓、金鑼與躍起節拍，讓 3D 醒獅熊貓眨眼擺頭、拱手接利是，最後高躍咬下生菜「採青」灑滿利是雨！',
      en: 'Taiko-style 3D Lion Dance Rhythm! Tap Red Drum, Gold Gong, and Leap beats in sync across 5 festive movements so your 3D Lion Panda blinks, bows for red packets, and leaps high to catch the Lucky Lettuce!'
    },
    howToPlay: {
      zh: '音符由右向左滑入金色節拍環時，按對應的紅鼓（A / ←）、金鑼（D / →）或躍起（空白鍵 / ↑），或直接點擊下方三個打擊按鈕，完成五段新春醒獅樂章！',
      en: 'As notes enter the Golden Hit Ring, press Red Drum (A / ←), Gold Gong (D / →), or Leap (Space / ↑)—or tap the 3 percussion buttons—to perform all 5 New Year movements!'
    },
    controls: {
      zh: ['紅鼓：A / ← 或點紅鼓按鈕｜金鑼：D / → 或點金鑼按鈕', '躍起採青：空白鍵 / ↑ 或點躍起按鈕'],
      en: ['Red Drum: A / ← or Red button · Gold Gong: D / → or Gold button', 'Leap: Space / ↑ or Green button']
    },
    questions: [
      {
        id: 'cny-1',
        stamp: '🍲',
        concept: { zh: '除夕團年飯', en: 'Reunion Dinner' },
        prompt: { zh: '農曆除夕夜全家人聚在一起享用的豐盛晚餐稱為什麼？', en: 'What is the joyful family feast on Lunar New Year Eve called?' },
        options: [
          { id: 'a', icon: '🍲', zh: '團年飯', en: 'Reunion Dinner', correct: true },
          { id: 'b', icon: '🍱', zh: '野餐盒', en: 'Picnic Box', correct: false },
          { id: 'c', icon: '🥮', zh: '賞月茶', en: 'Moon Tea', correct: false }
        ],
        hint: { zh: '提示：一家人在年底團聚共進的豐盛晚餐。', en: 'Hint: The whole family gathers for dinner on New Year Eve.' },
        feedback: { zh: '答對了！吃團年飯寓意一家大小和睦相聚、辭舊迎新。', en: 'Correct! Reunion dinner celebrates family togetherness on New Year Eve.' }
      },
      {
        id: 'cny-2',
        stamp: '🧧',
        concept: { zh: '利是的祝福意義', en: 'Red Packets (Lai See)' },
        prompt: { zh: '農曆新年時，長輩派發給小朋友裝有祝福的紅色封袋是甚麼？', en: 'What lucky red envelopes do elders give children at Lunar New Year?' },
        options: [
          { id: 'a', icon: '🏮', zh: '花燈', en: 'Lantern', correct: false },
          { id: 'b', icon: '🧧', zh: '利是', en: 'Red Packet', correct: true },
          { id: 'c', icon: '🎋', zh: '粽葉', en: 'Bamboo Leaf', correct: false }
        ],
        hint: { zh: '提示：外皮是大紅色的，裡面裝著長輩的祝福。', en: 'Hint: Bright red envelopes symbolizing good luck!' },
        feedback: { zh: '很棒！利是象徵大吉大利，寄託長輩對晚輩平安成長的祝福。', en: 'Spot on! Red packets carry wishes for luck, safety, and joy.' }
      },
      {
        id: 'cny-3',
        stamp: '🦁',
        concept: { zh: '舞獅賀歲習俗', en: 'Lion Dance Tradition' },
        prompt: { zh: '伴隨鑼鼓聲跳躍「採青」、祈求吉祥興旺的傳統表演是甚麼？', en: 'Which lively drum-accompanied dance brings good fortune?' },
        options: [
          { id: 'a', icon: '🦁', zh: '舞獅', en: 'Lion Dance', correct: true },
          { id: 'b', icon: '🛶', zh: '划龍舟', en: 'Rowing', correct: false },
          { id: 'c', icon: '⛰️', zh: '登高', en: 'Hiking', correct: false }
        ],
        hint: { zh: '提示：看看小熊貓頭上戴著哪種傳統表演帽子！', en: 'Hint: Look at the festive hat Panda is wearing!' },
        feedback: { zh: '沒錯！威風凜凜的舞獅表演為新年帶來熱鬧喜慶的氣氛。', en: 'Right! Lion dances bring festive energy and good fortune.' }
      },
      {
        id: 'cny-4',
        stamp: '💐',
        concept: { zh: '新年祝賀禮儀', en: 'New Year Greetings' },
        prompt: { zh: '農曆新年向長輩拜年時，說哪一句祝賀語最恰當？', en: 'Which warm greeting is best to offer elders during Lunar New Year?' },
        options: [
          { id: 'a', icon: '💐', zh: '身體健康', en: 'Good Health', correct: true },
          { id: 'b', icon: '🕯️', zh: '慎終追遠', en: 'Remembrance', correct: false },
          { id: 'c', icon: '🛶', zh: '端午安康', en: 'Dragon Boat', correct: false }
        ],
        hint: { zh: '提示：祝福爺爺奶奶或長輩平安強健。', en: 'Hint: Wish elders happiness and strong health!' },
        feedback: { zh: '答對了！向長輩拱手祝賀「身體健康」、「龍馬精神」最有禮貌！', en: 'Great manners! Wishing elders good health is a wonderful New Year greeting.' }
      },
      {
        id: 'cny-5',
        stamp: '🙏',
        concept: { zh: '雙手接利是禮儀', en: 'Polite Etiquette' },
        prompt: { zh: '從長輩手中接過利是時，應該展現怎樣的禮貌行為？', en: 'How should you politely receive a red packet from an elder?' },
        options: [
          { id: 'a', icon: '🙏', zh: '雙手接並道謝', en: 'Two Hands', correct: true },
          { id: 'b', icon: '🙈', zh: '當面立即拆開', en: 'Open At Once', correct: false },
          { id: 'c', icon: '🏃', zh: '轉身跑開', en: 'Run Away', correct: false }
        ],
        hint: { zh: '提示：表達對長輩的尊重與感謝。', en: 'Hint: Show warm respect and say thank you!' },
        feedback: { zh: '非常有禮貌！雙手接過利是並說祝賀語，能表達對長輩的敬重。', en: 'Excellent! Receiving with both hands and saying thank you shows respect.' }
      }
    ]
  },
  {
    id: 'spring-breeze-slicer',
    is3D: true,
    unit: { zh: '小三中國文化・傳統節日', en: 'P3 Chinese Culture · Traditional Festivals' },
    festival: { zh: '清明節', en: 'Ching Ming Festival' },
    curriculumFocus: {
      zh: '掃墓、慎終追遠和家族傳承',
      en: 'Tomb Sweeping, Remembering Ancestors & Heritage'
    },
    title: {
      zh: '熊貓 3D 春山園藝清潔修葺',
      en: 'Panda 3D Spring Garden Restore'
    },
    genre: { zh: '3D 解壓清潔園藝模擬', en: '3D Cleaning & Gardening Sim' },
    category: 'action',
    image: './assets/cards/ching-ming.jpg?v=panda',
    palette: { primary: '#2d6a4f', secondary: '#74c69d', accent: '#f4d35e' },
    description: {
      zh: '解壓清潔＋園藝模擬玩法！直接用滑鼠或手指在 3D 春山親手拔除雜草、擦亮「慎終追遠」石碑青苔、澆水綻放鮮花、尋覓春蝶，並掛上家族木牌讓傳承大樹開滿桃花！',
      en: 'Relaxing 3D Cleaning & Gardening Sim! Pull overgrown 3D weeds, scrub moss off the carved memorial stele, water flowerbeds to bloom chrysanthemums, spot spring butterflies, and hang plaques to bloom the Heritage Tree!'
    },
    howToPlay: {
      zh: '直接在 3D 場景拖曳擦拭或點擊目標：先除淨 8 叢雜草 → 擦走石碑 6 處青苔 → 澆灌 4 座花圃獻花 → 點觸 4 隻春山彩蝶 → 掛上 3 面家族記憶木牌！',
      en: 'Click or scrub directly across the 3D scene: clear 8 weed clumps → scrub 6 moss patches on the stele → water 4 flowerbeds → tap 4 fluttering butterflies → hang 3 Family Heritage plaques!'
    },
    controls: {
      zh: ['滑鼠／手指：直接在 3D 雜草、石碑、花圃上拖曳擦拭或點擊'],
      en: ['Mouse / Touch: Drag to scrub or click directly on 3D weeds, stele & flowers']
    },
    questions: [
      {
        id: 'cm-1',
        stamp: '🌿',
        concept: { zh: '清明掃墓習俗', en: 'Tomb Sweeping Custom' },
        prompt: { zh: '清明節一家人到先人墓前清理雜草和獻花，這項習俗叫甚麼？', en: 'What is the custom of tending ancestors\' graves and offering flowers?' },
        options: [
          { id: 'a', icon: '🌿', zh: '掃墓祭祖', en: 'Tomb Sweeping', correct: true },
          { id: 'b', icon: '🏮', zh: '提燈賞月', en: 'Lantern Walk', correct: false },
          { id: 'c', icon: '🧧', zh: '派發利是', en: 'Red Packets', correct: false }
        ],
        hint: { zh: '提示：清理墓園周圍雜草並獻上鮮花向先人致敬。', en: 'Hint: Cleaning the grave site and offering fresh flowers.' },
        feedback: { zh: '答對了！清明掃墓表達我們對祖先的懷念與敬意。', en: 'Correct! Tomb sweeping shows heartfelt gratitude and respect for ancestors.' }
      },
      {
        id: 'cm-2',
        stamp: '🏮',
        concept: { zh: '慎終追遠精神', en: 'Honoring Our Roots' },
        prompt: { zh: '清明節提醒後人銘記先人恩德，這個核心精神稱為什麼？', en: 'Which core value means remembering and honoring our ancestors?' },
        options: [
          { id: 'a', icon: '🏮', zh: '慎終追遠', en: 'Honor Roots', correct: true },
          { id: 'b', icon: '🛶', zh: '龍舟奪標', en: 'Boat Sprint', correct: false },
          { id: 'c', icon: '🎆', zh: '招財進寶', en: 'Wealth Luck', correct: false }
        ],
        hint: { zh: '提示：四字成語，意思是懷念祖先、飲水思源。', en: 'Hint: It means cherishing and remembering our family roots.' },
        feedback: { zh: '非常正確！「慎終追遠」意指懷念祖先、飲水思源。', en: 'Spot on! Remembering our roots keeps gratitude alive across generations.' }
      },
      {
        id: 'cm-3',
        stamp: '🌳',
        concept: { zh: '家族傳承意義', en: 'Family Heritage' },
        prompt: { zh: '掃墓時聆聽長輩分享先人故事，有助延續哪種珍貴價值？', en: 'Listening to elders share family stories preserves what precious value?' },
        options: [
          { id: 'a', icon: '🌳', zh: '家族傳承', en: 'Family Heritage', correct: true },
          { id: 'b', icon: '🎯', zh: '體育競賽', en: 'Sports Match', correct: false },
          { id: 'c', icon: '🛍️', zh: '逛街購物', en: 'Shopping', correct: false }
        ],
        hint: { zh: '提示：像大樹一樣把優良家風一代代延續下去。', en: 'Hint: Passing down family stories and values across generations.' },
        feedback: { zh: '很棒！認識家族歷史與優良家風，正是家族傳承的重要意義。', en: 'Wonderful! Sharing family history passes down heritage and values.' }
      },
      {
        id: 'cm-4',
        stamp: '🌱',
        concept: { zh: '清明春季踏青', en: 'Spring Season & Nature' },
        prompt: { zh: '清明節位於萬物復甦、春雨綿綿的哪一個季節？', en: 'In which season of blooming nature does Ching Ming take place?' },
        options: [
          { id: 'a', icon: '❄️', zh: '嚴寒冬季', en: 'Winter', correct: false },
          { id: 'b', icon: '🌱', zh: '溫暖春季', en: 'Spring', correct: true },
          { id: 'c', icon: '☀️', zh: '酷熱盛夏', en: 'Summer', correct: false }
        ],
        hint: { zh: '提示：清明在四月初，草木抽出嫩綠新芽。', en: 'Hint: It falls in early April when flowers bloom!' },
        feedback: { zh: '沒錯！清明在春季四月初，因此古人也會在掃墓後順道「踏青」。', en: 'Right! Ching Ming falls in early April during gentle springtime.' }
      },
      {
        id: 'cm-5',
        stamp: '🌼',
        concept: { zh: '環保文明祭祀', en: 'Respectful Offerings' },
        prompt: { zh: '現代人掃墓時，以下哪項做法既莊重又愛護大自然？', en: 'Which modern tomb-sweeping practice is both respectful and eco-friendly?' },
        options: [
          { id: 'a', icon: '🌼', zh: '獻上鮮花', en: 'Fresh Flowers', correct: true },
          { id: 'b', icon: '🔥', zh: '留下火種', en: 'Leave Fire', correct: false },
          { id: 'c', icon: '🗑️', zh: '亂拋雜物', en: 'Littering', correct: false }
        ],
        hint: { zh: '提示：既能表達懷念心意，又能防止山火。', en: 'Hint: A natural, clean tribute that prevents hill fires.' },
        feedback: { zh: '答對了！獻上鮮花並保持山林清潔，能預防山火又表達誠心。', en: 'Great! Offering fresh flowers and keeping hillsides clean protects nature.' }
      }
    ]
  },
  {
    id: 'autumn-sky-hopper',
    is3D: true,
    unit: { zh: '小三中國文化・傳統節日', en: 'P3 Chinese Culture · Traditional Festivals' },
    festival: { zh: '重陽節', en: 'Chung Yeung Festival' },
    curriculumFocus: {
      zh: '登高、祭祖和關懷長者',
      en: 'Mountain Climbing, Ancestor Worship & Caring for Elders'
    },
    title: {
      zh: '熊貓 3D 氣流滑翔放紙鳶',
      en: 'Panda 3D Autumn Thermal Kite'
    },
    genre: { zh: '3D 熱氣流自由飛行', en: '3D Thermal Glider Flight' },
    category: 'action',
    image: './assets/cards/chung-yeung.jpg?v=panda',
    palette: { primary: '#d97724', secondary: '#2f7d6d', accent: '#ffe19c' },
    description: {
      zh: '真正 3D 氣流滑翔飛行體驗！拉緊風箏線讓彩繪燕子紙鳶迎風爬升，飛進金色上升熱氣流柱衝上高空，穿越秋菊花環、「九月初九」雲門與山頂敬老涼亭！',
      en: 'True 3D Thermal Glider Flight! Pull the kite string to climb, catch swirling golden thermal updrafts over Hong Kong\'s autumn peaks, swoop through chrysanthemum rings & the Double Ninth arch, and reach Grandpa Panda\'s summit pavilion!'
    },
    howToPlay: {
      zh: '按住空白鍵／滑鼠或「拉線爬升」按鈕拉高紙鳶，放開則順風滑翔，左右轉向乘著金色上升熱氣流逐一飛越 5 大秋山高空地標！',
      en: 'Hold Space / Pointer / Climb button to pull the kite string and climb, release to glide smoothly, and steer into golden thermal columns to visit all 5 autumn mountain landmarks!'
    },
    controls: {
      zh: ['爬升：按住空白鍵／↑／W 或「拉線爬升」', '轉向：← / →／A / D 或滑鼠左右滑翔'],
      en: ['Climb: Hold Space / ↑ / W or Climb button', 'Steer: ← / → / A / D or move pointer left/right']
    },
    questions: [
      {
        id: 'cy-1',
        stamp: '⛰️',
        concept: { zh: '重陽登高習俗', en: 'Autumn Hiking Custom' },
        prompt: { zh: '秋高氣爽的重陽節，人們最愛結伴進行哪項戶外活動？', en: 'Which crisp autumn outdoor custom is popular at Chung Yeung?' },
        options: [
          { id: 'a', icon: '⛰️', zh: '秋日登高', en: 'Hill Climbing', correct: true },
          { id: 'b', icon: '🛶', zh: '划龍舟', en: 'Boat Race', correct: false },
          { id: 'c', icon: '🏮', zh: '賞花燈', en: 'Lantern Show', correct: false }
        ],
        hint: { zh: '提示：趁著秋風涼爽，到山上遠眺風景、強身健體。', en: 'Hint: Walking up breezy autumn hills for fresh air!' },
        feedback: { zh: '答對了！重陽登高既能欣賞秋景、鍛煉身體，也寓意步步高升。', en: 'Correct! Climbing hills in autumn brings fresh air and good fortune.' }
      },
      {
        id: 'cy-2',
        stamp: '🤝',
        concept: { zh: '敬老與關懷長者', en: 'Caring for Elders' },
        prompt: { zh: '重陽節又稱「敬老節」，提醒我們要實踐哪種美德？', en: 'Also called Seniors\' Day, what virtue does Chung Yeung highlight?' },
        options: [
          { id: 'a', icon: '🤝', zh: '關懷長者', en: 'Care for Elders', correct: true },
          { id: 'b', icon: '🎮', zh: '獨自玩樂', en: 'Play Alone', correct: false },
          { id: 'c', icon: '🍬', zh: '多吃糖果', en: 'Eat Sweets', correct: false }
        ],
        hint: { zh: '提示：多陪伴、照顧爺爺奶奶與家中長輩。', en: 'Hint: Showing kindness and care to grandparents and seniors.' },
        feedback: { zh: '非常暖心！「九九」與「久久」諧音，祝願長者健康長壽，我們應多陪伴關懷。', en: 'Heartwarming! Double Nine sounds like longevity, honoring and caring for elders.' }
      },
      {
        id: 'cy-3',
        stamp: '📅',
        concept: { zh: '重陽農曆日期', en: 'Double Ninth Date' },
        prompt: { zh: '重陽節在農曆哪一天，因此又稱為「重九節」？', en: 'Which lunar date gives Chung Yeung the name "Double Ninth"?' },
        options: [
          { id: 'a', icon: '📅', zh: '五月初五', en: '5th of 5th', correct: false },
          { id: 'b', icon: '📅', zh: '九月初九', en: '9th of 9th', correct: true },
          { id: 'c', icon: '📅', zh: '正月初一', en: '1st of 1st', correct: false }
        ],
        hint: { zh: '提示：「重九」表示日期有兩個「九」字喔！', en: 'Hint: "Double Ninth" means two nines!' },
        feedback: { zh: '答對了！農曆九月初九兩個「九」字相重，故名「重陽」。', en: 'Right! The 9th day of the 9th lunar month is Double Ninth.' }
      },
      {
        id: 'cy-4',
        stamp: '🌼',
        concept: { zh: '重陽祭祖傳統', en: 'Autumn Ancestor Tribute' },
        prompt: { zh: '除了登高敬老，香港不少家庭在重陽節還會進行甚麼活動？', en: 'Besides climbing hills, what family tribute is also practiced at Chung Yeung?' },
        options: [
          { id: 'a', icon: '🌼', zh: '秋季祭祖', en: 'Honor Ancestors', correct: true },
          { id: 'b', icon: '🦁', zh: '舞獅拜年', en: 'Lion Dance', correct: false },
          { id: 'c', icon: '🍙', zh: '包製粽子', en: 'Wrap Zongzi', correct: false }
        ],
        hint: { zh: '提示：與春季清明節一樣，表達對先人的懷念。', en: 'Hint: Similar to Ching Ming in spring, honoring family ancestors.' },
        feedback: { zh: '正確！在香港，重陽節與清明節同樣是慎終追遠、秋季祭祖的日子。', en: 'Correct! Many families pay tribute to ancestors in autumn as well as spring.' }
      },
      {
        id: 'cy-5',
        stamp: '🌻',
        concept: { zh: '應節花卉：菊花', en: 'Autumn Chrysanthemums' },
        prompt: { zh: '重陽節正值清秋時節，人們常會欣賞哪種耐寒綻放的花卉？', en: 'Which autumn flower is traditionally admired at Chung Yeung?' },
        options: [
          { id: 'a', icon: '🌻', zh: '金黃菊花', en: 'Chrysanthemum', correct: true },
          { id: 'b', icon: '🌸', zh: '春日桃花', en: 'Peach Blossom', correct: false },
          { id: 'c', icon: '🪷', zh: '夏日荷花', en: 'Lotus', correct: false }
        ],
        hint: { zh: '提示：秋天盛開、花瓣金黃燦爛的花朵。', en: 'Hint: Bright golden flowers blooming in crisp autumn.' },
        feedback: { zh: '很棒！重陽賞菊與佩茱萸都是充滿詩意的傳統習俗。', en: 'Great! Admiring autumn chrysanthemums is a beloved Double Ninth custom.' }
      }
    ]
  },
  {
    id: 'reunion-golden-claw',
    is3D: true,
    unit: { zh: '小三中國文化・傳統節日', en: 'P3 Chinese Culture · Traditional Festivals' },
    festival: { zh: '冬至', en: 'Winter Solstice' },
    curriculumFocus: {
      zh: '家庭聚餐，以及團圓的意義',
      en: 'Family Gathering Dinner & Meaning of Reunion'
    },
    title: {
      zh: '熊貓 3D 冬至團圓小廚神',
      en: 'Panda 3D Tangyuan Chef Kitchen'
    },
    genre: { zh: '3D 廚房烹飪上菜模擬', en: '3D Overcooked Kitchen Sim' },
    category: 'aim',
    image: './assets/cards/winter-solstice.jpg?v=panda',
    palette: { primary: '#9c3d3d', secondary: '#d99b26', accent: '#fff0cc' },
    description: {
      zh: '胡鬧廚房風格 3D 暖廚烹飪！先點亮冬至星夜暖燈，再操控小廚神熊貓取糯米粉糰 → 案板搓湯圓 → 放進滾水甜湯鍋看準火候盛碗，端給圓桌四位家人並敲響團圓開席鐘！',
      en: 'Overcooked-style 3D Cozy Kitchen! Light the starry solstice lanterns, then guide Chef Panda to grab rice dough → roll pink & white tangyuan → boil them in the steaming pot → serve all 4 seated family members and ring the Reunion Bell!'
    },
    howToPlay: {
      zh: '直接點擊任何 3D 廚台或家人（或用 WASD／方向鍵走動＋空白鍵互動）：開暖燈 → 取粉糰 → 案板搓湯圓 → 湯鍋煮熟盛碗 → 逐一奉給四位家人 → 敲響圓桌開席鐘！',
      en: 'Click any 3D station or seated Panda (or walk with WASD/Arrows + Space): turn on lanterns → grab dough → roll tangyuan → boil & scoop → serve all 4 family members → ring the Dinner Bell!'
    },
    controls: {
      zh: ['點擊：直接點 3D 廚台、家人或地面自動前往互動', '鍵盤：WASD／方向鍵走動・空白鍵／E 互動'],
      en: ['Click: Tap any 3D station, family member, or floor to walk & act', 'Keyboard: WASD / Arrows move · Space / E interact']
    },
    questions: [
      {
        id: 'ws-1',
        stamp: '👨‍👩‍👧‍👦',
        concept: { zh: '冬至核心意義：團圓', en: 'Meaning of Family Reunion' },
        prompt: { zh: '冬至一家人聚在一起吃飯慶祝，最主要表達甚麼珍貴意義？', en: 'What heartwarming meaning does the Winter Solstice family meal express?' },
        options: [
          { id: 'a', icon: '👨‍👩‍👧‍👦', zh: '闔家團圓', en: 'Family Reunion', correct: true },
          { id: 'b', icon: '🛶', zh: '競渡比試', en: 'Boat Racing', correct: false },
          { id: 'c', icon: '⛰️', zh: '登高望遠', en: 'Mountain Hike', correct: false }
        ],
        hint: { zh: '提示：無論多忙碌，家人都在冬至夜回家相聚。', en: 'Hint: Family members come together warmly under one roof.' },
        feedback: { zh: '答對了！無論多忙碌，冬至回家聚餐都代表一家人緊密團圓。', en: 'Correct! Coming home for Winter Solstice celebrates warm family unity.' }
      },
      {
        id: 'ws-2',
        stamp: '🍡',
        concept: { zh: '應節食品：湯圓', en: 'Festive Food: Tangyuan' },
        prompt: { zh: '冬至聚餐後，南方家庭常吃哪種甜美圓潤的傳統點心？', en: 'Which round sweet rice balls symbolize reunion at Winter Solstice?' },
        options: [
          { id: 'a', icon: '🍡', zh: '湯圓', en: 'Tangyuan', correct: true },
          { id: 'b', icon: '🥮', zh: '月餅', en: 'Mooncake', correct: false },
          { id: 'c', icon: '🍙', zh: '粽子', en: 'Zongzi', correct: false }
        ],
        hint: { zh: '提示：軟糯圓滾滾，放在熱甜湯裏享用，象徵團圓。', en: 'Hint: Soft round sweet dumplings served in warm sweet soup.' },
        feedback: { zh: '沒錯！圓滾滾的湯圓寓意團圓美滿，吃了也象徵添歲成長。', en: 'Spot on! Sweet round tangyuan represent togetherness and harmony.' }
      },
      {
        id: 'ws-3',
        stamp: '🏮',
        concept: { zh: '傳統諺語：冬大過年', en: 'Proverb: Greater Than New Year' },
        prompt: { zh: '華人非常重視冬至家庭聚餐，常說哪一句傳統諺語？', en: 'Which traditional saying shows how important Winter Solstice is?' },
        options: [
          { id: 'a', icon: '🏮', zh: '冬大過年', en: 'Bigger Than NY', correct: true },
          { id: 'b', icon: '🌧️', zh: '清明時節', en: 'Spring Rain', correct: false },
          { id: 'c', icon: '🌙', zh: '嫦娥奔月', en: "Chang'e Moon", correct: false }
        ],
        hint: { zh: '提示：形容冬至的重要性甚至比過年還要隆重。', en: 'Hint: It says Winter Solstice is even bigger than New Year!' },
        feedback: { zh: '太棒了！「冬大過年」說明大家對冬至一家人做冬團聚的重視。', en: 'Great! The proverb highlights how deeply families value gathering on Winter Solstice.' }
      },
      {
        id: 'ws-4',
        stamp: '🍲',
        concept: { zh: '冬至家庭聚餐習俗', en: 'Family Feast Tradition' },
        prompt: { zh: '香港家庭在冬至晚上通常會一同進行哪項溫馨活動？', en: 'What is the main way families celebrate Winter Solstice evening?' },
        options: [
          { id: 'a', icon: '🍲', zh: '家庭聚餐', en: 'Family Feast', correct: true },
          { id: 'b', icon: '🪁', zh: '放飛風箏', en: 'Kite Flying', correct: false },
          { id: 'c', icon: '🧹', zh: '山徑掃墓', en: 'Tomb Sweeping', correct: false }
        ],
        hint: { zh: '提示：一家大小圍著圓桌享用豐富的家常菜。', en: 'Hint: Gathering around a round table for a warm home meal.' },
        feedback: { zh: '答對了！一家人圍坐享用豐盛的冬至家庭聚餐，倍感溫暖。', en: 'Correct! Sharing a cozy home-cooked family feast is the heart of Winter Solstice.' }
      },
      {
        id: 'ws-5',
        stamp: '🌌',
        concept: { zh: '冬至晝夜特點', en: 'Shortest Day of the Year' },
        prompt: { zh: '在北半球，冬至這一天在日照時間上有甚麼特別之處？', en: 'What is special about daylight on Winter Solstice in the Northern Hemisphere?' },
        options: [
          { id: 'a', icon: '🌌', zh: '白晝最短', en: 'Shortest Day', correct: true },
          { id: 'b', icon: '☀️', zh: '白晝最長', en: 'Longest Day', correct: false },
          { id: 'c', icon: '🌈', zh: '晝夜相等', en: 'Equal Day', correct: false }
        ],
        hint: { zh: '提示：冬天傍晚天黑得特別早，夜晚最長。', en: 'Hint: Winter evenings get dark earliest of the whole year!' },
        feedback: { zh: '答對了！冬至白晝最短、黑夜最長，之後白天就會一天比一天長。', en: 'Spot on! Winter Solstice has the shortest day, after which sunlight grows longer.' }
      }
    ]
  }
];

export function getGameById(id) {
  return GAMES_CATALOG.find((g) => g.id === id);
}
