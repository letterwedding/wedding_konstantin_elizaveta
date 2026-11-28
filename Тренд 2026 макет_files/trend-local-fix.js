(function () {
  var WEDDING_DATE = '17.02.2027';
  var WEDDING_START = '2027-02-17T14:00:00+05:00';
  var MONTHS_RU = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь'
  ];
  var WEEKDAYS_RU = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
  var timerHandle = null;

  function parseWeddingDate() {
    var parts = WEDDING_DATE.split('.').map(function (part) {
      return parseInt(part, 10);
    });
    return new Date(parts[2], parts[1] - 1, parts[0], 0, 0, 0);
  }

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function setText(selector, value) {
    document.querySelectorAll(selector).forEach(function (node) {
      node.textContent = value;
      if (node.hasAttribute('title')) node.setAttribute('title', value);
    });
  }

  function renderDigits(id, value) {
    var holder = document.getElementById(id);
    if (!holder) return;

    var digits = String(value).split('');
    var boxes = holder.querySelectorAll('.sm-timer-time_number');

    if (!boxes.length) {
      holder.textContent = digits.join('');
      return;
    }

    while (boxes.length < digits.length) {
      var clone = boxes[boxes.length - 1].cloneNode(true);
      holder.appendChild(clone);
      boxes = holder.querySelectorAll('.sm-timer-time_number');
    }

    boxes.forEach(function (box, index) {
      var span = box.querySelector('.sm-timer-time_number-span') || box;
      if (index < digits.length) {
        span.textContent = digits[index];
        box.style.display = '';
      } else {
        span.textContent = '';
        box.style.display = 'none';
      }
    });
  }

  function updateCountdown() {
    var target = new Date(WEDDING_START);
    var diff = Math.max(0, Math.floor((target.getTime() - Date.now()) / 1000));
    var days = Math.floor(diff / 86400);
    var hours = Math.floor((diff % 86400) / 3600);
    var minutes = Math.floor((diff % 3600) / 60);
    var seconds = diff % 60;

    renderDigits('days', days);
    renderDigits('hours', pad(hours));
    renderDigits('minutes', pad(minutes));
    renderDigits('seconds', pad(seconds));

    timerHandle = window.setTimeout(updateCountdown, 1000);
  }

  function renderCalendar() {
    var date = parseWeddingDate();
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();

    setText('[data-sm-day]', pad(day));
    setText('[data-sm-month]', pad(month));
    setText('[data-sm-year]', String(year).slice(-2));
    setText('[data-sm-tmonth]', MONTHS_RU[month - 1]);

    var calendar = document.querySelector('.js-calendar-body');
    if (!calendar) return;

    var firstDay = new Date(year, month - 1, 1).getDay();
    var prefix = firstDay === 0 ? 6 : firstDay - 1;
    var daysInMonth = new Date(year, month, 0).getDate();
    var dayClass = 'sm-calendar-day ' + (calendar.dataset.classDay || '');
    var weekClass = 'sm-calendar-day-week-title ' + (calendar.dataset.classNameDay || '');
    var activeClass = 'number-active sm-number-active ' + (calendar.dataset.weddingDayClass || '');
    var html = '';

    WEEKDAYS_RU.forEach(function (weekday, index) {
      html += '<span class="' + weekClass + (index > 4 ? ' sm-weekend' : '') + '">' + weekday + '</span>';
    });

    for (var i = 0; i < prefix; i += 1) {
      html += '<span class="' + dayClass + '"></span>';
    }

    for (var currentDay = 1; currentDay <= daysInMonth; currentDay += 1) {
      html += '<span class="' + dayClass + (currentDay === day ? ' ' + activeClass : '') + '">' + currentDay + '</span>';
    }

    calendar.innerHTML = html;
  }

  function setupAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('animating');

    var animated = Array.from(document.querySelectorAll('.item-animation, .item-animation_new'));
    animated.forEach(function (node) {
      node.classList.remove('item-active');
    });

    function activateVisible() {
      document.querySelectorAll('[data-jsscroll], .sm-edit').forEach(function (section) {
        var rect = section.getBoundingClientRect();
        var visible = rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
        if (!visible) return;
        section.classList.add('jsScroll__scrolled', 'item-active');
        section.querySelectorAll('.item-animation, .item-animation_new').forEach(function (node) {
          node.classList.add('item-active');
        });
      });
    }

    activateVisible();
    window.addEventListener('scroll', activateVisible, { passive: true });
    window.addEventListener('resize', activateVisible);
  }

  function init() {
    renderCalendar();
    if (timerHandle) window.clearTimeout(timerHandle);
    updateCountdown();
    setupAnimations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
