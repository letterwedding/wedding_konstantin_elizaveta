// items animate
// function isElementInViewport(el, offset = 0) {
//     let rect = el.getBoundingClientRect();
//     return (
//         rect.top <= (window.innerHeight + offset) &&
//         rect.bottom >= (0 - offset)
//     );
// }
// window.addEventListener('load', function() {
// 	this.alert(window.innerHeight)
//     let items = document.querySelectorAll('.item-animation');
//     if (items) {
//         items.forEach(function(item) {
//             if (isElementInViewport(item)) {
//                 item.classList.add('item-active');
//             }
//         });
//     }
// });

function checkVisibilityEr(element, callback, offset = 0) {

    const rect = element.getBoundingClientRect();
    const isVisible = (     rect.top <= (window.innerHeight + offset) &&         rect.bottom >= (0 - offset))
    if (isVisible) callback();
}

var isThrottleder = false;
$(function(){
    setTimeout(function(){
        var checkIntro = setInterval(function(){
            if(!$(body).hasClass('opener-active')) {
                handleScroller()
                clearInterval(checkIntro);
            }
        }, 500)
    },1000);
})
window.addEventListener('scroll',  () => {if (!isThrottleder) {
    handleScroller();
    isThrottleder = true;
    setTimeout(() => { isThrottleder = false; }, 100);
}})
// window.addEventListener('load',  () => {if (!isThrottleder) {
//     handleScroller();
//     isThrottleder = true;
//     setTimeout(() => { isThrottleder = false; }, 100);
// }})
window.addEventListener('resize', () => { if (!isThrottleder) {
    handleScroller();
    isThrottleder = true;
    setTimeout(() => { isThrottleder = false; }, 100);
}})

function handleScroller() {
    if(!$(body).hasClass('opener-active')) {
        document.querySelectorAll('.item-animation').forEach(el => {
            checkVisibilityEr(el, () => {
                el.classList.add('item-active');
            });
        });
    }
}



// window.addEventListener('scroll', function() {
//     let items = document.querySelectorAll('.item-animation');
//     if (items) {
//         items.forEach(function(item) {
//             if (isElementInViewport(item)) {
//                 item.classList.add('item-active');
//             }
//         });
//     }
// });


