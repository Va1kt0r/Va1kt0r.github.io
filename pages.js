document.body.insertAdjacentHTML("afterbegin",`
<header><div class="bar">
 <a class="logo" href="index.html">Ирина Ли</a>
 <a class="btn small" href="lessons.html">Уроки</a>
 <button class="btn alt small menu" aria-label="Меню">☰</button>
</div><nav>
 <a href="index.html">Главная</a><a href="lessons.html">Уроки в записи</a>
 <a href="index.html#club">Клуб «Лицо Ли»</a><a href="sessions.html">Сеансы и цены</a>
 <a href="massage.html">Для массажистов</a><a href="tours.html">Туры и Ретриты</a>
 <a href="index.html#reviews">Отзывы</a><a href="#contacts">Контакты</a>
</nav></header>`);

document.body.insertAdjacentHTML("beforeend",`
<footer id="contacts">
 <p><a data-link="telegram">Telegram</a> · <a data-link="whatsapp">WhatsApp</a> · <a data-link="instagram">Instagram*</a></p>
 <p>Телефон: <a href="tel:+79684720636">+7 968 472 06 36</a> (лучше писать)</p>
 <p>Email: <a href="mailto:li.body@yandex.ru">li.body@yandex.ru</a></p>
 <p>Самозанятая Ли Ирина Владимировна, ИНН 262313519232</p>
 <p><a href="index.html#privacy">Политика конфиденциальности</a> · <a href="index.html#offer">Публичная оферта</a></p>
 <p><small>* Принадлежит Meta, деятельность которой признана экстремистской и запрещена в РФ.</small></p>
</footer>
<dialog id="pay"><h3>Перед оплатой</h3><form>
 <label><input type="checkbox" required><span>Принимаю условия <a href="index.html#offer">Оферты</a></span></label>
 <label><input type="checkbox" required><span>Согласен(на) на обработку данных по <a href="index.html#privacy">Политике</a></span></label>
 <button class="btn">Оплатить</button>
 <button class="btn alt" type="button" id="close">Закрыть</button>
</form></dialog>`);

const soon=()=>alert("Раздел подключается. Напишите нам: +7 968 472 06 36");
const dialog=document.querySelector("#pay");
let product;

document.querySelectorAll("[data-link]").forEach(a=>{
 const url=CONFIG.links[a.dataset.link];
 a.href=url||"#";
 if(url){a.target="_blank";a.rel="noopener"}
 else a.onclick=e=>{e.preventDefault();soon()};
});
document.querySelectorAll("[data-pay]").forEach(b=>b.onclick=()=>{
 product=b.dataset.pay;
 dialog.querySelector("form").reset();
 dialog.showModal();
});
document.querySelector("#close").onclick=()=>dialog.close();
dialog.querySelector("form").onsubmit=e=>{
 e.preventDefault();
 CONFIG.pay[product]?location.href=CONFIG.pay[product]:soon();
};
document.querySelector(".menu").onclick=()=>document.querySelector("nav").classList.toggle("open");
document.querySelector("main").insertAdjacentHTML("afterbegin",
 '<div class="back"><a class="btn alt small" href="index.html">← На главную</a></div>');