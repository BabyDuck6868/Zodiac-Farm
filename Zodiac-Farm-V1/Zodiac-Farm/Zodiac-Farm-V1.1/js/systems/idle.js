/* Cộng thời gian đã qua. Chỉnh giờ lùi: không tính; tối đa 8 giờ mỗi lần. */
var Idle = {
  update: function () {
    var now = Date.now();
    var ms = Math.max(0, Math.min(CFG.offlineMax, now - S.time));
    S.time = now;
    Farming.grow(ms);
    Animals.produce(ms);
    Pets.produce(ms);
    return ms;
  }
};
