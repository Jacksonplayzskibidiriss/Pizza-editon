<script>
(() => {
  const origParse = JSON.parse;
  JSON.parse = function (text, reviver) {
    if (text === "[object Promise]" || typeof text !== "string") {
      return null;
    }
    return origParse.call(this, text, reviver);
  };

  const noopAsync = async () => null;
  const stubData = {
    getItem: noopAsync,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {}
  };

  const sdk = window.CrazyGames && window.CrazyGames.SDK;
  if (sdk) {
    sdk.data = stubData;
  } else {
    Object.defineProperty(window, "CrazyGames", {
      configurable: true,
      get() {
        return this._cg;
      },
      set(val) {
        if (val && val.SDK) {
          val.SDK.data = stubData;
        }
        this._cg = val;
      }
    });
  }
})();
</script>
