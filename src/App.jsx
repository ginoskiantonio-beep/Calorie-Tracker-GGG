import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────────────────
   FOOD DATABASE  (450 + items, values per 100 g/ml)
───────────────────────────────────────────────────────── */
const FOOD_DB = [
  {id:1,  name:"Млеко цело",             cat:"🥛 Млечни",      kcal:61,  p:3.2,c:4.8,f:3.3,u:"ml"},
  {id:2,  name:"Млеко полуцелено",        cat:"🥛 Млечни",      kcal:46,  p:3.4,c:4.8,f:1.5,u:"ml"},
  {id:3,  name:"Млеко обезмастено",       cat:"🥛 Млечни",      kcal:35,  p:3.4,c:5.0,f:0.1,u:"ml"},
  {id:4,  name:"Млеко соино",             cat:"🥛 Млечни",      kcal:33,  p:2.9,c:1.8,f:1.8,u:"ml"},
  {id:5,  name:"Млеко бадемово",          cat:"🥛 Млечни",      kcal:15,  p:0.6,c:0.6,f:1.0,u:"ml"},
  {id:6,  name:"Млеко овесно",            cat:"🥛 Млечни",      kcal:45,  p:1.0,c:6.5,f:1.5,u:"ml"},
  {id:7,  name:"Кисело млеко",            cat:"🥛 Млечни",      kcal:61,  p:3.5,c:4.7,f:3.3,u:"g"},
  {id:8,  name:"Јогурт 2%",               cat:"🥛 Млечни",      kcal:56,  p:5.7,c:3.9,f:1.5,u:"g"},
  {id:9,  name:"Грчки јогурт 0%",         cat:"🥛 Млечни",      kcal:59,  p:10, c:3.6,f:0.4,u:"g"},
  {id:10, name:"Грчки јогурт 2%",         cat:"🥛 Млечни",      kcal:73,  p:9.9,c:3.6,f:2.0,u:"g"},
  {id:11, name:"Јогурт со овошје",         cat:"🥛 Млечни",      kcal:95,  p:3.5,c:17, f:1.5,u:"g"},
  {id:12, name:"Сирење бело",             cat:"🥛 Млечни",      kcal:264, p:18, c:2.0,f:20, u:"g"},
  {id:13, name:"Кашкавал",                cat:"🥛 Млечни",      kcal:330, p:23, c:2.5,f:25, u:"g"},
  {id:14, name:"Гауда",                   cat:"🥛 Млечни",      kcal:356, p:25, c:2.2,f:27, u:"g"},
  {id:15, name:"Моцарела",                cat:"🥛 Млечни",      kcal:280, p:22, c:2.2,f:20, u:"g"},
  {id:16, name:"Пармезан",                cat:"🥛 Млечни",      kcal:431, p:38, c:4.1,f:29, u:"g"},
  {id:17, name:"Рикота",                  cat:"🥛 Млечни",      kcal:174, p:11, c:3.0,f:13, u:"g"},
  {id:18, name:"Урда",                    cat:"🥛 Млечни",      kcal:98,  p:11, c:3.4,f:4.3,u:"g"},
  {id:19, name:"Крем сирење",             cat:"🥛 Млечни",      kcal:342, p:6.0,c:4.1,f:34, u:"g"},
  {id:20, name:"Путер",                   cat:"🥛 Млечни",      kcal:717, p:0.9,c:0.1,f:81, u:"g"},
  {id:21, name:"Павлака 20%",             cat:"🥛 Млечни",      kcal:195, p:2.8,c:3.4,f:19, u:"g"},
  {id:22, name:"Павлака 30%",             cat:"🥛 Млечни",      kcal:292, p:2.2,c:2.8,f:30, u:"g"},
  {id:23, name:"Сладолед ванила",         cat:"🥛 Млечни",      kcal:207, p:3.5,c:24, f:11, u:"g"},
  {id:24, name:"Едам сирење",             cat:"🥛 Млечни",      kcal:357, p:25, c:1.4,f:28, u:"g"},
  {id:25, name:"Лате",                    cat:"🥛 Млечни",      kcal:54,  p:3.3,c:5.0,f:2.0,u:"ml"},
  {id:30, name:"Јајце цело (60g=1)",      cat:"🥚 Јајца",       kcal:155, p:13, c:1.1,f:11, u:"g"},
  {id:31, name:"Белка",                   cat:"🥚 Јајца",       kcal:52,  p:11, c:0.7,f:0.2,u:"g"},
  {id:32, name:"Жолчка",                  cat:"🥚 Јајца",       kcal:322, p:16, c:3.6,f:27, u:"g"},
  {id:33, name:"Пржени јајца",            cat:"🥚 Јајца",       kcal:196, p:14, c:0.4,f:15, u:"g"},
  {id:34, name:"Варени јајца",            cat:"🥚 Јајца",       kcal:155, p:13, c:1.1,f:11, u:"g"},
  {id:35, name:"Омлет со млеко",          cat:"🥚 Јајца",       kcal:154, p:10, c:2.5,f:12, u:"g"},
  {id:40, name:"Пилешки гради",           cat:"🍗 Месо",         kcal:165, p:31, c:0,  f:3.6,u:"g"},
  {id:41, name:"Пилешко бедро (б/кожа)", cat:"🍗 Месо",         kcal:177, p:25, c:0,  f:8.1,u:"g"},
  {id:42, name:"Пилешко бедро (со кожа)",cat:"🍗 Месо",         kcal:209, p:26, c:0,  f:11, u:"g"},
  {id:43, name:"Пилешко крило",           cat:"🍗 Месо",         kcal:203, p:30, c:0,  f:9.0,u:"g"},
  {id:44, name:"Пилешко цело (печено)",   cat:"🍗 Месо",         kcal:215, p:29, c:0,  f:11, u:"g"},
  {id:45, name:"Говедско мешано",         cat:"🍗 Месо",         kcal:250, p:26, c:0,  f:15, u:"g"},
  {id:46, name:"Говедско посно",          cat:"🍗 Месо",         kcal:158, p:26, c:0,  f:5.4,u:"g"},
  {id:47, name:"Говедски одрезок",        cat:"🍗 Месо",         kcal:271, p:26, c:0,  f:18, u:"g"},
  {id:48, name:"Говедско мелено",         cat:"🍗 Месо",         kcal:254, p:17, c:0,  f:20, u:"g"},
  {id:49, name:"Свинско мешано",          cat:"🍗 Месо",         kcal:242, p:27, c:0,  f:14, u:"g"},
  {id:50, name:"Свинско посно",           cat:"🍗 Месо",         kcal:143, p:26, c:0,  f:3.5,u:"g"},
  {id:51, name:"Пуретина гради",          cat:"🍗 Месо",         kcal:135, p:30, c:0,  f:1.0,u:"g"},
  {id:52, name:"Пуретина мелена",         cat:"🍗 Месо",         kcal:189, p:22, c:0,  f:11, u:"g"},
  {id:53, name:"Јагнешко",                cat:"🍗 Месо",         kcal:294, p:25, c:0,  f:21, u:"g"},
  {id:54, name:"Телешко",                 cat:"🍗 Месо",         kcal:172, p:26, c:0,  f:7.0,u:"g"},
  {id:55, name:"Зечко",                   cat:"🍗 Месо",         kcal:173, p:29, c:0,  f:5.5,u:"g"},
  {id:56, name:"Сарма (зелкова)",         cat:"🍗 Месо",         kcal:130, p:6.5,c:12, f:6.5,u:"g"},
  {id:57, name:"Сарма (лозова)",          cat:"🍗 Месо",         kcal:140, p:7.0,c:13, f:7.0,u:"g"},
  {id:58, name:"Пљескавица",              cat:"🍗 Месо",         kcal:265, p:20, c:5.0,f:18, u:"g"},
  {id:59, name:"Ќуфте",                   cat:"🍗 Месо",         kcal:220, p:18, c:8.0,f:13, u:"g"},
  {id:60, name:"Шницла телешка",          cat:"🍗 Месо",         kcal:185, p:24, c:4.0,f:8.0,u:"g"},
  {id:61, name:"Роштиљ пилешко",          cat:"🍗 Месо",         kcal:185, p:30, c:0,  f:7.0,u:"g"},
  {id:62, name:"Пиперки полнети",         cat:"🍗 Месо",         kcal:125, p:7.0,c:13, f:5.0,u:"g"},
  {id:63, name:"Мусака",                  cat:"🍗 Месо",         kcal:145, p:7.5,c:11, f:8.0,u:"g"},
  {id:70, name:"Шунка варена",            cat:"🥩 Колбаси",      kcal:107, p:17, c:1.5,f:3.8,u:"g"},
  {id:71, name:"Шунка пушена",            cat:"🥩 Колбаси",      kcal:163, p:16, c:2.0,f:10, u:"g"},
  {id:72, name:"Салами",                  cat:"🥩 Колбаси",      kcal:336, p:20, c:2.0,f:28, u:"g"},
  {id:73, name:"Кобасица свинска",        cat:"🥩 Колбаси",      kcal:301, p:11, c:3.1,f:27, u:"g"},
  {id:74, name:"Кобасица пилешка",        cat:"🥩 Колбаси",      kcal:185, p:14, c:3.0,f:13, u:"g"},
  {id:75, name:"Хот-дог",                 cat:"🥩 Колбаси",      kcal:290, p:10, c:4.0,f:26, u:"g"},
  {id:76, name:"Пастрма",                 cat:"🥩 Колбаси",      kcal:139, p:22, c:0,  f:5.4,u:"g"},
  {id:77, name:"Сланина",                 cat:"🥩 Колбаси",      kcal:541, p:37, c:1.4,f:42, u:"g"},
  {id:78, name:"Прошуто",                 cat:"🥩 Колбаси",      kcal:145, p:26, c:0.3,f:4.0,u:"g"},
  {id:79, name:"Луканец",                 cat:"🥩 Колбаси",      kcal:340, p:16, c:2.0,f:29, u:"g"},
  {id:90, name:"Туна (вода)",             cat:"🐟 Риба",         kcal:116, p:26, c:0,  f:1.0,u:"g"},
  {id:91, name:"Туна (масло)",            cat:"🐟 Риба",         kcal:198, p:29, c:0,  f:9.0,u:"g"},
  {id:92, name:"Туна свежа",              cat:"🐟 Риба",         kcal:144, p:23, c:0,  f:5.0,u:"g"},
  {id:93, name:"Лосос свеж",              cat:"🐟 Риба",         kcal:208, p:20, c:0,  f:13, u:"g"},
  {id:94, name:"Лосос пушен",             cat:"🐟 Риба",         kcal:117, p:18, c:0,  f:4.3,u:"g"},
  {id:95, name:"Скуша",                   cat:"🐟 Риба",         kcal:205, p:19, c:0,  f:14, u:"g"},
  {id:96, name:"Треска",                  cat:"🐟 Риба",         kcal:82,  p:18, c:0,  f:0.7,u:"g"},
  {id:97, name:"Шкампи",                  cat:"🐟 Риба",         kcal:99,  p:24, c:0.2,f:0.3,u:"g"},
  {id:98, name:"Сардини",                 cat:"🐟 Риба",         kcal:208, p:25, c:0,  f:11, u:"g"},
  {id:99, name:"Лигњи",                   cat:"🐟 Риба",         kcal:92,  p:16, c:3.1,f:1.4,u:"g"},
  {id:100,name:"Октопод",                 cat:"🐟 Риба",         kcal:82,  p:15, c:2.2,f:1.0,u:"g"},
  {id:101,name:"Мидии",                   cat:"🐟 Риба",         kcal:86,  p:12, c:3.7,f:2.2,u:"g"},
  {id:110,name:"Овесна каша (сува)",      cat:"🌾 Житарки",      kcal:389, p:17, c:66, f:7.0,u:"g"},
  {id:111,name:"Овесна каша (кувана)",    cat:"🌾 Житарки",      kcal:68,  p:2.4,c:12, f:1.4,u:"g"},
  {id:112,name:"Ориз бел (сув)",          cat:"🌾 Житарки",      kcal:365, p:7.1,c:80, f:0.7,u:"g"},
  {id:113,name:"Ориз бел (куван)",        cat:"🌾 Житарки",      kcal:130, p:2.7,c:28, f:0.3,u:"g"},
  {id:114,name:"Ориз кафеав (куван)",     cat:"🌾 Житарки",      kcal:112, p:2.6,c:24, f:0.9,u:"g"},
  {id:115,name:"Тестенини (кувани)",      cat:"🌾 Житарки",      kcal:158, p:5.8,c:31, f:0.9,u:"g"},
  {id:116,name:"Тестенини (суви)",        cat:"🌾 Житарки",      kcal:371, p:13, c:75, f:1.5,u:"g"},
  {id:117,name:"Шпагети (кувани)",        cat:"🌾 Житарки",      kcal:157, p:5.8,c:30, f:0.9,u:"g"},
  {id:118,name:"Леб бел",                 cat:"🌾 Житарки",      kcal:265, p:9.0,c:49, f:3.2,u:"g"},
  {id:119,name:"Леб интегрален",          cat:"🌾 Житарки",      kcal:247, p:13, c:41, f:4.2,u:"g"},
  {id:120,name:"Багет",                   cat:"🌾 Житарки",      kcal:274, p:9.0,c:53, f:2.0,u:"g"},
  {id:121,name:"Кроасан",                 cat:"🌾 Житарки",      kcal:406, p:8.2,c:45, f:21, u:"g"},
  {id:122,name:"Тортиља пченична",        cat:"🌾 Житарки",      kcal:306, p:8.0,c:52, f:7.3,u:"g"},
  {id:123,name:"Тортиља пченкарна",       cat:"🌾 Житарки",      kcal:218, p:5.7,c:44, f:2.5,u:"g"},
  {id:124,name:"Пита леб",                cat:"🌾 Житарки",      kcal:275, p:9.1,c:55, f:1.2,u:"g"},
  {id:125,name:"Гранола",                 cat:"🌾 Житарки",      kcal:471, p:10, c:64, f:20, u:"g"},
  {id:126,name:"Квиноа (кувана)",         cat:"🌾 Житарки",      kcal:120, p:4.4,c:22, f:1.9,u:"g"},
  {id:127,name:"Корнфлекс",               cat:"🌾 Житарки",      kcal:357, p:7.5,c:84, f:0.5,u:"g"},
  {id:128,name:"Мусли",                   cat:"🌾 Житарки",      kcal:364, p:10, c:62, f:8.0,u:"g"},
  {id:129,name:"Брашно пченично",         cat:"🌾 Житарки",      kcal:364, p:10, c:76, f:1.0,u:"g"},
  {id:130,name:"Полента (кувана)",        cat:"🌾 Житарки",      kcal:70,  p:1.5,c:15, f:0.3,u:"g"},
  {id:131,name:"Кускус (куван)",          cat:"🌾 Житарки",      kcal:112, p:3.8,c:23, f:0.2,u:"g"},
  {id:132,name:"Крекери",                 cat:"🌾 Житарки",      kcal:421, p:7.1,c:70, f:12, u:"g"},
  {id:133,name:"Оризови вафли",           cat:"🌾 Житарки",      kcal:387, p:8.0,c:82, f:2.8,u:"g"},
  {id:134,name:"Пуканки (без масло)",     cat:"🌾 Житарки",      kcal:375, p:12, c:74, f:4.0,u:"g"},
  {id:135,name:"Палачинки",               cat:"🌾 Житарки",      kcal:197, p:6.4,c:27, f:7.4,u:"g"},
  {id:136,name:"Леб рж",                  cat:"🌾 Житарки",      kcal:259, p:8.5,c:48, f:3.3,u:"g"},
  {id:150,name:"Бурек со месо",           cat:"🥧 Традиционални",kcal:298, p:10, c:22, f:19, u:"g"},
  {id:151,name:"Бурек со сирење",         cat:"🥧 Традиционални",kcal:285, p:9.0,c:22, f:18, u:"g"},
  {id:152,name:"Бурек со спанаќ",         cat:"🥧 Традиционални",kcal:220, p:6.0,c:22, f:12, u:"g"},
  {id:153,name:"Баница",                  cat:"🥧 Традиционални",kcal:275, p:7.5,c:23, f:17, u:"g"},
  {id:154,name:"Гравче тавче",            cat:"🥧 Традиционални",kcal:138, p:8.0,c:21, f:2.5,u:"g"},
  {id:155,name:"Мешана скара",            cat:"🥧 Традиционални",kcal:240, p:22, c:0,  f:16, u:"g"},
  {id:156,name:"Ајвар",                   cat:"🥧 Традиционални",kcal:85,  p:1.5,c:8.0,f:5.5,u:"g"},
  {id:157,name:"Попара",                  cat:"🥧 Традиционални",kcal:145, p:5.5,c:20, f:5.0,u:"g"},
  {id:158,name:"Пастрмалија",             cat:"🥧 Традиционални",kcal:260, p:12, c:25, f:12, u:"g"},
  {id:159,name:"Ќебапчиња",              cat:"🥧 Традиционални",kcal:245, p:18, c:3.0,f:18, u:"g"},
  {id:160,name:"Пататник",               cat:"🥧 Традиционални",kcal:180, p:4.5,c:25, f:7.0,u:"g"},
  {id:161,name:"Тулумби",                cat:"🥧 Традиционални",kcal:380, p:3.5,c:52, f:18, u:"g"},
  {id:162,name:"Баклава",                cat:"🥧 Традиционални",kcal:428, p:6.0,c:52, f:22, u:"g"},
  {id:163,name:"Кадаиф",                 cat:"🥧 Традиционални",kcal:350, p:5.5,c:48, f:16, u:"g"},
  {id:164,name:"Реване",                 cat:"🥧 Традиционални",kcal:320, p:5.0,c:55, f:9.0,u:"g"},
  {id:165,name:"Хумус",                  cat:"🥧 Традиционални",kcal:166, p:7.9,c:14, f:9.6,u:"g"},
  {id:166,name:"Гирос",                  cat:"🥧 Традиционални",kcal:220, p:16, c:18, f:9.0,u:"g"},
  {id:167,name:"Шопска салата",          cat:"🥧 Традиционални",kcal:95,  p:4.5,c:6.0,f:6.5,u:"g"},
  {id:168,name:"Тавче гравче",           cat:"🥧 Традиционални",kcal:142, p:8.5,c:22, f:2.8,u:"g"},
  {id:169,name:"Тзацики",               cat:"🥧 Традиционални",kcal:56,  p:3.0,c:4.0,f:3.0,u:"g"},
  {id:180,name:"Леќа (кувана)",          cat:"🫘 Мешунки",      kcal:116, p:9.0,c:20, f:0.4,u:"g"},
  {id:181,name:"Наут (куван)",           cat:"🫘 Мешунки",      kcal:164, p:8.9,c:27, f:2.6,u:"g"},
  {id:182,name:"Грав (куван)",           cat:"🫘 Мешунки",      kcal:127, p:8.7,c:23, f:0.5,u:"g"},
  {id:183,name:"Едамаме",               cat:"🫘 Мешунки",      kcal:122, p:11, c:10, f:5.2,u:"g"},
  {id:184,name:"Тофу",                  cat:"🫘 Мешунки",      kcal:76,  p:8.0,c:1.9,f:4.8,u:"g"},
  {id:185,name:"Соини зрна",            cat:"🫘 Мешунки",      kcal:173, p:17, c:10, f:9.0,u:"g"},
  {id:186,name:"Грашок зелен",          cat:"🫘 Мешунки",      kcal:81,  p:5.4,c:14, f:0.4,u:"g"},
  {id:200,name:"Компир (куван)",        cat:"🥦 Зеленчук",     kcal:86,  p:1.9,c:20, f:0.1,u:"g"},
  {id:201,name:"Компир (печен)",        cat:"🥦 Зеленчук",     kcal:93,  p:2.5,c:21, f:0.1,u:"g"},
  {id:202,name:"Компир (пржен)",        cat:"🥦 Зеленчук",     kcal:312, p:3.4,c:41, f:15, u:"g"},
  {id:203,name:"Помфрит",               cat:"🥦 Зеленчук",     kcal:365, p:3.9,c:52, f:17, u:"g"},
  {id:204,name:"Слатки компири",        cat:"🥦 Зеленчук",     kcal:86,  p:1.6,c:20, f:0.1,u:"g"},
  {id:205,name:"Брокола",               cat:"🥦 Зеленчук",     kcal:34,  p:2.8,c:7.0,f:0.4,u:"g"},
  {id:206,name:"Спанаќ",               cat:"🥦 Зеленчук",     kcal:23,  p:2.9,c:3.6,f:0.4,u:"g"},
  {id:207,name:"Домати",               cat:"🥦 Зеленчук",     kcal:18,  p:0.9,c:3.9,f:0.2,u:"g"},
  {id:208,name:"Краставица",           cat:"🥦 Зеленчук",     kcal:15,  p:0.7,c:3.6,f:0.1,u:"g"},
  {id:209,name:"Морков",               cat:"🥦 Зеленчук",     kcal:41,  p:0.9,c:10, f:0.2,u:"g"},
  {id:210,name:"Пиперка зелена",       cat:"🥦 Зеленчук",     kcal:20,  p:0.9,c:4.6,f:0.2,u:"g"},
  {id:211,name:"Пиперка црвена",       cat:"🥦 Зеленчук",     kcal:31,  p:1.0,c:6.0,f:0.3,u:"g"},
  {id:212,name:"Кромид",               cat:"🥦 Зеленчук",     kcal:40,  p:1.1,c:9.3,f:0.1,u:"g"},
  {id:213,name:"Лук",                  cat:"🥦 Зеленчук",     kcal:149, p:6.4,c:33, f:0.5,u:"g"},
  {id:214,name:"Карфиол",              cat:"🥦 Зеленчук",     kcal:25,  p:1.9,c:5.0,f:0.3,u:"g"},
  {id:215,name:"Тиквички",             cat:"🥦 Зеленчук",     kcal:17,  p:1.2,c:3.1,f:0.3,u:"g"},
  {id:216,name:"Патлиџан",             cat:"🥦 Зеленчук",     kcal:25,  p:1.0,c:6.0,f:0.2,u:"g"},
  {id:217,name:"Зелена салата",        cat:"🥦 Зеленчук",     kcal:15,  p:1.4,c:2.9,f:0.2,u:"g"},
  {id:218,name:"Авокадо",              cat:"🥦 Зеленчук",     kcal:160, p:2.0,c:9.0,f:15, u:"g"},
  {id:219,name:"Пченка",               cat:"🥦 Зеленчук",     kcal:86,  p:3.3,c:19, f:1.4,u:"g"},
  {id:220,name:"Целер",                cat:"🥦 Зеленчук",     kcal:16,  p:0.7,c:3.0,f:0.2,u:"g"},
  {id:221,name:"Печурки",              cat:"🥦 Зеленчук",     kcal:22,  p:3.1,c:3.3,f:0.3,u:"g"},
  {id:222,name:"Олива зелена",         cat:"🥦 Зеленчук",     kcal:145, p:1.0,c:3.8,f:15, u:"g"},
  {id:223,name:"Олива црна",           cat:"🥦 Зеленчук",     kcal:115, p:0.8,c:6.0,f:10, u:"g"},
  {id:224,name:"Зелка",                cat:"🥦 Зеленчук",     kcal:25,  p:1.3,c:5.8,f:0.1,u:"g"},
  {id:225,name:"Аспарагус",            cat:"🥦 Зеленчук",     kcal:20,  p:2.2,c:3.9,f:0.1,u:"g"},
  {id:226,name:"Рукола",               cat:"🥦 Зеленчук",     kcal:25,  p:2.6,c:3.7,f:0.7,u:"g"},
  {id:227,name:"Кисела зелка",         cat:"🥦 Зеленчук",     kcal:19,  p:0.9,c:4.3,f:0.1,u:"g"},
  {id:228,name:"Цвекло",               cat:"🥦 Зеленчук",     kcal:44,  p:1.7,c:10, f:0.2,u:"g"},
  {id:229,name:"Праз",                 cat:"🥦 Зеленчук",     kcal:61,  p:1.5,c:14, f:0.3,u:"g"},
  {id:240,name:"Банана",               cat:"🍎 Овошје",       kcal:89,  p:1.1,c:23, f:0.3,u:"g"},
  {id:241,name:"Јаболко",              cat:"🍎 Овошје",       kcal:52,  p:0.3,c:14, f:0.2,u:"g"},
  {id:242,name:"Портокал",             cat:"🍎 Овошје",       kcal:47,  p:0.9,c:12, f:0.1,u:"g"},
  {id:243,name:"Мандарина",            cat:"🍎 Овошје",       kcal:53,  p:0.8,c:13, f:0.3,u:"g"},
  {id:244,name:"Грозје бело",          cat:"🍎 Овошје",       kcal:67,  p:0.6,c:17, f:0.4,u:"g"},
  {id:245,name:"Грозје црвено",        cat:"🍎 Овошје",       kcal:70,  p:0.7,c:18, f:0.2,u:"g"},
  {id:246,name:"Јагоди",               cat:"🍎 Овошје",       kcal:32,  p:0.7,c:7.7,f:0.3,u:"g"},
  {id:247,name:"Боровинки",            cat:"🍎 Овошје",       kcal:57,  p:0.7,c:14, f:0.3,u:"g"},
  {id:248,name:"Малини",               cat:"🍎 Овошје",       kcal:52,  p:1.2,c:12, f:0.7,u:"g"},
  {id:249,name:"Праска",               cat:"🍎 Овошје",       kcal:39,  p:0.9,c:10, f:0.3,u:"g"},
  {id:250,name:"Слива",                cat:"🍎 Овошје",       kcal:46,  p:0.7,c:11, f:0.3,u:"g"},
  {id:251,name:"Кајсија",              cat:"🍎 Овошје",       kcal:48,  p:1.4,c:11, f:0.4,u:"g"},
  {id:252,name:"Цреши",                cat:"🍎 Овошје",       kcal:63,  p:1.1,c:16, f:0.2,u:"g"},
  {id:253,name:"Диња",                 cat:"🍎 Овошје",       kcal:34,  p:0.8,c:8.2,f:0.2,u:"g"},
  {id:254,name:"Лубеница",             cat:"🍎 Овошје",       kcal:30,  p:0.6,c:7.6,f:0.2,u:"g"},
  {id:255,name:"Манго",                cat:"🍎 Овошје",       kcal:60,  p:0.8,c:15, f:0.4,u:"g"},
  {id:256,name:"Ананас",               cat:"🍎 Овошје",       kcal:50,  p:0.5,c:13, f:0.1,u:"g"},
  {id:257,name:"Киви",                 cat:"🍎 Овошје",       kcal:61,  p:1.1,c:15, f:0.5,u:"g"},
  {id:258,name:"Смокви",               cat:"🍎 Овошје",       kcal:74,  p:0.8,c:19, f:0.3,u:"g"},
  {id:259,name:"Суви сливи",           cat:"🍎 Овошје",       kcal:240, p:2.2,c:64, f:0.4,u:"g"},
  {id:260,name:"Суви кајсии",          cat:"🍎 Овошје",       kcal:241, p:3.4,c:63, f:0.5,u:"g"},
  {id:261,name:"Суво грозје",          cat:"🍎 Овошје",       kcal:299, p:3.1,c:79, f:0.5,u:"g"},
  {id:262,name:"Урми",                 cat:"🍎 Овошје",       kcal:277, p:1.8,c:75, f:0.2,u:"g"},
  {id:263,name:"Шипка",                cat:"🍎 Овошје",       kcal:83,  p:1.7,c:19, f:1.2,u:"g"},
  {id:280,name:"Бадеми",               cat:"🥜 Ореви",        kcal:579, p:21, c:22, f:50, u:"g"},
  {id:281,name:"Орев",                 cat:"🥜 Ореви",        kcal:654, p:15, c:14, f:65, u:"g"},
  {id:282,name:"Кикиритки",            cat:"🥜 Ореви",        kcal:567, p:26, c:16, f:49, u:"g"},
  {id:283,name:"Путер кикиритки",      cat:"🥜 Ореви",        kcal:588, p:25, c:20, f:50, u:"g"},
  {id:284,name:"Индиски ореви",        cat:"🥜 Ореви",        kcal:553, p:18, c:30, f:44, u:"g"},
  {id:285,name:"Лешници",              cat:"🥜 Ореви",        kcal:628, p:15, c:17, f:61, u:"g"},
  {id:286,name:"Пистаќи",             cat:"🥜 Ореви",        kcal:560, p:20, c:28, f:45, u:"g"},
  {id:287,name:"Семиња чиа",           cat:"🥜 Ореви",        kcal:486, p:17, c:42, f:31, u:"g"},
  {id:288,name:"Семиња лен",           cat:"🥜 Ореви",        kcal:534, p:18, c:29, f:42, u:"g"},
  {id:289,name:"Семиња сончоглед",     cat:"🥜 Ореви",        kcal:584, p:21, c:20, f:51, u:"g"},
  {id:290,name:"Семиња тиква",         cat:"🥜 Ореви",        kcal:559, p:30, c:11, f:49, u:"g"},
  {id:291,name:"Сусам",                cat:"🥜 Ореви",        kcal:573, p:17, c:23, f:50, u:"g"},
  {id:292,name:"Тахини",               cat:"🥜 Ореви",        kcal:595, p:17, c:21, f:54, u:"g"},
  {id:293,name:"Макадамија",           cat:"🥜 Ореви",        kcal:718, p:7.9,c:14, f:76, u:"g"},
  {id:300,name:"Маслиново масло",      cat:"🫙 Масла",        kcal:884, p:0,  c:0,  f:100,u:"ml"},
  {id:301,name:"Сончогледово масло",   cat:"🫙 Масла",        kcal:884, p:0,  c:0,  f:100,u:"ml"},
  {id:302,name:"Кокосово масло",       cat:"🫙 Масла",        kcal:862, p:0,  c:0,  f:100,u:"ml"},
  {id:303,name:"Маргарин",             cat:"🫙 Масла",        kcal:717, p:0.2,c:0.7,f:80, u:"g"},
  {id:304,name:"Мајонез",              cat:"🫙 Масла",        kcal:680, p:0.9,c:0.6,f:75, u:"g"},
  {id:305,name:"Мајонез light",        cat:"🫙 Масла",        kcal:288, p:1.0,c:9.0,f:28, u:"g"},
  {id:320,name:"Кафе черно",           cat:"☕ Пијалоци",     kcal:2,   p:0.3,c:0,  f:0,  u:"ml"},
  {id:321,name:"Еспресо",              cat:"☕ Пијалоци",     kcal:9,   p:0.5,c:1.5,f:0.2,u:"ml"},
  {id:322,name:"Капучино",             cat:"☕ Пијалоци",     kcal:54,  p:3.3,c:5.0,f:2.0,u:"ml"},
  {id:323,name:"Лате",                 cat:"☕ Пијалоци",     kcal:54,  p:3.3,c:5.0,f:2.0,u:"ml"},
  {id:324,name:"Чај зелен",            cat:"☕ Пијалоци",     kcal:1,   p:0,  c:0.3,f:0,  u:"ml"},
  {id:325,name:"Портокалов сок",       cat:"☕ Пијалоци",     kcal:45,  p:0.7,c:10, f:0.2,u:"ml"},
  {id:326,name:"Јаболков сок",         cat:"☕ Пијалоци",     kcal:46,  p:0.1,c:11, f:0.1,u:"ml"},
  {id:327,name:"Кока-Кола",            cat:"☕ Пијалоци",     kcal:37,  p:0,  c:9.4,f:0,  u:"ml"},
  {id:328,name:"Кока-Кола Zero",       cat:"☕ Пијалоци",     kcal:0,   p:0,  c:0,  f:0,  u:"ml"},
  {id:329,name:"Вода",                 cat:"☕ Пијалоци",     kcal:0,   p:0,  c:0,  f:0,  u:"ml"},
  {id:330,name:"Протеин шејк",         cat:"☕ Пијалоци",     kcal:42,  p:6.0,c:2.0,f:0.8,u:"ml"},
  {id:331,name:"Смути банана-јагода",  cat:"☕ Пијалоци",     kcal:62,  p:1.5,c:13, f:0.4,u:"ml"},
  {id:332,name:"Бира",                 cat:"☕ Пијалоци",     kcal:43,  p:0.5,c:3.6,f:0,  u:"ml"},
  {id:333,name:"Вино црвено",          cat:"☕ Пијалоци",     kcal:85,  p:0.1,c:2.6,f:0,  u:"ml"},
  {id:334,name:"Вино бело",            cat:"☕ Пијалоци",     kcal:82,  p:0.1,c:2.1,f:0,  u:"ml"},
  {id:350,name:"Хамбургер",            cat:"🍕 Брза храна",   kcal:295, p:17, c:24, f:14, u:"g"},
  {id:351,name:"Чизбургер",            cat:"🍕 Брза храна",   kcal:303, p:17, c:23, f:15, u:"g"},
  {id:352,name:"Пица Маргарита",       cat:"🍕 Брза храна",   kcal:250, p:10, c:34, f:8.5,u:"g"},
  {id:353,name:"Пица Пепперони",       cat:"🍕 Брза храна",   kcal:298, p:12, c:34, f:12, u:"g"},
  {id:354,name:"Сендвич шунка-сирење", cat:"🍕 Брза храна",   kcal:244, p:12, c:24, f:10, u:"g"},
  {id:355,name:"Врап пилешки",         cat:"🍕 Брза храна",   kcal:218, p:14, c:22, f:7.5,u:"g"},
  {id:356,name:"Чипс компир",          cat:"🍕 Брза храна",   kcal:547, p:6.6,c:52, f:35, u:"g"},
  {id:357,name:"Донер кебап",          cat:"🍕 Брза храна",   kcal:260, p:15, c:22, f:11, u:"g"},
  {id:358,name:"Шаурма",               cat:"🍕 Брза храна",   kcal:250, p:14, c:20, f:11, u:"g"},
  {id:359,name:"Фалафел",              cat:"🍕 Брза храна",   kcal:333, p:13, c:32, f:18, u:"g"},
  {id:360,name:"Тако",                 cat:"🍕 Брза храна",   kcal:218, p:9.7,c:22, f:9.8,u:"g"},
  {id:361,name:"Бурито",               cat:"🍕 Брза храна",   kcal:209, p:9.0,c:31, f:5.9,u:"g"},
  {id:362,name:"Суши нигири",          cat:"🍕 Брза храна",   kcal:143, p:7.5,c:24, f:1.7,u:"g"},
  {id:363,name:"Суши маки",            cat:"🍕 Брза храна",   kcal:166, p:5.0,c:30, f:2.4,u:"g"},
  {id:380,name:"Чоколадо темно 70%+",  cat:"🍫 Слатки",       kcal:598, p:7.8,c:46, f:43, u:"g"},
  {id:381,name:"Чоколадо млечно",      cat:"🍫 Слатки",       kcal:535, p:8.0,c:60, f:30, u:"g"},
  {id:382,name:"Мед",                  cat:"🍫 Слатки",       kcal:304, p:0.3,c:82, f:0,  u:"g"},
  {id:383,name:"Шеќер бел",            cat:"🍫 Слатки",       kcal:387, p:0,  c:100,f:0,  u:"g"},
  {id:384,name:"Нутела",               cat:"🍫 Слатки",       kcal:539, p:6.3,c:58, f:31, u:"g"},
  {id:385,name:"Џем јагода",           cat:"🍫 Слатки",       kcal:278, p:0.4,c:69, f:0.1,u:"g"},
  {id:386,name:"Торта чоколадна",      cat:"🍫 Слатки",       kcal:365, p:5.0,c:52, f:17, u:"g"},
  {id:387,name:"Кекс",                 cat:"🍫 Слатки",       kcal:460, p:6.0,c:64, f:20, u:"g"},
  {id:388,name:"Вафли",                cat:"🍫 Слатки",       kcal:435, p:6.5,c:65, f:17, u:"g"},
  {id:389,name:"Мафин боровинки",      cat:"🍫 Слатки",       kcal:377, p:5.5,c:55, f:16, u:"g"},
  {id:390,name:"Доната",               cat:"🍫 Слатки",       kcal:452, p:5.0,c:51, f:25, u:"g"},
  {id:391,name:"Чизкejk",              cat:"🍫 Слатки",       kcal:321, p:5.5,c:26, f:23, u:"g"},
  {id:392,name:"Тирамису",             cat:"🍫 Слатки",       kcal:283, p:5.0,c:23, f:19, u:"g"},
  {id:393,name:"Палачинки (шеќер)",    cat:"🍫 Слатки",       kcal:227, p:6.0,c:34, f:7.5,u:"g"},
  {id:394,name:"Сладолед чоколада",    cat:"🍫 Слатки",       kcal:216, p:3.8,c:26, f:11, u:"g"},
  {id:420,name:"Протеин прав (Whey)",  cat:"💊 Суплементи",   kcal:370, p:80, c:7.0,f:4.0,u:"g"},
  {id:421,name:"Протеин прав (Казеин)",cat:"💊 Суплементи",   kcal:350, p:78, c:5.0,f:2.0,u:"g"},
  {id:422,name:"Протеин (растителен)", cat:"💊 Суплементи",   kcal:355, p:72, c:8.0,f:5.0,u:"g"},
  {id:423,name:"BCAA прав",            cat:"💊 Суплементи",   kcal:40,  p:10, c:0,  f:0,  u:"g"},
  {id:424,name:"Creatin монохидрат",   cat:"💊 Суплементи",   kcal:0,   p:0,  c:0,  f:0,  u:"g"},
  {id:440,name:"Конзерва домати",      cat:"🥫 Сосови",       kcal:32,  p:1.5,c:7.0,f:0.2,u:"g"},
  {id:441,name:"Кечап",                cat:"🥫 Сосови",       kcal:100, p:1.3,c:25, f:0.1,u:"g"},
  {id:442,name:"Горчица",              cat:"🥫 Сосови",       kcal:60,  p:3.7,c:5.8,f:3.3,u:"g"},
  {id:443,name:"Соен сос",             cat:"🥫 Сосови",       kcal:53,  p:8.1,c:4.9,f:0,  u:"ml"},
  {id:444,name:"Сос тестенини",        cat:"🥫 Сосови",       kcal:62,  p:2.0,c:9.5,f:2.0,u:"g"},
  {id:445,name:"Доматна паста",        cat:"🥫 Сосови",       kcal:82,  p:4.3,c:19, f:0.5,u:"g"},
  {id:446,name:"Цезар сос",            cat:"🥫 Сосови",       kcal:280, p:2.0,c:4.0,f:29, u:"g"},
  {id:447,name:"Сос ранч",             cat:"🥫 Сосови",       kcal:297, p:1.5,c:5.2,f:30, u:"g"},
];

