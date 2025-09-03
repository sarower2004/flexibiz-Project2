let filterItems = document.querySelectorAll('.items-links');
let portfolioImages = document.querySelectorAll('.portfolio_img');


window.addEventListener('load', () => {
    filterItems.forEach(item => {
        item.addEventListener('click', (selectedItem)=>{
            if(selectedItem.target.classList.contains('item-link')){
                document.querySelector('.menu-activate').classList.remove('menu-activate');
                selectedItem.target.classList.add('menu-activate');
                let filterName = selectedItem.target.getAttribute('data-name');
                portfolioImages.forEach(image => {
                    let portfolioImages = image.getAttribute('data-name');
                    if((portfolioImages == filterName) || (filterName == "all")){
                        image.style.display = 'block';
                    } else {
                        image.style.display = 'none';
                    }
                });
            }
        });
    });
});




