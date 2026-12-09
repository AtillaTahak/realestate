(() => {
    const header = `
        <div class="nx-top"><div class="nx-wrap"><span>Malatya · Yeşilyurt</span><span><a href="mailto:info@remaxnexora.com.tr">info@remaxnexora.com.tr</a></span></div></div>
        <header class="nx-header"><div class="nx-wrap nx-nav">
            <a class="nx-brand" href="index-six.html" aria-label="RE/MAX Nexora ana sayfa"><span class="nx-mark">RE/MAX</span><span class="nx-brand-name">NEXORA<small>MALATYA · YEŞİLYURT</small></span></a>
            <button class="nx-menu" type="button" aria-label="Menüyü aç" aria-expanded="false"><i class="ri-menu-line"></i></button>
            <nav class="nx-links" aria-label="Ana gezinme"><a href="index-six.html">Ana Sayfa</a><a href="grid.html">Portföyler</a><a href="agents.html">Danışmanlar</a><a href="aboutus.html">Hakkımızda</a><a href="contact.html">İletişim</a></nav>
            <a class="nx-btn" href="https://aday.remax.com.tr/qr?ref_office=XvHFRZ" target="_blank" rel="noopener">Ekibimize Katılın</a>
        </div></header>`;
    const footer = `
        <footer class="nx-footer"><div class="nx-wrap"><div class="nx-footer-grid">
            <div><a class="nx-brand" href="index-six.html"><span class="nx-mark">RE/MAX</span><span class="nx-brand-name" style="color:#fff">NEXORA<small style="color:#c3cede">MALATYA · YEŞİLYURT</small></span></a><p>Malatya'da gayrimenkul alım, satım ve kiralama süreçlerinde yerel uzmanlıkla yanınızdayız.</p></div>
            <div><h3>Keşfedin</h3><div class="nx-footer-links"><a href="grid.html">Portföyler</a><a href="agents.html">Danışmanlarımız</a><a href="aboutus.html">Hakkımızda</a><a href="contact.html">İletişim</a></div></div>
            <div><h3>Bize ulaşın</h3><div class="nx-footer-links"><a href="mailto:info@remaxnexora.com.tr">info@remaxnexora.com.tr</a><a href="mailto:belma@remaxnexora.com">belma@remaxnexora.com</a><a href="https://aday.remax.com.tr/qr?ref_office=XvHFRZ" target="_blank" rel="noopener">RE/MAX'te kariyer</a><span>Yeşilyurt, Malatya</span></div></div>
        </div><div class="nx-copy">© ${new Date().getFullYear()} RE/MAX Nexora · Bu sitedeki portföy ve danışman bilgileri demo amaçlıdır.</div></div></footer>`;
    document.getElementById('nx-site-header').innerHTML = header;
    document.getElementById('nx-site-footer').innerHTML = footer;

    const menuButton = document.querySelector('.nx-menu');
    const nav = document.querySelector('.nx-links');
    menuButton?.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('.nx-filter').forEach(form => form.addEventListener('submit', event => {
        event.preventDefault();
        const query = form.querySelector('[name="lokasyon"]')?.value.trim().toLocaleLowerCase('tr') || '';
        const type = form.querySelector('[name="kategori"]')?.value || '';
        const action = form.querySelector('[name="islem"]')?.value || '';
        document.querySelectorAll('[data-listing]').forEach(card => {
            const matchesLocation = !query || card.dataset.location.toLocaleLowerCase('tr').includes(query);
            const matchesType = !type || card.dataset.category === type;
            const matchesAction = !action || card.dataset.action === action;
            card.classList.toggle('nx-hidden', !(matchesLocation && matchesType && matchesAction));
        });
        const noResults = document.getElementById('nx-no-results');
        if (noResults) noResults.classList.toggle('nx-hidden', Boolean(document.querySelector('[data-listing]:not(.nx-hidden)')));
    }));

    document.querySelectorAll('[data-map-toggle]').forEach(button => button.addEventListener('click', () => {
        const map = document.querySelector('.nx-map');
        const open = map.classList.toggle('open');
        button.setAttribute('aria-expanded', String(open));
        button.innerHTML = open ? '<i class="ri-list-check"></i> Listeye dön' : '<i class="ri-map-2-line"></i> Haritada gör';
    }));

    document.querySelectorAll('[data-contact-form]').forEach(form => form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        const subject = encodeURIComponent(`RE/MAX Nexora iletişim: ${data.get('konu') || 'Bilgi talebi'}`);
        const body = encodeURIComponent(`Ad Soyad: ${data.get('ad')}\nE-posta: ${data.get('email')}\nTelefon: ${data.get('telefon') || '-'}\n\n${data.get('mesaj')}`);
        window.location.href = `mailto:info@remaxnexora.com.tr?subject=${subject}&body=${body}`;
    }));

    const contactTopic = document.querySelector('[name="konu"]');
    const requestedAction = new URLSearchParams(window.location.search).get('islem');
    if (contactTopic && requestedAction === 'satis') contactTopic.value = 'Satış danışmanlığı';
    if (contactTopic && requestedAction === 'kiralama') contactTopic.value = 'Kiralama danışmanlığı';
})();
