const searchIcon = document.getElementById('searchIcon')

if (searchIcon) {
    searchIcon.addEventListener('click', ()=> {
        console.log('search icon is Clicked !')
    } )
}



const searchEngine = document.getElementById('searchEngine')

if (searchEngine) {
    searchEngine.addEventListener('click', ()=> {
        searchEngine.classList.toggle('active')
    } )
}