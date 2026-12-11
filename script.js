// zmiana linku,ikonki //
const links = [
    { label: ' twitch',    url: 'https://www.twitch.tv/xkvbxx',      icon: 'icons/twitch.png' },
    { label: ' instagram', url: 'https://www.instagram.com/xkvbx/', icon: 'icons/instagram.png' },
    { label: ' twitter',   url: 'https://twitter.com/_kvbx',        icon: 'icons/twitter.png' },
];

const list = document.getElementById('links01');

links.forEach(({ label, url, icon }, index) => {
    const item = document.createElement('li');
    item.className = `n${String(index + 1).padStart(2, '0')}`;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'link-button';

    const img = document.createElement('img');
    img.className = 'link-icon';
    img.src = icon;
    img.alt = '';
    button.appendChild(img);

    button.appendChild(document.createTextNode(label));
    button.addEventListener('click', () => {
        window.open(url, '_blank', 'noopener,noreferrer');
    });

    item.appendChild(button);
    list.appendChild(item);
});