/* ─────────────────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────────────────── */
const CATS = [...new Set(FOOD_DB.map(f => f.cat))];
const PROFILES_KEY = "nut_profiles_v3";
const ACTIVE_KEY   = "nut_active_v3";

const GOALS_MAP = {
  lean_bulk: { label:"Lean Bulk",     emoji:"💪", surplus: 175, protM:2.1, desc:"+175 kcal surplus" },
  bulk:      { label:"Bulk",          emoji:"📈", surplus: 350, protM:2.0, desc:"+350 kcal surplus" },
  cut:       { label:"Cutting",       emoji:"🔥", surplus:-400, protM:2.4, desc:"-400 kcal deficit" },
  maintain:  { label:"Одржување",     emoji:"⚖️", surplus:   0, protM:1.8, desc:"TDEE kcal" },
  recomp:    { label:"Recomposition", emoji:"🔄", surplus:-100, protM:2.3, desc:"-100 kcal deficit" },
};

const ACTIVITY = [
  { label:"Sedentary",          desc:"Без вежбање",      m:1.2   },
  { label:"Lightly Active",     desc:"1–3× неделно",     m:1.375 },
  { label:"Moderately Active",  desc:"3–5× неделно",     m:1.55  },
  { label:"Very Active",        desc:"6–7× неделно",     m:1.725 },
  { label:"Athlete",            desc:"2× дневно",        m:1.9   },
];

