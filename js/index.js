const tabItems = document.querySelectorAll(".tabItem");
const tabPanels = document.querySelectorAll(".tabPanel");

console.log(tabItems);
console.log(tabPanels);

tabItems.forEach((tabItem, index) => {
    tabItem.addEventListener(`click`, () => {
        tabItems.forEach(t => t.classList.remove(`active`));
        tabPanels.forEach(p => p.classList.remove(`active`));
        tabItem.classList.add(`active`);
        tabPanels[index].classList.add(`active`);
        if(index === 0){
            tabItem.style.borderRadius = `20px 20px 20px 0`;
        } else if(index === 1){
            tabItem.style.borderRadius = `20px 20px 0 20px`;
        }
    });
});