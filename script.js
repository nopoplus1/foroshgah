document.addEventListener('DOMContentLoaded', function() {
  const searchContainer = document.querySelector('.search-container');
  const searchInput = document.querySelector('.search-input');
  const searchIcon = document.querySelector('.search-icon');

  searchIcon.addEventListener('click', () => {
    searchContainer.classList.toggle('active');  // باز/بسته کردن اینپوت
    if(searchContainer.classList.contains('active')) {
      searchInput.focus();  // وقتی باز شد، مکان‌نما تو اینپوت باشه
    }
  });
});