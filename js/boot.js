(function () {
  'use strict';

  window.addEventListener('DOMContentLoaded', () => {
    if (window.NetSecPlatform) {
      window.NetSecPlatform.init();
    }
  });
})();
