let mobileSlider;

//Swiperを初期化する関数
function initSlider() {
  if (!mobileSlider) {
    mobileSlider = new Swiper('.js-slideContainer', {
      slidesPerView: 1.5,
      spaceBetween: 10,
      loop: true,
    });
  }
}

//Swiperを破棄する関数
function destroySlider() {
  if (mobileSlider) {
    mobileSlider.destroy();
    mobileSlider = null;
  }
}

//ページ読み込み時に画面幅768px未満の場合にSwiperを初期化
window.addEventListener('DOMContentLoaded', function() {
  if (window.innerWidth <= 768) {
    initSlider();
  }
});

//画面幅がリサイズ時に768px未満になった場合にSwiperを初期化、768px以上になった場合にSwiperを破棄
window.addEventListener('resize', function() {
  if (window.innerWidth <= 768) {
    if (!mobileSlider) {
      console.log('初期化');
      initSlider();
    }
  } else {
    if (mobileSlider) {
      console.log('破棄');
      destroySlider();
    }
  }
});
