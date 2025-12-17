//evento Desmarcar en radio
document.addEventListener("DOMContentLoaded", function () {
  // Selecciona todos los radio buttons del documento
  const radios = document.querySelectorAll('input[type="radio"]');
  let selected = {};
  radios.forEach(radio => {
    radio.addEventListener("click", function () {
      const name = this.name;
      // Si el mismo radio ya estaba seleccionado, lo desmarca
      if (selected[name] === this) {
        this.checked = false;
        selected[name] = null;
        ///// alert("Se descartó "+ name);
      } else {
        selected[name] = this;
      }
    });
  });
});

///////////////////////////////////////////////////////////
//Evento Alerta # de Combos en comboCantidad
document.addEventListener("DOMContentLoaded", function () {
  const cantidad = document.getElementById("comboCantidad");

  cantidad.addEventListener("change", function () {
    alert("Seleccionaste " + cantidad.value + " combo(s).");
  });
});

///////////////////////////////////////////////////////////
//Evento Alerta selec mas de 0 Combos
//Evento Alerta pedido enviado
document.addEventListener("DOMContentLoaded", function () {
  const boton = document.querySelector("button");

  boton.addEventListener("click", function () {
    const combo = document.getElementById("comboCantidad").value;
    if (combo < 1) {
      alert("Debes seleccionar al menos 1 combo antes de enviar.");
    } else {
      alert("Pedido enviado correctamente 🎉");
    }
  });
});