const AVATAR_COLORS = ["#3B82F6","#10B981","#F59E0B","#EF4444","#8B5CF6","#EC4899","#06B6D4","#F97316"];
const MEAL_SLOTS = ["🌅 Појадок","☀️ Ручек","🌙 Вечера","🍎 Снек"];

/* ─────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────── */
function calcBMR(w,h,a,sex){
  return sex==="female" ? 10*w+6.25*h-5*a-161 : 10*w+6.25*h-5*a+5;
}
function calcGoals(p){
  const lbm = p.weight*(1-p.bf/100);
  const bmr  = calcBMR(p.weight,p.height,p.age,p.sex);
  const tdee = bmr*ACTIVITY[p.actIdx].m;
  const gk   = GOALS_MAP[p.goal]||GOALS_MAP.lean_bulk;
  const cal  = Math.round(tdee+gk.surplus);
  const prot = Math.round(lbm*gk.protM);
  const fat  = Math.round(Math.abs(cal)*0.25/9);
  const carb = Math.max(0,Math.round((cal-prot*4-fat*9)/4));
  return { cal, prot, carbs:carb, fat, lbm:Math.round(lbm*10)/10, bmr:Math.round(bmr), tdee:Math.round(tdee) };
}
function todayStr(){ return new Date().toDateString(); }
function r1(n){ return Math.round(n*10)/10; }

