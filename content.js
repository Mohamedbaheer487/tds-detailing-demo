/* TDS, The Detailing Studio. Services, past work and reviews shown on the website.
   Photos and films: the studio's own Instagram (@thedetailingstudio.eg). Reviews: Google Maps, written as posted. */
const SERVICES = [
  { id: 'full', n: ['Full detail', 'العناية الكاملة'], film: 'full', cover: 'p-tig-front-a',
    t: ['The whole car in one visit. Paint, wheels, glass, seats, carpets and everything between them.', 'السيارة كلها في زيارة واحدة. الطلاء والجنوط والزجاج والمقاعد والسجاد وكل ما بينها.'],
    d: [['Foam and hand wash', 'Wheels and arches', 'Dashboard, vents and buttons', 'Seats and carpets', 'Glass, inside and out'], ['رغوة وغسيل يدوي', 'الجنوط وأقواس العجلات', 'لوحة القيادة والفتحات والأزرار', 'المقاعد والسجاد', 'الزجاج من الداخل والخارج']],
    ba: ['m440-front', 'emira-front', 'tig-in'], pics: ['s4-1', 'c911-4'], cars: ['m4', 'bw', 'tig'] },
  { id: 'wash', n: ['Hand wash', 'الغسيل اليدوي'], film: 'wash', cover: 'c911-3',
    t: ['Dust is loosened with a pre-wash and thick foam before a hand touches the paint. Then a soft mitt, a rinse and a dry cloth.', 'نفكك الأتربة أولًا بمحلول تمهيدي ورغوة كثيفة قبل أن تلمس أي يد الطلاء. ثم قفاز ناعم وشطف وتجفيف بقماش جاف.'],
    d: [['Pre-wash', 'Snow foam', 'Soft mitt, by hand', 'Rinse', 'Dried by hand'], ['محلول تمهيدي', 'رغوة كثيفة', 'قفاز ناعم يدويًا', 'شطف', 'تجفيف يدوي']],
    ba: ['m440-back', 'm440-front'], pics: ['c911-2', 'c911-3', 's4-3'], cars: ['c911', 'g', 'box'] },
  { id: 'polish', n: ['Paint polishing', 'تلميع الطلاء'], film: 'polish', cover: 'hood',
    t: ['Machine polishing takes down swirls and haze and brings back the depth of the paint. Each side of the red tape is checked under the lights.', 'التلميع بالماكينة يقلل الدوائر والبهتان ويعيد إلى الطلاء عمقه. نفحص جانبي الشريط الأحمر تحت الإضاءة.'],
    d: [['Wash and dry', 'Edges taped', 'Polished panel by panel', 'Headlights cleared', 'Checked under the lights'], ['غسيل وتجفيف', 'حماية الحواف بالشريط', 'تلميع جزء بعد جزء', 'تصفية المصابيح', 'فحص تحت الإضاءة']],
    ba: [], pics: ['hood', 'mac-1', 'film'], film2: 'macan', cars: ['mac', 'esc', 'rr'] },
  { id: 'inside', n: ['Interior deep clean', 'التنظيف العميق للمقصورة'], film: 'inside', cover: 'p-sk-in-a',
    t: ['Fabric is foamed and brushed, carpets are scrubbed, and vents, seams and cup holders are done with small brushes. Leave the child seat in, we clean that too.', 'نرغي القماش ونفركه، وننظف السجاد، ونمر على الفتحات والخياطة وحوامل الأكواب بفرش صغيرة. اترك مقعد الطفل، سننظفه أيضًا.'],
    d: [['Vacuum', 'Fabric seats foamed', 'Carpets and boot', 'Dashboard, vents, buttons', 'Door panels and roof'], ['شفط', 'رغوة لمقاعد القماش', 'السجاد وصندوق الأمتعة', 'لوحة القيادة والفتحات والأزرار', 'الأبواب والسقف']],
    ba: ['sk-in', 'sk-box', 'cor-in', 'sk-seat', 'tig-in'], pics: [], cars: ['sk', 'tig', 'van'] },
  { id: 'leather', n: ['Leather care', 'العناية بالجلد'], film: 'leather', cover: 'leather',
    t: ['Clean leather is matt. The shine you see on old seats is dirt, and we lift it out of the grain with foam and a soft brush.', 'الجلد النظيف مطفأ اللون. اللمعة على المقاعد القديمة هي أوساخ، ونحن نخرجها من مسام الجلد بالرغوة وفرشاة ناعمة.'],
    d: [['Soft brush and foam', 'Stitching and seams', 'Steering wheel', 'Gear lever and armrests', 'Wiped dry'], ['فرشاة ناعمة ورغوة', 'الخياطة والحواف', 'عجلة القيادة', 'ناقل الحركة ومساند الذراع', 'مسح وتجفيف']],
    ba: ['mac-cup', 'm440-in', 'rng-in'], pics: ['leather', 'seat', 'mac-2'], cars: ['mac', 'cab', 'emi'] },
  { id: 'wheels', n: ['Wheels', 'الجنوط'], film: 'wheels', cover: 'p-seat-wheel-a',
    t: ['Faces, spokes, calipers and tyres. Brake dust comes off behind the spokes too, where a car wash never reaches.', 'الواجهة والأذرع والفرامل والإطارات. نزيل غبار الفرامل من خلف الأذرع أيضًا، حيث لا تصل المغاسل العادية.'],
    d: [['Wheel foam', 'Brushes behind the spokes', 'Calipers', 'Arches rinsed', 'Tyres dressed'], ['رغوة للجنوط', 'فرش خلف الأذرع', 'الفرامل', 'شطف أقواس العجلات', 'تلميع الإطارات']],
    ba: ['seat-wheel', 'tig-wheel', 'sk-wheel', 'rng-wheel'], pics: ['s4-4', 'cab-3'], cars: ['m4', 'rr', 'emw'] },
  { id: 'engine', n: ['Engine bay', 'غرفة المحرك'], film: '', cover: 'engine',
    t: ['Years of dust and oil off the covers, hoses and battery, until you can read every label again. The top half here is done, the bottom half is next.', 'سنوات من الغبار والزيت نزيلها عن الأغطية والخراطيم والبطارية حتى تقرأ كل ملصق من جديد. النصف العلوي هنا انتهى، والسفلي هو التالي.'],
    d: [['Dust removed', 'Degreaser by hand', 'Covers and hoses', 'Bonnet lining', 'Dried'], ['إزالة الغبار', 'مزيل شحوم يدويًا', 'الأغطية والخراطيم', 'بطانة غطاء المحرك', 'تجفيف']],
    ba: [], pics: ['engine', 'engine2', 'engine3'], cars: ['tig', 'sk'] },
  { id: 'film', n: ['Protection film removal', 'إزالة فيلم الحماية'], film: '', cover: 'film',
    t: ['Old protection film is taken off slowly, the edges are cleaned, and the paint underneath is polished back to a clear shine.', 'نزيل فيلم الحماية القديم ببطء، وننظف الحواف، ثم نلمع الطلاء تحته حتى يعود صافيًا.'],
    d: [['Film lifted by hand', 'Edges and glue cleaned', 'Paint checked', 'Polished', 'Final shine'], ['رفع الفيلم يدويًا', 'تنظيف الحواف والصمغ', 'فحص الطلاء', 'تلميع', 'لمعة أخيرة']],
    ba: [], pics: ['film', 'film2', 'film3'], cars: ['mac', 'esc'] },
  { id: 'rain', n: ['Rain and flood rescue', 'إنقاذ سيارات الأمطار'], film: 'rain', cover: '',
    t: ['When water gets in, a wash is not enough. Seats and carpets come out, the floor is dried and cleaned, and everything goes back in.', 'حين يدخل الماء لا يكفي الغسيل. نخرج المقاعد والسجاد، ونجفف الأرضية وننظفها، ثم نعيد كل شيء إلى مكانه.'],
    d: [['Seats out', 'Carpets out', 'Floor dried and cleaned', 'Cabin cleaned', 'Everything refitted'], ['إخراج المقاعد', 'إخراج السجاد', 'تجفيف الأرضية وتنظيفها', 'تنظيف المقصورة', 'إعادة تركيب كل شيء']],
    ba: [], pics: [], cars: ['sk', 'tig'] }
];

