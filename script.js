const { createApp } = Vue;

createApp({
  data() {
    return {
      speedKmh: "",
      speedMs: "",
      activeField: ""
    };
  },

  watch: {
    speedKmh(value) {
      if (this.activeField !== "kmh") return;

      if (value === "") {
        this.speedMs = "";
        return;
      }

      this.speedMs = (Number(value) / 3.6).toFixed(2);
    },

    speedMs(value) {
      if (this.activeField !== "ms") return;

      if (value === "") {
        this.speedKmh = "";
        return;
      }

      this.speedKmh = (Number(value) * 3.6).toFixed(2);
    }
  }
}).mount("#app");