function ls_get(k,def){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):def; }catch{ return def; } }
function ls_set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch{} }

/* ─────────────────────────────────────────────────────────
   GLOBAL STYLES injected once
───────────────────────────────────────────────────────── */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#F0F4FF;
  --surface:#FFFFFF;
  --surface2:#F8FAFF;
  --border:#E2E8F8;
  --text:#0F172A;
  --text2:#475569;
  --text3:#94A3B8;
  --shadow:0 1px 3px rgba(15,23,42,.06),0 4px 16px rgba(15,23,42,.04);
  --shadow-lg:0 8px 32px rgba(15,23,42,.10);
  --radius:16px;
  --radius-sm:10px;
  font-family:'Plus Jakarta Sans',sans-serif;
  -webkit-font-smoothing:antialiased;
}
body{background:var(--bg);color:var(--text);}
input,button{font-family:inherit;}
button{cursor:pointer;border:none;background:none;}
input{outline:none;}
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;}
::-webkit-scrollbar{width:4px;height:4px;}
::-webkit-scrollbar-track{background:transparent;}
::-webkit-scrollbar-thumb{background:var(--border);border-radius:99px;}

/* Animations */
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideIn{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:translateX(0)}}
@keyframes popIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes spin{to{transform:rotate(360deg)}}
.fade-up{animation:fadeUp .3s ease both;}
.slide-in{animation:slideIn .25s ease both;}
.pop-in{animation:popIn .25s cubic-bezier(.34,1.56,.64,1) both;}

/* Responsive layout */
@media(min-width:768px){
  .desktop-layout{display:grid;grid-template-columns:280px 1fr;min-height:100vh;}
  .sidebar{display:flex!important;flex-direction:column;}
  .mobile-nav{display:none!important;}
  .main-content{padding:32px;}
  .desktop-wide{max-width:800px;margin:0 auto;}
}
@media(max-width:767px){
  .sidebar{display:none!important;}
  .main-content{padding:0 0 80px;}
  .desktop-wide{width:100%;}
}
`;

/* ─────────────────────────────────────────────────────────
   SMALL COMPONENTS
───────────────────────────────────────────────────────── */
function StatChip({label,value,unit,color}){
  return(
    <div style={{flex:1,background:"var(--surface)",border:"1px solid var(--border)",borderRadius:12,padding:"12px 10px",textAlign:"center",minWidth:0}}>
      <div style={{fontSize:11,color:"var(--text3)",fontWeight:600,letterSpacing:.5,textTransform:"uppercase",marginBottom:4}}>{label}</div>
      <div style={{fontSize:18,fontWeight:800,color:color||"var(--text)",lineHeight:1}}>{value}</div>
      <div style={{fontSize:10,color:"var(--text3)",marginTop:2}}>{unit}</div>
    </div>
  );
}

function ProgressRing({size=80,stroke=7,pct,color,children}){
  const r=Math.round((size-stroke*2)/2);
  const circ=2*Math.PI*r;
  const off=circ*(1-Math.min(pct,100)/100);
  return(
    <div style={{position:"relative",width:size,height:size,flexShrink:0}}>
      <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E2E8F8" strokeWidth={stroke}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round"
          style={{transition:"stroke-dashoffset .6s ease",filter:`drop-shadow(0 0 4px ${color}60)`}}/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
        {children}
      </div>
    </div>
  );
}

function MacroBar({label,consumed,goal,color}){
  const pct=goal>0?Math.min((consumed/goal)*100,100):0;
  return(
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
        <span style={{fontSize:13,fontWeight:600,color:"var(--text2)"}}>{label}</span>
        <span style={{fontSize:12,color:"var(--text3)"}}><b style={{color:"var(--text)",fontWeight:700}}>{Math.round(consumed)}g</b> / {goal}g</span>
      </div>
      <div style={{height:8,background:"var(--border)",borderRadius:99,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${color}cc,${color})`,borderRadius:99,transition:"width .5s ease",boxShadow:`0 0 6px ${color}60`}}/>
      </div>
    </div>
  );
}

