// VibeForge | A client-side walkthrough. No camera capture or external writes.
(() => {
  if (customElements.get('vf-operations')) return;
  const base = document.currentScript.src;
  const asset = name => new URL(name, base).href;
  const archiveLicense = asset('Archive-LICENSE.txt');
  const codes = asset('VibeForge-Codes.pdf');
  const photo = asset('vision-scenes.webp');
  const text = {
    ru: {
      title:'Компьютерное зрение', accent:'для бизнеса',
      intro:'Свяжем камеры, сканеры и вашу систему учёта. Покажем на примере склада, как заметить ошибку до отгрузки.',
      tryTitle:'Попробуйте сами', tryHint:'Выберите отрасль и пройдите один рабочий сценарий на учебных данных.',
      tabs:'Выберите отрасль', flows:'Операция', labels:'Разметка', demo:'Демо', gap:'Пусто', missing:'Без крышки',
      log:'Журнал операций', reset:'Начать заново', csv:'Скачать CSV', noEvents:'Здесь появятся действия сотрудника и изменения в учёте.',
      details:'Детали операции', time:'Время', flow:'Операция', event:'Событие', contact:'Обсудить задачу',
      note:'Сценарии на тестовых данных. Кадры сгенерированы, разметка подготовлена вручную.',
      pilot:'На ваших записях проверим ракурс, освещение и точность подсчёта.',
      scan:'Ввести код', enter:'Проверить', close:'Закрыть', code:'Штрихкод коробки',
      invalid:'Код не входит в список коробок этого документа. Остаток не изменился.',
      duplicate:'Эту коробку уже учли. Повторный скан не меняет количество.',
      reader:'Введите код или используйте сканер в режиме клавиатуры. Подтвердите клавишей Enter.',
      review:'К проверке на линии', done:'Завершено', original:'Исходный кадр',
      sectors:[
        {
          name:'Склад'
        },
        {
          name:'Магазин', modes:['Выкладка','Заказ поставщику'],frame:'Стеллаж 04',
          alt:'На стеллаже два пустых участка, один на средней полке и один на нижней.',
          chain:[
            ['camera','Камера в зале','Отмечает пустой участок, если товар не появляется несколько минут. Планограмма подсказывает, какой товар здесь должен стоять.'],
            ['barcode','Касса и сканер','Продажи с кассы помогают рассчитать спрос. Сотрудник сверяет код товара при переносе из подсобки в зал.'],
            ['database','Товарный учёт','Если товар есть в подсобке, сотрудник получает задание. Если запас исчерпан, закупщик видит заявку поставщику.']
          ],
          benefit:'Магазин быстрее пополняет полки и не заказывает то, что уже есть в подсобке.'
        },
        {
          name:'Производство', modes:['Контроль линии','Учёт партии'],frame:'Линия 03',
          alt:'Пять бутылок сока на конвейере. На третьей бутылке нет крышки.',
          chain:[
            ['camera','Камера над линией','На участке перед упаковкой проверяет наличие крышки на каждой бутылке. Ракурс и скорость съёмки подбираем под конвейер.'],
            ['barcode','Сканер партии','Связывает кадр с кодом партии, линией и сменой. Оператор получает фото конкретной бутылки и подтверждает отбор.'],
            ['database','Журнал качества и 1С','Разделяет годную продукцию и изделия на доработке. Мастер может проверить, на какой линии и в какую смену возникла проблема.']
          ],
          benefit:'Оператор убирает открытую бутылку до упаковки, а мастер видит причину потерь по каждой партии.'
        },
        {
          name:'Парковка', modes:['Въезд','Выезд'],frame:'Сектор АВ',
          alt:'На парковке двенадцать мест. Два свободны в первом ряду и три во втором.',
          chain:[
            ['camera','Камера над рядами','Проверяет занятость каждого места по заданной разметке. Для подсчёта не нужно распознавать лица или номера машин.'],
            ['ticket','Талон и оплата','При въезде система закрепляет место за талоном. При выезде считывает код, рассчитывает время стоянки и сверяет оплату.'],
            ['database','Табло и отчёт смены','Водитель видит доступные места по рядам. Администратор видит загрузку и оплату по каждому талону.']
          ],
          benefit:'Водители быстрее находят место, а администратор видит занятость и оплату в одном окне.'
        }
      ]
    },
    en: {
      title:'Computer vision', accent:'for your business',
      intro:'Connect your cameras and scanners to your inventory system. See how to catch a mistake before a shipment leaves.',
      tryTitle:'Try it yourself', tryHint:'Choose an industry and walk through a task using sample data.',
      tabs:'Select an industry',flows:'Operation',labels:'Highlights',demo:'Demo',gap:'Empty',missing:'Cap missing',
      log:'Activity log',reset:'Start over',csv:'Download CSV',noEvents:'Staff actions and inventory changes will appear here.',
      details:'Operation details',time:'Time',flow:'Operation',event:'Event',contact:'Discuss your project',
      note:'Demo data, AI-generated scenes and hand-drawn highlights.',
      pilot:'We test the angle, lighting and counting accuracy on your footage.',
      scan:'Enter code',enter:'Check',close:'Close',code:'Box barcode',
      invalid:'This code is not on this document. Inventory is unchanged.',
      duplicate:'Already counted. Scanning a box twice does not change the total.',
      reader:'Type a code or use a scanner in keyboard mode. Press Enter to submit.',
      review:'Go to line checks',done:'Complete',original:'Original frame',
      sectors:[
        {
          name:'Warehouse'
        },
        {
          name:'Retail',modes:['Restocking','Reordering'],frame:'Shelf 04',
          alt:'Two empty sections on separate shelves of a grocery display.',
          chain:[
            ['camera','Store camera','Flags gaps that stay empty for several minutes. A shelf plan identifies the product normally displayed in each space.'],
            ['barcode','Checkout and scanner','Sales data informs demand forecasts. Staff can verify the product code when moving stock from the back room.'],
            ['database','Inventory system','If units are in the back room, staff get a restocking task. If stock runs out, buyers receive a draft order.']
          ],
          benefit:'Store teams can fill shelves sooner and avoid ordering items already in the back room.'
        },
        {
          name:'Production',modes:['Line inspection','Batch record'],frame:'Line 03',
          alt:'Five bottles on a conveyor. The third bottle is missing a cap.',
          chain:[
            ['camera','Camera over the line','Checks for a cap on every bottle before packing. Camera angle and frame rate depend on conveyor speed.'],
            ['barcode','Batch scanner','Links the frame to the batch code, line and shift. The operator sees which bottle to remove and confirms the action.'],
            ['database','Quality log and ERP','Separates finished units from rework. Supervisors can trace each issue to a particular line and shift.']
          ],
          benefit:'Operators catch an open bottle before packing and supervisors can trace losses by batch.'
        },
        {
          name:'Parking',modes:['Entry','Exit'],frame:'Zone AB',
          alt:'Twelve parking bays with two spaces available in the first row and three in the second.',
          chain:[
            ['camera','Overhead camera','Checks each marked parking bay. Counting available spaces does not require face or licence plate recognition.'],
            ['ticket','Ticket and payment','Assigns a bay to a ticket at entry. At exit the ticket code links the stay to the fee and payment status.'],
            ['database','Sign and shift report','Drivers see available spaces in each row. Staff can check occupancy and payments against each ticket.']
          ],
          benefit:'Drivers find a space sooner and staff can check occupancy and payment in one place.'
        }
      ]
    }
  };

  const paths = {
    0: '<path d="M3 21V7l9-5 9 5v14H3Zm4 0V10h10v11M7 14h10M7 17.5h10"/>',
    1: '<path d="M3 10 5 4h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM5 13v7h14v-7M10 20v-4h4v4"/>',
    2: '<path d="M3 20V5h4l1 8 6-4v4l7-4v11H3ZM7 17h1m3 0h1m3 0h1"/>',
    3: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 17V7h3a3 3 0 0 1 0 6h-3"/>',
    focus: '<path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3"/><circle cx="12" cy="12" r="4"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'
  };
  const icon = type => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[type]}</svg>`;
  const palette = ['#6affe0', '#ffbd62'];
  // All geometry uses the original coordinates of each 768 × 512 scene.
  function tag(x, y, width, text, alert = 0) {
    return `<g transform="translate(${x},${y})">
      <rect width="${width}" height="34" rx="5" fill="${palette[alert]}" />
      <text x="${width/2}" y="24" fill="#071819" font-size="20" font-weight="800" text-anchor="middle">${text}</text></g>`;
  }
  function frame(x, y, w, h, alert = 0, opacity = .13) {
    const c = palette[alert];
    return `<g stroke="${c}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}" fill-opacity="${opacity}" stroke-width="2.5"/>
      <path d="M${x} ${y+13}v-13h13M${x+w-13} ${y}h13v13M${x+w} ${y+h-13}v13h-13M${x+13} ${y+h}h-13v-13" fill="none" stroke-width="4"/></g>`;
  }
  function annotations(index, t) {
    if (index === 1) return [[403,175,196,126],[123,334,166,125]].map(([x,y,w,h]) =>
      frame(x,y,w,h,1) + tag(x+(w-90)/2,y+(h-34)/2,90,t.gap,1)).join('');
    if (index === 2) return [72,218,496,639].map(x => frame(x-3,67,73,40)).join('') +
      frame(351,60,85,68,1) + `<path d="M394 128v24" stroke="#ffbd62" stroke-width="3"/>` + tag(319,151,150,t.missing,1);
    const bays = [[162,23,111],[500,23,112],[57,310,107],[388,310,109],[616,310,100]];
    return bays.map(([x,y,w]) => frame(x+6,y+6,w-12,159,0,.28) +
      `<g transform="translate(${x+w/2} ${y+86})"><circle r="24" fill="#74ffe0"/><text x="0" y="11" font-weight="800" font-size="31" text-anchor="middle" fill="#08201e">P</text></g>`).join('');
  }
  function picture(i, t, show) {
    const position = ['0% 0%', '100% 0%', '0% 100%', '100% 100%'][i];
    return `<div class="scene" role="img" aria-label="${t.sectors[i].alt}" style="background-position:${position}">
      <svg class="marks" aria-hidden="true" viewBox="0 0 768 512" style="opacity:${show?1:0}">${annotations(i,t)}</svg>
    </div>`;
  }
  Object.assign(paths, {
    camera:'<rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10 6-3v10l-6-3z"/>',
    barcode:'<path d="M3 4v16M6 4v12M10 4v12M12 4v16M16 4v12M18 4v12M21 4v16"/>',
    database:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>',
    ticket:'<path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 0 0 0-4zM14 5v2m0 4v2m0 4v2"/>',
    log:'<path d="M4 7h16M4 12h16M4 17h10"/>',
    reset:'<path d="M3 11a9 9 0 1 1 2 7M3 5v6h6"/>',
    alert:'<path d="M12 8v5m0 3v.2"/><circle cx="12" cy="12" r="9"/>',
    down:'<path d="m6 9 6 6 6-6"/>'
  });
  const fresh = () => ({stage:[0,0], log:[]});
  function scenario(sector, mode, state, t) {
    const ru = t === text.ru;
    const tr = (r,e) => ru ? r : e;
    const [a,b] = state.stage;
    const step = state.stage[mode];
    const flow = (title,detail,code,stats,context,steps,extra={}) => ({
      title,detail,code,stats,context,actions:steps[step],finished:step === steps.length-1,...extra
    });
    if (sector === 1) {
      const available=a===2 ? 0 : 8;
      if(!mode) return flow(
        tr('Вернуть товар на полку','Refill an empty shelf'),
        tr('Камера нашла два пустых участка. По схеме выкладки на средней полке должна быть паста. В подсобке есть восемь пачек.',
           'The camera found two gaps. The shelf plan places pasta in the middle gap. Eight packs are available in the back room.'),
        'SKU-041',[[tr('В подсобке','Back room'),available],[tr('На полке','On shelf'),8-available],[tr('Нужно','To move'),available,!!available]],
        tr('Паста · средняя полка','Pasta · middle shelf'),
        [[tr('Можно пополнить полку без новой закупки. Сотрудник получит фото и номер стеллажа.',
             'Refill from existing stock. The associate gets a photo and shelf number.'),
          tr('Назначить выкладку','Assign restocking'),tr('Задание выдано на 8 пачек пасты.','Restocking task assigned for 8 packs.')],
         [tr('Сотрудник сверил штрихкод SKU-041. Подтвердите перенос восьми пачек из подсобки в зал.',
             'The barcode matches SKU-041. Confirm that eight packs moved to the shelf.'),
          tr('Подтвердить выкладку','Confirm shelf refill'),tr('На полку перенесено 8 пачек. Общий остаток не изменился.','8 packs moved. Total inventory unchanged.')],
         [tr('На полке 8 пачек. Остаток магазина не изменился. Для второго участка откройте «Заказ поставщику».',
             'Eight packs on the shelf. Total stock is unchanged. Open Reordering for the other gap.')]], {warning:!step});
      return flow(
        tr('Рассчитать заказ поставщику','Calculate a supplier order'),
        tr('На нижней полке закончилась фасоль. В подсобке запасов нет. Касса показывает в среднем 12 продаж в день.',
           'The bottom shelf is out of beans and none remain in storage. Checkout data shows 12 sales per day.'),
        'SKU-082',[[tr('В наличии','In stock'),0,true],[tr('Продаж в день','Sales / day'),12],[tr('Заказано','Ordered'),step===2?24:0]],
        tr('Фасоль · нижняя полка','Beans · bottom shelf'),
        [[tr('Нужно покрыть спрос на два дня. Система предложит количество с учётом продаж и остатка.',
             'Prepare a two-day supply based on sales and remaining inventory.'),
          tr('Рассчитать заявку','Calculate order'),tr('Потребность на два дня составила 24 банки.','Two-day demand is 24 cans.')],
         [tr('12 банок в день × 2 дня − 0 в наличии = 24 банки. Закупщик проверяет заявку перед отправкой.',
             '12 cans a day × 2 days − 0 in stock = 24 cans. The buyer reviews the order.'),
          tr('Подтвердить заказ','Approve order'),tr('Оформлен заказ на 24 банки.','Order placed for 24 cans.')],
         [tr('Заказ на 24 банки оформлен. До приёмки товар будет числиться в пути, остаток магазина останется нулевым.',
             '24 cans on order. Stock stays at zero until the delivery is received.')]], {warning:!step});
    }
    if (sector === 2) {
      const sorted=a===2;
      const context=tr('Смена 2 · партия','Shift 2 · batch')+' B-042';
      if (!mode) return flow(
        tr('Контроль на линии розлива','Bottle inspection'),
        tr('Камера проверяет бутылки перед упаковкой. У третьей нет крышки. Сканер привязывает кадр к партии B-042.',
           'A camera checks bottles before packing. The third has no cap. A scanner links the frame to batch B-042.'),
        'QC-003',[[tr('Проверено','Inspected'),5],[tr('С крышкой','Capped'),4],[tr('Без крышки','Uncapped'),1,!sorted]],context,
        [[tr('Предупредите оператора, чтобы открытая бутылка не попала в коробку.',
             'Alert the operator before an open bottle reaches the carton.'),
          tr('Вызвать оператора','Alert operator'),tr('Оператору передан кадр с линии 03.','Frame sent to the line operator.')],
         [tr('Оператор получил фото. Подтвердите, что бутылка № 3 снята с линии и направлена на доработку.',
             'The operator has the photo. Confirm bottle 3 is off the line for rework.'),
          tr('Подтвердить отбор','Confirm removal'),tr('Бутылка № 3 снята с линии.','Bottle 3 removed.')],
         [tr('Одна бутылка направлена на доработку. Четыре можно передать на склад через «Учёт партии».',
             'One bottle set aside for rework. Go to Batch record to book four into stock.')]], {warning:!sorted});
      return flow(
        tr('Выпуск готовой продукции','Post finished goods'),
        tr('Сканер считывает код партии. Система сверяет выпуск с журналом качества, чтобы в готовую продукцию попали только проверенные бутылки.',
           'Scan the batch ID to reconcile production with quality checks. Only cleared units enter finished stock.'),
        'B-042',[[tr('В партии','Batch size'),5],[tr('На доработке','Rework'),sorted?1:0],[tr('На складе','In stock'),b?4:0]],context,
        [[!sorted ? tr('Выпуск приостановлен. Оператор должен подтвердить отбор бутылки без крышки.',
                       'Posting is on hold until the operator confirms removal of the uncapped bottle.')
                 : tr('Одна бутылка на доработке. Подтвердите поступление четырёх годных бутылок на склад.',
                      'One bottle is in rework. Confirm receipt of the four approved bottles.'),
          sorted?tr('Принять 4 бутылки','Receive 4 bottles'):t.review,tr('На склад принято 4 бутылки. Одна на доработке.','4 units posted, 1 in rework.')],
         [tr('На склад зачислены 4 бутылки. В журнале партии осталась запись об одной бутылке на доработке.',
             'Four bottles received. One remains in rework on the batch record.')]], {review:!sorted,warning:!sorted});
    }
    const occupied=7+Number(a===2)-Number(b===2);
    const free=12-occupied-Number(a===1);
    const board=tr('Табло','Sign')+` · A — ${2+Number(b===2)}   /   B — ${3-Number(a>0)}`;
    if (!mode) return flow(
      tr('Направить водителя к месту','Guide a driver to a bay'),
      tr('Камера видит свободные места по рядам. На въезде система выдаёт талон, закрепляет за ним B4 и обновляет табло.',
         'The camera finds free bays by row. A ticket assigns bay B4 to the driver and updates the entrance sign.'),
      'P-148',[[tr('Свободно','Free'),free],[tr('Занято','Occupied'),occupied],[tr('В резерве','Reserved'),Number(a===1)]],board,
      [[tr('Место B4 свободно. После выдачи талона оно станет недоступно для других водителей.',
           'B4 is open. Issuing the ticket reserves it for one driver.'),
        tr('Выдать талон на B4','Issue ticket for B4'),tr('Место B4 зарезервировано.','B4 reserved.')],
       [tr('Талон P-148 выдан. Подтвердите, что автомобиль занял место B4. Второй раз вычитать место не нужно.',
           'Ticket P-148 issued. Confirm the car has parked in B4. Availability will not decrease twice.'),
        tr('Подтвердить парковку','Confirm arrival'),tr('Въезд по талону P-148 подтверждён.','Arrival confirmed for ticket P-148.')],
       [tr('B4 занято. Время въезда записано в талон. Табло показывает актуальное число свободных мест.',
           'B4 is occupied. Entry time recorded. The sign shows current availability.')]]);
    return flow(
      tr('Оплата и освобождение места','Payment and departure'),
      tr('Сканер на выезде считал талон P-127 для места A1. Стоянка длилась 90 минут, тариф — 200 ₸ за каждые 30 минут.',
         'The exit scanner reads ticket P-127 for A1. The stay lasted 90 minutes at ₸200 per 30 minutes.'),
      'P-127',[[tr('Свободно','Free'),free],[tr('Занято','Occupied'),occupied],[tr('Оплачено','Paid'),b?'600 ₸':'0 ₸',!b]],board,
      [[tr('К оплате 600 ₸. Место остаётся занятым, пока автомобиль не уедет.',
           '₸600 due. The bay stays occupied until the vehicle leaves.'),
        tr('Отметить оплату 600 ₸','Record ₸600 payment'),tr('По талону P-127 учтена оплата 600 ₸.','₸600 payment recorded for P-127.')],
       [tr('Оплата подтверждена. После выезда камера проверит, что место A1 свободно.',
           'Payment recorded. Confirm that the camera now sees an empty bay at A1.'),
        tr('Подтвердить выезд','Confirm departure'),tr('Талон P-127 закрыт. A1 свободно.','P-127 closed. A1 freed.')],
       [tr('Талон закрыт. Место A1 снова доступно на табло, оплата вошла в отчёт смены.',
           'Ticket closed. A1 is available on the sign. Payment added to the shift report.')]]);
  }

  // Static detections from the two original photographs. IDs checked on the labels.
  // Each entry contains an ID, a model box and a sticker box in 800 × 600 coordinates.
  const frames=[[["0174", [0.0, 1.4, 141.4, 282.1], [0.0, 181.5, 71.1, 216.3]], ["0176", [139.3, 0.0, 296.0, 276.1], [166.9, 184.7, 245.8, 218.7]], ["0178", [294.8, 0.6, 449.2, 278.2], [305.9, 177.6, 387.1, 211.7]], ["0180", [446.6, 2.1, 601.8, 266.8], [480.7, 174.9, 560.6, 209.0]], ["0182", [590.0, 2.1, 755.7, 267.1], [669.9, 172.7, 749.7, 206.8]], ["0173", [0.4, 279.8, 128.5, 596.5], [0.1, 509.3, 65.8, 545.7]], ["0175", [131.5, 279.4, 291.9, 599.3], [142.2, 503.7, 224.6, 539.8]], ["0177", [295.6, 280.1, 453.3, 598.5], [310.0, 312.5, 391.5, 347.4]], ["0179", [445.6, 268.6, 611.1, 591.6], [482.8, 493.5, 566.5, 529.7]], ["0181", [600.7, 266.6, 771.3, 587.3], [639.6, 476.9, 726.1, 513.6]]], [["0172", [417.4, 0.6, 577.1, 313.3], [428.1, 206.6, 515.0, 242.8]], ["0174", [580.7, 1.5, 746.1, 315.5], [591.2, 211.9, 679.8, 247.6]], ["0171", [421.2, 317.8, 596.8, 597.6], [438.1, 563.3, 531.6, 599.2]], ["0173", [591.1, 318.5, 765.4, 597.8], [609.4, 564.9, 705.5, 599.4]]]];
  const rawPhotos=[asset('camera.jpg'),asset('phone.jpg')];
  const aisleView=asset('aisle-view.png');
  const archiveLink='https://github.com/University-of-Melbourne-Archives/archivetool-box-transcription/tree/9aae1506a1c36b6c5cec2e1646837183580551d1/lib/src/test/resources/SwitchboardTest';
  const frameIds=frames.map(f=>f.map(row=>row[0]));
  const overlap=frameIds[1].filter(id=>frameIds[0].includes(id)).sort();
  const extra=frameIds[1].filter(id=>!frameIds[0].includes(id)).sort();
  const union=include=>[...new Set(include?frameIds.flat():frameIds[0])].sort();
  const expected=Array.from({length:12},(_,i)=>String(171+i).padStart(4,'0'));
  const requested=expected.slice(0,7);
  Object.assign(paths,{
    phone:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    expand:'<path d="M4 9V4h5M15 4h5v5M4 15v5h5m6 0h5v-5"/>',
    cross:'<path d="M5 5l14 14M5 19 19 5"/>',
    inspect:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>'
  });
  const newShelf=()=>({
    include:true, id:'0174', received:false, shipped:false, split:false,
    scans:[new Set(expected.slice(0,-1)),new Set(requested.slice(0,-1))],
    balance:new Set(), log:[], form:false, error:'', compare:false
  });

  const rackCopy={
    ru:{
      title:'Сверка коробок на стеллаже', sub:'Камера смотрит вдоль прохода. Сотрудник снимает на телефон коробки за стойкой.',
      source:'Демо · Секция А-04', cam:'Камера склада', phone:'Телефон', blind:'Слепая зона',
      overview:'Общий план', bayName:'Секция А-04', focus:'Увеличить секцию', sourceBnote:'Полное фото сотрудника. В сверке участвуют четыре коробки у правого края снимка.',
      detailNote:'Реконструкция обзора камеры. Номера взяты из демонстрационного реестра секции А-04.',
      call:'Сравнить этикетки', back:'Закрыть сравнение', cameraCount:'Камера', phoneCount:'Телефон',
      total:'коробок без повторов', shared:'Совпадения', add:'Учесть фото', added:'Фото учтено', only:'Вне обзора камеры',
      info:'0173 и 0174 уже учтены. На фото сотрудника видны ещё две коробки — 0171 и 0172.',
      cameraOnly:'В секции видно 10 из 12 коробок по накладной. Добавьте фото из-за стойки.',
      matching:'Сверяем фото сотрудника с этикеткой из реестра. Совпавший номер учитываем один раз.',
      proof:'Номер на этикетке', sourceA:'Этикетка из реестра', sourceB:'Фото сотрудника', count:'В учёте', picks:'Собрано',
      stage:['Сверка','Приёмка','Отгрузка'], receive:'Перейти к приёмке', record:'Принять 12 коробок',
      post:'Отгрузить', partial:'Согласовать 6 из 7', cancel:'Отменить разделение', expected:'Накладная', order:'Заказ',
      scanner:'Сканер', stock:'Остаток', stockUnit:'кор.', verify:'По фото', committed:'Приход проведён. Все 12 коробок были приняты один раз.',
      confirm:'Коды и количество совпали. Подтвердите приход в учебном журнале.',
      stop:'Сначала примите коробки на склад. До подтверждения приход не записан.',
      need:'В заказе 7 коробок. Код 0177 ещё не считан. Досканируйте его или согласуйте частичную отгрузку.',
      ask:'Разделение согласовано. Отгрузите 6 коробок. Коробка 0177 останется в заказе.',
      packed:'Все семь коробок собраны. Подтвердите отгрузку, чтобы списать их со склада.',
      posted:'Отгрузка проведена', pending:'Коробка 0177 остаётся в открытом заказе.', closed:'Заказ закрыт.',
      one:'Демо уже содержит 11 сканов. Проверьте последнюю коробку перед приёмкой.',
      test:'Пример заполнен частично. Можно сбросить сканы и ввести все коды заново.',
      click:'Считать', next:'К отгрузке', again:'Сбросить сканы', file:'Коды · PDF', captured:'Считан код',
      ledger:'Реестр коробок', both:'Оба кадра', from:'Источник', toScan:'К проверке', stored:'На складе',
      sent:'Отгружено', checked:'Сверено', includeLog:'Фото учтено. 4 коробки, 2 совпадения, 2 новых.', omitLog:'Фото исключено. В сверке остались 10 коробок.',
      after:'После приёмки снимки зафиксированы. Текущий остаток смотрите в реестре.',
      restart:'Сканы этого документа очищены.', splitMsg:'Частичная отгрузка согласована.', cancelled:'Частичная отгрузка отменена.',
      inLog:'Принято в секцию А-04', outLog:'Отгружено из секции А-04', time:'Время', item:'Коробка', condition:'Состояние',
      tech:'О фотографиях и подсчёте', refs:'Исходные снимки', track:'Уникальные коды', close:'Закрыть',
      about:'Общий план прохода создан с помощью ИИ по образцу коробок на архивных фотографиях. Два настоящих снимка стеллажа из University of Melbourne Archives использованы для фото сотрудника и образцов этикеток в реестре.',
      method:'Рамки на общем плане расставлены вручную по краям десяти коробок в секции А-04. Номера взяты из учебного реестра. На двух архивных снимках модель YOLO26n заранее выделила коробки и наклейки. Номера сверены вручную. Система объединяет записи по номеру коробки и исключает повторы. Подсчёт относится к выделенной секции.',
      limits:'Обзор камеры смоделирован. Фото этикеток настоящие. Подключения к камерам и 1С нет.',
      src:'Фото этикеток и модель', paper:'Тестовые штрихкоды',
      footer:'Чтобы проверить точность, начнём с нескольких ваших кадров и ручного пересчёта.',
      benefit:'Кладовщик доснимает только слепую зону. Приёмка, отгрузка и остаток связаны одними номерами коробок.'
    },
    en:{
      title:'Counting boxes from two angles', sub:'The camera looks down the aisle. A staff member photographs the boxes behind the upright.',
      source:'Demo · Bay A-04', cam:'Warehouse camera', phone:'Phone', blind:'Blind spot',
      overview:'Wide view', bayName:'Bay A-04', focus:'Zoom in on bay', sourceBnote:'Full staff photo. Only the four boxes on the right are used for this count.',
      detailNote:'Simulated camera view. IDs come from the sample register for bay A-04.',
      call:'Compare labels', back:'Close comparison',cameraCount:'Camera', phoneCount:'Phone',
      total:'unique boxes', shared:'Duplicates', add:'Include photo', added:'Photo included', only:'Outside camera view',
      info:'Boxes 0173 and 0174 appear twice. Only 0171 and 0172 are new in the phone photo.',
      cameraOnly:'Ten of the 12 expected boxes are visible. Include the photo from behind the upright.',
      matching:'Match the phone photo to the label on file. Each matching box ID counts once.',
      proof:'Label ID', sourceA:'Label on file',sourceB:'Staff photo',count:'Recorded', picks:'Picked',
      stage:['Reconcile','Receive','Ship'],receive:'Review receipt',record:'Receive 12 boxes',
      post:'Ship',partial:'Approve 6 of 7',cancel:'Cancel split',expected:'Expected',order:'Ordered',
      scanner:'Scanned',stock:'On hand',stockUnit:'boxes',verify:'In photos',committed:'Receipt posted. Each of the 12 boxes was added once.',
      confirm:'All box IDs and quantities match. Confirm the receipt in the demo ledger.',
      stop:'Receive the boxes before shipping. No inventory has been posted yet.',
      need:'Seven boxes ordered. Box 0177 still needs a scan. Scan it now or approve a partial shipment.',
      ask:'Split approved. Ship six boxes now and keep box 0177 on the open order.',
      packed:'All seven boxes picked. Confirm the shipment to update inventory.',
      posted:'Shipment posted',pending:'Box 0177 remains on the open order.',closed:'Order fulfilled.',
      one:'Eleven scans have already been recorded in this demo. Check the last box before confirming.',
      test:'This example is partially filled. Clear scans to start again.',
      click:'Scan',next:'Go to shipping',again:'Clear scans',file:'Codes · PDF',captured:'Scanned ID',
      ledger:'Box register',both:'Both views',from:'Source',toScan:'To verify',stored:'In stock',
      sent:'Shipped',checked:'Verified',includeLog:'Photo included. Four visible, two shared, two new.',omitLog:'Photo excluded. Ten visible boxes left.',
      after:'Photos stay fixed after receipt. The register shows current stock.',
      restart:'Scans cleared for this document.',splitMsg:'Split shipment approved.',cancelled:'Split shipment cancelled.',
      inLog:'Received in bay A-04',outLog:'Shipped from bay A-04',time:'Time',item:'Box',condition:'Status',
      tech:'Photo sources and counting method',refs:'Original photos',track:'Unique IDs',close:'Close',
      about:'The high-angle view is an AI reconstruction based on the cartons in the source photos. Two real photos from the University of Melbourne Archives supply the staff photo and the reference labels in the sample register.',
      method:'The ten outlines on the wide view are drawn by hand for bay A-04. IDs come from the demo register. A YOLO26n model previously located boxes and labels in both original photos. The IDs were checked manually. The demo combines box IDs within the selected bay and excludes duplicates.',
      limits:'Simulated camera view and stock movements. Real label photos. No live camera or ERP connection.',
      src:'Label photos and model',paper:'Test barcodes',
      footer:'We can test accuracy on your own footage against a manual count.',
      benefit:'Staff only photograph the blind spot. Each box ID links the receipt, shipment and remaining inventory.'
    }
  };

  function region(n,id){
    // Use the original full resolution image for both magnified labels.
    const [x,y,r,b]=frames[n].find(row=>row[0]===id)[2];
    return `<svg viewBox="${x} ${y} ${r-x} ${b-y}" role="img" aria-label="${id}"><image width="800" height="600" href="${rawPhotos[n]}"/></svg>`;
  }
  // The oblique view is a reconstruction. The 3 × 6 grid follows the
  // projected edges of the two rows. IDs refer to the demo register.
  const grid = [
    [[1036,192],[1104,210],[1182,230],[1265,251],[1350,274],[1459,301]],
    [[1028,368],[1096,394],[1168,424],[1246,456],[1329,492],[1422,529]],
    [[1021,533],[1085,570],[1152,615],[1225,656],[1304,703],[1392,752]]
  ];
  function rackOverlay(detail,include,w){
    const faces=frames[0].map(([id],i)=>{
      const row=Math.floor(i/5),col=i%5;
      const points=[grid[row][col],grid[row][col+1],grid[row+1][col+1],grid[row+1][col]];
      const center=[0,1].map(axis=>points.reduce((acc,p)=>acc+p[axis]/4,0));
      const inset=points.map(p=>p.map((v,j)=>Math.round(v*.95+center[j]*.05)).join(',')).join(' ');
      const color=include&&overlap.includes(id)?'#ffcb68':'#64ffe0';
      const [cx,cy]=center;
      return `<g><polygon points="${inset}" fill="${color}" fill-opacity=".14" stroke="${color}" stroke-width="${detail?2.5:4}" stroke-linejoin="round"/>
        ${detail?`<g transform="translate(${cx} ${cy})"><rect x="-27" y="-15" width="54" height="30" rx="5" fill="${color}"/><text text-anchor="middle" y="6.5" font-size="18" font-weight="800" fill="#032126">${id}</text></g>`:''}</g>`;
    }).join('');
    return faces+(detail?'':`<g>
      <path d="M979 406 837 548H711" stroke="#a1e8ff" stroke-width="4" fill="none"/>
      <circle cx="979" cy="406" r="21" fill="#79d3ff" fill-opacity=".25"/><circle cx="979" cy="406" r="11" fill="#94e4ff" stroke="#062536" stroke-width="4"/>
      <rect x="316" y="507" width="402" height="82" rx="14" fill="#041822" fill-opacity=".94" stroke="#98deff" stroke-width="2"/>
      <g transform="translate(348 524)" fill="none" stroke="#94e4ff" stroke-width="4"><rect width="28" height="47" rx="5"/><path d="M10 40h8"/></g>
      <text x="399" y="561" font-weight="750" fill="#bcecff" font-size="36">${w.blind}${include?'  +'+extra.length:''}</text>
    </g>`);
  }

  function phoneOverlay(){
    return frames[1].map(([id,[l,t,x,y]])=>{
      const repeat=overlap.includes(id);
      const c=repeat?'#ffca70':'#89dcff';
      const tx=(x+l)/2,ty=t+(y-t)*.46;
      return `<g>
        <rect x="${l+4}" y="${t+4}" width="${x-l-8}" height="${y-t-8}" rx="6" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="4"/>
        <rect x="${tx-44}" y="${ty-22}" width="88" height="44" rx="7" fill="${c}"/>
        <text x="${tx}" y="${ty+10}" fill="#051c20" font-weight="800" font-size="27" text-anchor="middle">${id}</text>
      </g>`;
    }).join('');
  }
  // Reserve space immediately for normal page navigation. Fetch the rack images
  // only when the section is close to the viewport, including direct #vision links.
  const lazyFrames = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const image = entry.target;
      image.setAttribute('href', image.dataset.src);
      lazyFrames.unobserve(image);
    }
  }, {rootMargin:'1000px 0px'}) : null;

  function capture(kind,r,show,w,delay=false){
    const phone=kind==='phone', detail=kind==='bay';
    const box=phone?'412 0 352 600':detail?'916 122 636 680':'0 0 1672 941';
    const src=phone?rawPhotos[1]:aisleView;
    const alt=phone?w.sourceB:detail?w.focus:w.overview;
    return `<svg class="take" viewBox="${box}" role="img" aria-label="${alt}">
      <image width="${phone?800:1672}" height="${phone?600:941}" ${delay && lazyFrames ? "data-src" : "href"}="${src}"/>
      <g class="marks" opacity="${show?1:0}">${phone?phoneOverlay():rackOverlay(detail,r.include,w)}</g>
    </svg>`;
  }
  function cameraGraphic(n,r,show,w){
    const inactive=n&&!r.include;
    return `<article class="feed ${n?'hand':'wide'} ${inactive?'off':''}">
      <div class="feedTitle">${icon(n?'phone':'camera')}<span>${n?w.phone:w.cam}</span><strong>${frames[n].length}</strong></div>
      <div class="viewer">
        <button class="footage" data-rack="full${n}" aria-label="${n?w.sourceB:w.overview}" type="button">
          ${capture(n?'phone':'wide',r,show,w,true)}
          ${n?'':`<span class="osd"><i></i>CAM 04 &nbsp; 09:41:12</span>`}
          <span class="enlarge">${icon('expand')}</span>
        </button>
        ${n?'':`<button class="bayZoom" data-rack="bay" type="button">${icon('inspect')}${w.focus}</button>`}
      </div>
    </article>`;
  }
  function enlarge(host,kind){
    const dlg=host.shadowRoot.querySelector('.zoom');
    const w=rackCopy[host.lang],wide=kind==='wide',phone=kind==='phone';
    const alt=phone?w.sourceB:wide?w.overview:w.bayName;
    const other=wide?'bay':'full0';
    dlg.dataset.scene=kind;
    dlg.querySelector('strong').textContent=alt;
    dlg.querySelector('.media').innerHTML=phone?`<img src="${rawPhotos[1]}" alt="${alt}">`:capture(kind,host.shelf,host.show,w);
    dlg.querySelector('.change').innerHTML=phone?'':`<button type="button" class="textbtn" data-rack="${other}">${icon(wide?'inspect':'camera')}${wide?w.focus:w.overview}</button>`;
    dlg.querySelector('.explain').textContent=phone?w.sourceBnote:w.detailNote;
    if(!dlg.open) dlg.showModal();
    else dlg.querySelector('.change button')?.focus({preventScroll:true});
  }
  function tabular(r,w){
    return union(r.include).map(id=>{
      const label=overlap.includes(id)&&r.include?w.both:extra.includes(id)?w.phone:w.cam;
      const stock=r.received?(r.balance.has(id)?w.stored:w.sent):r.scans[0].has(id)?w.checked:w.toScan;
      return [id,label,stock];
    });
  }
  function record(r,w){
    return `<details class="inventory"><summary>${icon('barcode')} ${w.ledger} <span>${union(r.include).length}</span> ${icon('down')}</summary>
      <table><thead><tr><th>${w.item}</th><th>${w.from}</th><th>${w.condition}</th></tr></thead>
      <tbody>${tabular(r,w).map(cells=>`<tr>${cells.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`;
  }
  function warehouse(host) {
    const mode=host.mode, r=host.shelf, w=rackCopy[host.lang], t=host.t;
    const lang=host.lang, actual=union(r.include), unique=actual.length;
    const btn=(id,text,main=false,symbol='')=>`<button class="${main?'btn':'textbtn'}" data-rack="${id}" type="button">${symbol?icon(symbol):''}${text}${main&&!symbol?icon('arrow'):''}</button>`;
    const modes=`<div class="modes rackModes" role="group" aria-label="${t.flows}">${w.stage.map((s,i)=>`<button data-rack="mode${i}" aria-pressed="${i===mode}">${s}</button>`).join('')}</div>`;
    const incoming=mode===1, outbound=mode===2;
    const log=host.logs?`<div class="log" id="history">
      <div class="line"><strong>${t.details}</strong>${btn('csv',t.csv+' ↓')}</div>
      ${r.log.length?`<ol>${r.log.map(([tm,doc,task,msg])=>`<li><time>${tm}</time><b>${doc}</b><span>${task} · ${msg}</span></li>`).join('')}</ol>`:`<p>${t.noEvents}</p>`}
    </div>`:'';
    const label=`<div class="proof">
        <div><strong>${w.proof} ${r.id}</strong><p>${w.matching}</p>
          <div class="ids">${overlap.map(id=>`<button aria-pressed="${id===r.id}" data-rack="id${id}">${id}</button>`).join('')}</div>
        </div>
        <div><span>${w.sourceA}</span>${region(0,r.id)}</div><div><span>${w.sourceB}</span>${region(1,r.id)}</div>
      </div>`;
    const metrics=(d)=>`<div class="readouts">${d.map(([key,val,cls])=>`<div class="${cls||''}"><span>${key}</span><b>${val}</b></div>`).join('')}</div>`;
    let card='', actions='', msg='', head='';
    if (!mode){
      head=`<div class="bigTotal"><b>${unique}</b><span>${w.total}</span></div>`;
      card=metrics([[w.cameraCount,frameIds[0].length,'camclr'],[w.phoneCount,'+'+(r.include?frameIds[1].length:0),'phclr'],[w.shared,r.include?'−'+overlap.length:0,'repclr']]);
      msg=r.include?w.info:w.cameraOnly;
      actions=(r.received?btn('mode2',w.next,true):r.include?btn('mode1',w.receive,true):btn('include',w.add,true,'phone'))+
        (r.include?btn('proof',r.compare?w.back:w.call,false,'inspect'):'');
    }else{
      const batch=incoming?expected:requested, scanned=r.scans[mode-1], count=scanned.size;
      const next=batch.find(id=>!scanned.has(id));
      const finished=incoming?r.received:r.shipped;
      const ref=incoming?'IN-1048':'OUT-2107';
      head=`<div class="rackDoc"><b>${ref}</b><span>${w.stock} · ${r.balance.size} ${w.stockUnit}</span></div>`;
      card=metrics([[incoming?w.expected:w.order,batch.length], [incoming?w.verify:w.picks,incoming?unique:count,'phclr'],[incoming?w.scanner: (lang==='ru'?'Осталось':'Pending'),incoming?count:batch.length-count,next?'repclr':'camclr']]);
      if (finished){
        msg=incoming?w.committed:`${w.posted} · ${count}. ${next?w.pending:w.closed}`;
        actions=btn(incoming?'mode2':'mode0',incoming?w.next:w.stage[0],true);
      } else if(outbound&&!r.received){
        msg=w.stop;
        card=metrics([[w.order,requested.length],[w.stock,'0'],[w.picks,'0']]);
        actions=btn('mode1',w.receive,true);
      } else if(!r.include){
        msg=w.cameraOnly;
        actions=btn('include',w.add,true,'phone');
      } else if(r.split){
        msg=w.ask;actions=btn('ship',`${w.post} ${count} ${w.stockUnit}`,true)+btn('revoke',w.cancel);
      } else if(!next){
        msg=incoming?w.confirm:w.packed;
        actions=btn(incoming?'post':'ship',incoming?w.record:`${w.post} ${count} ${w.stockUnit}`,true);
      } else if(r.form){
        msg=t.reader;
        actions=`<form class="form rackForm" autocomplete="off"><div class="inputLine">
          <input aria-label="${t.code}" maxlength="18" inputmode="numeric" placeholder="${next}" required><button class="btn" type="submit">${t.enter}</button>
        </div><p class="error" role="alert">${r.error}</p>
        <div class="line">${btn('clear',w.again)}<a class="textbtn" href="${codes}" download="VibeForge-A04.pdf">${w.file}</a>${btn('form',t.close)}</div></form>`;
      } else {
        msg=outbound && count===6 && next==='0177'?w.need:incoming && count===11 && next==='0182'?w.one:w.test;
        actions=btn('read',w.click+' '+next,true,'barcode')+btn('form',t.scan);
        if(outbound && count===6 && next==='0177') actions+=btn('approve',w.partial,false,'check');
      }
    }
    return `<div class="rack">
      <div class="rackHero">
        <div><h3>${w.title}</h3><p>${w.sub}</p></div><span>${w.source}</span>
      </div>
      <div class="rackGrid">
        <div class="feeds">${cameraGraphic(0,r,host.show,w)}${cameraGraphic(1,r,host.show,w)}</div>
        <div class="summary">${modes}<div aria-live="polite" class="numbers">${head}${card}<p>${msg}</p></div><div class="actions">${actions}</div></div>
      </div>
      <div class="rackLegend">
        <span class="camclr">${w.cameraCount}</span><span class="phclr">${w.only}</span>${r.include?`<span class="repclr">${w.shared} · ${overlap.join(", ")}</span>`:""}
        ${r.received?`<span class="fixed">${w.after}</span>`:`<button type="button" role="switch" data-rack="include" aria-checked="${r.include}" class="toggle">${w.add}<span class="slider"></span></button>`}
      </div>
      ${r.compare&&r.include?label:''}
    </div>
    <div class="tools rackTools"><button class="textbtn" data-rack="logs" aria-expanded="${host.logs}">${icon('log')}${t.log} <span class="cnt">${r.log.length}</span></button>
      ${btn('csv',t.csv,false,'down')}${btn('reset',t.reset,false,'reset')}</div>
    ${log}
    ${record(r,w)}
    <div class="benefit"><strong>${w.benefit}</strong><a class="btn" href="#contact">${t.contact}${icon('arrow')}</a></div>
    <div class="footer"><span>${w.limits}</span><span>${w.footer}</span></div>
    <details class="refs"><summary>${w.tech}</summary><p>${w.about}</p><p>${w.method}</p>
      <p><a target="_blank" href="${archiveLink}" rel="noreferrer">${w.src} · University of Melbourne Archives</a> ·
      © 2026 The University of Melbourne · <a target="_blank" rel="noreferrer" href="${archiveLicense}">AGPL-3.0-or-later</a> ·
      <a href="${codes}" download="VibeForge-A04.pdf">${w.paper}</a></p></details>
    <dialog class="zoom" aria-labelledby="zoomTitle"><div class="line"><strong id="zoomTitle"></strong>${btn('close',w.close,false,'cross')}</div>
      <div class="media"></div><div class="line zoomFoot"><p class="explain"></p><div class="change"></div></div></dialog>`;
  }

  function dispatchShelf(host,key,code=''){
    const r=host.shelf, mode=host.mode, t=host.t,w=rackCopy[host.lang],root=host.shadowRoot;
    const batch=mode===1?expected:requested, scan=r.scans[mode-1]||new Set();
    const doc=['A-04','IN-1048','OUT-2107'][mode];
    const log=msg=>r.log.push([new Date().toLocaleTimeString('en-GB',{hour12:false}),doc,w.stage[mode],msg]);
    const full=batch.every(id=>scan.has(id)),next=batch.find(id=>!scan.has(id));
    const ready=mode===1?!r.received&&r.include:mode===2&&r.received&&!r.shipped&&!r.split;
    let focus=`[data-rack="${key}"]`;
    r.error='';
    if(key.startsWith('mode')){
      host.mode=Number(key.slice(-1));r.form=false;r.compare=false;
    }else if(key==='bay'||key==='full0'||key==='full1'){
      enlarge(host,key==='bay'?'bay':key==='full0'?'wide':'phone');return;
    }else if(key==='close'){
      root.querySelector('dialog').close();return;
    }else if(key==='include'&&!r.received){
      r.include=!r.include;r.form=false;
      log(r.include?w.includeLog:w.omitLog);
    }else if(key==='proof')r.compare=!r.compare;
    else if(key.startsWith('id'))r.id=key.slice(2);
    else if(key==='logs')host.logs=!host.logs;
    else if(key==='form'&&ready){
      r.form=!r.form;
    }else if(key==='clear'&&ready){
      scan.clear();log(w.restart);
    }else if((key==='read'||key==='submit')&&ready&&!full){
      const value=key==='read'?next:code.trim();
      if(!batch.includes(value))r.error=t.invalid;
      else if(scan.has(value))r.error=t.duplicate;
      if(r.error)log(r.error);
      else{
        scan.add(value);
        log(w.captured+' '+value);
        if(scan.size===batch.length){r.form=false;focus='.rackModes [aria-pressed=true]';}
      }
    }else if(key==='post'&&mode===1&&ready&&full&&expected.every(id=>union(r.include).includes(id))){
      r.received=true;r.balance=new Set(expected);
      log(w.inLog+' · '+r.balance.size+' · '+w.stock+' '+r.balance.size);
    }else if(key==='approve'&&mode===2&&ready&&scan.size===6&&next==='0177'){
      r.split=true;log(w.splitMsg);
    }else if(key==='revoke'&&r.split&&!r.shipped){
      r.split=false;log(w.cancelled);
    }else if(key==='ship'&&mode===2&&r.received&&!r.shipped&&(full||(r.split&&scan.size===6))&&[...scan].every(id=>r.balance.has(id))){
      for(const id of scan)r.balance.delete(id);
      r.shipped=true;
      log(w.outLog+' · '+scan.size+' · '+w.stock+' '+r.balance.size+'. '+(full?w.closed:w.pending));
    }else if(key==='csv'){
      const rows=[[w.item,w.from,w.condition],...tabular(r,w),[],[w.time,'ID',t.flow,t.event],...r.log];
      const blob=new Blob(['\uFEFF',rows.map(row=>row.map(val=>'"'+val.replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);a.download='VibeForge-A04.csv';a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),2000);
      return;
    }else if(key==='reset'){
      host.shelf=newShelf();host.mode=0;host.logs=false;focus='[data-rack="mode0"]';
    }
    const keep=root.querySelector('.inventory')?.open;
    host.render(r.form?'input':focus);
    if(keep&&key!=='reset') root.querySelector('.inventory').open=true;
    if((key==='proof'&&r.compare)||(key==='logs'&&host.logs)){
      root.querySelector(key==='proof'?'.proof':'.log')?.scrollIntoView({block:'nearest',behavior:'instant'});
    }
  }

  const styles=`<style>
    :host {display:block;width:100%;border-bottom:1px solid #22343b;scroll-margin-top:72px;
      color-scheme:dark;--muted:#afc3ca;--ink:#f3f8f9;--line:#233b44;--sea:#8fd4db;--mint:#7aead2;--warm:#ffca80;
      color:var(--ink);font:500 16px/1.5 'VF Manrope',Manrope,Arial,sans-serif;text-align:left;letter-spacing:normal;
      background:radial-gradient(ellipse at 25% 45%,#0f28334f,transparent 65%),#040a0e}
    * {box-sizing:border-box}
    h2,h3,h4,p,ul,ol {margin:0;text-wrap:pretty}
    button,a,input {appearance:none;font:inherit;color:inherit;cursor:pointer;border:0;transition:background-color .18s,color .18s,border-color .18s;-webkit-tap-highlight-color:transparent}
    button {background:transparent;padding:0}
    button:focus-visible,a:focus-visible,input:focus-visible {outline:3px solid #adfff3;outline-offset:3px}
    .wrap {width:min(1180px,calc(100% - 48px));margin:auto;padding:60px 0 66px}
    .icon {width:20px;height:20px;flex:none;vertical-align:middle}
    h2 {font-size:clamp(36px,4.3vw,51px);font-weight:800;line-height:1.12;letter-spacing:-.04em;text-wrap:balance}
    h2 span {color:var(--sea)}
    .lead {font-size:clamp(15px,1.36vw,18px);margin:14px 0 26px;color:var(--muted)}
    .walkthrough {padding-top:32px;scroll-margin-top:80px}
    .walkthrough .tryTitle {font-size:clamp(25px,3.1vw,33px);font-weight:800;line-height:1.15;letter-spacing:-.035em;margin:0}
    .toolbar,.nav,.nav button,.toggle,.actions,.tools,.textbtn,.benefit,.footer,.chips,.photoBar,.meta,.status,.btn,h4,.line,.inputLine,.sub {display:flex;align-items:center}
    .toolbar,.tools,.footer,.photoBar,.meta,.line {justify-content:space-between}
    .toolbar {gap:12px;margin-bottom:16px}
    .nav,.actions {gap:8px}
    .nav button,.toggle {font-size:15px;font-weight:700;gap:10px;white-space:nowrap}
    .nav button {border:1px solid var(--line);background:#0a161c;padding:0 21px;height:46px;border-radius:9px;color:#c2d6da;justify-content:center}
    .nav .icon {color:#90acb5}
    .nav button:hover {border-color:var(--sea);color:white}
    .nav button[aria-pressed=true] {color:#e5fffe;background:#17363d;border-color:#6ebec8}
    .nav [aria-pressed=true] .icon {color:#97f3eb}
    .toggle {font-size:14px;min-height:40px;color:#c8dfe3}
    .slider {width:42px;height:24px;padding:4px;border-radius:20px;background:#475860;transition:background .2s}
    .slider:after {content:"";display:block;background:#e5f2f7;width:16px;height:16px;border-radius:50%;transition:transform .2s}
    [aria-checked=true] .slider {background:var(--sea)}
    [aria-checked=true] .slider:after {transform:translateX(18px);background:#06212a}
    .panel {background:#0a171e;border:1px solid #294650;border-radius:16px;display:grid;grid-template-columns:55% minmax(0,1fr);overflow:hidden}
    .photo {display:flex;flex-direction:column;min-width:0;background:linear-gradient(#10242a,#0a171e)}
    .scene {position:relative;aspect-ratio:3/2;width:100%;background-size:200% 200%;background-image:url("${photo}");background-repeat:no-repeat;overflow:hidden}
    .marks {width:100%;height:100%;position:absolute;display:block;inset:0;pointer-events:none;transition:opacity .25s ease;filter:drop-shadow(0 1px 2px #0015198a)}
    .photoBar {min-height:59px;padding:12px 21px;flex:1;gap:8px;color:var(--muted);font-size:13px;border-top:1px solid var(--line)}
    .photoBar span:first-child,.key {display:flex;align-items:center;gap:9px}
    .photoBar span:first-child {color:#ebfafb;font-weight:700}
    .photoBar .icon,.key {color:var(--sea)}
    .photoBar b {font-size:10px;color:#b0e4e9;border:1px solid #41636b;letter-spacing:.11em;text-transform:uppercase;padding:3px 7px;border-radius:5px}
    .info {padding:clamp(22px,2.15vw,32px);display:flex;flex-direction:column;justify-content:center;border-left:1px solid var(--line);background:linear-gradient(120deg,#10232c,#0a171e)}
    .modes {display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:10px;background:#061217;border:1px solid #253f49}
    .modes button {font-size:14px;font-weight:750;line-height:1.25;min-height:36px;border-radius:6px;color:#aac1ca;padding:6px}
    .modes button:hover {color:white}
    .modes button[aria-pressed=true] {color:#edffff;background:#244750;box-shadow:inset 0 1px 0 #3b616a}
    h3 {font-size:clamp(23px,2vw,29px);letter-spacing:-.035em;line-height:1.17;margin:19px 0 9px;font-weight:800;text-wrap:balance}
    .info p {font-size:clamp(14px,1.1vw,16px);line-height:1.55;color:#c2d3d9}
    .stats {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:19px 0 13px;padding:15px 0;border-top:1px solid #2c4750;border-bottom:1px solid #2c4750}
    .stats div {display:flex;flex-direction:column-reverse;gap:3px;justify-content:flex-end}
    .stats div+div {padding-left:clamp(11px,1.8vw,26px);border-left:1px solid #2c4750}
    .stats dt {font-size:13px;color:#b6cad0;line-height:1.3}
    .stats dd {margin:0;font-weight:800;font-size:29px;line-height:1.1;color:#eefbfa;letter-spacing:-.025em;font-variant-numeric:tabular-nums}
    .stats div:last-child dd,.status .icon {color:var(--mint)}
    .stats .warn dd,.stats div:last-child.warn dd,.status.warn .icon {color:var(--warm)}
    .meta {gap:5px;flex-wrap:wrap;color:#a9ced2;font-weight:700;font-size:13px;line-height:1.3}
    .meta span:first-child {letter-spacing:.045em;white-space:nowrap;font-variant-numeric:tabular-nums}
    .status {align-items:flex-start;gap:9px;margin:17px 0;font-size:14px;color:#eaf1f4;line-height:1.45}
    .status .icon {width:17px;height:17px;margin-top:2px}
    .btn {min-height:44px;padding:11px 17px;gap:12px;background:#a5e2e5;border-radius:8px;text-decoration:none;color:#04181c;font-size:14px;font-weight:800;line-height:1.35;justify-content:center}
    .btn .icon {width:18px;height:18px}
    .btn:hover {background:#c6f5f4}
    .actions {flex-wrap:wrap;gap:9px 16px}
    .textbtn {text-decoration:none;min-height:40px;gap:7px;color:#b8d4db;font-size:13px;font-weight:700}
    .textbtn .icon {width:17px;height:17px}
    .textbtn:hover,.textbtn[aria-expanded=true],.toggle:hover {color:white}
    .done {color:var(--mint);font-size:14px;font-weight:800}
    .tools {gap:12px;margin:7px 0;font-size:13px}
    .tools .icon {color:var(--sea)}
    .cnt {display:inline-block;font-weight:800;padding:0 6px;background:#18353d;color:#c6e4e7;border-radius:5px}
    .form {padding-top:14px;border-top:1px solid #2c4750}
    .inputLine {gap:8px;margin:7px 0}
    .form label {font-size:14px;font-weight:700}
    input {min-width:0;width:100%;background:#061217;border:1px solid #416572;border-radius:8px;color:white;padding:10px 13px;font-size:16px;cursor:text}
    .form p {font-size:13px}
    .form .error {color:var(--warm);margin-top:5px}
    .log {background:#0b1a20;border:1px solid var(--line);border-radius:12px;padding:11px 21px 17px;margin:0 0 24px;font-size:14px}
    .log ol {padding:0;list-style:none}
    .log li {display:grid;grid-template-columns:80px 120px 1fr;gap:12px;margin:6px 0 0;border-top:1px solid var(--line);padding-top:9px}
    .log time,.log p {color:#b5c8cc}
    .log .line {min-height:40px}
    .chain {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:30px;border-top:1px solid var(--line);padding:26px 0 25px}
    .chain article+article {padding-left:26px;border-left:1px solid var(--line)}
    h4 {gap:11px;font-size:17px;font-weight:800;letter-spacing:-.015em}
    h4 .icon {width:22px;height:22px;color:var(--sea)}
    .chain p,.footer {font-size:14px;color:var(--muted);margin-top:10px;line-height:1.55}
    .benefit {justify-content:space-between;gap:24px;border-radius:12px;padding:20px 24px;background:#0d222a;border:1px solid var(--line)}
    .benefit strong {font-size:17px;line-height:1.45;max-width:780px;font-weight:700}
    .benefit .btn {flex:none}
    .footer {gap:8px 20px;flex-wrap:wrap;margin-top:16px;font-size:12px}
    @media (max-width:1150px) {
      .panel {grid-template-columns:52% minmax(0,1fr)}
      .info {padding:18px}
      .nav button {padding:0 16px}
      .photo {justify-content:center}
      .photoBar {max-height:64px}
      .stats {margin:13px 0 12px;padding:12px 0}
      .status {margin:14px 0}
      .stats dd {font-size:26px}
      h3 {margin:14px 0 9px}
      .actions {gap:8px}
      .actions .btn {padding:10px 12px;gap:7px}
    }
    @media(max-width:940px) {
      .wrap {width:min(720px,calc(100% - 44px));padding:50px 0}
      .panel {grid-template-columns:100%}
      .photoBar {min-height:51px}
      .info {padding:23px;border:0}
      .nav button {padding:0 13px;gap:7px;font-size:14px}
      .info p {font-size:15px}
      .toolbar {gap:8px;flex-wrap:wrap}
      .toggle {margin-left:auto}
      .nav {width:100%;display:grid;grid-template-columns:repeat(4,1fr)}
      .chain {grid-template-columns:1fr;gap:20px}
      .chain article+article {padding-left:0;border:none}
      .chain p {margin:5px 0 0 33px}
      .benefit {flex-direction:column;align-items:flex-start;gap:15px}
      .lead {margin:12px 0 20px}
      .toolbar {margin-bottom:5px}
      .actions {gap:12px}
    }
    @media (max-width:690px) {
      .wrap {width:calc(100% - 32px);padding:36px 0}
      h2 {font-size:clamp(25px,7.8vw,36px);letter-spacing:-.045em}
      h2 span {display:block}
      .lead {font-size:15px;line-height:1.44}
      .nav {grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
      .nav button {font-size:clamp(12px,3.6vw,15px);height:41px;padding:0 3px}
      .nav .icon {width:18px;height:18px}
      .toolbar {gap:2px}
      .toggle {font-size:13px}
      .panel {border-radius:12px}
      .photoBar {padding:9px 15px;min-height:46px;font-size:12px;gap:4px}
      .photoBar .icon {width:17px;height:17px}
      .photoBar span:first-child {gap:6px}
      .info {padding:0 15px 17px}
      .modes button {font-size:13px;min-height:38px}
      .stats dt {font-size:12px}
      .stats dd {font-size:24px}
      .stats div+div {padding-left:11px}
      .meta {font-size:12px}
      .info p {font-size:14px}
      .actions {gap:4px 10px}
      .actions .btn {flex:1 1 auto;font-size:13px}
      .textbtn {font-size:12px;gap:6px}
      .log {padding:10px 14px 15px}
      .log li {grid-template-columns:80px 1fr;gap:4px 7px}
      .log li span {grid-column:1/-1}
      .benefit {padding:17px}
      .benefit strong {font-size:16px}
      .benefit .btn {width:100%}
      .chain {padding:22px 0}
      .footer {gap:5px}
    }
    @media (max-width:370px) {
      .photoBar {font-size:11px;padding-inline:10px}
      .photoBar .icon,.tools .icon {display:none}
      .actions .btn {width:100%}
      .stats dt {font-size:11px}
      .stats dd {font-size:22px}
    }
    @media(prefers-reduced-motion:reduce){*,*:after {transition:none!important}}
    .rack {overflow:hidden;border:1px solid #29444d;border-radius:16px;background:#0a181f;--cam:#70f6d6;--ph:#89dcff;--rep:#ffca70}

    .rackHero {padding:18px 23px 0;display:flex;align-items:center;gap:18px;justify-content:space-between}
    .rackHero>span {display:inline-flex;align-items:center;gap:9px;font-size:11px;line-height:1.2;text-transform:uppercase;color:var(--sea);letter-spacing:.1em;font-weight:800;flex-shrink:0}
    .rackHero>span:before {content:"";width:7px;height:7px;background:var(--cam);border-radius:50%}
    .rackHero h3 {margin:0 0 6px;font-size:clamp(22px,2vw,27px);font-weight:800;letter-spacing:-.03em}
    .rackHero p {font-size:15px;color:#b7cbd1}
    .rackGrid {display:grid;grid-template-columns:minmax(0,2.14fr) minmax(350px,1fr);gap:24px;align-items:center;padding:17px 23px 21px}
    .feeds {display:grid;grid-template-columns:minmax(0,3.028fr) minmax(0,1fr);gap:13px}
    .viewer {position:relative}
    .osd,.bayZoom {display:flex;align-items:center;position:absolute;left:11px;gap:7px;border-radius:6px;font-size:12px;font-weight:750;background:#041117d9;color:#ebfffb}
    .osd {font:600 12px/1.1 ui-monospace,monospace;letter-spacing:.02em;top:11px;padding:7px 9px}
    .osd i {width:7px;height:7px;background:#69f5cd;border-radius:100%}
    .bayZoom {bottom:10px;padding:7px 11px;border:1px solid #d6ebed6b;line-height:1.25}
    .bayZoom:hover,.footage:hover .enlarge {background:#153641}
    .bayZoom .icon {width:16px;height:16px;color:var(--cam)}
    .feed:focus-within {border-color:#adfff3}
    .footage:focus-visible,.bayZoom:focus-visible {outline-offset:-3px}
    .feed {min-width:0;overflow:hidden;border-radius:11px;background:#061117;border:1px solid #32505a}
    .feedTitle,.feedInfo,.rackLegend,.bigTotal,.rackDoc,.readouts>div,.ids,.inventory summary {display:flex;align-items:center;gap:9px}
    .feedTitle {padding:9px 13px;min-height:45px;font-weight:750;font-size:14px}
    .feedTitle .icon {color:var(--cam);height:18px}
    .feed+.feed .icon,.feed+.feed .feedTitle strong {color:var(--ph)}
    .feedTitle strong {margin-left:auto;color:var(--cam);font-weight:800;font-size:17px;line-height:1}
    .footage {display:block;width:100%;position:relative}
    svg.take {display:block;width:100%;height:auto}
    .take .marks {opacity:1;position:static}
    .take .marks[opacity="0"] {opacity:0}
    .enlarge {position:absolute;bottom:10px;right:10px;background:#04141bdb;display:grid;place-content:center;width:30px;height:30px;border:1px solid #d6ebed6b;border-radius:7px}
    .enlarge .icon {height:17px;width:17px;color:#fff!important}
    .feedInfo {display:none}
    .off .take {opacity:.42;filter:grayscale(.9)}
    .camclr {--tone:var(--cam)}
    .phclr {--tone:var(--ph)}
    .repclr {--tone:var(--rep)}
    .summary {padding:2px 0;min-width:0}
    .rackModes {grid-template-columns:repeat(3,1fr)}
    .rackModes button {padding:5px 3px;font-size:13px}
    .summary .numbers p {font-size:14px;line-height:1.5;color:#c3d4db;margin:15px 0}
    .bigTotal {margin:16px 0;gap:15px}
    .bigTotal b {font-size:59px;line-height:1;font-weight:800;letter-spacing:-.05em;color:var(--cam);font-variant-numeric:tabular-nums}
    .bigTotal span {font-size:19px;font-weight:750;letter-spacing:-.03em;color:#f3fffe}
    .readouts>div {justify-content:space-between;border-top:1px solid var(--line);padding:7px 0;font-weight:650;font-size:14px;color:#d6eaec}
    .readouts>div:last-child {border-bottom:1px solid var(--line)}
    .readouts b {font-size:18px;line-height:1.35;color:var(--tone,#eef7fa);font-variant-numeric:tabular-nums}
    .readouts span,.rackLegend span {display:flex;align-items:center;gap:10px}
    .readouts span:before,.rackLegend span:not(.slider,.fixed):before {content:"";width:9px;height:9px;flex:none;border-radius:3px;background:var(--tone,#8fd4db)}
    .rackLegend {gap:14px 24px;flex-wrap:wrap;border-top:1px solid var(--line);padding:8px 24px;min-height:56px;font-size:13px;color:#c6d9dd}
    .rackLegend .toggle,.rackLegend .fixed {margin-left:auto}
    .rackLegend .fixed {color:#a2bac1;font-size:12px;max-width:51%}
    .rack .actions {gap:5px 14px}
    .rack .btn {padding:10px 15px;gap:9px}
    .rack .textbtn {font-size:13px}
    .rack .actions [data-rack="proof"] {min-height:32px;color:#b9dcdf}
    .rackDoc {margin:24px 0 18px;justify-content:space-between;gap:8px;flex-wrap:wrap}
    .rackDoc b {font-size:20px}
    .rackDoc span {color:#9fdbd1;font-size:14px;font-weight:700}
    .rackForm {width:100%}
    .proof {border-top:1px solid var(--line);display:grid;grid-template-columns:1.04fr 1fr 1fr;gap:30px;align-items:center;padding:22px 26px 27px;background:#0e2129}
    .proof p,.proof span,.refs {font-size:13px;line-height:1.55;color:var(--muted)}
    .proof p {margin:5px 0 14px}
    .proof span {font-weight:750;display:block;margin-bottom:10px}
    .proof svg {display:block;width:100%;height:auto;overflow:hidden;border-radius:7px;background:#041016}
    .ids button {font-size:14px;font-weight:800;border:1px solid #3b5962;border-radius:7px;padding:7px 16px}
    .ids [aria-pressed=true] {color:var(--rep);border-color:var(--rep);background:#362d1d}
    .rackTools {gap:20px;flex-wrap:wrap}
    .rackTools [data-rack="reset"] {margin-left:auto}
    .inventory {border-top:1px solid var(--line);padding:4px 0;margin-bottom:12px}
    .inventory summary {font-size:14px;font-weight:700;min-height:48px;color:#bcdee2;cursor:pointer;list-style:none}
    .inventory summary span {font-size:12px;padding:2px 7px;border-radius:5px;background:#18353d}
    .inventory summary .icon:last-child {margin-left:auto}
    .inventory table {width:100%;margin-bottom:16px;border-collapse:collapse;color:#cbe0e3;font-size:14px}
    .inventory td,.inventory th {text-align:left;border-bottom:1px solid var(--line);padding:9px 12px}
    .inventory th {color:var(--sea)}
    .refs {margin-top:12px}
    .refs summary {cursor:pointer;color:#abcdcf}
    .refs a {color:var(--sea)}
    .refs p {margin-top:9px}

    .zoom {width:fit-content;max-width:min(1360px,96vw);padding:8px 17px 10px;background:#07151b;color:white;border:1px solid #34545c;border-radius:16px}
    .zoom::backdrop {background:#01060bdf}
    .zoom .media {display:flex;justify-content:center}
    .zoom .media>* {max-width:100%;height:auto;object-fit:contain;max-height:72vh;border-radius:8px}
    .zoom .media>svg {width:100vw}
    .zoom[data-scene=bay] .media>svg {width:min(90vw,67vh)}
    .zoom[data-scene=bay] {width:min(72vh,95vw)}
    .zoom .line {gap:12px}
    .zoom .explain {max-width:760px;font-size:13px;line-height:1.5;margin:8px 0;color:#bed2db}
    .change button {color:var(--sea);white-space:nowrap}
    @media(max-width:1130px) {
      .rackGrid {gap:18px;padding:16px;grid-template-columns:minmax(0,1.85fr) minmax(324px,1fr)}
      .rackHero {padding:16px 16px 0}
      .feedTitle {font-size:13px;padding:8px 10px}
      .summary .numbers p {margin:12px 0}
      .bigTotal {margin:14px 0}
      .bigTotal b {font-size:46px}
      .readouts>div {padding:5px 0}
      .rack .actions {gap:4px 12px}
      .rackLegend .fixed {max-width:42%}
    }
    @media(max-width:940px) {
      .rackGrid {grid-template-columns:minmax(0,1fr);padding:16px;gap:18px}
      .rackHero {align-items:flex-start;gap:9px;flex-direction:column-reverse}
      .readouts {display:grid;grid-template-columns:repeat(3,1fr);border-block:1px solid var(--line);padding:8px 0}
      .readouts>div,.readouts>div:last-child {border:0;gap:3px;flex-direction:column}
      .rackLegend {gap:10px 18px;font-size:12px;padding:12px 17px}
      .rackLegend .fixed {max-width:100%;margin:0}
      .proof {grid-template-columns:1fr 1fr;gap:12px;padding:18px}
      .proof>div:first-child {grid-column:1/-1}
      .proof svg {height:auto}
    }
    @media(max-width:740px){
      .zoom .zoomFoot {align-items:flex-start;flex-direction:column-reverse;gap:0}
      .zoom {padding:8px 10px;width:95vw}
      .zoom .media>* {max-height:62vh}
      .zoom .line strong {font-size:14px}
      .zoom .explain {font-size:12px}
    }
    @media(max-width:620px){
      .rackHero {padding:15px 13px 3px}
      .rackHero p {font-size:13px}
      .rackHero>span {font-size:10px}
      .bayZoom {font-size:11px;left:6px;bottom:5px;padding:6px 8px}
      .osd {font-size:10px;left:6px;top:6px;padding:5px 6px}
      .osd i {width:6px;height:6px}
      .rackGrid {padding:9px;gap:10px}
      .rackHero h3 {font-size:21px;line-height:1.18}
      .feeds {gap:5px}
      .feedTitle {min-height:33px;padding:7px;gap:5px;font-size:11px}
      .feedTitle .icon {width:15px}
      .feedTitle strong {font-size:13px}
      .enlarge {bottom:3px;right:3px;height:21px;width:21px;border-radius:5px}
      .enlarge .icon {width:12px;height:12px}
      .summary {padding:3px}
      .readouts>div {font-size:12px;text-align:center}
      .readouts span:before {display:none}
      .bigTotal {margin:10px 0}
      .bigTotal b {font-size:40px}
      .bigTotal span {font-size:16px}
      .rack .actions {gap:4px 10px}
      .rack .actions .btn {flex-basis:100%}
      .rack .actions .textbtn {margin:0 auto}
      .rackLegend {padding:11px 13px;gap:9px 14px}
      .rackLegend span {gap:6px}
      .rackLegend .toggle {margin-left:0;justify-content:space-between;width:100%;min-height:32px}
      .rackModes button {font-size:12px}
      .rackTools {gap:1px 12px}
      .rackTools .textbtn {font-size:11px}
      .rackTools .icon {display:none}
      .inventory td,.inventory th {padding:7px 4px;font-size:12px}
      .proof {padding:12px;grid-template-columns:1fr}
      .proof svg {max-width:325px}
    }
    @media(max-width:404px){.feed+.feed .feedTitle .icon {display:none}.rackTools [data-rack="reset"] {margin-left:0}}
    @media(max-width:565px) {
      .rackGrid {grid-template-columns:minmax(0,0.7fr) minmax(0,1fr);align-items:start;gap:12px}
      .feeds,.summary,.numbers {display:contents}
      .wide,.summary .actions,.summary .numbers p,.rackModes {grid-column:1/-1}
      .wide {grid-row:2}
      .rackModes {grid-row:1}
      .hand {grid-column:1;grid-row:3/5;align-self:center}
      .numbers .bigTotal,.numbers .rackDoc {grid-column:2;grid-row:3;align-self:end}
      .numbers .readouts {grid-column:2;grid-row:4}
      .summary .numbers p {margin:0;font-size:13px}
      .bigTotal,.rackDoc {margin:0;flex-direction:column;align-items:flex-start;gap:4px}
      .bigTotal b {font-size:42px}
      .bigTotal span {font-size:15px}
      .readouts {display:block;border:0;padding:0}
      .readouts>div,.readouts>div:last-child {text-align:left;border-top:1px solid var(--line);flex-direction:row;gap:5px;min-height:35px}
      .readouts>div:last-child {border-bottom:1px solid var(--line)}
      .readouts span {gap:6px}
      .readouts span:before {display:block;width:7px;height:7px}
      .readouts b {font-size:16px}
      .feedTitle {font-size:12px;min-height:36px}
      .feedTitle strong {font-size:15px}
      .enlarge {width:26px;height:26px;right:6px;bottom:6px}
    }
    @media(max-width:369px) {
      .rackGrid {gap:9px}
      .readouts>div {font-size:11px}
      .bigTotal span {font-size:13px}
      .feedTitle {font-size:11px}
      .rackHero h3 {font-size:19px}
    }
  </style>`;

  class Operations extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) {
        this.shadowRoot.querySelectorAll('image[data-src]').forEach(image => lazyFrames?.observe(image));
        return;
      }
      this.attachShadow({mode:'open'});
      this.lang=(this.lang || document.documentElement.lang || 'en').toLowerCase().startsWith('ru')?'ru':'en';
      this.t=text[this.lang];
      this.industry=0;
      this.shelf=newShelf();
      this.mode=0;
      this.data=this.t.sectors.map(fresh);
      this.show=true;
      this.logs=false;
      // Keep the player mounted when a scan or tab switch redraws the demo.
      const t=this.t;
      this.shadowRoot.innerHTML=styles+`<section class="wrap" aria-labelledby="title">
        <h2 id="title">${t.title} <span>${t.accent}</span></h2>
        <p class="lead">${t.intro}</p>
        <vf-warehouse-video lang="${this.lang}"></vf-warehouse-video>
        <div class="walkthrough">
          <h3 class="tryTitle">${t.tryTitle}</h3>
          <p class="lead">${t.tryHint}</p>
          <div class="demoBody"></div>
        </div>
      </section>`;
      this.shadowRoot.querySelector('vf-warehouse-video').addEventListener('try-warehouse',()=>{
        this.industry=0;
        this.mode=0;
        this.logs=false;
        this.render();
        this.shadowRoot.querySelector('[data-tab="0"]').focus({preventScroll:true});
        this.shadowRoot.querySelector('.walkthrough').scrollIntoView({block:'start'});
      });
      this.shadowRoot.addEventListener('click',e=>{
        const button=e.target.closest('button');
        if (!button) return;
        if(button.dataset.rack!==undefined){
          dispatchShelf(this,button.dataset.rack);
          return;
        }
        if (button.dataset.tab !== undefined) {
          this.industry=Number(button.dataset.tab);
          this.mode=0;
          this.logs=false;
          this.render('.nav [aria-pressed=true]');
        } else if (button.dataset.mode !== undefined) {
          this.mode=Number(button.dataset.mode);
          this.render('.modes [aria-pressed=true]');
        } else switch (button.dataset.action) {
          case 'marks':
            this.show=!this.show;
            button.setAttribute('aria-checked',String(this.show));
            this.shadowRoot.querySelectorAll('.marks').forEach(el=>el.style.opacity=this.show?'1':'0');
            break;
          case 'next':this.advance();break;
          case 'log':
            this.logs=!this.logs;
            this.render('[data-action=log]');
            break;
          case 'switch':
            this.mode=1-this.mode;
            this.render('.modes [aria-pressed=true]');
            break;
          case 'csv':this.exportLog();break;
          case 'reset':
            this.data[this.industry]=fresh();
            this.logs=false;
            this.render('.modes [aria-pressed=true]');
            break;
        }
      });
      this.shadowRoot.addEventListener('submit',e=>{
        e.preventDefault();
        const field=e.target.querySelector('input');
        if(!this.industry) dispatchShelf(this,'submit',field.value);
      });
      this.render();
    }
    disconnectedCallback(){
      this.shadowRoot.querySelectorAll('image[data-src]').forEach(image => lazyFrames?.unobserve(image));
    }
    get state(){return this.data[this.industry];}
    log(message){
      this.state.log.push([new Date().toLocaleTimeString('en-GB',{hour12:false}),this.view.code,this.sector.modes[this.mode],message]);
    }
    advance(){
      if(this.view.finished) return;
      if(this.view.review){
        this.mode=0;
        this.render('.modes [aria-pressed=true]');
        return;
      }
      this.state.stage[this.mode]++;
      const next=scenario(this.industry,this.mode,this.state,this.t);
      this.log(this.view.actions[2]);
      this.render(next.finished?'.status':'[data-action=next]');
    }
    exportLog(){
      const rows=[[this.t.time,'ID',this.t.flow,this.t.event],...this.state.log];
      const csv=rows.map(row=>row.map(v=>'"'+v.replaceAll('"','""')+'"').join(',')).join('\r\n');
      const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
      const link=document.createElement('a');
      link.href=url;
      link.download=`VibeForge-${['warehouse','retail','production','parking'][this.industry]}.csv`;
      link.click();
      setTimeout(()=>URL.revokeObjectURL(url),2000);
    }
    render(focus) {
      const t=this.t, i=this.industry, m=this.mode;
      const s=this.sector=t.sectors[i], data=this.state;
      const v=this.view=i?scenario(i,m,data,t):{actions:[]};
      const [message,action]=v.actions;
      const normal=`<button class="btn" data-action="next">${action}${icon('arrow')}</button>`;
      const completed=!i?null:`<span class="done">${icon('check')} ${t.done}</span>
        <button class="textbtn" data-action="switch">${s.modes[1-m]} ${icon('arrow')}</button>`;
      const root=this.shadowRoot;
      const wrap=root.querySelector('.demoBody');
      const last=focus&&root.querySelector(focus);
      const oldY=last?.getBoundingClientRect().y;
      wrap.querySelectorAll('image[data-src]').forEach(image => lazyFrames?.unobserve(image));
      wrap.innerHTML=`
        <div class="toolbar">
          <div class="nav" role="group" aria-label="${t.tabs}">${t.sectors.map((r,n)=>`<button aria-pressed="${n===i}" data-tab="${n}">${icon(n)}${r.name}</button>`).join('')}</div>
          <button class="toggle" data-action="marks" role="switch" aria-checked="${this.show}">${t.labels}<span class="slider"></span></button>
        </div>
        ${i===0?warehouse(this):`<div class="panel">
          <div class="photo">${picture(i,t,this.show)}
            <div class="photoBar"><span>${icon('camera')}${s.frame}</span><span>${t.original}</span><b>${t.demo}</b></div>
          </div>
          <div class="info">
            <div class="modes" role="group" aria-label="${t.flows}">${s.modes.map((name,n)=>`<button aria-pressed="${m===n}" data-mode="${n}">${name}</button>`).join('')}</div>
            <h3>${v.title}</h3>
            <p>${v.detail}</p>
            <dl class="stats">${v.stats.map(([key,val,warn])=>`<div class="${warn?'warn':''}"><dt>${key}</dt><dd>${val}</dd></div>`).join('')}</dl>
            <div class="meta"><span>${v.code}</span><span>${v.context}</span></div>
            <div class="status ${v.warning?'warn':''}" tabindex="-1" role="status">${icon(v.warning?'alert':'check')}<span>${message}</span></div>
            <div class="actions">${v.finished?completed:normal}</div>
          </div>
        </div>
        <div class="tools">
          <button class="textbtn" data-action="log" aria-expanded="${this.logs}" aria-controls="history">${icon('log')}${t.log} <span class="cnt">${data.log.length}</span> ${icon('down')}</button>
          <button class="textbtn" data-action="reset">${icon('reset')}${t.reset}</button>
        </div>
        <div class="log" id="history" ${this.logs?'':'hidden'}>
          <div class="line"><strong>${t.details}</strong>${data.log.length?`<button class="textbtn" data-action="csv">${t.csv} ↓</button>`:''}</div>
          ${data.log.length?`<ol>${data.log.map(([time,doc,flow,msg])=>`<li><time>${time}</time><b>${doc}</b><span>${flow} · ${msg}</span></li>`).join('')}</ol>`:`<p>${t.noEvents}</p>`}
        </div>
        <div class="chain">${s.chain.map(([symbol,label,detail])=>`<article><h4>${icon(symbol)}${label}</h4><p>${detail}</p></article>`).join('')}</div>
        <div class="benefit"><strong>${s.benefit}</strong><a class="btn" href="#contact">${t.contact}${icon('arrow')}</a></div>
        <div class="footer"><span>${t.note}</span><span>${t.pilot}</span></div>`}`;
      wrap.querySelectorAll('image[data-src]').forEach(image => lazyFrames.observe(image));
      if(focus) {
        const next=root.querySelector(focus);
        next?.focus({preventScroll:true});
        if(next && (focus==='input' || (oldY!==undefined && oldY<innerHeight && next.getBoundingClientRect().bottom>innerHeight))){
          next.scrollIntoView({block:'nearest',behavior:'instant'});
        }
      }
    }
  }
  customElements.define('vf-operations',Operations);
})();