/* shape: w wide, t tall, q square. cover is a picture; ba = matched before and after pairs; side = before and after shown next to each other. */
const WORK = [
  { id: 'c911', n: 'Porsche 911 Carrera S', c: 'wide', shape: 'w', t: ['Foam, hand wash, leather and every letter on the back.', 'رغوة وغسيل يدوي وجلد وكل حرف في الخلف.'], s: ['wash', 'leather', 'wheels'], pics: ['c911-1', 'c911-2', 'c911-3', 'c911-5', 'c911-4', 'c911-6', 'leather'] },
  { id: 'm4', n: 'BMW M4', c: 'm4-1', shape: 't', t: ['It came in grey with dust. It is black.', 'وصلت رمادية من الغبار. لونها الحقيقي أسود.'], s: ['full'], film: 'm4', side: [['m4-0', 'm4-1']], ba: ['m4-wheel', 'm4-dash', 'm4-seat'] },
  { id: 'gt', n: 'Mercedes-AMG GT', c: 'gt-1', shape: 'w', t: ['Matt blue paint, red cabin.', 'طلاء أزرق مطفأ ومقصورة حمراء.'], s: ['wash', 'inside'], pics: ['gt-2', 'gt-4', 'gt-3', 'gt-5'] },
  { id: 'esc', n: 'Cadillac Escalade', c: 'esc-1', shape: 't', t: ['Taller than the lights, black to the last panel.', 'سوداء لامعة حتى آخر جزء.'], s: ['full'], film: 'escalade', side: [['esc-5', 'esc-2']], pics: ['esc-4', 'esc-3', 'esc-6'] },
  { id: 'emi', n: 'Lotus Emira', c: 'emi-1', shape: 't', t: ['Dust off the paint, tan leather wiped by hand.', 'إزالة الغبار عن الطلاء وتنظيف الجلد البني يدويًا.'], s: ['full', 'leather'], film: 'emira', side: [['emi-7', 'emi-2']], pics: ['emi-3', 'emi-4', 'emi-5', 'emi-6'] },
  { id: 'box', n: 'Porsche 718 Boxster', c: 'box-1', shape: 'q', t: ['Roof up for the wash, roof down for the seats.', 'السقف مغلق للغسيل ومفتوح لتنظيف المقاعد.'], s: ['wash', 'inside'], film: 'boxster', pics: ['box-2', 'box-3', 'box-4'] },
  { id: 'bw', n: 'BMW M440i Convertible', c: 'p-m440-front-a', b: 'p-m440-front-b', shape: 'q', t: ['The same blue was under there all along.', 'اللون الأزرق نفسه كان هناك طوال الوقت.'], s: ['wash', 'inside'], ba: ['m440-front', 'm440-back', 'm440-in'], pics: ['bw-2'] },
  { id: 'rr', n: 'Range Rover', c: 'rr-1', shape: 'w', t: ['Black paint, cream leather, clean wheels.', 'طلاء أسود وجلد كريمي وجنوط نظيفة.'], s: ['full'], ba: ['rng-in', 'rng-wheel'], pics: ['rr-2'] },
  { id: 'ben', n: 'Bentley Continental GT', c: 'ben-1', shape: 'w', t: ['Foam in the grille, brushes in the badge.', 'رغوة في الشبك وفرش في الشعار.'], s: ['wash', 'wheels'], pics: ['ben-2', 'ben-3', 'ben-4', 'ben-5', 'ben-6'] },
  { id: 's4', n: 'BMW 4 Series', c: 's4-2', shape: 'w', t: ['Two pairs of hands on one car.', 'أربع أيدٍ تعمل على سيارة واحدة.'], s: ['wash', 'wheels', 'inside'], pics: ['s4-1', 's4-4', 's4-3', 's4-6', 's4-5', 's4-7', 's4-8'] },
  { id: 'emw', n: 'Lotus Emira, white', c: 'p-emira-front-a', b: 'p-emira-front-b', shape: 't', t: ['White again, roof and all.', 'بيضاء من جديد، حتى السقف.'], s: ['wash', 'wheels'], ba: ['emira-front'], pics: ['emw-2', 'emw-3'] },
  { id: 'cab', n: 'Mercedes C-Class Cabriolet', c: 'cab-1', shape: 't', t: ['Deep blue with a dark red roof.', 'أزرق عميق بسقف أحمر داكن.'], s: ['polish', 'leather'], pics: ['cab-2', 'cab-3', 'cab-4', 'cab-5'] },
  { id: 'bxs', n: 'Porsche Boxster', c: 'bxs-1', shape: 'w', t: ['Satin silver under a red roof.', 'فضي مطفأ تحت سقف أحمر.'], s: ['wash', 'wheels'], pics: ['bxs-2', 'bxs-5', 'bxs-6', 'bxs-3', 'bxs-4'] },
  { id: 'g', n: 'Mercedes G-Class Brabus', c: 'g-1', shape: 'q', t: ['Tall enough to need a ladder.', 'عالية لدرجة أننا احتجنا إلى سلم.'], s: ['wash', 'wheels'], pics: ['g-2', 'g-3', 'g-4', 'g-5', 'g-6'] },
  { id: 'van', n: 'Mercedes V-Class', c: 'van-1', shape: 'q', t: ['Every seat out of its rail, cleaned and put back.', 'أخرجنا كل مقعد من مساره ونظفناه وأعدناه.'], s: ['inside', 'wash'], pics: ['van-4', 'van-2', 'van-3'] },
  { id: 'mac', n: 'Porsche Macan', c: 'mac-1', shape: 't', t: ['Swirls on the bonnet, polished between two red lines.', 'دوائر على غطاء المحرك، ولمعناها بين خطين أحمرين.'], s: ['polish', 'leather'], film: 'macan', ba: ['mac-cup'], pics: ['mac-2', 'mac-3'] },
  { id: 'tig', n: 'Volkswagen Tiguan', c: 'p-tig-front-a', b: 'p-tig-front-b', shape: 't', t: ['A family car, given the same time as the rest.', 'سيارة عائلية نالت الوقت نفسه مثل غيرها.'], s: ['full'], ba: ['tig-front', 'tig-wheel', 'tig-in'] },
  { id: 'sk', n: 'Skoda Kodiaq', c: 'p-sk-box-a', b: 'p-sk-box-b', shape: 't', t: ['Dust and spills, cleaned down to the bottom of the armrest.', 'غبار وبقع، نظفناها حتى قاع مسند الذراع.'], s: ['inside'], ba: ['sk-box', 'sk-in', 'sk-seat', 'sk-wheel'] },
  { id: 'urus', n: 'Lamborghini Urus', c: 'urus', shape: 't', t: ['Grey on grey, from the nose to the roof.', 'رمادي على رمادي، من المقدمة حتى السقف.'], s: ['full'] }
];

