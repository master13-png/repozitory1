document.addEventListener('DOMContentLoaded', () => {
    const name=prompt('Как тебя зовут?', 'Гость');
    const displayName = name && name.trim() ? name.trim() : 'Гость';
    alert('Привет, $(displayName)! Добро пожаловать на страницу.');
});