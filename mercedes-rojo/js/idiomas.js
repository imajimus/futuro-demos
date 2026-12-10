/* ===========================================================================
   MERCEDES · TRES IDIOMAS CON UN CLIC
   Por qué existe: Puno recibe turistas del mundo entero y Mercedes está a dos
   cuadras de la plaza. La página tiene que poder atenderlos.

   Cómo funciona, y por qué así: el español vive en el HTML (es lo que indexan
   los buscadores y lo que leen las IA, que es justo el argumento del GEO).
   Este archivo recorre los nodos de texto, memoriza el español al cargar y lo
   cambia por su traducción. No hace falta tocar ni una etiqueta del HTML.
   =========================================================================== */
(() => {
  const EN = {
    'Mercedes Pastelería Café — Puno, desde 1992': 'Mercedes Bakery & Café — Puno, since 1992',
    'Arraigada en la tradición del pan de Puno, Mercedes junta desde 1992 el olor del horno de la mañana con las tortas de los días que se recuerdan.': 'Rooted in the bread tradition of Puno, since 1992 Mercedes has brought together the smell of the morning oven and the cakes of the days you remember.',
    'El oficio del pan': 'The craft of bread',
    'Con paciencia y una receta que no se toca, cada mañana sale pan que no es solo comida: es el sabor con el que Jr. Arequipa despierta desde 1992.': 'With patience and a recipe nobody touches, every morning brings bread that is more than food: it is the flavour Jr. Arequipa has woken up to since 1992.',
    'Dulces que se recuerdan': 'Sweets you remember',
    'Las tortas de Mercedes acompañan cumpleaños, quinces y matrimonios de Puno. Cada una se arma para un día que la familia va a recordar.': 'Mercedes cakes have been at the birthdays, coming-of-age parties and weddings of Puno. Each one is built for a day the family will remember.',
    'Café y conversación': 'Coffee and conversation',
    'Además del olor que sale a la calle, acá hay una mesa donde quedarse. Entra, siéntate y tómate tu tiempo: del resto nos encargamos nosotros.': 'Beyond the smell that reaches the street, there is a table here to stay at. Come in, sit down and take your time: we take care of the rest.',
    'Estamos aquí para ti': 'We are here for you',
    'Empanadas,': 'Empanadas,', 'pan,': 'bread,', 'tortas,': 'cakes,', 'café': 'coffee', 'y mucho más': 'and much more',
    '«Los esperamos con los brazos abiertos, nuevos productos y la calidad de siempre.»': '"We are waiting for you with open arms, new products and the quality of always."',
    'Julio Castro': 'Julio Castro', 'fundador, 1992': 'founder, 1992', 'Desde 1992': 'Since 1992',
    '34 años dando sabor a las familias de Puno': '34 years giving flavour to the families of Puno',
    'Una sola tienda, un solo barrio y la misma receta de siempre. Lo que sale del horno a las seis de la mañana es lo mismo que salía el primer día.': 'One shop, one neighbourhood and the same recipe as always. What comes out of the oven at six in the morning is what came out on the very first day.',
    'El obrador': 'The bakehouse', 'La hornada de las seis': 'The six o’clock batch', 'El mostrador': 'The counter',
    'LA CARTA': 'THE MENU',
    'En el corazón de Mercedes está el horno, el lugar donde la paciencia por el oficio de la masa se encuentra con la receta que no se toca. Cada pan tiene su propia historia: masa madre, fermentación lenta y manos que no apuran el tiempo. De la corteza crujiente a la miga suave, cada bocado es una invitación a quedarse.': 'At the heart of Mercedes is the oven, where patience for the craft of dough meets the recipe nobody touches. Every loaf has its own story: sourdough, slow fermentation and hands that never rush time. From the crisp crust to the soft crumb, each bite is an invitation to stay.',
    'Pan salado y empanadas': 'Savoury bread & empanadas', 'Empanada de queso': 'Cheese empanada',
    'Pan sarnita': 'Sarnita bread', 'relleno de queso': 'cheese filled', 'Pan especial de la casa': 'House special bread',
    'Pan de quinua o cañihua': 'Quinoa or cañihua bread', 'unidad': 'each', 'Pan de trigo o pan rosca': 'Wheat bread or rosca',
    'Tortas y café': 'Cakes & coffee', 'Torta': 'Cake', 'porción': 'slice', 'Torta entera': 'Whole cake',
    'a pedido, 15 a 20 personas': 'to order, serves 15–20', 'desde S/ 90': 'from S/ 90',
    'Café americano': 'Americano', 'Combo puneño': 'Puno combo', 'jugo y panqueque de frutas': 'juice and fruit pancake',
    'Precios referenciales en soles, Jr. Arequipa 144, Puno. Los combos están tomados de nuestras promociones; el resto se confirma en tienda.': 'Reference prices in soles, Jr. Arequipa 144, Puno. Combos are from our running promotions; everything else is confirmed in store.',
    'EL PANETÓN': 'THE PANETTONE',
    'En el mundo dulce de Mercedes, el panetón es el que más se espera. La misma masa madre de siempre, fruta confitada de verdad y una miga que solo da la fermentación lenta. Se hornea por temporada y se vende por encargo: cada diciembre, media Puno pasa por Jr. Arequipa 144 a recoger el suyo.': 'In the sweet world of Mercedes, the panettone is the one everyone waits for. The same sourdough as always, real candied fruit and a crumb that only slow fermentation gives. It is baked in season and sold to order: every December half of Puno comes by Jr. Arequipa 144 to pick theirs up.',
    'Había una vez': 'Once upon a time', 'una vez una vez': 'a time a time',
    'Capítulo 01': 'Chapter 01', 'Los orígenes': 'The beginnings',
    'Capítulo 02': 'Chapter 02', 'La segunda generación, nosotros': 'The second generation, us',
    'Lo que dice Puno': 'What Puno says', 'de 5 · 182 reseñas en Google': 'of 5 · 182 reviews on Google',
    'Ver las reseñas en Google': 'Read the reviews on Google',
    'Las empanadas de queso son las mejores de Puno, así de simple. Vengo desde que era chico y el sabor no ha cambiado nunca.': 'The cheese empanadas are the best in Puno, plain and simple. I have been coming since I was a kid and the taste has never changed.',
    'Pedí una torta para el cumpleaños de mi hija y quedó hermosa. Atienden con mucho cariño, se nota que llevan 34 años en esto.': 'I ordered a cake for my daughter’s birthday and it was beautiful. They look after you with real care — you can tell they have been at this for 34 years.',
    'El pan de cañihua recién horneado los sábados por la mañana no tiene comparación. Un clásico de Jr. Arequipa.': 'The cañihua bread fresh out of the oven on Saturday mornings has no equal. A Jr. Arequipa classic.',
    'Muy rico todo, mi favorito es el pan sarnita con queso. A veces hay cola los fines de semana pero vale la pena.': 'Everything is delicious; my favourite is the sarnita bread with cheese. There is a queue at weekends but it is worth it.',
    'Compro aquí desde que abrieron en el 92. Mercedes es parte de la familia de Puno.': 'I have been buying here since they opened in ’92. Mercedes is part of the family of Puno.',
    'El combo puneño de la tarde es mi costumbre de los jueves. Siempre el mismo trato, siempre la misma calidad.': 'The afternoon Puno combo is my Thursday habit. Always the same welcome, always the same quality.',
    'Sabores compartidos': 'Shared flavours',
    'Síguenos en Facebook y comparte tus fotos con el hashtag #LosPastelesDeMercedes.': 'Follow us on Facebook and share your photos with #LosPastelesDeMercedes.',
    'Pastelería, panadería y café en Puno desde 1992. Jr. Arequipa 144, el mismo lugar de siempre.': 'Bakery, pastry shop and café in Puno since 1992. Jr. Arequipa 144, the same place as always.',
    'Dónde': 'Where', 'Puno 21001, Perú': 'Puno 21001, Peru', 'Contacto': 'Contact',
    'Ver la carta': 'See the menu', 'Haz tu pedido': 'Place your order',
    '© 2026 Mercedes Pastelería Café. Puno.': '© 2026 Mercedes Bakery & Café. Puno.', 'Desde 1992.': 'Since 1992.',
    'Cómo me hubiera gustado ser empanada de queso.': 'How I wish I had been a cheese empanada.',
    'Síguenos': 'Follow us', 'Idioma': 'Language',
  };

  const ZH = {
    'Mercedes Pastelería Café — Puno, desde 1992': '梅赛德斯烘焙咖啡馆 — 普诺，始于1992年',
    'Arraigada en la tradición del pan de Puno, Mercedes junta desde 1992 el olor del horno de la mañana con las tortas de los días que se recuerdan.': '扎根于普诺的面包传统，自1992年起，梅赛德斯将清晨烤炉的香气与值得铭记的日子里的蛋糕融为一体。',
    'El oficio del pan': '面包的手艺',
    'Con paciencia y una receta que no se toca, cada mañana sale pan que no es solo comida: es el sabor con el que Jr. Arequipa despierta desde 1992.': '凭着耐心和从不更改的配方，每天清晨出炉的面包不只是食物：自1992年起，它就是阿雷基帕街醒来的味道。',
    'Dulces que se recuerdan': '令人难忘的甜点',
    'Las tortas de Mercedes acompañan cumpleaños, quinces y matrimonios de Puno. Cada una se arma para un día que la familia va a recordar.': '梅赛德斯的蛋糕陪伴着普诺的生日、成人礼和婚礼。每一个都是为一个家庭会铭记的日子而做。',
    'Café y conversación': '咖啡与闲谈',
    'Además del olor que sale a la calle, acá hay una mesa donde quedarse. Entra, siéntate y tómate tu tiempo: del resto nos encargamos nosotros.': '除了飘到街上的香气，这里还有一张可以坐下来的桌子。进来，坐下，慢慢享用，其余的交给我们。',
    'Estamos aquí para ti': '我们在这里等你',
    'Empanadas,': '馅饼，', 'pan,': '面包，', 'tortas,': '蛋糕，', 'café': '咖啡', 'y mucho más': '以及更多',
    '«Los esperamos con los brazos abiertos, nuevos productos y la calidad de siempre.»': '「我们张开双臂等待您，带着新产品和一如既往的品质。」',
    'Julio Castro': '胡利奥·卡斯特罗', 'fundador, 1992': '创始人，1992年', 'Desde 1992': '始于1992年',
    '34 años dando sabor a las familias de Puno': '34年来为普诺的家庭带来味道',
    'Una sola tienda, un solo barrio y la misma receta de siempre. Lo que sale del horno a las seis de la mañana es lo mismo que salía el primer día.': '一家店，一个街区，始终如一的配方。清晨六点出炉的，与第一天出炉的别无二致。',
    'El obrador': '作坊', 'La hornada de las seis': '六点的那一炉', 'El mostrador': '柜台',
    'LA CARTA': '菜单',
    'En el corazón de Mercedes está el horno, el lugar donde la paciencia por el oficio de la masa se encuentra con la receta que no se toca. Cada pan tiene su propia historia: masa madre, fermentación lenta y manos que no apuran el tiempo. De la corteza crujiente a la miga suave, cada bocado es una invitación a quedarse.': '烤炉是梅赛德斯的心脏，在这里，对面团手艺的耐心遇上从不更改的配方。每一个面包都有自己的故事：天然酵种、缓慢发酵，以及从不催促时间的双手。从酥脆的外皮到柔软的内里，每一口都是留下来的邀请。',
    'Pan salado y empanadas': '咸面包与馅饼', 'Empanada de queso': '芝士馅饼',
    'Pan sarnita': '萨尼塔面包', 'relleno de queso': '芝士馅', 'Pan especial de la casa': '本店特色面包',
    'Pan de quinua o cañihua': '藜麦或卡尼瓦面包', 'unidad': '每个', 'Pan de trigo o pan rosca': '小麦面包或环形面包',
    'Tortas y café': '蛋糕与咖啡', 'Torta': '蛋糕', 'porción': '一块', 'Torta entera': '整只蛋糕',
    'a pedido, 15 a 20 personas': '预订，15至20人份', 'desde S/ 90': '90索尔起',
    'Café americano': '美式咖啡', 'Combo puneño': '普诺套餐', 'jugo y panqueque de frutas': '果汁与水果松饼',
    'Precios referenciales en soles, Jr. Arequipa 144, Puno. Los combos están tomados de nuestras promociones; el resto se confirma en tienda.': '价格以索尔计，仅供参考。地址：普诺阿雷基帕街144号。套餐取自现行优惠，其余以店内为准。',
    'EL PANETÓN': '潘妮托尼',
    'En el mundo dulce de Mercedes, el panetón es el que más se espera. La misma masa madre de siempre, fruta confitada de verdad y una miga que solo da la fermentación lenta. Se hornea por temporada y se vende por encargo: cada diciembre, media Puno pasa por Jr. Arequipa 144 a recoger el suyo.': '在梅赛德斯的甜点世界里，潘妮托尼是最令人期待的。一如既往的天然酵种、真正的蜜饯水果，以及只有缓慢发酵才能带来的柔软内里。它按季节烘焙、凭订单出售：每年十二月，半个普诺的人都会来阿雷基帕街144号取走自己的那一只。',
    'Había una vez': '很久很久以前', 'una vez una vez': '很久 很久',
    'Capítulo 01': '第一章', 'Los orígenes': '起源',
    'Capítulo 02': '第二章', 'La segunda generación, nosotros': '第二代，我们',
    'Lo que dice Puno': '普诺人怎么说', 'de 5 · 182 reseñas en Google': '/ 5 · 谷歌182条评价',
    'Ver las reseñas en Google': '在谷歌查看评价',
    'Las empanadas de queso son las mejores de Puno, así de simple. Vengo desde que era chico y el sabor no ha cambiado nunca.': '芝士馅饼是普诺最好的，就这么简单。我从小就来，味道从未变过。',
    'Pedí una torta para el cumpleaños de mi hija y quedó hermosa. Atienden con mucho cariño, se nota que llevan 34 años en esto.': '我为女儿的生日订了一个蛋糕，非常漂亮。他们招待得很用心，看得出来做了34年。',
    'El pan de cañihua recién horneado los sábados por la mañana no tiene comparación. Un clásico de Jr. Arequipa.': '周六清晨刚出炉的卡尼瓦面包无与伦比。阿雷基帕街的经典。',
    'Muy rico todo, mi favorito es el pan sarnita con queso. A veces hay cola los fines de semana pero vale la pena.': '一切都很美味，我最喜欢芝士萨尼塔面包。周末有时要排队，但很值得。',
    'Compro aquí desde que abrieron en el 92. Mercedes es parte de la familia de Puno.': '自1992年开业起我就在这里买。梅赛德斯是普诺大家庭的一部分。',
    'El combo puneño de la tarde es mi costumbre de los jueves. Siempre el mismo trato, siempre la misma calidad.': '下午的普诺套餐是我每周四的习惯。始终如一的招待，始终如一的品质。',
    'Sabores compartidos': '分享的味道',
    'Síguenos en Facebook y comparte tus fotos con el hashtag #LosPastelesDeMercedes.': '在脸书关注我们，并用话题标签 #LosPastelesDeMercedes 分享你的照片。',
    'Pastelería, panadería y café en Puno desde 1992. Jr. Arequipa 144, el mismo lugar de siempre.': '自1992年起在普诺经营的烘焙坊与咖啡馆。阿雷基帕街144号，始终在原地。',
    'Dónde': '地址', 'Jr. Arequipa 144': '阿雷基帕街144号', 'Puno 21001, Perú': '秘鲁 普诺 21001',
    'Contacto': '联系', 'Ver la carta': '查看菜单', 'Haz tu pedido': '立即订购',
    '© 2026 Mercedes Pastelería Café. Puno.': '© 2026 梅赛德斯烘焙咖啡馆 · 普诺', 'Desde 1992.': '始于1992年。',
    'Cómo me hubiera gustado ser empanada de queso.': '真希望我生来就是一个芝士馅饼。',
    'Síguenos': '关注我们', 'Idioma': '语言',
  };

  const DICCIONARIOS = { es: null, en: EN, zh: ZH };
  const ETIQUETAS = { es: 'ES', en: 'EN', zh: '中文' };


  /* -------------------------------------------------------------------------
     EL MANIFIESTO Y LA CITA SE PARTEN EN PALABRAS
     main.js convierte cada palabra en un <span class="rev"> para encenderlas
     una por una al pasar el scroll. Por eso el recorrido de nodos de texto ve
     palabras sueltas y no encontraba la frase en el diccionario: el manifiesto
     se quedaba en español. Se tratan como UNA unidad — se lee la frase entera,
     se traduce y se vuelve a partir, conservando cuáles ya estaban encendidas.
     ------------------------------------------------------------------------- */
  const partidos = [...document.querySelectorAll('[data-revelar]')].map(el => ({
    el, es: el.textContent.replace(/\s+/g, ' ').trim()
  }));

  function repartir(el, texto) {
    const encendidas = el.querySelectorAll('.rev.on').length;
    const total = el.querySelectorAll('.rev').length;
    const razon = total ? encendidas / total : 1;
    const palabras = texto.split(' ');
    el.textContent = '';
    palabras.forEach((p, i) => {
      const s = document.createElement('span');
      s.className = 'rev';
      s.textContent = p + (i < palabras.length - 1 ? ' ' : '');
      if (i < Math.round(razon * palabras.length)) s.classList.add('on');
      el.appendChild(s);
    });
  }

  // Se memoriza el español de cada nodo UNA sola vez, al cargar.
  const nodos = [];
  const paseador = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const p = n.parentElement;
      if (!p || ['SCRIPT', 'STYLE', 'SVG'].includes(p.tagName)) return NodeFilter.FILTER_REJECT;
      if (p.closest('[data-sin-traducir]')) return NodeFilter.FILTER_REJECT;
      if (p.closest('[data-revelar]')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  let n; while ((n = paseador.nextNode())) nodos.push({ nodo: n, es: n.nodeValue });

  let actual = 'es';
  function aplicar(idioma) {
    const d = DICCIONARIOS[idioma];
    for (const { nodo, es } of nodos) {
      if (!d) { nodo.nodeValue = es; continue; }
      const clave = es.trim().replace(/\s+/g, ' ');
      const t = d[clave];
      nodo.nodeValue = t ? es.replace(clave, t) : es;
    }
    document.documentElement.lang = idioma === 'zh' ? 'zh-Hans' : (idioma === 'en' ? 'en' : 'es-PE');
    document.documentElement.classList.toggle('en-chino', idioma === 'zh');
    actual = idioma;
    // los bloques partidos en palabras se rearman con su traducción
    for (const { el, es } of partidos) {
      const t = d ? d[es] : null;
      repartir(el, t || es);
    }
    document.querySelectorAll('[data-idioma]').forEach(b => {
      b.setAttribute('aria-current', b.dataset.idioma === idioma ? 'true' : 'false');
    });
    try { localStorage.setItem('idioma', idioma); } catch (e) {}
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-idioma]');
    if (!b) return;
    e.preventDefault();
    aplicar(b.dataset.idioma);
  });

  // El giro de un clic: ES → EN → 中文 → ES
  const orden = ['es', 'en', 'zh'];
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-girar-idioma]')) return;
    e.preventDefault();
    aplicar(orden[(orden.indexOf(actual) + 1) % orden.length]);
  });

  try {
    const guardado = localStorage.getItem('idioma');
    if (guardado && DICCIONARIOS.hasOwnProperty(guardado) && guardado !== 'es') aplicar(guardado);
  } catch (e) {}
  window.ETIQUETAS_IDIOMA = ETIQUETAS;
})();