/* the before and after wall: rows of matched pairs. pair, car, shape (width / height), id of the car in WORK if it has a page */
const DOORS = [
  [['m440-door', 'BMW 420i', 1, 'bw'], ['seat-wheel', 'Seat Ateca', .8, ''], ['sk-box', 'Skoda Kodiaq', .8, 'sk']],
  [['cor-in', 'Toyota Corolla', .8, ''], ['m4-wheel', 'BMW M4', .8, 'm4'], ['tig-in', 'Volkswagen Tiguan', .8, 'tig'], ['mac-cup', 'Porsche Macan', .8, 'mac'], ['sk-seat', 'Skoda Kodiaq', .8, 'sk']],
  [['emira-front', 'Lotus Emira', .8, 'emw'], ['rng-in', 'Range Rover', 1.25, 'rr'], ['cor-cup', 'Toyota Corolla', .8, '']],
  [['sk-in', 'Skoda Kodiaq', .8, 'sk'], ['tig-wheel', 'Volkswagen Tiguan', .8, 'tig'], ['m440-in', 'BMW 420i', 1, 'bw'], ['sk-wheel', 'Skoda Kodiaq', .8, 'sk'], ['m4-dash', 'BMW M4', .8, 'm4']]
];

const REVIEWS = [
  ['Ahmad Walid', 'If you’re like me been searching for years for place that treats your car like your own, Bingo! You’ve made it. Their attention to details is almost as OCDish as mine. And that’s the only case where it’s a good thing. I brought them a used car the day I bought it, and it came out new, literally made my day.'],
  ['Ahmed Edrees', 'I’ve been a repeat customer for a while now, and every visit has been spotless: the attention to detail and quality of work are consistently top-notch. The team is professional, reliable, and genuinely cares about your car, so I wouldn’t trust anyone else with mine.'],
  ['mohamed habashy', 'Highly professional team with excellent customer service and great attention to detail. They took care of every concern I had, and my car was handed back in immaculate condition.'],
  ['AK Cars', 'Excellent service! The car came out spotless inside and out, and they even cleaned the child car seat, which now looks brand new! Fast, thorough work and a very friendly, professional team.'],
  ['Ahmed Ghazy', 'Respectful and courteous service, great professionalism, and high-quality products and materials. I had my car polished there, and I’m really happy with the results. The car looks brand new again.'],
  ['bendary mohamed', 'Been here a couple of times now and it’s consistently good. You can tell the owner actually cares about the quality of the work, not just moving cars in and out.'],
  ['Hajer Omara', 'Extremely professional, exceptional cleaning specially interior. Definitely will be coming back regularly. Very convenient & women friendly location and staff.'],
  ['Mostafa Sohdy', 'Extremely satisfied and happy with the service whether cleaning waxing polishing or the headlight restoration definitely exeeded my expectations'],
  ['Omar Afandina', 'They made their job in the most professional way and they don’t have any problem to do the car more than once till you feel satisfied the crew is really professional and they use high end products'],
  ['Esmat Elbolok', 'It was the most professional car wash I ever tried.. they use pre wash material then wash the car .. this washing type is perfect for luxury cars Also the price was nice'],
  ['Noor Hossam', 'Excellent service, words can’t suffice how professional and welcoming the staff and the owner is, with extra care and attention to details! My car has been restored with an amazing result.'],
  ['Youssouf Amr', 'Professional people working there, I’ve done all their services that they provide there, and always the end result impresses me.'],
  ['liu alex', 'Incredible service! My car looks brand new both inside and out. The staff was super professional and friendly. Highly recommended!'],
  ['Eid Kleib', 'Impressive work on leather deep cleaning and detailing'],
  ['Shady Sherif', 'The car was full of sand and it was cleaned thoroughly , one of the most professional car cleaning services. Staff were very friendly, they use high end materials'],
  ['Eman Zayed', 'The car wash service was excellent! The place is very clean, and the staff are extremely polite, professional, and clearly know what they are doing.'],
  ['Youssef Mohammed', 'One of the few places in Egypt that actually use premium grade materials and chemicals to take care of your car.'],
  ['Janah Abou Hegaziah', 'i would definitely recommend this place, they’re all so kind and helpful. The car looked spotless and was so clean, their attention to detail is amazing, the prices are very reasonable for the services and quality they provide, best car detailing in cairo.'],
  ['Sarah Ali', 'It was a wonderful experience, the place was very nice and chic, and my children were impressed by the cleanliness and smell of the car.'],
  ['Ziad Elhussein', 'Very good place, decent people and professional cleaning and detailing. first time was full detailing and was really good with affordable prices'],
  ['Aamen Ahmed', 'one of the best if not the best car wash experience I have had in a while, they take care of every detail.'],
  ['Abram Boutros', 'Super unexpected quality higher than big names in quality'],
  ['Ahmed Elhadidy', 'The best car wash I received in the area. Great attention to detail, they understand their craft.'],
  ['Mohamed Ibrahem', 'Was a great job and very very organized work with caring on small details all job done on my cars were great'],
  ['Khaled Tarek', 'تحفة وناس محترمة وذوق جدا جدا واكيد مش اخر تعامل وعندهم ضمير في الشغل', 1],
  ['Ahmed Mansour', 'افضل مكان في مصر في عناية السيارات - الناس دي شغالين بضوابط وبخامات وبجودة ثابتة وان شا الله في مزيد من التقدم أنا عميل عندهم ومكمل معاهم وبنصح اي حد يتعامل بشكل مستمر لحماية عربيتك طول الوقت', 1],
  ['Nader Mokbel', 'شغلهم تحفة عملت كيماوى جيت بناءا على تقيم من زميل ليا وحقيقي يستاهل جدا العربية طلعت شكلها محترم وبقيت نضيفة جدا تسلموا', 1],
  ['Mostafa Assem', 'احسن مكان روحته رجعلي العربيه جديده التعامل كويس جدا و جوده ١٠ من ١٠ شكرا مستر يوسف حجاج', 1],
  ['Shahenaz Mohamed', 'خدمة فوق الممتازة وخاصة التنظيف الكيماوى … العربية رجعت جديدة وفى غاية النظافة … هنتعامل معاكم باستمرار', 1],
  ['Mohamed Hesham', 'مكان جميل و تعامل راقي و العربيه بتطلع من عندهم جديده بجد و احب اشكر استاذ مصطفي و استاذ يوسف علي حسن المعامله', 1],
  ['Ezzeldin Abdelmonem', 'الناس تعاملها جميل جدا و عندهم اوبشنز كتير مش موجوده عند اي حد', 1],
  ['Youssef Hagag', 'فكولي بروتكشن في اسرع وقت و العربيه طلعت ممتازه', 1]
].map((r, i) => ({ id: 'g' + i, n: r[0], t: r[1], ar: !!r[2] }));

const STUDIO = { wa: '201116557733', tel: '01116557733', telShow: '011 1655 7733', map: 'https://www.google.com/maps/search/?api=1&query=TDS+The+Detailing+Studio+Clinico+Mall+New+Cairo', google: 'https://www.google.com/maps/search/?api=1&query=TDS+The+Detailing+Studio+Clinico+Mall+New+Cairo', ig: 'https://www.instagram.com/thedetailingstudio.eg/', fb: 'https://www.facebook.com/p/The-Detailing-Studio-Egypt-61584100527054/', tt: 'https://www.tiktok.com/@thedetailingstudio.eg', open: 14, close: 24, rate: '5.0', count: 354 };