function Badge({children,color,bg}){
  return <span style={{fontSize:11,fontWeight:700,padding:"3px 8px",borderRadius:99,background:bg||"#EEF2FF",color:color||"#6366F1",letterSpacing:.4}}>{children}</span>;
}

/* ─────────────────────────────────────────────────────────
   PROFILE FORM / SETUP WIZARD
───────────────────────────────────────────────────────── */
function ProfileForm({init,onSave,onCancel}){
  const def={name:"",age:"",weight:"",height:"",bf:"",sex:"female",goal:"lean_bulk",actIdx:2,color:AVATAR_COLORS[0]};
  const [f,setF]=useState(init||def);
  const set=(k,v)=>setF(p=>({...p,[k]:v}));
  const ok=f.name.trim()&&+f.age>0&&+f.weight>0&&+f.height>0&&+f.bf>=0&&+f.bf<=60;
  const g=ok&&+f.weight&&+f.bf?calcGoals({...f,age:+f.age,weight:+f.weight,height:+f.height,bf:+f.bf,actIdx:+f.actIdx}):{};

  return(
    <div style={{maxWidth:540,margin:"0 auto",padding:"24px 20px"}}>
      {/* Header */}
      <div style={{marginBottom:28,display:"flex",alignItems:"center",gap:14}}>
        {onCancel&&<button onClick={onCancel} style={{width:36,height:36,borderRadius:"50%",background:"var(--surface)",border:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,color:"var(--text2)",boxShadow:"var(--shadow)"}}>&larr;</button>}
        <div>
          <h2 style={{fontSize:24,fontWeight:800,color:"var(--text)"}}>{init?"Уреди профил":"Нов профил"}</h2>
          <p style={{fontSize:13,color:"var(--text3)",marginTop:2}}>Внеси ги твоите информации</p>
        </div>
      </div>

      {/* Avatar color */}
      <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:20,marginBottom:16,boxShadow:"var(--shadow)"}}>
        <p style={{fontSize:12,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,marginBottom:12}}>Боја на аватар</p>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          {AVATAR_COLORS.map(c=>(
            <button key={c} onClick={()=>set("color",c)} style={{width:36,height:36,borderRadius:"50%",background:c,border:f.color===c?"3px solid var(--text)":"3px solid transparent",transform:f.color===c?"scale(1.15)":"scale(1)",transition:"all .2s",boxShadow:f.color===c?`0 0 0 2px white,0 0 0 4px ${c}`:"none"}}/>
          ))}
        </div>
      </div>

      {/* Name + sex */}
      <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:20,marginBottom:16,boxShadow:"var(--shadow)"}}>
        <p style={{fontSize:12,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,marginBottom:12}}>Основни информации</p>
        <div style={{marginBottom:14}}>
          <label style={{fontSize:13,fontWeight:600,color:"var(--text2)",display:"block",marginBottom:6}}>Твоето ime *</label>
          <input value={f.name} onChange={e=>set("name",e.target.value)} placeholder="Марија, Антонио, Никола..." style={{width:"100%",padding:"11px 14px",background:"var(--surface2)",border:"1.5px solid var(--border)",borderRadius:"var(--radius-sm)",fontSize:15,fontWeight:600,color:"var(--text)",transition:"border .2s"}} onFocus={e=>e.target.style.borderColor=f.color} onBlur={e=>e.target.style.borderColor="var(--border)"}/>
        </div>
        <div style={{display:"flex",gap:8}}>
          {[["female","♀  Женски"],["male","♂  Машки"]].map(([v,l])=>(
            <button key={v} onClick={()=>set("sex",v)} style={{flex:1,padding:"10px 8px",background:f.sex===v?f.color:"var(--surface2)",border:`1.5px solid ${f.sex===v?f.color:"var(--border)"}`,borderRadius:"var(--radius-sm)",color:f.sex===v?"#fff":"var(--text2)",fontSize:13,fontWeight:700,transition:"all .2s"}}>{l}</button>
          ))}
        </div>
      </div>

      {/* Body stats */}
      <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:20,marginBottom:16,boxShadow:"var(--shadow)"}}>
        <p style={{fontSize:12,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,marginBottom:12}}>Телесни параметри</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {[["age","Возраст","год","23"],["weight","Тежина","kg","70"],["height","Висина","cm","175"],["bf","Body Fat","%","15"]].map(([k,l,u,ph])=>(
            <div key={k}>
              <label style={{fontSize:12,fontWeight:600,color:"var(--text3)",display:"block",marginBottom:5}}>{l} ({u})*</label>
              <div style={{position:"relative"}}>
                <input type="number" value={f[k]} onChange={e=>set(k,e.target.value)} placeholder={ph} style={{width:"100%",padding:"11px 14px",background:"var(--surface2)",border:"1.5px solid var(--border)",borderRadius:"var(--radius-sm)",fontSize:16,fontWeight:700,color:"var(--text)",paddingRight:36}} onFocus={e=>e.target.style.borderColor=f.color} onBlur={e=>e.target.style.borderColor="var(--border)"}/>
                <span style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",fontSize:11,color:"var(--text3)",fontWeight:600}}>{u}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Goal */}
      <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:20,marginBottom:16,boxShadow:"var(--shadow)"}}>
        <p style={{fontSize:12,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,marginBottom:12}}>Цел</p>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {Object.entries(GOALS_MAP).map(([k,g])=>(
            <button key={k} onClick={()=>set("goal",k)} style={{padding:"12px 14px",background:f.goal===k?`${f.color}12`:"var(--surface2)",border:`1.5px solid ${f.goal===k?f.color:"var(--border)"}`,borderRadius:"var(--radius-sm)",display:"flex",justifyContent:"space-between",alignItems:"center",transition:"all .2s"}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <span style={{fontSize:20}}>{g.emoji}</span>
                <div style={{textAlign:"left"}}>
                  <div style={{fontSize:14,fontWeight:700,color:f.goal===k?f.color:"var(--text)"}}>{g.label}</div>
                  <div style={{fontSize:11,color:"var(--text3)",marginTop:1}}>{g.desc}</div>
                </div>
              </div>
              {f.goal===k&&<div style={{width:18,height:18,borderRadius:"50%",background:f.color,display:"flex",alignItems:"center",justifyContent:"center"}}><svg width="10" height="8" viewBox="0 0 10 8"><path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg></div>}
            </button>
          ))}
        </div>
      </div>

      {/* Activity */}
      <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:20,marginBottom:16,boxShadow:"var(--shadow)"}}>
        <p style={{fontSize:12,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,marginBottom:12}}>Ниво на активност</p>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {ACTIVITY.map((a,i)=>(
            <button key={i} onClick={()=>set("actIdx",i)} style={{padding:"10px 14px",background:f.actIdx===i?`${f.color}12`:"var(--surface2)",border:`1.5px solid ${f.actIdx===i?f.color:"var(--border)"}`,borderRadius:"var(--radius-sm)",display:"flex",justifyContent:"space-between",alignItems:"center",transition:"all .15s"}}>
              <div style={{textAlign:"left"}}>
                <div style={{fontSize:13,fontWeight:700,color:f.actIdx===i?f.color:"var(--text)"}}>{a.label}</div>
                <div style={{fontSize:11,color:"var(--text3)"}}>{a.desc}</div>
              </div>
              <span style={{fontSize:12,fontWeight:700,color:f.actIdx===i?f.color:"var(--text3)"}}>×{a.m}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Preview */}
      {ok&&g.cal&&(
        <div style={{background:`linear-gradient(135deg,${f.color}15,${f.color}05)`,border:`1.5px solid ${f.color}40`,borderRadius:"var(--radius)",padding:20,marginBottom:20}} className="pop-in">
          <p style={{fontSize:12,fontWeight:700,color:f.color,textTransform:"uppercase",letterSpacing:.6,marginBottom:12}}>⚡ Пресметани вредности</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
            {[[g.cal,"kcal","Калории"],[g.prot+"g","/ден","Протеин"],[g.carbs+"g","/ден","Јаглех."],[g.fat+"g","/ден","Масти"]].map(([v,u,l])=>(
              <div key={l} style={{textAlign:"center"}}>
                <div style={{fontSize:20,fontWeight:800,color:f.color}}>{v}</div>
                <div style={{fontSize:10,color:"var(--text3)"}}>{u}</div>
                <div style={{fontSize:11,fontWeight:600,color:"var(--text2)",marginTop:2}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Save */}
      <button onClick={()=>ok&&onSave({...f,age:+f.age,weight:+f.weight,height:+f.height,bf:+f.bf,actIdx:+f.actIdx})} style={{width:"100%",padding:"15px",background:ok?f.color:"var(--border)",borderRadius:"var(--radius)",fontSize:15,fontWeight:800,color:ok?"#fff":"var(--text3)",boxShadow:ok?`0 6px 20px ${f.color}50`:"none",transition:"all .2s",transform:ok?"none":"none",letterSpacing:.3}}>
        {init?"Зачувај промени":"Создади профил →"}
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   PROFILE SWITCHER
───────────────────────────────────────────────────────── */
function ProfileSwitcher({profiles,activeId,onSwitch,onNew,onClose}){
  return(
    <div style={{position:"fixed",inset:0,zIndex:100,display:"flex",alignItems:"flex-end",background:"rgba(15,23,42,.4)",backdropFilter:"blur(6px)"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:480,margin:"0 auto",background:"var(--surface)",borderRadius:"24px 24px 0 0",padding:"8px 0 32px",boxShadow:"var(--shadow-lg)"}} className="slide-in">
        <div style={{width:40,height:4,background:"var(--border)",borderRadius:99,margin:"12px auto 20px"}}/>
        <div style={{padding:"0 20px 16px",borderBottom:"1px solid var(--border)"}}>
          <h3 style={{fontSize:18,fontWeight:800}}>Профили</h3>
        </div>
        <div style={{maxHeight:"50vh",overflowY:"auto"}}>
          {profiles.map(p=>{
            const g=calcGoals(p);
            const isActive=p.id===activeId;
            return(
              <button key={p.id} onClick={()=>onSwitch(p.id)} style={{width:"100%",padding:"14px 20px",display:"flex",alignItems:"center",gap:14,background:isActive?`${p.color}08`:"transparent",transition:"background .15s",borderBottom:"1px solid var(--border)"}}>
                <div style={{width:46,height:46,borderRadius:"50%",background:p.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:800,color:"#fff",flexShrink:0,boxShadow:isActive?`0 0 0 3px white,0 0 0 5px ${p.color}`:"none"}}>
                  {p.name[0].toUpperCase()}
                </div>
                <div style={{flex:1,textAlign:"left"}}>
                  <div style={{fontSize:15,fontWeight:700,color:isActive?p.color:"var(--text)"}}>{p.name}</div>
                  <div style={{fontSize:12,color:"var(--text3)",marginTop:2}}>{p.age}г · {p.weight}кг · {GOALS_MAP[p.goal]?.label} · {g.cal} kcal</div>
                </div>
                {isActive&&<div style={{width:10,height:10,borderRadius:"50%",background:p.color}}/>}
              </button>
            );
          })}
        </div>
        <div style={{padding:"16px 20px 0"}}>
          <button onClick={onNew} style={{width:"100%",padding:"13px",background:`linear-gradient(135deg,#667EEA,#764BA2)`,borderRadius:"var(--radius)",fontSize:14,fontWeight:700,color:"#fff",boxShadow:"0 4px 16px rgba(102,126,234,.4)"}}>
            + Нов профил
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   FOOD SEARCH SHEET
───────────────────────────────────────────────────────── */
function FoodSheet({accentColor,onAdd,onClose,mealSlot,setMealSlot}){
  const [search,setSearch]=useState("");
  const [cat,setCat]=useState("all");
  const [sel,setSel]=useState(null);
  const [qty,setQty]=useState("100");
  const inp=useRef(null);

  useEffect(()=>{ setTimeout(()=>inp.current?.focus(),300); },[]);

  const filtered=FOOD_DB.filter(f=>{
    const ok=(cat==="all"||f.cat===cat);
    const q=search.trim().toLowerCase();
    return ok&&(!q||f.name.toLowerCase().includes(q));
  });

  const calc=sel&&qty&&+qty>0?{
    kcal:Math.round(sel.kcal*+qty/100),
    p:r1(sel.p*+qty/100), c:r1(sel.c*+qty/100), f:r1(sel.f*+qty/100)
  }:null;

  return(
    <div style={{position:"fixed",inset:0,zIndex:90,background:"rgba(15,23,42,.5)",backdropFilter:"blur(6px)",display:"flex",flexDirection:"column",justifyContent:"flex-end"}} onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{background:"var(--surface)",borderRadius:"24px 24px 0 0",height:"92vh",display:"flex",flexDirection:"column",boxShadow:"var(--shadow-lg)"}} className="slide-in">
        {/* Handle + header */}
        <div style={{flexShrink:0,padding:"12px 20px 0"}}>
          <div style={{width:40,height:4,background:"var(--border)",borderRadius:99,margin:"0 auto 16px"}}/>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
            <h3 style={{fontSize:18,fontWeight:800}}>Додај намирница</h3>
            <button onClick={onClose} style={{width:32,height:32,borderRadius:"50%",background:"var(--surface2)",border:"1px solid var(--border)",fontSize:16,color:"var(--text2)",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          </div>

          {/* Meal slot picker */}
          <div style={{display:"flex",gap:6,marginBottom:12,overflowX:"auto",paddingBottom:4}}>
            {MEAL_SLOTS.map((m,i)=>(
              <button key={i} onClick={()=>setMealSlot(i)} style={{flexShrink:0,padding:"7px 12px",borderRadius:99,background:mealSlot===i?accentColor:"var(--surface2)",border:`1.5px solid ${mealSlot===i?accentColor:"var(--border)"}`,fontSize:12,fontWeight:700,color:mealSlot===i?"#fff":"var(--text2)",transition:"all .15s",whiteSpace:"nowrap"}}>{m}</button>
            ))}
          </div>

          {/* Search */}
          <div style={{position:"relative",marginBottom:12}}>
            <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:16,color:"var(--text3)"}}>🔍</span>
            <input ref={inp} value={search} onChange={e=>setSearch(e.target.value)} placeholder={`Пребарај ${FOOD_DB.length} намирници...`} style={{width:"100%",padding:"12px 14px 12px 38px",background:"var(--surface2)",border:"1.5px solid var(--border)",borderRadius:"var(--radius-sm)",fontSize:14,fontWeight:500,color:"var(--text)"}} onFocus={e=>e.target.style.borderColor=accentColor} onBlur={e=>e.target.style.borderColor="var(--border)"}/>
          </div>

          {/* Category pills */}
          <div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:8}}>
            {[["all","🍽 Сè"],...CATS.map(c=>[c,c])].map(([k,l])=>(
              <button key={k} onClick={()=>setCat(k)} style={{flexShrink:0,padding:"6px 12px",borderRadius:99,background:cat===k?`${accentColor}18`:"var(--surface2)",border:`1.5px solid ${cat===k?accentColor:"var(--border)"}`,fontSize:11,fontWeight:700,color:cat===k?accentColor:"var(--text3)",transition:"all .15s",whiteSpace:"nowrap"}}>{l}</button>
            ))}
          </div>
        </div>

        {/* Selected preview */}
        {sel&&calc&&(
          <div style={{flexShrink:0,padding:"0 20px",marginTop:8}} className="pop-in">
            <div style={{background:`linear-gradient(135deg,${accentColor}18,${accentColor}06)`,border:`1.5px solid ${accentColor}40`,borderRadius:"var(--radius)",padding:"14px 16px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                <div>
                  <div style={{fontSize:15,fontWeight:700,color:"var(--text)"}}>{sel.name}</div>
                  <div style={{fontSize:11,color:"var(--text3)",marginTop:2}}>{sel.cat}</div>
                </div>
                <button onClick={()=>setSel(null)} style={{width:26,height:26,borderRadius:"50%",background:"var(--surface)",border:"1px solid var(--border)",fontSize:14,color:"var(--text3)",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
              </div>
              {/* Quantity */}
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                <input type="number" value={qty} onChange={e=>setQty(e.target.value)} style={{width:70,padding:"8px 10px",background:"var(--surface)",border:`1.5px solid ${accentColor}`,borderRadius:"var(--radius-sm)",fontSize:16,fontWeight:800,color:accentColor,textAlign:"center"}}/>
                <span style={{fontSize:12,fontWeight:600,color:"var(--text3)"}}>{sel.u}</span>
                <div style={{display:"flex",gap:4,flex:1,overflowX:"auto"}}>
                  {(sel.u==="ml"?[100,200,250,330,500]:[25,50,100,150,200]).map(v=>(
                    <button key={v} onClick={()=>setQty(String(v))} style={{flexShrink:0,padding:"6px 10px",borderRadius:8,background:qty===String(v)?accentColor:"var(--surface)",border:`1px solid ${qty===String(v)?accentColor:"var(--border)"}`,fontSize:11,fontWeight:700,color:qty===String(v)?"#fff":"var(--text3)"}}>{v}</button>
                  ))}
                </div>
              </div>
              {/* Macro chips */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:12}}>
                {[[calc.kcal,"kcal",accentColor],[calc.p+"g","Протеин","#10B981"],[calc.c+"g","Јаглех.","#F59E0B"],[calc.f+"g","Масти","#EF4444"]].map(([v,l,c])=>(
                  <div key={l} style={{textAlign:"center",background:"var(--surface)",borderRadius:10,padding:"8px 4px",border:`1px solid ${c}20`}}>
                    <div style={{fontSize:14,fontWeight:800,color:c}}>{v}</div>
                    <div style={{fontSize:9,color:"var(--text3)",fontWeight:600,marginTop:2}}>{l}</div>
                  </div>
                ))}
              </div>
              <button onClick={()=>{onAdd(sel,+qty,mealSlot);setSel(null);setQty("100");}} style={{width:"100%",padding:"12px",background:accentColor,borderRadius:"var(--radius-sm)",fontSize:14,fontWeight:800,color:"#fff",boxShadow:`0 4px 14px ${accentColor}50`}}>
                + Додај во {MEAL_SLOTS[mealSlot]}
              </button>
            </div>
          </div>
        )}

        {/* Food list */}
        <div style={{flex:1,overflowY:"auto",padding:"8px 20px 0"}}>
          <div style={{fontSize:11,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,padding:"8px 0 10px"}}>{filtered.length} намирници</div>
          {filtered.map((f,i)=>(
            <button key={f.id} onClick={()=>{setSel(f);setQty("100");}} style={{width:"100%",padding:"12px 14px",background:sel?.id===f.id?`${accentColor}10`:"var(--surface2)",border:`1px solid ${sel?.id===f.id?accentColor:"var(--border)"}`,borderRadius:12,marginBottom:6,display:"flex",justifyContent:"space-between",alignItems:"center",transition:"all .15s",textAlign:"left",animationDelay:`${i*20}ms`}} className={i<5?"fade-up":""}>
              <div style={{flex:1,minWidth:0,marginRight:12}}>
                <div style={{fontSize:13,fontWeight:700,color:sel?.id===f.id?accentColor:"var(--text)",marginBottom:3}}>{f.name}</div>
                <div style={{fontSize:11,color:"var(--text3)"}}>П:{f.p}g · Ј:{f.c}g · М:{f.f}g / 100{f.u}</div>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <div style={{fontSize:15,fontWeight:800,color:accentColor}}>{f.kcal}</div>
                <div style={{fontSize:10,color:"var(--text3)"}}>kcal</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   DASHBOARD (main view)
───────────────────────────────────────────────────────── */
function Dashboard({profile,log,goals,onAddFood,onRemove,onOpenSheet}){
  const ac=profile.color;
  const consumed={
    cal:log.reduce((s,e)=>s+e.kcal,0),
    prot:log.reduce((s,e)=>s+e.p,0),
    carbs:log.reduce((s,e)=>s+e.c,0),
    fat:log.reduce((s,e)=>s+e.f,0),
  };
  const rem=goals.cal-consumed.cal;
  const calPct=Math.min((consumed.cal/goals.cal)*100,100);

  // Group by meal slot
  const byMeal=MEAL_SLOTS.map((_,i)=>log.filter(e=>e.meal===i));
  const [expandedMeals,setExpMeals]=useState([0,1,2,3]);
  const toggleMeal=i=>setExpMeals(p=>p.includes(i)?p.filter(x=>x!==i):[...p,i]);

  return(
    <div style={{padding:"0 0 20px"}}>
      {/* Big calorie hero card */}
      <div style={{background:`linear-gradient(135deg,${ac},${ac}cc)`,padding:"24px 20px 20px",marginBottom:16,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-30,right:-30,width:140,height:140,borderRadius:"50%",background:"rgba(255,255,255,.08)"}}/>
        <div style={{position:"absolute",bottom:-40,left:-20,width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,.05)"}}/>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,position:"relative"}}>
          <div>
            <div style={{fontSize:12,fontWeight:700,color:"rgba(255,255,255,.7)",letterSpacing:.6,textTransform:"uppercase"}}>Денешни калории</div>
            <div style={{fontSize:13,color:"rgba(255,255,255,.6)",marginTop:2}}>{new Date().toLocaleDateString("mk-MK",{weekday:"long",day:"numeric",month:"long"})}</div>
          </div>
          <Badge color="#fff" bg="rgba(255,255,255,.2)">{GOALS_MAP[profile.goal]?.emoji} {GOALS_MAP[profile.goal]?.label}</Badge>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:20,position:"relative"}}>
          <ProgressRing size={110} stroke={10} pct={calPct} color="rgba(255,255,255,.9)">
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:22,fontWeight:800,color:"#fff",lineHeight:1}}>{consumed.cal}</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,.7)",fontWeight:600}}>/ {goals.cal}</div>
            </div>
          </ProgressRing>
          <div style={{flex:1}}>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[["Внесено",consumed.cal,"kcal"],["Останато",Math.abs(rem),rem>=0?"kcal":"↑ повеќе"],["TDEE",goals.tdee,"kcal"],["BMR",goals.bmr,"kcal"]].map(([l,v,u])=>(
                <div key={l}>
                  <div style={{fontSize:10,color:"rgba(255,255,255,.65)",fontWeight:600,textTransform:"uppercase",letterSpacing:.4}}>{l}</div>
                  <div style={{fontSize:16,fontWeight:800,color:"#fff"}}>{v}</div>
                  <div style={{fontSize:9,color:"rgba(255,255,255,.5)"}}>{u}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Macro rings */}
      <div style={{padding:"0 16px",marginBottom:16}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
          {[["Протеин",consumed.prot,goals.prot,"#10B981","g"],["Јаглех.",consumed.carbs,goals.carbs,"#F59E0B","g"],["Масти",consumed.fat,goals.fat,"#EF4444","g"]].map(([l,c,g,col,u])=>(
            <div key={l} style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:"14px 10px",display:"flex",flexDirection:"column",alignItems:"center",gap:8,boxShadow:"var(--shadow)",border:"1px solid var(--border)"}}>
              <ProgressRing size={72} stroke={6} pct={g>0?Math.min((c/g)*100,100):0} color={col}>
                <div style={{textAlign:"center"}}>
                  <div style={{fontSize:13,fontWeight:800,color:"var(--text)",lineHeight:1}}>{Math.round(c)}</div>
                  <div style={{fontSize:8,color:"var(--text3)"}}>/{g}{u}</div>
                </div>
              </ProgressRing>
              <div style={{fontSize:11,fontWeight:700,color:"var(--text2)"}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Meal sections */}
      <div style={{padding:"0 16px"}}>
        {MEAL_SLOTS.map((slot,mi)=>{
          const items=byMeal[mi];
          const slotCal=items.reduce((s,e)=>s+e.kcal,0);
          const expanded=expandedMeals.includes(mi);
          return(
            <div key={mi} style={{background:"var(--surface)",borderRadius:"var(--radius)",marginBottom:12,boxShadow:"var(--shadow)",border:"1px solid var(--border)",overflow:"hidden"}}>
              <button onClick={()=>toggleMeal(mi)} style={{width:"100%",padding:"14px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",background:"transparent"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <span style={{fontSize:20}}>{slot.split(" ")[0]}</span>
                  <div style={{textAlign:"left"}}>
                    <div style={{fontSize:14,fontWeight:700,color:"var(--text)"}}>{slot.substring(slot.indexOf(" ")+1)}</div>
                    <div style={{fontSize:11,color:"var(--text3)"}}>{items.length} оброци · {slotCal} kcal</div>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <button onClick={e=>{e.stopPropagation();onOpenSheet(mi);}} style={{width:28,height:28,borderRadius:"50%",background:ac,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,color:"#fff",fontWeight:800,flexShrink:0,boxShadow:`0 2px 8px ${ac}50`}}>+</button>
                  <span style={{fontSize:12,color:"var(--text3)",transform:expanded?"rotate(180deg)":"none",transition:"transform .2s"}}>▾</span>
                </div>
              </button>
              {expanded&&(
                <div style={{borderTop:"1px solid var(--border)"}}>
                  {items.length===0?(
                    <div style={{padding:"16px",textAlign:"center"}}>
                      <div style={{fontSize:11,color:"var(--text3)"}}>Нема внесено</div>
                      <button onClick={()=>onOpenSheet(mi)} style={{marginTop:8,padding:"7px 16px",background:`${ac}12`,border:`1px solid ${ac}30`,borderRadius:99,fontSize:12,fontWeight:700,color:ac}}>+ Додај</button>
                    </div>
                  ):items.map(e=>(
                    <div key={e.id} style={{padding:"10px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--border)"}}>
                      <div style={{flex:1,minWidth:0,marginRight:12}}>
                        <div style={{fontSize:13,fontWeight:600,color:"var(--text)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{e.name}</div>
                        <div style={{fontSize:10,color:"var(--text3)",marginTop:2}}>П:{e.p}g · Ј:{e.c}g · М:{e.f}g · {e.time}</div>
                      </div>
                      <div style={{display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
                        <span style={{fontSize:14,fontWeight:800,color:ac}}>{e.kcal} kcal</span>
                        <button onClick={()=>onRemove(e.id)} style={{width:22,height:22,borderRadius:"50%",background:"var(--surface2)",border:"1px solid var(--border)",fontSize:12,color:"var(--text3)",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   STATS / GOALS VIEW
───────────────────────────────────────────────────────── */
function StatsView({profile,goals,onEdit}){
  const g=goals;
  const ac=profile.color;
  return(
    <div style={{padding:"16px"}}>
      {/* Profile card */}
      <div style={{background:`linear-gradient(135deg,${ac},${ac}aa)`,borderRadius:"var(--radius)",padding:"20px",marginBottom:16,boxShadow:`0 6px 20px ${ac}40`}}>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
          <div style={{width:54,height:54,borderRadius:"50%",background:"rgba(255,255,255,.25)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:800,color:"#fff",border:"2px solid rgba(255,255,255,.4)"}}>{profile.name[0]}</div>
          <div>
            <div style={{fontSize:20,fontWeight:800,color:"#fff"}}>{profile.name}</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,.7)",marginTop:2}}>{profile.sex==="female"?"♀ Женски":"♂ Машки"} · {GOALS_MAP[profile.goal]?.label}</div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
          {[["Возраст",profile.age,"год"],["Тежина",profile.weight,"kg"],["Висина",profile.height,"cm"],["Body Fat",profile.bf,"%"]].map(([l,v,u])=>(
            <div key={l} style={{background:"rgba(255,255,255,.15)",borderRadius:10,padding:"10px 8px",textAlign:"center"}}>
              <div style={{fontSize:17,fontWeight:800,color:"#fff"}}>{v}</div>
              <div style={{fontSize:9,color:"rgba(255,255,255,.7)"}}>{u}</div>
              <div style={{fontSize:10,fontWeight:600,color:"rgba(255,255,255,.6)",marginTop:2}}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Calorie targets */}
      <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:20,marginBottom:16,boxShadow:"var(--shadow)",border:"1px solid var(--border)"}}>
        <div style={{fontSize:12,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,marginBottom:16}}>Дневни цели</div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
          <div>
            <div style={{fontSize:40,fontWeight:800,color:"var(--text)",lineHeight:1}}>{g.cal}</div>
            <div style={{fontSize:13,color:"var(--text3)"}}>kcal / ден</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:11,color:"var(--text3)",marginBottom:4}}>BMR {g.bmr} kcal</div>
            <div style={{fontSize:11,color:"var(--text3)",marginBottom:4}}>TDEE {g.tdee} kcal</div>
            <div style={{fontSize:11,color:ac,fontWeight:700}}>{GOALS_MAP[profile.goal]?.surplus>=0?"+":""}{GOALS_MAP[profile.goal]?.surplus} kcal</div>
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <MacroBar label="Протеин" consumed={0} goal={g.prot} color="#10B981"/>
          <MacroBar label="Јаглехидрати" consumed={0} goal={g.carbs} color="#F59E0B"/>
          <MacroBar label="Масти" consumed={0} goal={g.fat} color="#EF4444"/>
        </div>
      </div>

      {/* LBM + protein info */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
        <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:16,boxShadow:"var(--shadow)",border:"1px solid var(--border)"}}>
          <div style={{fontSize:11,color:"var(--text3)",fontWeight:700,textTransform:"uppercase",letterSpacing:.5,marginBottom:8}}>LBM</div>
          <div style={{fontSize:28,fontWeight:800,color:ac}}>{g.lbm}</div>
          <div style={{fontSize:11,color:"var(--text3)"}}>kg lean body mass</div>
        </div>
        <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:16,boxShadow:"var(--shadow)",border:"1px solid var(--border)"}}>
          <div style={{fontSize:11,color:"var(--text3)",fontWeight:700,textTransform:"uppercase",letterSpacing:.5,marginBottom:8}}>По оброк</div>
          <div style={{fontSize:28,fontWeight:800,color:"#10B981"}}>{Math.round(g.prot/4)}g</div>
          <div style={{fontSize:11,color:"var(--text3)"}}>протеин (4 оброци)</div>
        </div>
      </div>

      {/* Activity info */}
      <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:20,marginBottom:16,boxShadow:"var(--shadow)",border:"1px solid var(--border)"}}>
        <div style={{fontSize:12,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,marginBottom:12}}>Активност</div>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:46,height:46,borderRadius:12,background:`${ac}15`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>🏃</div>
          <div>
            <div style={{fontSize:15,fontWeight:700}}>{ACTIVITY[profile.actIdx]?.label}</div>
            <div style={{fontSize:12,color:"var(--text3)"}}>{ACTIVITY[profile.actIdx]?.desc} · ×{ACTIVITY[profile.actIdx]?.m}</div>
          </div>
        </div>
      </div>

      {/* Tips */}
      <div style={{background:"var(--surface)",borderRadius:"var(--radius)",padding:20,marginBottom:16,boxShadow:"var(--shadow)",border:"1px solid var(--border)"}}>
        <div style={{fontSize:12,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,marginBottom:14}}>Совети</div>
        {[
          ["💡",`Внеси ${g.cal} kcal дневно за ${GOALS_MAP[profile.goal]?.label}`],
          ["🥩",`${g.prot}g протеин = ${Math.round(g.prot/4)}g по оброк (4 оброци)`],
          ["📊","Пораст 0.2–0.4kg/месец = идеален lean bulk темпо"],
          ["💧","Пиј мин. 2.5L вода дневно при тренинг"],
          ["🔁","1× неделно refeed ден на TDEE за хормонален баланс"],
        ].map(([i,t])=>(
          <div key={t} style={{display:"flex",gap:10,marginBottom:10,alignItems:"flex-start"}}>
            <span style={{fontSize:16,marginTop:1,flexShrink:0}}>{i}</span>
            <span style={{fontSize:13,color:"var(--text2)",lineHeight:1.5}}>{t}</span>
          </div>
        ))}
      </div>

      <button onClick={onEdit} style={{width:"100%",padding:"14px",background:`${ac}12`,border:`1.5px solid ${ac}40`,borderRadius:"var(--radius)",fontSize:14,fontWeight:700,color:ac}}>
        ✎ Уреди профил
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   SIDEBAR (desktop only)
───────────────────────────────────────────────────────── */
function Sidebar({profile,profiles,activeTab,setTab,onSwitchProfile,onNewProfile,goals,consumed}){
  const ac=profile.color;
  const calPct=Math.min((consumed.cal/goals.cal)*100,100);
  return(
    <div style={{background:"var(--surface)",borderRight:"1px solid var(--border)",display:"flex",flexDirection:"column",height:"100vh",position:"sticky",top:0,overflowY:"auto"}}>
      {/* App brand */}
      <div style={{padding:"24px 20px 16px",borderBottom:"1px solid var(--border)"}}>
        <div style={{fontSize:20,fontWeight:800,color:"var(--text)",letterSpacing:-0.5}}>NutriTrack</div>
        <div style={{fontSize:11,color:"var(--text3)",marginTop:2}}>Nutrition & Calorie Tracker</div>
      </div>

      {/* Profile */}
      <div style={{padding:"16px 20px",borderBottom:"1px solid var(--border)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
          <div style={{width:40,height:40,borderRadius:"50%",background:ac,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:800,color:"#fff",boxShadow:`0 2px 8px ${ac}50`,flexShrink:0}}>{profile.name[0]}</div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:14,fontWeight:700,truncate:true,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{profile.name}</div>
            <div style={{fontSize:11,color:"var(--text3)"}}>{GOALS_MAP[profile.goal]?.label}</div>
          </div>
        </div>
        {/* Mini calorie ring */}
        <div style={{background:`${ac}10`,borderRadius:12,padding:"12px",display:"flex",alignItems:"center",gap:12}}>
          <ProgressRing size={52} stroke={5} pct={calPct} color={ac}>
            <div style={{fontSize:10,fontWeight:800,color:ac}}>{Math.round(calPct)}%</div>
          </ProgressRing>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:"var(--text)"}}>{consumed.cal} / {goals.cal}</div>
            <div style={{fontSize:10,color:"var(--text3)"}}>kcal денес</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{padding:"12px 12px",flex:1}}>
        {[["dashboard","🏠","Dashboard"],["stats","📊","Цели & Профил"]].map(([t,ic,l])=>(
          <button key={t} onClick={()=>setTab(t)} style={{width:"100%",padding:"11px 14px",borderRadius:12,background:activeTab===t?`${ac}12`:"transparent",border:`1.5px solid ${activeTab===t?ac+"40":"transparent"}`,display:"flex",alignItems:"center",gap:10,marginBottom:4,transition:"all .15s",textAlign:"left"}}>
            <span style={{fontSize:18}}>{ic}</span>
            <span style={{fontSize:13,fontWeight:700,color:activeTab===t?ac:"var(--text2)"}}>{l}</span>
          </button>
        ))}
      </nav>

      {/* Profile switcher */}
      <div style={{padding:"12px",borderTop:"1px solid var(--border)"}}>
        <div style={{fontSize:11,fontWeight:700,color:"var(--text3)",textTransform:"uppercase",letterSpacing:.6,marginBottom:8,padding:"0 4px"}}>Профили</div>
        {profiles.map(p=>(
          <button key={p.id} onClick={()=>onSwitchProfile(p.id)} style={{width:"100%",padding:"8px 10px",borderRadius:10,background:p.id===profile.id?`${p.color}10`:"transparent",display:"flex",alignItems:"center",gap:8,marginBottom:4,transition:"background .15s",textAlign:"left"}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:p.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:800,color:"#fff",flexShrink:0}}>{p.name[0]}</div>
            <span style={{fontSize:12,fontWeight:600,color:p.id===profile.id?p.color:"var(--text2)",truncate:true,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",flex:1}}>{p.name}</span>
          </button>
        ))}
        <button onClick={onNewProfile} style={{width:"100%",padding:"8px 10px",borderRadius:10,border:"1.5px dashed var(--border)",display:"flex",alignItems:"center",gap:8,marginTop:4}}>
          <div style={{width:28,height:28,borderRadius:"50%",background:"var(--surface2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,color:"var(--text3)",flexShrink:0}}>+</div>
          <span style={{fontSize:12,fontWeight:600,color:"var(--text3)"}}>Нов профил</span>
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────────────────── */
export default function App(){
  const [profiles,setProfiles]=useState(()=>ls_get(PROFILES_KEY,[]));
  const [activeId,setActiveId]=useState(()=>ls_get(ACTIVE_KEY,null));
  const [screen,setScreen]=useState(null); // null | "new" | "edit" | "switch"
  const [tab,setTab]=useState("dashboard");
  const [log,setLog]=useState([]);
  const [showSheet,setShowSheet]=useState(false);
  const [mealSlot,setMealSlot]=useState(0);

  const activeProfile=profiles.find(p=>p.id===activeId)||null;

  /* First-run */
  useEffect(()=>{
    if(profiles.length===0){ setScreen("new"); return; }
    if(!activeId||!profiles.find(p=>p.id===activeId)){
      const first=profiles[0];
      setActiveId(first.id);
      ls_set(ACTIVE_KEY,first.id);
    }
  },[profiles]);

  /* Load log on profile change */
  useEffect(()=>{
    if(!activeProfile) return;
    const lk=`nut_log_${activeProfile.id}`;
    const dk=`nut_date_${activeProfile.id}`;
    const today=todayStr();
    try{
      if(ls_get(dk,"")!==today){
        ls_set(dk,today);
        localStorage.removeItem(lk);
        setLog([]);
      } else {
        setLog(ls_get(lk,[]));
      }
    }catch{ setLog([]); }
    const iv=setInterval(()=>{
      const now=new Date();
      if(now.getHours()===0&&now.getMinutes()===0){
        ls_set(dk,now.toDateString());
        localStorage.removeItem(lk);
        setLog([]);
      }
    },60000);
    return()=>clearInterval(iv);
  },[activeId]);

  /* Persist log */
  useEffect(()=>{
    if(activeProfile) ls_set(`nut_log_${activeProfile.id}`,log);
  },[log,activeId]);

  /* Persist profiles */
  useEffect(()=>{ ls_set(PROFILES_KEY,profiles); },[profiles]);

  function createProfile(form){
    const id="p_"+Date.now();
    const np={...form,id};
    const updated=[...profiles,np];
    setProfiles(updated);
    setActiveId(id);
    ls_set(ACTIVE_KEY,id);
    setScreen(null);
    setLog([]);
    setTab("dashboard");
  }

  function updateProfile(form){
    setProfiles(ps=>ps.map(p=>p.id===activeId?{...form,id:activeId}:p));
    setScreen(null);
  }

  function deleteProfile(id){
    const updated=profiles.filter(p=>p.id!==id);
    setProfiles(updated);
    if(activeId===id){
      const next=updated[0]||null;
      setActiveId(next?.id||null);
      if(next) ls_set(ACTIVE_KEY,next.id);
      else setScreen("new");
    }
    setScreen(null);
  }

  function switchProfile(id){
    setActiveId(id);
    ls_set(ACTIVE_KEY,id);
    setScreen(null);
    setTab("dashboard");
  }

  function addFood(food,qty,meal){
    const r=qty/100;
    setLog(prev=>[...prev,{
      id:Date.now(),
      name:`${food.name} (${qty}${food.u})`,
      kcal:Math.round(food.kcal*r),
      p:r1(food.p*r), c:r1(food.c*r), f:r1(food.f*r),
      meal,
      time:new Date().toLocaleTimeString("mk-MK",{hour:"2-digit",minute:"2-digit"}),
    }]);
    setShowSheet(false);
  }

  const goals=activeProfile?calcGoals(activeProfile):{cal:2000,prot:150,carbs:200,fat:65,lbm:60,bmr:1600,tdee:2000};
  const consumed={
    cal:log.reduce((s,e)=>s+e.kcal,0),
    prot:log.reduce((s,e)=>s+e.p,0),
    carbs:log.reduce((s,e)=>s+e.c,0),
    fat:log.reduce((s,e)=>s+e.f,0),
  };

  /* Screens */
  if(screen==="new"){
    return(
      <>
        <style>{GLOBAL_CSS}</style>
        <div style={{minHeight:"100vh",background:"var(--bg)",overflowY:"auto"}}>
          <ProfileForm onSave={createProfile} onCancel={profiles.length>0?()=>setScreen(null):null}/>
        </div>
      </>
    );
  }
  if(screen==="edit"&&activeProfile){
    return(
      <>
        <style>{GLOBAL_CSS}</style>
        <div style={{minHeight:"100vh",background:"var(--bg)",overflowY:"auto"}}>
          <ProfileForm init={activeProfile} onSave={updateProfile} onCancel={()=>setScreen(null)}/>
          <div style={{maxWidth:540,margin:"0 auto",padding:"0 20px 32px"}}>
            <button onClick={()=>{if(window.confirm(`Избриши го профилот за ${activeProfile.name}?`)){deleteProfile(activeProfile.id);}}} style={{width:"100%",padding:"14px",background:"#FEF2F2",border:"1.5px solid #FCA5A5",borderRadius:"var(--radius)",fontSize:14,fontWeight:700,color:"#EF4444"}}>
              🗑 Избриши профил
            </button>
          </div>
        </div>
      </>
    );
  }
  if(!activeProfile) return <><style>{GLOBAL_CSS}</style><div style={{minHeight:"100vh",background:"var(--bg)",display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{fontSize:24}}>⏳</div></div></>;

  const ac=activeProfile.color;

  return(
    <>
      <style>{GLOBAL_CSS}</style>
      <div className="desktop-layout" style={{minHeight:"100vh",background:"var(--bg)"}}>

        {/* Desktop sidebar */}
        <div className="sidebar">
          <Sidebar profile={activeProfile} profiles={profiles} activeTab={tab} setTab={setTab} onSwitchProfile={switchProfile} onNewProfile={()=>setScreen("new")} goals={goals} consumed={consumed}/>
        </div>

        {/* Main content */}
        <div className="main-content" style={{overflowY:"auto",minHeight:"100vh"}}>
          <div className="desktop-wide">

            {/* Desktop top bar */}
            <div style={{display:"none"}} className="desktop-topbar">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
                <div>
                  <h1 style={{fontSize:28,fontWeight:800}}>Добредојде, {activeProfile.name}! 👋</h1>
                  <p style={{fontSize:14,color:"var(--text3)",marginTop:4}}>{new Date().toLocaleDateString("mk-MK",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</p>
                </div>
                <button onClick={()=>setShowSheet(true)} style={{padding:"12px 24px",background:ac,borderRadius:"var(--radius)",fontSize:14,fontWeight:700,color:"#fff",boxShadow:`0 4px 16px ${ac}40`,display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:18}}>+</span> Додај намирница
                </button>
              </div>
            </div>

            {/* Mobile header */}
            <div style={{background:"var(--surface)",borderBottom:"1px solid var(--border)",padding:"14px 16px",position:"sticky",top:0,zIndex:30,boxShadow:"var(--shadow)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <button onClick={()=>setScreen("switch")} style={{width:36,height:36,borderRadius:"50%",background:ac,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:800,color:"#fff",boxShadow:`0 2px 8px ${ac}50`,border:"none"}}>
                    {activeProfile.name[0]}
                  </button>
                  <div>
                    <div style={{fontSize:15,fontWeight:800,color:"var(--text)"}}>{activeProfile.name}</div>
                    <div style={{fontSize:10,color:"var(--text3)"}}>{GOALS_MAP[activeProfile.goal]?.label} · {goals.cal} kcal/ден</div>
                  </div>
                </div>
                <button onClick={()=>{setMealSlot(0);setShowSheet(true);}} style={{width:36,height:36,borderRadius:"50%",background:ac,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:800,color:"#fff",boxShadow:`0 2px 8px ${ac}50`}}>+</button>
              </div>
            </div>

            {/* Tab content */}
            <div style={{flex:1}}>
              {tab==="dashboard"&&(
                <Dashboard profile={activeProfile} log={log} goals={goals} onAddFood={addFood} onRemove={id=>setLog(p=>p.filter(e=>e.id!==id))} onOpenSheet={slot=>{setMealSlot(slot);setShowSheet(true);}}/>
              )}
              {tab==="stats"&&(
                <StatsView profile={activeProfile} goals={goals} onEdit={()=>setScreen("edit")}/>
              )}
            </div>

            {/* Mobile bottom nav */}
            <div className="mobile-nav" style={{position:"fixed",bottom:0,left:0,right:0,zIndex:30,background:"var(--surface)",borderTop:"1px solid var(--border)",display:"flex",boxShadow:"0 -4px 16px rgba(15,23,42,.08)"}}>
              {[["dashboard","🏠","Dashboard"],["stats","📊","Цели"]].map(([t,ic,l])=>(
                <button key={t} onClick={()=>setTab(t)} style={{flex:1,padding:"10px 0 14px",display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"transparent",border:"none"}}>
                  <span style={{fontSize:22,filter:tab===t?"none":"grayscale(1) opacity(.5)"}}>{ic}</span>
                  <span style={{fontSize:10,fontWeight:700,color:tab===t?ac:"var(--text3)"}}>{l}</span>
                  {tab===t&&<div style={{width:20,height:3,borderRadius:99,background:ac,marginTop:2}}/>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Profile switcher sheet */}
      {screen==="switch"&&(
        <ProfileSwitcher profiles={profiles} activeId={activeId} onSwitch={switchProfile} onNew={()=>setScreen("new")} onClose={()=>setScreen(null)}/>
      )}

      {/* Food add sheet */}
      {showSheet&&(
        <FoodSheet accentColor={ac} onAdd={addFood} onClose={()=>setShowSheet(false)} mealSlot={mealSlot} setMealSlot={setMealSlot}/>
      )}
    </>
  );
}
