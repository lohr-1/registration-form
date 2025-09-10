document.addEventListener("DOMContentLoaded", () => {
  // Máscara de telefone: (DD) 9XXXX-XXXX
  const tel = document.getElementById("tel");
  if (tel) {
    tel.addEventListener("input", (e) => {
      let v = e.target.value.replace(/\D/g, "").slice(0, 11);
      if (v.length >= 1) v = v.replace(/^(\d{0,2})/, "($1");
      if (v.length >= 3) v = v.replace(/^\((\d{2})(\d{0,1})/, "($1) $2");
      if (v.length >= 7)
        v = v.replace(/^\((\d{2})\) (\d{1})(\d{0,4})/, "($1) $2$3");
      if (v.length >= 11)
        v = v.replace(/^\((\d{2})\) (\d{1}\d{4})(\d{0,4}).*/, "($1) $2-$3");
      e.target.value = v;
    });
  }

  // Toggle olho (mostrar/ocultar senha)
  document.querySelectorAll(".toggle").forEach((btn) => {
    const input = btn.closest(".input-wrap")?.querySelector("input");
    if (!input) return;
    btn.addEventListener("click", () => {
      const showing = input.type === "password";
      input.type = showing ? "text" : "password";
      btn.classList.toggle("show", showing);
      btn.setAttribute(
        "aria-label",
        showing ? "Hide password" : "Show password"
      );
    });
  });

  // Medidor simples por tamanho
  const senha = document.getElementById("senha");
  const meter = document.querySelector(".pw-meter");
  if (senha && meter) {
    const bar = meter.querySelector(".bar");
    const label = meter.querySelector(".label");

    const updateMeter = () => {
      const len = senha.value.length;
      let pct = 0,
        txt = "Password strength";
      meter.classList.remove("pw-weak", "pw-medium", "pw-strong");

      if (len === 0) {
        pct = 0;
      } else if (len < 8) {
        pct = 33;
        txt = "Weak";
        meter.classList.add("pw-weak");
      } else if (len < 12) {
        pct = 66;
        txt = "Medium";
        meter.classList.add("pw-medium");
      } else {
        pct = 100;
        txt = "Strong";
        meter.classList.add("pw-strong");
      }

      bar.style.setProperty("--w", pct + "%");
      label.textContent = txt;
    };

    updateMeter();
    senha.addEventListener("input", updateMeter);
  }
});
